import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchApprovedReviews, parseSheetReviews, readSheetSettings, saveReviewToSheet, toSheetPayload } from "../../lib/review/sheet.ts";
import { reviewSchema } from "../../lib/review/schema.ts";

const review = reviewSchema.parse({
  rating: "4",
  review: "Helpful team, they explained every step of my business loan.",
  name: "Ravi Kumar Patil",
  city: "Thane",
  loanCategory: "business-loan",
  phone: "+91 98765 43210",
  consent: true,
});

test("the sheet is used only when both settings are present and the URL is HTTPS", () => {
  assert.equal(readSheetSettings({}), null);
  assert.equal(readSheetSettings({ REVIEWS_SCRIPT_URL: "https://script.google.com/macros/s/x/exec" }), null);
  assert.equal(readSheetSettings({ REVIEWS_SCRIPT_URL: "http://example.com/exec", REVIEWS_SCRIPT_TOKEN: "t" }), null);
  assert.deepEqual(readSheetSettings({ REVIEWS_SCRIPT_URL: " https://script.google.com/macros/s/x/exec ", REVIEWS_SCRIPT_TOKEN: " abc " }), {
    url: "https://script.google.com/macros/s/x/exec",
    token: "abc",
  });
});

test("the row sent to the sheet has the public name and a normalised mobile number", () => {
  const p = toSheetPayload(review, "REV-20261228-ABC123", "Business Loan", "secret");
  assert.equal(p.shownAs, "Ravi P.");
  assert.equal(p.mobile, "9876543210");
  assert.equal(p.rating, 4);
  assert.equal(p.token, "secret");
});

test("saving reports a refusal from the sheet as an error", async () => {
  const settings = { url: "https://script.example/exec", token: "t" };
  let body = "";
  const ok = (async (_u: string, init: RequestInit) => {
    body = String(init.body);
    return new Response(JSON.stringify({ ok: true }));
  }) as unknown as typeof fetch;
  await saveReviewToSheet(settings, review, "REV-1", "Business Loan", ok);
  assert.match(body, /"shownAs":"Ravi P\."/);
  const refused = (async () => new Response(JSON.stringify({ ok: false, error: "unauthorised" }))) as unknown as typeof fetch;
  await assert.rejects(saveReviewToSheet(settings, review, "REV-1", "Business Loan", refused), /unauthorised/);
});

test("approved reviews from the sheet are checked and malformed rows are skipped", () => {
  const out = parseSheetReviews({
    ok: true,
    reviews: [
      { reference: "REV-2", rating: 5, quote: "Great support from start to finish.", name: "Priya S.", city: "Vasai", loan: "Home Loan" },
      { reference: "REV-3", rating: 9, quote: "Bad rating value", name: "X" },
      { reference: "REV-4", rating: null, quote: "No rating given but kind words.", name: "Asha", city: "", loan: "Car Loan" },
      { reference: "REV-5", quote: "", name: "Empty" },
      "not an object",
    ],
  });
  assert.deepEqual(out, [
    { id: "sheet-rev-2", quote: "Great support from start to finish.", name: "Priya S.", context: "Home Loan, Vasai", rating: 5, verified: true },
    { id: "sheet-rev-4", quote: "No rating given but kind words.", name: "Asha", context: "Car Loan", verified: true },
  ]);
  assert.deepEqual(parseSheetReviews({ ok: false }), []);
  assert.deepEqual(parseSheetReviews(null), []);
});

test("reading sends the token and fails loudly when the sheet refuses", async () => {
  let url = "";
  const f = (async (u: string) => {
    url = u;
    return new Response(JSON.stringify({ ok: true, reviews: [] }));
  }) as unknown as typeof fetch;
  assert.deepEqual(await fetchApprovedReviews({ url: "https://script.example/exec", token: "a b" }, f), []);
  assert.equal(url, "https://script.example/exec?token=a%20b");
  const bad = (async () => new Response(JSON.stringify({ ok: false }))) as unknown as typeof fetch;
  await assert.rejects(fetchApprovedReviews({ url: "https://script.example/exec", token: "t" }, bad));
});
