import type { SearchEntry } from "@/lib/search";

let cached: Promise<SearchEntry[]> | null = null;

/** Loads `/search-index.json` once per visit; shared by site search and the chat assistant. A failed load is retried next time. */
export function loadSearchIndex(): Promise<SearchEntry[]> {
  cached ??= fetch("/search-index.json")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json() as Promise<SearchEntry[]>;
    })
    .catch((error: unknown) => {
      cached = null;
      throw error;
    });
  return cached;
}
