/**
 * End-to-end test of reviews saved to the Google Sheet.
 * Starts a local server that behaves like the Apps Script web app (including Google's
 * redirect after a POST), runs the production build against it and submits the real form.
 *
 *   npm run build && node tests/integration/review-sheet.mjs
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:http";
import { chromium } from "playwright";

const SCRIPT_PORT = 3310;
const WEB_PORT = 3210;
const BASE = `http://localhost:${WEB_PORT}`;
const TOKEN = "test-token-123";
const rows = [];
let lastReply = null;

// Fake Apps Script: a POST is answered with a 302 to an "echo" URL, as script.google.com does.
const script = createServer((req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${SCRIPT_PORT}`);
  if (req.method === "POST" && url.pathname === "/exec") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const data = JSON.parse(body);
      if (data.token === TOKEN) {
        rows.push(data);
        lastReply = { ok: true };
      } else {
        lastReply = { ok: false, error: "unauthorised" };
      }
      res.writeHead(302, { Location: `http://127.0.0.1:${SCRIPT_PORT}/echo` }).end();
    });
    return;
  }
  if (req.method === "GET" && url.pathname === "/echo") return res.end(JSON.stringify(lastReply));
  if (req.method === "GET" && url.pathname === "/exec") {
    if (url.searchParams.get("token") !== TOKEN) return res.end(JSON.stringify({ ok: false, error: "unauthorised" }));
    return res.end(JSON.stringify({ ok: true, reviews: [] }));
  }
  res.writeHead(404).end();
});
script.listen(SCRIPT_PORT, "127.0.0.1");
await once(script, "listening");

function startServer(env) {
  const proc = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(WEB_PORT)], {
    env: { ...process.env, SMTP_HOST: "", ENQUIRY_FROM_EMAIL: "", ...env },
    stdio: "pipe",
  });
  proc.stderr.on("data", (d) => process.stderr.write(d));
  return new Promise((resolve) => proc.stdout.on("data", (d) => /Ready|started/i.test(String(d)) && resolve(proc)));
}
const stop = async (proc) => {
  proc.kill("SIGTERM");
  await once(proc, "exit").catch(() => {});
};
const results = [];
const check = async (name, fn) => {
  try {
    await fn();
    results.push(`✓ ${name}`);
  } catch (e) {
    results.push(`✗ ${name}: ${e.message}`);
  }
};

let server = await startServer({ REVIEWS_SCRIPT_URL: `http://127.0.0.1:${SCRIPT_PORT}/exec`, REVIEWS_SCRIPT_TOKEN: TOKEN });

await check("the review form saves a row to the sheet, with the public name and private mobile", async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`${BASE}/reviews`, { waitUntil: "networkidle" });
  await page.locator("label:has(#review-rating-5)").click();
  await page.getByLabel(/Your review/).fill("They kept me updated at every step of my home loan.");
  await page.getByLabel(/Your name/).fill("Priya Sharma");
  await page.getByLabel(/^City/).fill("Vasai");
  await page.getByLabel(/Loan we helped you with/).selectOption("home-loan");
  await page.getByLabel(/Mobile number/).fill("+91 98765 43210");
  await page.getByLabel(/I am a customer/).check();
  await page.getByRole("button", { name: "Submit review" }).click();
  await page.getByText("Thank you for your review.").waitFor();
  await browser.close();
  assert.equal(rows.length, 1);
  const row = rows[0];
  assert.match(row.reference, /^REV-\d{8}-[0-9A-F]{6}$/);
  assert.equal(row.rating, 5);
  assert.equal(row.shownAs, "Priya S.");
  assert.equal(row.loan, "Home Loan");
  assert.equal(row.city, "Vasai");
  assert.equal(row.mobile, "9876543210");
  assert.equal(row.consent, true);
});

await stop(server);
server = await startServer({ REVIEWS_SCRIPT_URL: `http://127.0.0.1:${SCRIPT_PORT}/exec`, REVIEWS_SCRIPT_TOKEN: "wrong-token" });
await check("if the sheet refuses the review, the visitor is told it was not sent", async () => {
  const r = await fetch(`${BASE}/api/review`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rating: 4, review: "A perfectly fine review of the service.", name: "Asha Rao", city: "", loanCategory: "car-loan", phone: "9876543210", consent: true }),
  });
  assert.equal(r.status, 502);
  assert.equal(rows.length, 1);
});
await stop(server);
script.close();

for (const r of results) console.log(r);
process.exit(results.some((r) => r.startsWith("✗")) ? 1 : 0);
