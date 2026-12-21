import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageBanner } from "@/components/sections/PageBanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Notice";
import { Section, SectionHeading } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/data/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us: A Clear Loan Marketplace",
  description:
    "Our mission, values and business model as a loan marketplace and DSA. We are not a bank or NBFC; lenders decide approval and terms.",
  path: "/about-us",
});

export default function AboutPage() {
  const c = aboutContent;
  return (
    <>
      <PageBanner banner={c.banner} breadcrumbs={<Breadcrumbs onDark items={[{ name: "About Us", href: "/about-us" }]} />} />

      <Section tone="white" labelledBy="mission-title">
        <div className="mission">
          <div>
            <p className="eyebrow">Mission</p>
            <h2 id="mission-title" className="mission__statement">{c.mission}</h2>
          </div>
          <div className="mission__vision">
            <p className="eyebrow">Vision</p>
            <p>{c.vision}</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="values-title">
        <SectionHeading id="values-title" eyebrow="Values" title="What guides our work" />
        <ul className="values">
          {c.values.map((v) => (
            <li key={v.title}>
              <span className="icon-badge"><Icon name={v.icon} /></span>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="model-title">
        <div className="split">
          <SectionHeading id="model-title" eyebrow="Business model" title="How we operate" intro={siteConfig.roleStatement} />
          <div className="stack">
            <p>{c.businessModel}</p>
            <h3>Our service philosophy</h3>
            <ul className="numbered-list">
              {c.philosophy.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="company-title">
        <SectionHeading
          id="company-title"
          eyebrow="Company details"
          title="Verified company information"
          intro="We publish company details, credentials and lending partners only after they are verified."
        />
        <dl className="facts">
          <div><dt>Legal entity name</dt><dd>{siteConfig.legalEntityName ?? <Placeholder />}</dd></div>
          {siteConfig.registrations.map((r) => (
            <div key={r.label}><dt>{r.label}</dt><dd>{r.value ?? <Placeholder />}</dd></div>
          ))}
          <div><dt>Registered office</dt><dd>{siteConfig.contact.address ?? <Placeholder />}</dd></div>
          {/* Hidden until partnerships are signed. List only lenders with a written agreement.
          <div><dt>Lending partners</dt><dd><Placeholder label="All Government Banks, All Private Banks and NBFC's" /></dd></div> */}
          <div><dt>Leadership team</dt><dd><Placeholder label="Rahul Ghosh" /></dd></div>
        </dl>
      </Section>

      <CtaBanner
        heading="See the loan categories we can help with"
        description="Clear guides to typical uses, eligibility considerations and documents for each category."
        primaryCta={{ label: "Explore Loan Options", href: "/loans" }}
        secondaryCta={{ label: "Contact Us", href: "/contact-us" }}
      />
    </>
  );
}
