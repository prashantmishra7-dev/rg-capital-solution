import type { FooterColumn, NavItem } from "@/types/content";

/**
 * Header navigation. The Loans dropdown is filled from confirmed loan
 * categories at render time (see `components/layout/Header.tsx`).
 */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Loans", href: "/loans" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about-us" },
  { label: "Resources", href: "/blog" },
  { label: "Contact", href: "/contact-us" },
];

/**
 * Homepage scroll spy: as each section reaches the upper third of the
 * screen, the matching header item is highlighted. Sections are matched by
 * CSS selector; `href: null` means "no item" (e.g. the EMI calculator, which
 * has no header link). Order does not matter; document order is used.
 */
export const homeSectionNav: { selector: string; href: string | null }[] = [
  { selector: ".hero", href: "/" },
  { selector: ".quick-picker", href: "/" },
  { selector: '[aria-labelledby="trust-title"]', href: "/about-us" },
  { selector: '[aria-labelledby="lenders-title"]', href: "/about-us" },
  { selector: '[aria-labelledby="categories-title"]', href: "/loans" },
  { selector: '[aria-labelledby="how-title"]', href: "/how-it-works" },
  { selector: '[aria-labelledby="emi-title"]', href: null },
  { selector: '[aria-labelledby="why-title"]', href: "/about-us" },
  { selector: '[aria-labelledby="resources-title"]', href: "/blog" },
  { selector: '[aria-labelledby="reviews-title"]', href: null },
  { selector: '[aria-labelledby="faq-title"]', href: "/blog" },
  { selector: ".cta-band", href: "/contact-us" },
  { selector: ".site-footer", href: "/contact-us" },
];

export const headerCta = { label: "Explore Loans", href: "/loans" };

export const footerColumns: FooterColumn[] = [
  {
    title: "Loans",
    links: [], // filled from confirmed loan categories
  },
  {
    title: "Plan and learn",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Eligibility", href: "/eligibility" },
      { label: "EMI Calculator", href: "/emi-calculator" },
      { label: "Resources", href: "/blog" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Customer Reviews", href: "/reviews" },
      // { label: "Grievance Redressal", href: "/grievance-redressal" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
];
