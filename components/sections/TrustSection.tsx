import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { homeContent } from "@/data/pages";
import { siteConfig } from "@/config/site";

export function TrustSection() {
  const { trust } = homeContent;
  return (
    <Section tone="white" labelledBy="trust-title" className="trust">
      <div className="trust__grid">
        <SectionHeading id="trust-title" eyebrow={trust.eyebrow} title={trust.heading} intro={trust.intro}>
          <div className="trust__statement">
            <p>{siteConfig.roleStatement}</p>
            <p className="trust__credentials">
              {trust.credentialsNote} <Link href="/about-us">More about us</Link>
            </p>
          </div>
        </SectionHeading>
        <ul className="trust__points">
          {trust.points.map((p) => (
            <li key={p.title} className="trust__point">
              <span className="icon-badge">
                <Icon name={p.icon} />
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
