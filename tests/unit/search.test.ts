import assert from "node:assert/strict";
import { test } from "node:test";
import { searchEntries, type SearchEntry } from "../../lib/search.ts";

const entry = (title: string, summary = "", keywords = ""): SearchEntry => ({ type: "Page", title, href: `/${title}`, summary, keywords });
const entries = [
  entry("Personal Loan", "For personal needs", "wedding salary"),
  entry("Home Loan", "Buy a house", "property documents"),
  entry("EMI Calculator", "Estimate a home loan instalment"),
];
const titles = (q: string) => searchEntries(entries, q).results.map((r) => r.title);

test("ranks title matches above text matches and ignores case, plurals and filler words", () => {
  assert.deepEqual(titles("HOME loans"), ["Home Loan", "EMI Calculator"]);
  assert.deepEqual(titles("how do I get a wedding loan?"), ["Personal Loan"]);
  assert.deepEqual(titles("calc"), ["EMI Calculator"]);
});

test("falls back to closest matches and says so", () => {
  const { results, exact } = searchEntries(entries, "gold loan");
  assert.equal(exact, false);
  assert.equal(results.length, 3);
});

test("returns nothing for unknown, empty or punctuation-only queries", () => {
  for (const q of ["zzz", "", "  ", "(.*"]) assert.deepEqual(titles(q), []);
});

test("ignores plain numbers and filler such as 'needed'", () => {
  assert.deepEqual(titles("which documents are needed for 2 home loans"), ["Home Loan"]);
});
