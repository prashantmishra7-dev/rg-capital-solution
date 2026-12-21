import { Info } from "lucide-react";
import { lenders, lendersConfirmed, lendersContent } from "@/data/lenders";
import { LenderMarquee } from "./LenderMarquee";

/** Homepage strip of banks and NBFCs. See `data/lenders.ts` before going live. */
export function LenderStrip() {
  if (!lenders.length) return null;
  const c = lendersContent;
  return (
    <section className="section section--subtle lenders" aria-labelledby="lenders-title">
      <div className="container">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id="lenders-title">{c.heading}</h2>
          <p className="section-heading__intro">{c.intro}</p>
        </div>
      </div>
      <LenderMarquee lenders={lenders} />
      {!lendersConfirmed ? (
        <div className="container">
          <p className="lenders__note">
            <Info size={16} aria-hidden="true" />
            {c.trademarkNotice}
          </p>
        </div>
      ) : null}
    </section>
  );
}
