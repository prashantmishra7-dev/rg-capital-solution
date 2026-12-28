/**
 * Keyboard and functional checks for interactive components.
 *   BASE_URL=http://localhost:3000 node tests/a11y/interactions.mjs
 */
import assert from "node:assert/strict";
import { chromium } from "playwright";

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const results = [];
async function check(name, fn) {
  try {
    await fn();
    results.push(["✓", name]);
  } catch (e) {
    results.push(["✗", `${name}: ${e.message}`]);
  }
}

await check("first Tab focuses the skip link, which moves focus to main", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), "Skip to main content");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "main-content");
});

await check("Loans menu opens with keyboard, closes with Escape and returns focus", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Loans", exact: true });
  await trigger.focus();
  await page.keyboard.press("Enter");
  assert.equal(await trigger.getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Tab");
  assert.match(await page.evaluate(() => document.activeElement?.textContent ?? ""), /Personal Loan/);
  await page.keyboard.press("Escape");
  assert.equal(await trigger.getAttribute("aria-expanded"), "false");
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), "Loans");
});

await check("mobile menu toggles and closes on Escape", async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const toggle = page.getByRole("button", { name: /menu/i });
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  assert.ok(await page.getByRole("link", { name: "Home Loan" }).first().isVisible());
  await page.keyboard.press("Escape");
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
  await page.setViewportSize({ width: 1280, height: 900 });
});

await check("site search: finds loans and FAQs, opens the answer, handles no match, Escape returns focus", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Search", exact: true });
  const input = page.getByLabel("Search loans, guides and questions");
  const status = page.locator(".search-dialog__status");
  await trigger.click();
  await page.getByText("Popular pages").waitFor();
  assert.equal(await input.evaluate((el) => el === document.activeElement), true, "input focused");
  await input.fill("zzzqqq");
  assert.match(await status.textContent(), /No results/);
  await page.keyboard.press("Escape");
  assert.equal(await trigger.evaluate((el) => el === document.activeElement), true, "focus returned");
  await trigger.click();
  await input.fill("home loan");
  await page.keyboard.press("Enter");
  await page.waitForURL(BASE + "/loans/home-loan");
  assert.equal(await page.locator(".search-dialog").evaluate((d) => d.open), false, "closed after choosing");
  // From another page, then again while already on the FAQ page.
  for (const [q, answer] of [["who decides approval", "The lending institution alone decides"], ["bank or a lender", "We do not lend money, and we do not decide"]]) {
    await trigger.click();
    await input.fill(q);
    await page.locator(".search-result", { hasText: "FAQ" }).first().click();
    await page.locator(".accordion__panel", { hasText: answer }).first().waitFor({ state: "visible" });
    assert.match(page.url(), /\/faq#question-/);
  }
});

await check("chat assistant: answers from the site, refuses to quote rates, closes with Escape", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const launcher = page.getByRole("button", { name: "Chat with us" });
  await launcher.click();
  const input = page.getByLabel("Type your question");
  assert.equal(await input.evaluate((el) => el === document.activeElement), true, "input focused");
  await page.getByRole("button", { name: "What loans do you offer?" }).click();
  await page.locator(".chat-log .chat-link", { hasText: "Home Loan" }).waitFor();
  await input.fill("home loan interest rate");
  await page.keyboard.press("Enter");
  await page.locator(".chat-log", { hasText: "can't quote interest rates" }).waitFor();
  await page.keyboard.press("Escape");
  // The window closes after a short animation.
  await page.waitForFunction(() => !document.querySelector(".chat-dialog")?.open, null, { timeout: 2000 });
  assert.equal(await launcher.evaluate((el) => el === document.activeElement), true, "focus returned");
});

await check("FAQ accordion toggles aria-expanded and reveals the answer", async () => {
  await page.goto(BASE + "/faq", { waitUntil: "networkidle" });
  const btn = page.getByRole("button", { name: "Is RG Capital Solution a bank or a lender?" });
  await btn.focus();
  await page.keyboard.press("Enter");
  assert.equal(await btn.getAttribute("aria-expanded"), "true");
  assert.ok(await page.getByText("We do not lend money, and we do not decide").isVisible());
  await page.keyboard.press("Space");
  assert.equal(await btn.getAttribute("aria-expanded"), "false");
});

