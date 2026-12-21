import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

/** Blocks all crawling unless `siteConfig.allowIndexing` is on (live production deployment only). */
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
