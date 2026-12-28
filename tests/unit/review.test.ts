import assert from "node:assert/strict";
import { test } from "node:test";
import { buildReviewEmail, reviewSnippet } from "../../lib/review/mail.ts";
import { publicName, reviewSchema } from "../../lib/review/schema.ts";

const valid = {
  rating: "5",
  review: "The team explained every step and kept me updated until my home loan was disbursed.",
  name: "Priya Sharma",
  city: "Vasai",
  loanCategory: "home-loan",
  phone: "+91 98765 43210",
  consent: true,
};

test("a complete review is accepted and the rating becomes a number", () => {
  const r = reviewSchema.safeParse(valid);
  assert.equal(r.success, true);
  assert.equal(r.success && r.data.rating, 5);
});

test("the rating, review length, mobile and consent are required", () => {
  for (const bad of [{ rating: "" }, { rating: "6" }, { rating: "2.5" }, { review: "Good" }, { review: "x".repeat(801) }, { phone: "12345" }, { consent: false }, { loanCategory: "" }]) {
    assert.equal(reviewSchema.safeParse({ ...valid, ...bad }).success, false, JSON.stringify(bad));
  }
  assert.equal(reviewSchema.safeParse({ ...valid, city: "" }).success, true, "city is optional");
});

test("published names show the first name and last initial only", () => {
  assert.equal(publicName("Priya Sharma"), "Priya S.");
  assert.equal(publicName("  ravi  kumar  patil "), "ravi P.");
  assert.equal(publicName("Asha"), "Asha");
});

test("the paste-ready line is valid, escaped and leaves out the mobile number", () => {
  const review = reviewSchema.parse({ ...valid, review: 'They said "no problem"\nand helped.' });
  const line = reviewSnippet(review, "REV-20261228-ABC123", "Home Loan");
  assert.match(line, /^\{ id: "rev-20261228-abc123", /);
  assert.match(line, /quote: "They said \\"no problem\\" and helped\."/);
  assert.match(line, /name: "Priya S\.", context: "Home Loan, Vasai", rating: 5, verified: true \},$/);
  assert.doesNotMatch(line, /9876543210/);
  const parsed = Function(`"use strict"; return (${line.slice(0, -1)});`)() as { quote: string };
  assert.equal(parsed.quote, 'They said "no problem" and helped.');
});

test("the review email escapes HTML and includes the mobile number for checking", () => {
  const review = reviewSchema.parse({ ...valid, review: "Great help <script>alert(1)</script> from the team." });
  const mail = buildReviewEmail(review, "REV-20261228-ABC123", "Home Loan", "2026-12-28T10:00:00.000Z");
  assert.equal(mail.subject, "New review REV-20261228-ABC123: 5 stars from Priya Sharma");
  assert.match(mail.text, /Mobile \(not published\): 9876543210/);
  assert.match(mail.html, /&lt;script&gt;/);
  assert.doesNotMatch(mail.html, /<script>/);
});