await check("EMI calculator updates, handles zero interest and invalid input", async () => {
  await page.goto(BASE + "/emi-calculator", { waitUntil: "networkidle" });
  const amount = page.getByLabel("Loan amount", { exact: true });
  const rate = page.getByLabel("Interest rate (per year)", { exact: true });
  const tenure = page.getByLabel("Loan tenure", { exact: true });
  const emi = page.locator(".calc__figure--main dd");
  await amount.fill("500000");
  await rate.fill("12");
  await tenure.fill("5");
  assert.equal(await emi.textContent(), "₹11,122");
  await page.getByRole("radio", { name: "Months" }).check();
  assert.equal(await tenure.inputValue(), "60");
  assert.equal(await emi.textContent(), "₹11,122");
  await rate.fill("0");
  assert.equal(await emi.textContent(), "₹8,333");
  await rate.fill("abc");
  assert.equal(await emi.textContent(), "—");
  assert.equal(await rate.getAttribute("aria-invalid"), "true");
  assert.ok(await page.getByText(/Enter an interest rate between/).isVisible());
  await page.waitForTimeout(900);
  assert.match(await page.locator("[aria-live=polite]").first().textContent(), /Enter valid values/);
});

await check("contact form: empty submit shows a focused error summary", async () => {
  await page.goto(BASE + "/contact-us?loan=home-loan", { waitUntil: "networkidle" });
  assert.equal(await page.getByLabel(/Loan category/).inputValue(), "home-loan");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  const summary = page.getByRole("alert", { name: /Please correct/ });
  await summary.waitFor();
  assert.match(await summary.textContent(), /Please correct 5 fields/);
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("role")), "alert");
  assert.equal(await page.getByLabel(/Full name/).getAttribute("aria-invalid"), "true");
});

await check("contact form: valid submit says plainly that nothing was sent (email not configured)", async () => {
  await page.getByLabel(/Full name/).fill("Asha Rao");
  await page.getByLabel(/Email address/).fill("asha@example.com");
  await page.getByLabel(/Mobile number/).fill("98765 43210");
  await page.getByLabel(/Your requirement/).fill("Planning to buy a flat next year.");
  await page.getByLabel(/I agree that/).check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await page.getByText("Your enquiry has not been sent.").waitFor();
  assert.equal(await page.getByLabel(/Full name/).inputValue(), "Asha Rao", "entered data is preserved");
  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  assert.equal(stored, 0, "nothing written to browser storage");
});

await check("carousel: controls, one visible slide, pause stops rotation", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  assert.equal(await p.locator("h1").count(), 1);
  const visibleSlides = () => p.locator(".hero-slide:not([aria-hidden])").count();
  assert.equal(await visibleSlides(), 1);
  const heading = () => p.locator(".hero-slide.is-active h2").textContent();
  assert.equal(await heading(), "Find the right loan for your next move.");
  // Hidden slides are inert: their links are not in the tab order.
  assert.equal(await p.getByRole("link", { name: "Explore Home Loans" }).count(), 0);
  await p.getByRole("button", { name: "Next slide" }).click();
  assert.equal(await heading(), "Plan the home you have been dreaming of.");
  assert.equal(await p.getByRole("link", { name: "Explore Home Loans" }).count(), 1);
  await p.getByRole("button", { name: "Slide 3: Business loans" }).click();
  assert.equal(await heading(), "Fuel the next stage of your business.");
  assert.equal(await p.getByRole("button", { name: "Slide 3: Business loans" }).getAttribute("aria-current"), "true");
  await p.getByRole("button", { name: "Next slide" }).click();
  assert.equal(await heading(), "Find the right loan for your next move.", "wraps around");
  // Rotation advances on its own, then stops once paused.
  await p.mouse.move(5, 890);
  await p.locator("body").evaluate((b) => b.focus());
  await p.waitForTimeout(7600);
  assert.equal(await heading(), "Plan the home you have been dreaming of.", "auto-advanced");
  await p.getByRole("button", { name: "Stop automatic slide show" }).click();
  await p.mouse.move(5, 890);
  await p.locator("body").evaluate((b) => b.focus());
  await p.waitForTimeout(7600);
  assert.equal(await heading(), "Plan the home you have been dreaming of.", "stayed paused");
  assert.equal(await p.getByRole("button", { name: "Start automatic slide show" }).count(), 1);
  await ctx.close();
});

