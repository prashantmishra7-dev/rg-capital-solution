import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { Notice } from "@/components/ui/Notice";
import { Section, SectionHeading } from "@/components/ui/Section";
import { eligibilityContent } from "@/data/eligibility";
import { faqsById } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Loan Eligibility: What Lenders Usually Consider",
  description:
    "Understand common loan eligibility factors in India: income, credit history, existing obligations, loan amount and tenure, and documents. Criteria vary by lender.",
  path: "/eligibility",
  keywords: ["personal loan eligibility", "loan eligibility criteria India", "home loan eligibility"],
});

export default function EligibilityPage() {
  const c = eligibilityContent;
  return (
    <>
      <PageBanner banner={c.banner} breadcrumbs={<Breadcrumbs items={[{ name: "Eligibility", href: "/eligibility" }]} />} />

      <Section tone="white" labelledBy="summary-title" narrow>
        <h2 id="summary-title">Loan eligibility in brief</h2>
        <p className="answer-box">{c.summary}</p>
        <nav aria-label="Eligibility factors" className="chip-nav">
          <ul>
            {c.factors.map((f) => (
              <li key={f.id}>
                <a href={`#${f.id}`}>{f.title}</a>
              </li>
            ))}
            <li><a href="#by-category">Differences by category</a></li>
          </ul>
        </nav>
      </Section>

      <Section labelledBy="factors-title">
        <SectionHeading id="factors-title" eyebrow="The factors" title="Five things lenders usually look at" />
        <div className="factors">
          {c.factors.map((f, i) => (
            <article key={f.id} id={f.id} className="factor" aria-labelledby={`${f.id}-title`}>
              <div className="factor__head">
                <span className="factor__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="icon-badge"><Icon name={f.icon} /></span>
              </div>
              <h3 id={`${f.id}-title`}>{f.title}</h3>
              <p className="factor__answer">{f.answer}</p>
              <ul className="tick-list">
                {f.detail.map((d) => (
                  <li key={d}><Check size={16} aria-hidden="true" />{d}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white" labelledBy="by-category">
        <SectionHeading id="by-category" eyebrow="Comparison" title="How eligibility differs by loan category" />
        <div className="table-wrap" tabIndex={0} role="region" aria-label={c.comparison.caption}>
          <table className="data-table">
            <caption className="visually-hidden">{c.comparison.caption}</caption>
            <thead>
              <tr>{c.comparison.headers.map((h) => <th scope="col" key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {c.comparison.rows.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {cells.map((cell) => <td key={cell}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Notice title="Criteria vary by lender">{c.disclaimer}</Notice>
      </Section>

      <FaqSection title="Eligibility questions" items={faqsById(["eligibility-factors", "eligibility-guarantee", "credit-score"])} />

      <CtaBanner
        heading="Check what a loan could cost"
        description="Estimate your EMI before you enquire, so you know what fits your budget."
        primaryCta={{ label: "Open EMI Calculator", href: "/emi-calculator" }}
        secondaryCta={{ label: "Explore Loan Options", href: "/loans" }}
      />
    </>
  );
}
