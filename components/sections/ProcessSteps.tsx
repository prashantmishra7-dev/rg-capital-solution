import { Icon } from "@/components/ui/Icon";
import type { ProcessStep } from "@/types/content";

/** Numbered process. Renders as an ordered list so the sequence is conveyed to assistive tech. */
export function ProcessSteps({ steps, variant = "horizontal" }: { steps: ProcessStep[]; variant?: "horizontal" | "vertical" }) {
  return (
    <ol className={`steps steps--${variant}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="steps__item">
          <div className="steps__marker">
            <span className="steps__num">
              <span className="visually-hidden">Step </span>
              {i + 1}
            </span>
            {s.icon ? <Icon name={s.icon} size={20} className="steps__icon" /> : null}
          </div>
          <h3 className="steps__title">{s.title}</h3>
          <p className="steps__desc">{s.description}</p>
        </li>
      ))}
    </ol>
  );
}
