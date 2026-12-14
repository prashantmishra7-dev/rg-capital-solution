"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import type { Lender } from "@/types/content";

function initials(wordmark: string) {
  const [first = "", second] = wordmark.replace(/&/g, " ").split(/\s+/).filter(Boolean);
  return (second ? first.charAt(0) + second.charAt(0) : first.slice(0, 2)).toUpperCase();
}

function LenderItem({ lender }: { lender: Lender }) {
  return (
    <li className={`lender-chip lender-chip--${lender.kind}`}>
      {lender.logo ? (
        // Plain <img>: logos are small, static brand assets supplied by the lender.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={lender.logo} alt={lender.name} className="lender-chip__logo" loading="lazy" />
      ) : (
        <>
          <span className="lender-chip__mark" aria-hidden="true">
            {initials(lender.wordmark)}
          </span>
          <span className="lender-chip__name">
            <span aria-hidden="true">{lender.wordmark}</span>
            <span className="visually-hidden">{lender.name}</span>
          </span>
        </>
      )}
    </li>
  );
}

function Row({ lenders, direction, label }: { lenders: Lender[]; direction: "left" | "right"; label: string }) {
  return (
    <div className={`lender-row lender-row--${direction}`}>
      <div className="lender-row__track">
        <ul className="lender-row__list" aria-label={label}>
          {lenders.map((l) => (
            <LenderItem key={l.name} lender={l} />
          ))}
        </ul>
        {/* Second copy makes the loop seamless. Hidden from assistive technology and removed under reduced motion. */}
        <ul className="lender-row__list lender-row__list--clone" aria-hidden="true">
          {lenders.map((l) => (
            <LenderItem key={l.name} lender={l} />
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Two rows of lender wordmarks or logos scrolling in opposite directions.
 * Pauses on hover, on keyboard focus inside the section, and with the pause
 * button (WCAG 2.2.2). Under prefers-reduced-motion the rows are static.
 */
export function LenderMarquee({ lenders }: { lenders: Lender[] }) {
  const [paused, setPaused] = useState(false);
  const half = Math.ceil(lenders.length / 2);
  const firstRow = lenders.slice(0, half);
  const secondRow = lenders.slice(half);

  return (
    <div className="lender-marquee" data-paused={paused || undefined}>
      <button type="button" className="lender-marquee__toggle" onClick={() => setPaused((p) => !p)}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        <span>{paused ? "Play" : "Pause"}</span>
        <span className="visually-hidden"> scrolling lender names</span>
      </button>
      <Row lenders={firstRow} direction="left" label="Lenders, part 1" />
      {secondRow.length ? <Row lenders={secondRow} direction="right" label="Lenders, part 2" /> : null}
    </div>
  );
}
