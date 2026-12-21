"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { FaqItem } from "@/types/content";

/**
 * Accessible accordion using native buttons (WAI-ARIA disclosure pattern).
 * With `linkable`, `#question-<id>` in the URL (used by site search) opens that answer.
 * Answers stay in the DOM (hidden when collapsed) so content is server-rendered and searchable.
 */
export function Accordion({ items, headingLevel = 3, linkable = false }: { items: FaqItem[]; headingLevel?: 2 | 3 | 4; linkable?: boolean }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const baseId = useId();
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";

  useEffect(() => {
    if (!linkable) return;
    const openFromHash = () => {
      const item = items.find((i) => window.location.hash === `#question-${i.id}`);
      if (item) setOpen((prev) => new Set(prev).add(item.id));
    };
    const frame = requestAnimationFrame(openFromHash);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [items, linkable]);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = open.has(item.id);
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div className="accordion__item" id={linkable ? `question-${item.id}` : undefined} key={item.id} data-open={isOpen || undefined}>
            <Heading className="accordion__heading">
              <button
                type="button"
                id={buttonId}
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span>{item.question}</span>
                <ChevronDown className="accordion__chevron" size={20} aria-hidden="true" />
              </button>
            </Heading>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion__panel" hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
