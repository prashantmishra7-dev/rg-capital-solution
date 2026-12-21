import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import type { BlogArticle, FaqItem, LoanCategory, SeoMeta } from "@/types/content";

/** Builds page metadata with canonical URL, Open Graph and indexing safeguards. */
export function buildMetadata(seo: SeoMeta): Metadata {
  const url = absoluteUrl(seo.path);
  const ogImage = seo.ogImage ?? "/opengraph-image";
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: seo.title,
      description: seo.description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [ogImage] },
    robots: seo.noIndex || !siteConfig.allowIndexing ? { index: false, follow: !seo.noIndex } : { index: true, follow: true },
  };
}

type JsonLd = Record<string, unknown>;

const orgId = `${siteConfig.url}/#organization`;

export function organizationJsonLd(): JsonLd {
  const { contact } = siteConfig;
  const contactPoint =
    contact.email || contact.phones.length > 0
      ? [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            areaServed: "IN",
            availableLanguage: ["en"],
            ...(contact.email ? { email: contact.email } : {}),
            ...(contact.phones.length > 0 ? { telephone: contact.phones } : {}),
          },
        ]
      : undefined;
  return {
    "@context": "https://schema.org",
    // LocalBusiness, not FinancialService: the company is a marketplace, not a financial institution.
    "@type": contact.postalAddress ? ["Organization", "LocalBusiness"] : "Organization",
    "@id": orgId,
    name: siteConfig.name,
    ...(siteConfig.legalEntityName ? { legalName: siteConfig.legalEntityName } : {}),
    url: siteConfig.url,
    logo: absoluteUrl("/brand/rg-capital-logo.svg"),
    image: absoluteUrl("/opengraph-image"),
    description: siteConfig.roleStatement,
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phones.length > 0 ? { telephone: contact.phones } : {}),
    ...(contact.postalAddress
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: contact.postalAddress.street,
            addressLocality: contact.postalAddress.locality,
            addressRegion: contact.postalAddress.region,
            postalCode: contact.postalAddress.postalCode,
            addressCountry: contact.postalAddress.country,
          },
        }
      : {}),
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: ["Personal loans", "Home loans", "Business loans", "Loan against property", "EMI calculation"],
    ...(contactPoint ? { contactPoint } : {}),
    ...(siteConfig.socialProfiles.length ? { sameAs: siteConfig.socialProfiles.map((p) => p.href) } : {}),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href),
    })),
  };
}

/**
 * Describes the marketplace's facilitation service for a loan category.
 * Deliberately not `LoanOrCredit`: the company does not offer the credit product itself.
 */
export function loanServiceJsonLd(category: LoanCategory, path: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${category.name} enquiry assistance`,
    serviceType: "Loan marketplace and enquiry facilitation",
    description: `${category.summary} ${siteConfig.name} helps you understand this loan category and, where applicable, connects you with a relevant lending partner. The lender decides approval and terms.`,
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "India" },
    url: absoluteUrl(path),
  };
}

/** The free EMI calculator tool. */
export function calculatorJsonLd(name: string, description: string, path: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
    provider: { "@id": orgId },
  };
}

export function articleJsonLd(article: BlogArticle): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: absoluteUrl(article.image.src),
    datePublished: article.publishedOn,
    dateModified: article.updatedOn,
    inLanguage: "en-IN",
    mainEntityOfPage: absoluteUrl(article.seo.path),
    author: { "@type": "Organization", name: article.author.name, url: siteConfig.url },
    publisher: { "@id": orgId },
    ...(article.sources.length ? { citation: article.sources.map((s) => s.url) } : {}),
  };
}

/** FAQPage markup, used only on the dedicated FAQ page where every Q&A is visible. */
export function faqJsonLd(items: FaqItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
