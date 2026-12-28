/**
 * End-to-end test of contact-form email delivery.
 * Starts a local SMTP sink, runs the production build with SMTP pointed at it,
 * submits the real form in a browser and checks the email that arrives.
 *
 *   npm run build && npm run test:email
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { chromium } from "playwright";
import { SMTPServer } from "smtp-server";
import { siteConfig } from "../../config/site.ts";

const SMTP_PORT = 2525;
const WEB_PORT = 3200;
const BASE = `http://localhost:${WEB_PORT}`;
const received = [];

const smtp = new SMTPServer({
  authOptional: true,
  disabledCommands: ["STARTTLS"],
  logger: false,
  onData(stream, session, callback) {
    let raw = "";
    stream.on("data", (c) => (raw += c));
    stream.on("end", () => {
      received.push({ to: session.envelope.rcptTo.map((r) => r.address), from: session.envelope.mailFrom.address, raw });
      callback();
    });
  },
});
smtp.listen(SMTP_PORT, "127.0.0.1");
await once(smtp.server, "listening");

function startServer(env) {
  const proc = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(WEB_PORT)], { env: { ...process.env, ...env }, stdio: "pipe" });
  proc.stderr.on("data", (d) => process.stderr.write(d));
  return new Promise((resolve) => {
    proc.stdout.on("data", (d) => /Ready|started/i.test(String(d)) && resolve(proc));
  });
}
const stop = async (proc) => {
  proc.kill("SIGTERM");
  await once(proc, "exit").catch(() => {});
};
const post = (body, headers = {}) =>
  fetch(`${BASE}/api/enquiry`, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  loanCategory: "home-loan",
  message: "Planning to buy a flat next year.\nPlease call after 6 pm.",
  consent: true,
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

// 1. Without SMTP settings the API reports not-configured.
let server = await startServer({ SMTP_HOST: "", ENQUIRY_FROM_EMAIL: "" });
await check("without SMTP settings the API returns 503 not-configured", async () => {
  const r = await post(valid, { "x-forwarded-for": "10.0.0.1" });
  assert.equal(r.status, 503);
  assert.equal((await r.json()).status, "not-configured");
});
await stop(server);

// 2. With SMTP settings, enquiries are emailed to the configured inbox.
server = await startServer({ SMTP_HOST: "127.0.0.1", SMTP_PORT: String(SMTP_PORT), SMTP_SECURE: "false", ENQUIRY_FROM_EMAIL: "website@example.com", ENQUIRY_TO_EMAIL: "" });

await check("invalid data is rejected with 400 and nothing is sent", async () => {
  const r = await post({ ...valid, phone: "12345" }, { "x-forwarded-for": "10.0.0.2" });
  assert.equal(r.status, 400);
  assert.equal(received.length, 0);
});

await check("honeypot submissions get a normal reply but no email", async () => {
  const r = await post({ ...valid, website: "spam.example" }, { "x-forwarded-for": "10.0.0.3" });
  assert.equal(r.status, 200);
  assert.equal(received.length, 0);
});

await check("the real form in a browser emails the enquiry to the default company inbox", async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`${BASE}/contact-us?loan=home-loan`, { waitUntil: "networkidle" });
  await page.getByLabel(/Full name/).fill(valid.name);
  await page.getByLabel(/Email address/).fill(valid.email);
  await page.getByLabel(/Mobile number/).fill(valid.phone);
  await page.getByLabel(/Your requirement/).fill("Planning to buy a flat <b>next</b> year.");
  await page.getByLabel(/I agree that/).check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await page.getByText("Thank you. Your enquiry has been sent.").waitFor();
  const status = await page.getByRole("status").textContent();
  assert.match(status, /Your reference is ENQ-\d{8}-[0-9A-F]{6}/);
  assert.equal(await page.getByLabel(/Full name/).inputValue(), "", "form is cleared after sending");
  await browser.close();

  assert.equal(received.length, 1);
  const mail = received[0];
  assert.deepEqual(mail.to, [siteConfig.enquiryInbox]);
  assert.equal(mail.from, "website@example.com");
  assert.match(mail.raw, /Subject: New enquiry ENQ-\d{8}-[0-9A-F]{6}: Home Loan from Asha Rao/);
  assert.match(mail.raw, /Reply-To: "?Asha Rao"? <asha@example.com>/);
  assert.match(mail.raw, /Mobile: 9876543210/);
  assert.match(mail.raw, /&lt;b&gt;next&lt;\/b&gt;/, "HTML in the message is escaped");
});

await check("the review form in a browser emails the review with a paste-ready line", async () => {
  const before = received.length;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`${BASE}/reviews`, { waitUntil: "networkidle" });
  await page.locator("label:has(#review-rating-4)").click();
  await page.getByLabel(/Your review/).fill("Helpful team, they explained every step of my business loan.");
  await page.getByLabel(/Your name/).fill("Ravi Kumar");
  await page.getByLabel(/^City/).fill("Thane");
  await page.getByLabel(/Loan we helped you with/).selectOption("business-loan");
  await page.getByLabel(/Mobile number/).fill("98765 43210");
  await page.getByLabel(/I am a customer/).check();
  await page.getByRole("button", { name: "Submit review" }).click();
  await page.getByText("Thank you for your review.").waitFor();
  assert.match(await page.getByRole("status").textContent(), /Your reference is REV-\d{8}-[0-9A-F]{6}/);
  await browser.close();

  assert.equal(received.length, before + 1);
  const raw = received.at(-1).raw.replace(/=\r?\n/g, "");
  assert.match(raw, /Subject: New review REV-\d{8}-[0-9A-F]{6}: 4 stars from Ravi Kumar/);
  assert.match(raw, /Mobile \(not published\): 9876543210/);
  assert.match(raw, /name: "Ravi K\.", context: "Business Loan, Thane", rating: 4, verified: true/);
});

await check("invalid reviews are rejected with 400 and nothing is sent", async () => {
  const before = received.length;
  const r = await fetch(`${BASE}/api/review`, { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.1.2" }, body: JSON.stringify({ rating: 9, review: "short" }) });
  assert.equal(r.status, 400);
  assert.equal(received.length, before);
});

await check("ENQUIRY_TO_EMAIL overrides the inbox", async () => {
  await stop(server);
  server = await startServer({ SMTP_HOST: "127.0.0.1", SMTP_PORT: String(SMTP_PORT), SMTP_SECURE: "false", ENQUIRY_FROM_EMAIL: "website@example.com", ENQUIRY_TO_EMAIL: "sales@example.org" });
  const r = await post(valid, { "x-forwarded-for": "10.0.0.4" });
  assert.equal(r.status, 200);
  assert.deepEqual(received.at(-1).to, ["sales@example.org"]);
});

await check("rate limit: the 6th enquiry in 10 minutes from one address gets 429", async () => {
  const statuses = [];
  for (let i = 0; i < 6; i++) statuses.push((await post(valid, { "x-forwarded-for": "10.0.0.9" })).status);
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]);
});

await stop(server);

// 3. SMTP failure is reported honestly.
smtp.close();
server = await startServer({ SMTP_HOST: "127.0.0.1", SMTP_PORT: String(SMTP_PORT), SMTP_SECURE: "false", ENQUIRY_FROM_EMAIL: "website@example.com" });
await check("if the mail server is unreachable the API returns 502", async () => {
  const r = await post(valid, { "x-forwarded-for": "10.0.0.5" });
  assert.equal(r.status, 502);
});
await stop(server);

for (const r of results) console.log(r);
process.exit(results.some((r) => r.startsWith("✗")) ? 1 : 0);
