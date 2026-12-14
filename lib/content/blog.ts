import { articles } from "@/data/blog";
import type { BlogArticle } from "@/types/content";

/** Blog content repository. Replace the local implementation with a CMS client later. */
export interface BlogRepository {
  list(): Promise<BlogArticle[]>;
  get(slug: string): Promise<BlogArticle | undefined>;
  related(slug: string, limit?: number): Promise<BlogArticle[]>;
  bySlugs(slugs: string[]): Promise<BlogArticle[]>;
}

const byNewest = (a: BlogArticle, b: BlogArticle) => b.publishedOn.localeCompare(a.publishedOn);

export const localBlogRepository: BlogRepository = {
  async list() {
    return [...articles].sort(byNewest);
  },
  async get(slug) {
    return articles.find((a) => a.slug === slug);
  },
  async related(slug, limit = 3) {
    const current = articles.find((a) => a.slug === slug);
    if (!current) return [];
    const score = (a: BlogArticle) => a.relatedLoanSlugs.filter((s) => current.relatedLoanSlugs.includes(s)).length;
    return articles
      .filter((a) => a.slug !== slug)
      .sort((a, b) => score(b) - score(a))
      .slice(0, limit);
  },
  async bySlugs(slugs) {
    return slugs.map((s) => articles.find((a) => a.slug === s)).filter((a): a is BlogArticle => Boolean(a));
  },
};

export const blogRepository: BlogRepository = localBlogRepository;
