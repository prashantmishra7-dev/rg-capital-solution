import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { faqGroups, faqs } from "@/data/faqs";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions About Loans and Our Marketplace",
  description:
    "Answers about our loan marketplace, loan categories, eligibility, documents, EMI calculations and the enquiry process. Lender-specific terms always apply.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <section className="page-banner page-banner--light page-banner--compact" aria-labelledby="page-title">
        <div className="container">
          <Breadcrumbs items={[{ name: "FAQs", href: "/faq" }]} />
          <p className="eyebrow">FAQs</p>
          <h1 id="page-title">Frequently asked questions</h1>
          <p className="page-banner__lead">
            General answers to common questions. Where terms depend on the lender, we say so.
          </p>
        </div>
      </section>
      <Section tone="white" labelledBy="faq-topics-title">
        <div className="faq-layout">
          <nav className="toc faq-layout__nav" aria-labelledby="faq-topics-title">
            <h2 id="faq-topics-title" className="toc__title">Topics</h2>
            <ol>
              {faqGroups.map((g) => (
                <li key={g.id}><a href={`#faq-${g.id}`}>{g.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="faq-layout__groups">
            {faqGroups.map((g) => {
              const items = faqs.filter((f) => f.group === g.id);
              if (!items.length) return null;
              return (
                <section key={g.id} id={`faq-${g.id}`} aria-labelledby={`faq-${g.id}-title`} className="faq-group">
                  <h2 id={`faq-${g.id}-title`}>{g.title}</h2>
                  <p className="faq-group__intro">{g.intro}</p>
                  <Accordion items={items} />
                </section>
              );
            })}
          </div>
        </div>
      </Section>
      <CtaBanner
        heading="Still have a question?"
        description="Get in touch and we will answer it clearly, or point you to the right lender contact."
        primaryCta={{ label: "Contact Us", href: "/contact-us" }}
      />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
