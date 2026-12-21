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
    address: string | null;
    hours: string | null;
  };
  // grievanceOfficer: {
  //   name: string | null;
  //   email: string | null;
  //   phone: string | null;
  //   address: string | null;
  // };
  /** Only add profiles that exist and are maintained. */
  socialProfiles: { label: string; href: string }[];
  colors: BrandColors;
  allowIndexing: boolean;
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const siteConfig: SiteConfig = {
  name: "RG Capital Solution",
  // The RG monogram already shows "RG", so the text beside it reads "Capital Solution".
  wordmark: { primary: "Capital", secondary: "Solution" },
  tagline: "Loan options, explained clearly.",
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
  // Dummy address until the company email is confirmed. example.com never receives mail.
  enquiryInbox: "rahul-ghosh@rgcapitalsolution.com",
  contact: {
  email: "rahul-ghosh@rgcapitalsolution.com",
    phones: ["+91 8761979025", "+91 9101111908"],
    address: "116-A, 1st Floor Duttani Prism IT Park, Behind Unity Mall Known as Duttani Mall. Vasai West- 401207",
    hours: "10 AM to 7PM",
  },
  // grievanceOfficer: {
  //   name: null,
  //   email: null,
  //   phone: null,
  //   address: null,
  // },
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
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
};

export const PLACEHOLDER_LABEL = "To be confirmed";

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
