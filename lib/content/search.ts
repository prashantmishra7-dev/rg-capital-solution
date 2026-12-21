import { faqs } from "@/data/faqs";
import { searchPages } from "@/data/search";
import { blogRepository } from "@/lib/content/blog";
import { loanRepository } from "@/lib/content/loans";
import type { SearchEntry } from "@/lib/search";

/** Builds the search index from the same content the pages use, so new loans, guides and FAQs appear automatically. */
export async function buildSearchIndex(): Promise<SearchEntry[]> {
  const [loans, articles] = await Promise.all([loanRepository.listCategories(), blogRepository.list()]);
  const details = await Promise.all(loans.map((l) => loanRepository.getDetail(l.slug)));
  return [
    ...loans.map((l, i): SearchEntry => {
      const d = details[i];
      return {
        type: "Loan",
        title: l.name,
        href: `/loans/${l.slug}`,
        summary: l.summary,
        keywords: [
          l.shortName,
          ...(d?.seo.keywords ?? []),
          ...l.useCases,
          ...l.eligibilityHighlights,
          ...(d?.useCases.map((u) => u.title) ?? []),
          ...(d?.documents.flatMap((g) => [g.title, ...g.items]) ?? []),
          ...(d?.faqs.map((f) => f.question) ?? []),
        ].join(" "),
      };
    }),
    ...searchPages,
    ...articles.map(
      (a): SearchEntry => ({
        type: "Guide",
        title: a.title,
        href: `/blog/${a.slug}`,
        summary: a.excerpt,
        keywords: [
          a.category,
          ...(a.seo.keywords ?? []),
          ...a.keyTakeaways,
          ...a.body.flatMap((b) => (b.type === "heading" ? [b.text] : [])),
          ...a.faqs.map((f) => f.question),
          ...a.sources.map((s) => s.title),
        ].join(" "),
      }),
    ),
    ...faqs.map((f): SearchEntry => ({ type: "FAQ", title: f.question, href: `/faq#question-${f.id}`, summary: f.answer, keywords: "" })),
  ];
}
