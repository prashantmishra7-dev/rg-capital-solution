import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: loan options, explained clearly`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image, generated at build time from brand config. */
export default async function OpengraphImage() {
  const { colors } = siteConfig;
  const svg = await readFile(join(process.cwd(), "public/brand/rg-capital-logo-dark.svg"));
  const logo = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 80px 56px",
          background: colors.navy,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <img src={logo} alt="" width={452} height={200} style={{ marginLeft: -24 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, maxWidth: 960 }}>Find the right loan for your next move.</div>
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
