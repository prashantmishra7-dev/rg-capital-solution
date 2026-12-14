import { ButtonLink } from "@/components/ui/Button";
import type { Cta } from "@/types/content";

export function CtaBanner({
  id = "cta-title",
  heading,
  description,
  primaryCta,
  secondaryCta,
}: {
  id?: string;
  heading: string;
  description: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
}) {
  return (
    <section className="cta-band" aria-labelledby={id}>
      <div className="container">
        <div className="cta-band__inner">
          <div>
            <h2 id={id}>{heading}</h2>
            <p>{description}</p>
          </div>
          <div className="btn-row cta-band__actions">
            <ButtonLink href={primaryCta.href} size="lg" variant="on-dark" withArrow>
              {primaryCta.label}
            </ButtonLink>
            {secondaryCta ? (
              <ButtonLink href={secondaryCta.href} size="lg" variant="outline-on-dark">
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
