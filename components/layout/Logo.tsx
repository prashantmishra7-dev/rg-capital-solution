import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * RG Capital Solution logo: the owner's RG monogram (handshake in the R,
 * rising swoosh and growth bars), traced from the owner's artwork and recoloured
 * to the site palette. The mark files live in `public/brand/`; the text beside
 * it reads "Capital Solution" from `siteConfig.wordmark` (the mark already
 * shows "RG"), with `siteConfig.tagline` below, as in the owner's artwork. See docs/HANDOVER.md, "Logo".
 */
const MARK_WIDTH = 636;
const MARK_HEIGHT = 412;

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" translate="no" className={onDark ? "logo logo--on-dark notranslate" : "logo notranslate"} aria-label={`${siteConfig.name}: ${siteConfig.tagline}, home`}>
      <Image
        className="logo__mark"
        src={onDark ? "/brand/rg-capital-mark-dark.svg" : "/brand/rg-capital-mark.svg"}
        alt=""
        width={MARK_WIDTH}
        height={MARK_HEIGHT}
        unoptimized
        priority={!onDark}
      />
      <span className="logo__text">
        <span className="logo__primary">{siteConfig.wordmark.primary}</span>
        <span className="logo__secondary">{siteConfig.wordmark.secondary}</span>
      </span>
      <span className="logo__tagline">{siteConfig.tagline}</span>
    </Link>
  );
}
