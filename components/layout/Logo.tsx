import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * RG Capital Solution logo: an "RG" monogram on a rounded navy tile with a
 * rising teal step line (steady, step-by-step growth), followed by the
 * wordmark. The same mark is used for the favicon (`app/icon.svg`) and the
 * social image (`app/opengraph-image.tsx`); keep the three in sync.
 */
export function LogoMark({ className = "logo__mark", size = 32 }: { className?: string; size?: number }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="7" fill="currentColor" className="logo__tile" />
      <path
        d="M7.2 21.2V7.8h4.3a3.35 3.35 0 0 1 0 6.7H7.2M11.2 14.5l3.6 6.7"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.9 10.1A5 5 0 1 0 26.4 15.8V13.9H22.6"
        fill="none"
        stroke="#2dd4bf"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7.2 25.6h9.6l2.4-1.9h7.2" fill="none" stroke="#2dd4bf" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className={onDark ? "logo logo--on-dark" : "logo"} aria-label={`${siteConfig.name}, home`}>
      <LogoMark />
      <span className="logo__text">
        <span className="logo__primary">{siteConfig.wordmark.primary}</span>
        <span className="logo__secondary">{siteConfig.wordmark.secondary}</span>
      </span>
    </Link>
  );
}
