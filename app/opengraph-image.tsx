import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: loan options, explained clearly`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image, generated at build time from brand config. */
export default function OpengraphImage() {
  const { colors } = siteConfig;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: colors.navy,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#1f4669" />
            <path d="M7.2 21.2V7.8h4.3a3.35 3.35 0 0 1 0 6.7H7.2M11.2 14.5l3.6 6.7" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M25.9 10.1A5 5 0 1 0 26.4 15.8V13.9H22.6" fill="none" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7.2 25.6h9.6l2.4-1.9h7.2" fill="none" stroke="#2dd4bf" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{siteConfig.wordmark.primary}</span>
          <span style={{ color: "#5eead4" }}>{siteConfig.wordmark.secondary}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.08, maxWidth: 960 }}>Find the right loan for your next move.</div>
          <div style={{ fontSize: 32, color: "#c3d0de", maxWidth: 980 }}>
            Explore loan options, understand eligibility and connect with relevant lending partners.
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#c3d0de" }}>A loan marketplace in India. Not a lender.</div>
      </div>
    ),
    size,
  );
}
