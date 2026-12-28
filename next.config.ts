import type { NextConfig } from "next";
import { siteConfig } from "./config/site";

const isDev = process.env.NODE_ENV === "development";
const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
const enquiryOrigin = enquiryEndpoint?.startsWith("http") ? ` ${new URL(enquiryEndpoint).origin}` : "";

// Pages are statically rendered, so Next.js inline scripts cannot carry a nonce and need 'unsafe-inline'.
// Google Translate domains are needed only after a visitor picks another language (components/layout/LanguageBar.tsx).
// Add the provider's domains here if analytics or another embed is introduced.
const translate = "https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://www.gstatic.com";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${translate}`,
  `style-src 'self' 'unsafe-inline' ${translate}`,
  `img-src 'self' data: blob: ${translate} https://www.google.com`,
  "font-src 'self'",
  `connect-src 'self'${enquiryOrigin} ${translate}`,
  "frame-src https://maps.google.com https://www.google.com https://translate.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Replaces the "*" that Vercel adds to static pages.
  { key: "Access-Control-Allow-Origin", value: siteConfig.url },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Hides the development-only "N" badge, which covered the WhatsApp button. Errors still show.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: siteConfig.allowIndexing
          ? securityHeaders
          : [...securityHeaders, { key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
