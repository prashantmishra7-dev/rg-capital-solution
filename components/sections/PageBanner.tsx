import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import type { Banner } from "@/types/content";

/**
 * Configurable page banner: heading, description, CTAs, optional image,
 * image position and theme all come from a typed `Banner` object.
 */
export function PageBanner({ banner, breadcrumbs, children, titleId = "page-title" }: { banner: Banner; breadcrumbs?: ReactNode; children?: ReactNode; titleId?: string }) {
  const theme = banner.theme ?? "light";
  const onDark = theme === "navy" || theme === "teal";
  const hasImage = Boolean(banner.image);
  return (
    <section
      className={`page-banner page-banner--${theme}${hasImage ? " page-banner--with-image" : ""}${banner.imagePosition === "left" ? " page-banner--image-left" : ""}`}
      aria-labelledby={titleId}
    >
      <div className="container">
        {breadcrumbs}
        <div className="page-banner__grid">
          <div className="page-banner__copy">
            {banner.eyebrow ? <p className="eyebrow">{banner.eyebrow}</p> : null}
            <h1 id={titleId}>{banner.heading}</h1>
            <p className="page-banner__lead">{banner.description}</p>
            {banner.primaryCta || banner.secondaryCta ? (
              <div className="btn-row">
                {banner.primaryCta ? (
                  <ButtonLink href={banner.primaryCta.href} size="lg" variant={onDark ? "on-dark" : "primary"} withArrow>
                    {banner.primaryCta.label}
                  </ButtonLink>
                ) : null}
                {banner.secondaryCta ? (
                  <ButtonLink href={banner.secondaryCta.href} size="lg" variant={onDark ? "outline-on-dark" : "secondary"}>
                    {banner.secondaryCta.label}
                  </ButtonLink>
                ) : null}
              </div>
            ) : null}
            {children}
          </div>
          {banner.image ? (
            <div className="page-banner__visual">
              <Image
                src={banner.image.src}
                alt={banner.image.alt}
                width={banner.image.width}
                height={banner.image.height}
                priority
                sizes="(min-width: 64rem) 480px, 100vw"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