await check("carousel does not rotate for visitors who prefer reduced motion", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  await p.waitForTimeout(7600);
  assert.equal(await p.locator(".hero-slide.is-active h2").textContent(), "Find the right loan for your next move.");
  assert.equal(await p.getByRole("button", { name: "Start automatic slide show" }).count(), 1);
  // Scroll reveal is off: content below the fold is fully visible.
  assert.equal(await p.evaluate(() => document.documentElement.classList.contains("motion-ok")), false);
  await ctx.close();
});

await check("scroll reveal shows content as it scrolls into view; back-to-top returns to the top", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  const faq = p.locator(".accordion").first();
  assert.equal(await faq.evaluate((el) => el.classList.contains("reveal") && !el.classList.contains("is-revealed")), true, "hidden before scrolling");
  await faq.scrollIntoViewIfNeeded();
  await p.waitForFunction((el) => getComputedStyle(el).opacity === "1", await faq.elementHandle(), { timeout: 5000 });
  const toTop = p.getByRole("button", { name: "Back to top" });
  await toTop.click();
  await p.waitForFunction(() => window.scrollY === 0);
  await ctx.close();
});

await check("homepage nav highlights the item for the section in view; other pages highlight the current page", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  const active = () => p.locator('nav[aria-label="Main"] .site-nav__link[data-active]').allTextContents();
  assert.deepEqual(await active(), ["Home"], "top of page");
  const scrollTo = async (selector) => {
    await p.locator(selector).evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 120));
    await p.waitForTimeout(250);
  };
  await scrollTo('[aria-labelledby="categories-title"]');
  assert.deepEqual((await active()).map((t) => t.trim()), ["Loans"], "loan categories");
  await scrollTo('[aria-labelledby="how-title"]');
  assert.deepEqual(await active(), ["How It Works"]);
  await scrollTo('[aria-labelledby="resources-title"]');
  assert.deepEqual(await active(), ["Resources"]);
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p.waitForTimeout(250);
  assert.deepEqual(await active(), ["Contact"], "bottom of page");
  // The pill is a filled background, not only an underline.
  const bg = await p.locator('nav[aria-label="Main"] .site-nav__link[data-active]').evaluate((el) => getComputedStyle(el).backgroundColor);
  assert.notEqual(bg, "rgba(0, 0, 0, 0)");
  // aria-current still marks the real page.
  assert.equal(await p.locator('nav[aria-label="Main"] [aria-current="page"]').textContent(), "Home");
  await p.goto(BASE + "/how-it-works", { waitUntil: "networkidle" });
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p.waitForTimeout(250);
  assert.deepEqual(await active(), ["How It Works"], "other pages keep the current-page highlight");
  await ctx.close();
});

await check("lender strip scrolls in two opposite rows, pauses with its button, and is static under reduced motion", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  const tracks = p.locator(".lender-row__track");
  assert.equal(await tracks.count(), 2);
  const dirs = await tracks.evaluateAll((els) => els.map((el) => getComputedStyle(el).animationDirection));
  assert.deepEqual(dirs, ["normal", "reverse"]);
  assert.equal(await p.locator(".lender-row__list:not(.lender-row__list--clone) li").count(), 18, "each lender listed once for assistive tech");
  await p.locator(".lenders").scrollIntoViewIfNeeded();
  await p.mouse.move(5, 5);
  const toggle = p.getByRole("button", { name: "Pause scrolling lender names" });
  await toggle.click();
  await p.mouse.move(5, 5);
  await p.locator("body").evaluate((b) => b.focus());
  assert.equal(await tracks.first().evaluate((el) => getComputedStyle(el).animationPlayState), "paused");
  assert.equal(await p.getByRole("button", { name: "Play scrolling lender names" }).count(), 1);
  await ctx.close();

  const rctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const rp = await rctx.newPage();
  await rp.goto(BASE + "/", { waitUntil: "networkidle" });
  assert.equal(await rp.locator(".lender-row__track").first().evaluate((el) => getComputedStyle(el).animationName), "none");
  assert.equal(await rp.locator(".lender-row__list--clone").first().isVisible(), false);
  await rctx.close();
});

await browser.close();
for (const [mark, msg] of results) console.log(`${mark} ${msg}`);
process.exit(results.some(([m]) => m === "✗") ? 1 : 0);
