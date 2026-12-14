import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="nf-title">
      <div className="container container--narrow">
        <p className="eyebrow">Error 404</p>
        <h1 id="nf-title">We could not find that page</h1>
        <p className="page-banner__lead">
          The page may have moved, or the address may be mistyped. These links may help you find what you need.
        </p>
        <div className="btn-row">
          <ButtonLink href="/" withArrow>Go to the homepage</ButtonLink>
          <ButtonLink href="/loans" variant="secondary">Explore loan categories</ButtonLink>
        </div>
        <ul className="not-found__links">
          <li><Link href="/emi-calculator">EMI calculator</Link></li>
          <li><Link href="/faq">Frequently asked questions</Link></li>
          <li><Link href="/contact-us">Contact us</Link></li>
        </ul>
      </div>
    </section>
  );
}
