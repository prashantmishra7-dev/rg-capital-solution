import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { CSSProperties, ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { LanguageBar } from "@/components/layout/LanguageBar";
import { Footer } from "@/components/layout/Footer";
import { QuickContact } from "@/components/layout/QuickContact";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { ScrollChrome } from "@/components/motion/ScrollChrome";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/sections.css";
import "./styles/motion.css";
import "./styles/custom.css";

const manrope = localFont({
  src: [
    { path: "./fonts/manrope-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/manrope-latin-ext-wght-normal.woff2", weight: "200 800", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name}: Loan Options Explained Clearly`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  formatDetection: { telephone: false },
  // Google Search Console ownership. Keep this and public/google30530b293ca040b5.html, or verification is lost.
  verification: { google: "uh4xXxf9SDGdWn3jPEI3THISCskw6VRFYTW6ZBDWGbc" },
  robots: siteConfig.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: siteConfig.colors.navy,
  width: "device-width",
  initialScale: 1,
};

const brandVars = {
  "--brand-navy": siteConfig.colors.navy,
  "--brand-blue": siteConfig.colors.blue,
  "--brand-teal": siteConfig.colors.teal,
  "--brand-teal-strong": siteConfig.colors.tealStrong,
  "--brand-background": siteConfig.colors.background,
  "--brand-surface": siteConfig.colors.surface,
  "--brand-text": siteConfig.colors.text,
  "--brand-text-muted": siteConfig.colors.textMuted,
  "--brand-border": siteConfig.colors.border,
  "--brand-subtle": siteConfig.colors.subtle,
} as CSSProperties;

/**
 * Enables scroll-reveal animation before first paint, only when the browser
 * supports it and the visitor has not asked for reduced motion. Without it
 * (or without JavaScript) all content is simply visible.
 */
const motionScript = `try{if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion-ok")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={manrope.variable} style={brandVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <LanguageBar />
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <QuickContact />
        <ScrollChrome />
        <RevealOnScroll />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
