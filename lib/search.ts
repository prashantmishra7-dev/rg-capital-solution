/** Site search. Runs entirely in the browser on the index served by `/search-index.json`. */
export interface SearchEntry {
  type: "Loan" | "Guide" | "FAQ" | "Page";
  title: string;
  href: string;
  /** Short text shown under the title. */
  summary: string;
  /** Extra words that should find this entry. Not shown. */
  keywords: string;
}

export interface SearchOutcome {
  results: SearchEntry[];
  /** False when nothing contains every word, so `results` are only the closest matches. */
  exact: boolean;
}

const STOP_WORDS = new Set(
  "a about an and any are be can do does for from get how i if in is it know list me my need needed please required require of on or tell the to want what when which who why will with you your".split(" "),
);
const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

function queryTerms(query: string): string[] {
  const all = [...new Set(words(query))];
  // Plain numbers ("10 lakh") rarely appear in page text, so they are not required to match.
  const useful = all.filter((w) => !STOP_WORDS.has(w) && !/^\d+$/.test(w));
  // "loans" also finds "loan": terms match the start of a word, so dropping a plural "s" is safe.
  return (useful.length ? useful : all).map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w));
}

const has = (text: string[], term: string) => text.some((w) => w.startsWith(term));

export function searchEntries(entries: SearchEntry[], query: string, limit = 8): SearchOutcome {
  const terms = queryTerms(query);
  if (!terms.length) return { results: [], exact: true };

  const scored = entries
    .map((entry, order) => {
      const title = words(entry.title);
      const summary = words(entry.summary);
      const keywords = words(entry.keywords);
      let matched = 0;
      let score = 0;
      for (const term of terms) {
        const points = (has(title, term) ? 10 : 0) + (has(keywords, term) ? 3 : 0) + (has(summary, term) ? 2 : 0);
        if (points) matched += 1;
        score += points;
      }
      return { entry, order, matched, score };
    })
    .filter((s) => s.matched > 0);

  const full = scored.filter((s) => s.matched === terms.length);
  const pool = full.length ? full : scored;
  pool.sort((a, b) => b.matched - a.matched || b.score - a.score || a.order - b.order);
  return { results: pool.slice(0, limit).map((s) => s.entry), exact: full.length > 0 };
}
