/**
 * Site QA runner: axe-core (WCAG 2.0/2.1 A and AA rules), page structure,
 * internal links, JSON-LD parsing and horizontal overflow, for every URL in
 * the sitemap.
 *
 * Usage: start the production server (npm run build && npm start), then
 *   BASE_URL=http://localhost:3000 npm run test:a11y
 * Automated checks find only a subset of accessibility issues; manual
 * keyboard and screen-reader testing is still required.
 */
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const WIDTHS = [320, 390, 768, 1280];

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

const browser = await chromium.launch();
// Reduced motion keeps scroll-reveal content visible, so axe checks every element.
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
const page = await context.newPage();
const report = { base: BASE, date: new Date().toISOString(), pages: [] };
const seenLinks = new Set();
const titles = new Map();
let failures = 0;

for (const path of paths) {
  const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
  const entry = { path, status: res?.status(), violations: [], issues: [] };

  const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
  entry.violations = axe.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
  entry.incomplete = axe.incomplete.map((v) => v.id);

  const info = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelectorAll("h1").length,
    lang: document.documentElement.lang,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
    description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? null,
    skipLink: Boolean(document.querySelector('a.skip-link[href="#main-content"]')),
    landmarks: ["header", "nav", "main", "footer"].filter((t) => document.querySelector(t)),
    jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
    links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
    imagesWithoutAlt: [...document.querySelectorAll("img:not([alt])")].length,
    headingOrder: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => Number(h.tagName[1])),
  }));

  if (entry.status !== 200) entry.issues.push(`HTTP ${entry.status}`);
  if (info.h1 !== 1) entry.issues.push(`expected 1 h1, found ${info.h1}`);
  if (!info.canonical) entry.issues.push("missing canonical");
  if (!info.description) entry.issues.push("missing meta description");
  if (!info.skipLink) entry.issues.push("missing skip link");
  if (info.landmarks.length < 4) entry.issues.push(`missing landmarks: ${info.landmarks.join(",")}`);
  if (info.imagesWithoutAlt) entry.issues.push(`${info.imagesWithoutAlt} images without alt`);
  for (let i = 1; i < info.headingOrder.length; i++) {
    if (info.headingOrder[i] - info.headingOrder[i - 1] > 1) {
      entry.issues.push(`heading level skips from h${info.headingOrder[i - 1]} to h${info.headingOrder[i]}`);
      break;
    }
  }
  const types = [];
  for (const raw of info.jsonld) {
    try {
      const data = JSON.parse(raw);
      for (const d of Array.isArray(data) ? data : [data]) {
        if (d["@context"] !== "https://schema.org" || !d["@type"]) entry.issues.push("JSON-LD missing @context or @type");
        types.push(d["@type"]);
      }
    } catch {
      entry.issues.push("invalid JSON-LD");
    }
  }
  entry.structuredData = types;
  if (titles.has(info.title)) entry.issues.push(`duplicate title with ${titles.get(info.title)}`);
  titles.set(info.title, path);
  entry.title = info.title;
  for (const href of info.links) if (href.startsWith("/") && !href.startsWith("//")) seenLinks.add(href.split("#")[0] || "/");

  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) entry.issues.push(`horizontal overflow of ${overflow}px at ${width}px`);
  }
  await page.setViewportSize({ width: 1280, height: 900 });

  if (entry.violations.length || entry.issues.length) failures++;
  report.pages.push(entry);
  console.log(`${entry.violations.length || entry.issues.length ? "✗" : "✓"} ${path}  axe:${entry.violations.length} issues:${entry.issues.length}  [${types.join(", ")}]`);
  for (const v of entry.violations) console.log(`    axe ${v.impact} ${v.id}: ${v.help} (${v.targets.join(" | ")})`);
  for (const i of entry.issues) console.log(`    ${i}`);
}

// Homepage carousel with motion enabled: audit each slide as it becomes active.
{
  const motionContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
  const mp = await motionContext.newPage();
  await mp.goto(BASE + "/", { waitUntil: "networkidle" });
  for (let slide = 1; slide <= 3; slide++) {
    if (slide > 1) await mp.getByRole("button", { name: "Next slide" }).click();
    await mp.waitForTimeout(1200);
    const axe = await new AxeBuilder({ page: mp }).include(".hero").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
    const n = axe.violations.length;
    if (n) failures++;
    console.log(`${n ? "✗" : "✓"} / carousel slide ${slide} (motion on)  axe:${n}`);
    for (const v of axe.violations) console.log(`    axe ${v.impact} ${v.id}: ${v.help} (${v.nodes.slice(0, 3).map((x) => x.target.join(" ")).join(" | ")})`);
  }
  await motionContext.close();
}

// Internal link check (including links not in the sitemap, such as query-string CTAs).
report.links = [];
for (const href of [...seenLinks].sort()) {
  const r = await fetch(BASE + href, { redirect: "manual" });
  report.links.push({ href, status: r.status });
  if (r.status >= 400) {
    failures++;
    console.log(`✗ broken link ${href} -> ${r.status}`);
  }
}
const notFound = await fetch(`${BASE}/this-page-does-not-exist`);
report.notFoundStatus = notFound.status;
console.log(`404 page status: ${notFound.status}`);
if (notFound.status !== 404) failures++;

await browser.close();
mkdirSync(new URL("./reports/", import.meta.url), { recursive: true });
writeFileSync(new URL("./reports/a11y-report.json", import.meta.url), JSON.stringify(report, null, 2));
console.log(`\n${report.pages.length} pages, ${report.links.length} internal links checked, ${failures} with problems.`);
process.exit(failures ? 1 : 0);
