import { Info, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

/** Inline notice for disclaimers and important context. Not a live region. */
export function Notice({ title, children, tone = "info" }: { title?: string; children: ReactNode; tone?: "info" | "caution" }) {
  const IconCmp = tone === "caution" ? TriangleAlert : Info;
  return (
    <aside className={`notice notice--${tone}`} aria-label={title ?? (tone === "caution" ? "Important" : "Note")}>
      <IconCmp className="notice__icon" size={20} aria-hidden="true" />
      <div>
        {title ? <p className="notice__title">{title}</p> : null}
        <div className="notice__body">{children}</div>
      </div>
    </aside>
  );
}

/** Visible marker for business details that still need confirmation. */
export function Placeholder({ label = "To be confirmed" }: { label?: string }) {
  return <span className="placeholder-chip">{label}</span>;
}
