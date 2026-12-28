"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { searchEntries, type SearchEntry } from "@/lib/search";
import { loadSearchIndex } from "@/lib/search-client";
import { retranslate } from "@/lib/translate";

type Index = { status: "idle" | "loading" | "error" } | { status: "ready"; entries: SearchEntry[] };

/** Header search button and dialog. The index loads on first open; what visitors type never leaves the browser. */
export function SiteSearch() {
  const [index, setIndex] = useState<Index>({ status: "idle" });
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const inputId = useId();
  const dialogTitleId = useId();

  const load = async () => {
    setIndex({ status: "loading" });
    try {
      setIndex({ status: "ready", entries: await loadSearchIndex() });
    } catch {
      setIndex({ status: "error" });
    }
  };

  const open = () => {
    setQuery("");
    dialogRef.current?.showModal();
    inputRef.current?.focus();
    if (index.status === "idle" || index.status === "error") void load();
  };
  const close = () => dialogRef.current?.close();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) listRef.current?.querySelector("a")?.click();
  };

  // Translated pages: have Google translate new results once typing pauses.
  useEffect(() => {
    if (index.status === "ready") retranslate(600);
  }, [query, index.status]);

  const searching = query.trim().length > 1;
  const entries = index.status === "ready" ? index.entries : [];
  const { results, exact } = searching
    ? searchEntries(entries, query)
    : { results: entries.filter((e) => e.type === "Loan" || e.href === "/emi-calculator").slice(0, 10), exact: true };

  let message = "";
  if (index.status === "loading") message = "Loading search…";
  else if (index.status === "error") message = "Search could not load. Check your connection, then close and reopen search.";
  else if (index.status === "ready") {
    if (!searching) message = "Popular pages";
    else if (!results.length) message = `No results for “${query.trim()}”. Try a loan type, “EMI” or “documents”.`;
    else if (!exact) message = "No exact match. Closest results:";
    else message = results.length === 1 ? "1 result" : `${results.length} results`;
  }

  return (
    <>
      <button type="button" className="search-toggle" onClick={open} aria-haspopup="dialog" aria-label="Search">
        <Search size={20} aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        className="search-dialog"
        aria-labelledby={dialogTitleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="search-dialog__panel">
          <span id={dialogTitleId} className="visually-hidden">
            Search this website
          </span>
          <form role="search" className="search-dialog__form" onSubmit={onSubmit}>
            <Search size={20} aria-hidden="true" />
            <label htmlFor={inputId} className="visually-hidden">
              Search loans, guides and questions
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              enterKeyHint="search"
              autoComplete="off"
              maxLength={100}
              placeholder="Search loans, guides, FAQs"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="button" className="search-dialog__close" onClick={close} aria-label="Close search">
              <X size={20} aria-hidden="true" />
            </button>
          </form>
          <p className="search-dialog__status" role="status">
            {message}
          </p>
          {results.length ? (
            <ul ref={listRef} className="search-dialog__results">
              {results.map((r) => {
                const content = (
                  <>
                    <span className="search-result__type">{r.type}</span>
                    <span className="search-result__title">{r.title}</span>
                    <span className="search-result__summary">{r.summary}</span>
                  </>
                );
                return (
                  <li key={r.href}>
                    {/* A plain link for FAQs: native navigation fires `hashchange`, which opens the matching answer. */}
                    {r.href.includes("#") ? (
                      <a href={r.href} className="search-result" onClick={close}>
                        {content}
                      </a>
                    ) : (
                      <Link href={r.href} prefetch={false} className="search-result" onClick={close}>
                        {content}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
