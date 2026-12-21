/**
 * Brand and business configuration.
 *
 * This is the single place to change the company name, wordmark, tagline,
 * contact details, colours and production domain. Every value set to `null`
 * is rendered on the site as a clearly labelled "to be confirmed" placeholder,
 * so nothing unverified is presented as fact.
 */

export interface BrandColors {
  navy: string;
  blue: string;
  teal: string;
  /** Accessible teal for text and filled buttons (meets 4.5:1 on white). */
  tealStrong: string;
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  subtle: string;
}

export interface SiteConfig {
  name: string;
  /** Two-part wordmark: `primary` is set in navy, `secondary` in teal. */
  wordmark: { primary: string; secondary: string };
  tagline: string;
  description: string;
  url: string;
  locale: string;
  /** How the company describes its role. Never "lender" unless independently confirmed. */
  roleStatement: string;
  legalEntityName: string | null;
  registrations: { label: string; value: string | null }[];
  /**
   * Inbox that receives contact-form enquiries. Used by the server route that
   * sends the email; not displayed on any page. ENQUIRY_TO_EMAIL overrides it.
   */
  enquiryInbox: string;
  contact: {
    email: string | null;
    /** Add one or more numbers. Each shows as its own tap-to-call link. */
    phones: string[];
    /** Number for the floating WhatsApp button. `null` hides the button. */
    whatsapp: string | null;
    address: string | null;
    /** The same address in parts, for structured data only. Keep in step with `address`. */
    postalAddress: { street: string; locality: string; region: string; postalCode: string; country: string } | null;
    hours: string | null;
  };
  grievanceOfficer: {
    name: string | null;
    email: string | null;
    phone: string | null;
    address: string | null;
  };
  /** Only add profiles that exist and are maintained. */
  socialProfiles: { label: string; href: string }[];
  colors: BrandColors;
  allowIndexing: boolean;
}

const PRODUCTION_URL = "https://www.rgcapitalsolution.com";

// Any production build uses the live domain, so a missing variable can never publish localhost URLs.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000")
).replace(/\/$/, "");

// Indexing is on for Vercel's production deployment only. NEXT_PUBLIC_ALLOW_INDEXING ("true"/"false") overrides this.
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING
  ? process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"
  : process.env.VERCEL_ENV === "production";

export const siteConfig: SiteConfig = {
  name: "RG Capital Solution",
  // The RG monogram already shows "RG", so the text beside it reads "Capital Solution".
  wordmark: { primary: "Capital", secondary: "Solution" },
  /** Shown under the logo in the header and footer. */
  tagline: "Your Financial Growth Partner",
  description:
    "RG Capital Solution is an India-focused loan marketplace that helps you explore loan categories, understand eligibility and documentation, and connect with relevant lending partners. We are not a bank or NBFC.",
  url: siteUrl,
  locale: "en_IN",
  roleStatement:
    "RG Capital Solution is a loan marketplace and direct selling agent (DSA). We are not a bank or a non-banking financial company (NBFC) and we do not lend money. Loan approval, interest rates, fees and terms are decided solely by the relevant lending institution.",
  legalEntityName: "RG Capital Solution",
  registrations: [
    // { label: "Company Identification Number (CIN)", value: null },
    // { label: "GSTIN", value: null },
  ],
  enquiryInbox: "rahul-ghosh@rgcapitalsolution.com",
  contact: {
    email: "rahul-ghosh@rgcapitalsolution.com",
    phones: ["+91 8761979025", "+91 9101111908"],
    whatsapp: "+91 8761979025",
    address: "116-A, 1st Floor, Duttani Prism IT Park, Behind Unity Mall (Duttani Mall), Vasai West 401207",
    postalAddress: {
      street: "116-A, 1st Floor, Duttani Prism IT Park, Behind Unity Mall (Duttani Mall)",
      locality: "Vasai West",
      region: "Maharashtra",
      postalCode: "401207",
      country: "IN",
    },
    hours: "10 AM to 7 PM",
  },
  grievanceOfficer: {
    name: null,
    email: null,
    phone: null,
    address: null,
  },
  socialProfiles: [],
  colors: {
    navy: "#102A43",
    blue: "#1D4ED8",
    teal: "#0F9D8A",
    tealStrong: "#0B7A6B",
    background: "#F7F9FC",
    surface: "#FFFFFF",
    text: "#172B4D",
    textMuted: "#5B6B80",
    border: "#E2E8F0",
    subtle: "#EEF3F8",
  },
  allowIndexing,
};

export const PLACEHOLDER_LABEL = "To be confirmed";

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
