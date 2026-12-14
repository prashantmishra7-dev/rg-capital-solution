import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

/** Blocks all crawling unless NEXT_PUBLIC_ALLOW_INDEXING=true (production only). */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
