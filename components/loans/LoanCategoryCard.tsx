import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { LoanCategory } from "@/types/content";

/**
 * Loan category tile. `feature` shows use cases and eligibility; `compact`
 * is a single-line row. The whole card is clickable via the heading link
 * (stretched link pattern), keeping a single, descriptive link per card.
 */
export function LoanCategoryCard({ loan, variant = "feature", headingLevel = 3 }: { loan: LoanCategory; variant?: "feature" | "compact" | "detailed"; headingLevel?: 2 | 3 }) {
  const href = `/loans/${loan.slug}`;
  const Heading = `h${headingLevel}` as "h2" | "h3";
  if (variant === "compact") {
    return (
      <article className="loan-row">
        <span className="icon-badge icon-badge--sm">
          <Icon name={loan.icon} size={20} />
        </span>
        <div className="loan-row__body">
          <Heading className="loan-row__title">
            <Link href={href} className="stretched-link">
              {loan.name}
            </Link>
          </Heading>
          <p>{loan.summary.split(". ")[0]}.</p>
        </div>
        <ArrowRight className="loan-row__arrow" size={20} aria-hidden="true" />
      </article>
    );
  }

  return (
    <article className={`loan-card loan-card--${variant}${loan.audience === "business" ? " loan-card--business" : ""}${loan.illustration ? " loan-card--media" : ""}`}>
      {loan.illustration ? (
        <div className="loan-card__media">
          <Image src={loan.illustration} alt="" width={640} height={520} sizes="(min-width: 64rem) 380px, 90vw" className="loan-card__image" />
        </div>
      ) : null}
      <div className="loan-card__head">
        <span className="icon-badge">
          <Icon name={loan.icon} />
        </span>
        <p className="loan-card__audience">{loan.audience === "business" ? "For businesses" : "For individuals"}</p>
      </div>
      <Heading className="loan-card__title">
        <Link href={href} className="stretched-link">
          {loan.name}
        </Link>
      </Heading>
      <p className="loan-card__summary">{loan.summary}</p>
      {variant === "detailed" ? (
        <div className="loan-card__cols">
          <div>
            <p className="loan-card__label">Typical uses</p>
            <ul className="tick-list">
              {loan.useCases.map((u) => (
                <li key={u}>
                  <Check size={16} aria-hidden="true" />
                  {u}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="loan-card__label">Lenders usually consider</p>
            <ul className="tick-list">
              {loan.eligibilityHighlights.map((u) => (
                <li key={u}>
                  <Check size={16} aria-hidden="true" />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <ul className="loan-card__tags" aria-label="Typical uses">
          {loan.useCases.slice(0, 3).map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      )}
      <span className="loan-card__cta" aria-hidden="true">
        Read the full guide <ArrowRight size={16} />
      </span>
    </article>
  );
}
