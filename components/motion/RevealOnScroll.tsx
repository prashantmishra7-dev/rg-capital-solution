"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Elements that fade and rise into view as the visitor scrolls. Anything
 * with `data-reveal` is included too. Children of a `data-reveal-group`
 * element are revealed with a short stagger.
 */
const SELECTOR = [
  ".section-heading",
  ".loan-card",
  ".loan-row",
  ".steps__item",
  ".why__item",
  ".trust__point",
  ".article-card",
  ".calc-panel",
  ".cta-band__inner",
  ".accordion",
  ".factor",
  ".doc-group",
  ".answer-box",
  ".callout",
  ".takeaways",
  ".related",
  ".table-wrap",
  ".values > *",
  ".roles > *",
  ".feature-grid > *",
  "[data-reveal]",
  "[data-reveal-group] > *",
].join(",");

const MAX_STAGGER = 5;
const STAGGER_MS = 80;

/**
 * Only runs when the inline script in the root layout has added `motion-ok`
 * to <html> (IntersectionObserver available, no reduced-motion preference).
 * Elements already on screen are left alone, so nothing visible ever blinks
 * out, and content stays fully visible without JavaScript.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion-ok")) return;
    const fold = window.innerHeight * 0.92;
    const pending = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter((el) => {
      if (el.dataset.revealState || el.closest(".hero-carousel")) return false;
      el.dataset.revealState = "seen";
      return el.getBoundingClientRect().top > fold;
    });
    if (!pending.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty("--reveal-delay", `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`);
            el.classList.add("is-revealed");
            observer.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    pending.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      // Hand unrevealed elements back so a re-run (or no run) leaves them visible.
      pending.forEach((el) => {
        if (el.classList.contains("is-revealed")) return;
        el.classList.remove("reveal");
        delete el.dataset.revealState;
      });
    };
  }, [pathname]);

  return null;
}
