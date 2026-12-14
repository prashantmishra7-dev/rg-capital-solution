import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateEmi, toMonths, validateEmiInput } from "../../lib/emi.ts";

const round = (n: number) => Math.round(n);

test("matches the worked example in the EMI article (₹5,00,000 at 12% for 60 months)", () => {
  const r = calculateEmi({ principal: 500000, annualRate: 12, tenureMonths: 60 });
  assert.equal(round(r.emi), 11122);
  assert.equal(round(r.totalPayment), 667333);
  assert.equal(round(r.totalInterest), 167333);
});

test("matches the tenure comparison table in the EMI article", () => {
  assert.equal(round(calculateEmi({ principal: 500000, annualRate: 12, tenureMonths: 36 }).emi), 16607);
  const seven = calculateEmi({ principal: 500000, annualRate: 12, tenureMonths: 84 });
  assert.equal(round(seven.emi), 8826);
  assert.equal(round(seven.totalInterest), 241415);
});

test("home loan example: ₹30,00,000 at 8.5% for 20 years", () => {
  const r = calculateEmi({ principal: 3000000, annualRate: 8.5, tenureMonths: 240 });
  assert.equal(round(r.emi), 26035);
});

test("zero interest divides principal evenly", () => {
  const r = calculateEmi({ principal: 120000, annualRate: 0, tenureMonths: 12 });
  assert.equal(r.emi, 10000);
  assert.equal(r.totalInterest, 0);
});

test("single instalment repays principal plus one month's interest", () => {
  const r = calculateEmi({ principal: 100000, annualRate: 12, tenureMonths: 1 });
  assert.equal(round(r.emi), 101000);
});

test("rejects invalid inputs", () => {
  for (const bad of [
    { principal: Number.NaN, annualRate: 10, tenureMonths: 12 },
    { principal: -5, annualRate: 10, tenureMonths: 12 },
    { principal: 100000, annualRate: -1, tenureMonths: 12 },
    { principal: 100000, annualRate: 51, tenureMonths: 12 },
    { principal: 100000, annualRate: 10, tenureMonths: 0 },
    { principal: 100000, annualRate: 10, tenureMonths: 12.5 },
    { principal: 100000, annualRate: 10, tenureMonths: 481 },
  ]) {
    assert.equal(validateEmiInput(bad).ok, false, JSON.stringify(bad));
  }
  assert.equal(validateEmiInput({ principal: 100000, annualRate: 0, tenureMonths: 12 }).ok, true);
});

test("converts years to whole months", () => {
  assert.equal(toMonths(2.5, "years"), 30);
  assert.equal(toMonths(18, "months"), 18);
});
