import assert from "node:assert/strict";
import { test } from "node:test";
import { formatInr, parseAmount, spokenInr } from "../../lib/format.ts";

test("formats rupees with Indian digit grouping", () => {
  assert.equal(formatInr(1234567), "₹12,34,567");
  assert.equal(formatInr(500000.4), "₹5,00,000");
  assert.equal(spokenInr(250000), "2,50,000 rupees");
});

test("parses typed amounts", () => {
  assert.equal(parseAmount("5,00,000"), 500000);
  assert.equal(parseAmount("₹ 75000"), 75000);
  assert.ok(Number.isNaN(parseAmount("")));
  assert.ok(Number.isNaN(parseAmount("12abc")));
});
