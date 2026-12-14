import { loanCategories, loanDetails } from "@/data/loans";
import type { LoanCategory, LoanDetail } from "@/types/content";

/**
 * Loan content repository.
 *
 * Pages call these async functions instead of importing data directly, so the
 * source can later move to a CMS or API (swap the bodies, keep the signatures).
 * Only categories that are confirmed AND have detail content are public.
 */
export interface LoanRepository {
  listCategories(): Promise<LoanCategory[]>;
  getCategory(slug: string): Promise<LoanCategory | undefined>;
  getDetail(slug: string): Promise<LoanDetail | undefined>;
  listSlugs(): Promise<string[]>;
}

function isPublic(category: LoanCategory): boolean {
  return category.status === "confirmed" && loanDetails.some((d) => d.slug === category.slug);
}

export const localLoanRepository: LoanRepository = {
  async listCategories() {
    return loanCategories.filter(isPublic).sort((a, b) => a.order - b.order);
  },
  async getCategory(slug) {
    const category = loanCategories.find((c) => c.slug === slug);
    return category && isPublic(category) ? category : undefined;
  },
  async getDetail(slug) {
    const category = await this.getCategory(slug);
    return category ? loanDetails.find((d) => d.slug === slug) : undefined;
  },
  async listSlugs() {
    return (await this.listCategories()).map((c) => c.slug);
  },
};

export const loanRepository: LoanRepository = localLoanRepository;
