import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { legalPages } from "@/data/legal";
import { blogRepository } from "@/lib/content/blog";
import { loanRepository } from "@/lib/content/loans";

const staticRoutes = ["/", "/loans", "/how-it-works", "/about-us", "/eligibility", "/emi-calculator", "/contact-us", "/reviews", "/blog", "/faq"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [loanSlugs, articles] = await Promise.all([loanRepository.listSlugs(), blogRepository.list()]);
  return [
    ...staticRoutes.map((path) => ({ url: absoluteUrl(path), changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.8 })),
    ...loanSlugs.map((slug) => ({ url: absoluteUrl(`/loans/${slug}`), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...articles.map((a) => ({ url: absoluteUrl(`/blog/${a.slug}`), lastModified: a.updatedOn, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...legalPages.map((p) => ({ url: absoluteUrl(`/${p.slug}`), lastModified: p.lastUpdated, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
