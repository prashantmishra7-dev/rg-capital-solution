import assert from "node:assert/strict";
import { test } from "node:test";
import { replyTo, type ChatContact } from "../../lib/chat.ts";
import type { SearchEntry } from "../../lib/search.ts";

const contact: ChatContact = { phones: ["+91 98765 43210"], whatsappHref: "https://wa.me/919876543210", email: "hello@example.com", address: "Vasai West", hours: "10 AM to 7 PM" };
const entries: SearchEntry[] = [
  { type: "Loan", title: "Home Loan", href: "/loans/home-loan", summary: "Buy or build a home.", keywords: "property documents" },
  { type: "Loan", title: "Car Loan", href: "/loans/car-loan", summary: "Buy a car.", keywords: "vehicle" },
  { type: "FAQ", title: "Which documents are usually needed?", href: "/faq#question-documents", summary: "Most lenders ask for KYC documents.", keywords: "" },
  { type: "Page", title: "EMI Calculator", href: "/emi-calculator", summary: "Estimate your EMI.", keywords: "monthly instalment" },
];
const hrefs = (q: string) => replyTo(q, entries, contact).links.map((l) => l.href);

test("never quotes rates and never promises approval", () => {
  const rate = replyTo("what is the home loan interest rate?", entries, contact);
  assert.match(rate.text, /can't quote interest rates/);
  assert.doesNotMatch(rate.text, /\d+(\.\d+)?\s?%/);
  assert.ok(hrefs("processing fees").includes("/emi-calculator"));
  assert.match(replyTo("is approval guaranteed", entries, contact).text, /can't guarantee approval/);
});

test("answers FAQs in full and links to the FAQ page", () => {
  assert.equal(replyTo("which documents are needed for a home loan", entries, contact).links.some((l) => l.href === "/loans/home-loan"), true);
  const r = replyTo("documents needed", entries, contact);
  assert.equal(r.text, "Most lenders ask for KYC documents.");
  assert.equal(r.links[0]?.href, "/faq#question-documents");
});

test("lists loan types, shares contact details and handles unknown questions", () => {
  assert.deepEqual(hrefs("What loans do you offer?"), ["/loans/home-loan", "/loans/car-loan"]);
  const c = replyTo("Talk to a person", entries, contact);
  assert.match(c.text, /\+91 98765 43210/);
  assert.ok(c.links.some((l) => l.href.startsWith("https://wa.me/")));
  const unknown = replyTo("zzqq", entries, contact);
  assert.match(unknown.text, /couldn't find/);
  assert.ok(unknown.links.some((l) => l.href === "/contact-us"));
  assert.equal(replyTo("hello", entries, contact).links.length, 0);
});
