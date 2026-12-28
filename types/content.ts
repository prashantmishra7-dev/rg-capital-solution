/**
 * Typed content models.
 *
 * Every piece of editable copy on the site is described by one of these
 * models. Today the data lives in `/data`; later a CMS can return objects of
 * the same shape through the repositories in `/lib/content` without any
 * change to the presentation components.
 */

/** Name of an icon in the curated icon registry (`components/ui/Icon.tsx`). */
export type IconName =
  | "user"
  | "home"
  | "briefcase"
  | "building"
  | "graduation"
  | "car"
  | "coins"
  | "chart"
  | "wallet"
  | "heart"
  | "search"
  | "clipboard"
  | "send"
  | "handshake"
  | "shield"
  | "file"
  | "calculator"
  | "scale"
  | "info"
  | "compass"
  | "book"
  | "users"
  | "target"
  | "eye"
  | "check"
  | "phone"
  | "mail"
  | "map"
  | "clock"
  | "landmark"
  | "percent"
  | "lock"
  | "store"
  | "hardhat"
  | "banknote"
  | "factory";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Photography/illustration brief or licence note for whoever replaces the asset. */
  credit?: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  /** Background theme of the slide. */
  theme: "navy" | "teal" | "blue";
  eyebrow: string;
  heading: string;
  description: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  /** Short, factual feature labels. Never rates, approvals or partner names. */
  highlights: { icon: IconName; label: string }[];
  image: ImageAsset;
}

export interface SeoMeta {
  title: string;
  description: string;
  /** Path relative to the site root, e.g. `/loans/home-loan`. */
  path: string;
  ogImage?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export type BannerTheme = "navy" | "light" | "teal";
export type ImagePosition = "left" | "right";

export interface Banner {
  eyebrow?: string;
  heading: string;
  description: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  image?: ImageAsset;
  imagePosition?: ImagePosition;
  theme?: BannerTheme;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** Optional grouping key used on the FAQ page. */
  group?: FaqGroupId;
}

export type FaqGroupId = "marketplace" | "loans" | "eligibility" | "documents" | "emi" | "enquiry";

export interface FaqGroup {
  id: FaqGroupId;
  title: string;
  intro: string;
}

/**
 * Whether a category is confirmed for launch.
 * Only `confirmed` categories are shown publicly. Candidates stay in the data
 * so that the business can switch them on after confirming it can facilitate them.
 */
export type LoanStatus = "confirmed" | "candidate";

export type LoanAudience = "individual" | "business";

export interface LoanCategory {
  slug: string;
  name: string;
  shortName: string;
  /** How the product reads mid-sentence, e.g. "an OD/CC limit". Defaults to "a <name in lower case>". */
  phrase?: string;
  status: LoanStatus;
  audience: LoanAudience;
  icon: IconName;
  /** Decorative illustration shown on category cards. */
  illustration?: string;
  summary: string;
  useCases: string[];
  eligibilityHighlights: string[];
  /** Ordering on listing pages; lower first. */
  order: number;
  /** Featured categories receive a larger tile on listing layouts. */
  featured?: boolean;
}

export interface DocumentGroup {
  title: string;
  items: string[];
}

export interface ProcessStep {
  title: string;
  description: string;
  icon?: IconName;
}

/**
 * Verified commercial information for a product. Leave `verified: false`
 * until the business has written confirmation from the lending partner;
 * unverified figures are never rendered.
 */
export interface VerifiedFigure {
  label: string;
  value: string;
  verified: boolean;
  source?: string;
}

export interface CalculatorPreset {
  /** Illustrative only, never presented as an offer. */
  principal: number;
  annualRate: number;
  tenureMonths: number;
  minPrincipal: number;
  maxPrincipal: number;
  maxTenureMonths: number;
}

export interface LoanDetail {
  slug: string;
  banner: Banner;
  overview: string[];
  definition: { term: string; meaning: string };
  useCases: { title: string; description: string }[];
  eligibility: { title: string; description: string }[];
  documents: DocumentGroup[];
  process: ProcessStep[];
  rates: VerifiedFigure[];
  fees: VerifiedFigure[];
  /** Omit for products without fixed EMIs (e.g. OD/CC); the page then hides the EMI section. */
  calculator?: CalculatorPreset;
  faqs: FaqItem[];
  relatedSlugs: string[];
  relatedArticleSlugs: string[];
  disclaimer: string;
  seo: SeoMeta;
  /** ISO date when the content was last reviewed. */
  reviewedOn: string;
}

export interface Person {
  name: string;
  role: string;
  /** Only genuine, consented people. Keep `isPlaceholder` true until confirmed. */
  isPlaceholder: boolean;
}

export interface SourceReference {
  title: string;
  publisher: string;
  url: string;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "formula"; label: string; expression: string; explanation: string }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] };

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: ImageAsset;
  author: Person;
  reviewer?: Person;
  publishedOn: string;
  updatedOn: string;
  readingMinutes: number;
  keyTakeaways: string[];
  body: ArticleBlock[];
  faqs: FaqItem[];
  sources: SourceReference[];
  relatedLoanSlugs: string[];
  seo: SeoMeta;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  /** Short detail shown under the name, e.g. "Home loan, Vasai". */
  context: string;
  /** Star rating the customer gave, 1 to 5. Leave out if they did not give one. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Must be true and backed by written consent before publication. */
  verified: boolean;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface LegalPage {
  slug: string;
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
  seo: SeoMeta;
}

/** A bank or NBFC shown in the lender logo strip (`data/lenders.ts`). */
export interface Lender {
  /** Full legal or brand name, used as the accessible name. */
  name: string;
  /** Short text shown when no official logo file is set. */
  wordmark: string;
  kind: "bank" | "nbfc";
  /** Path under /public to an official logo, used only with the lender's permission. */
  logo?: string;
}
