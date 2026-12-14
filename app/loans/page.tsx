import type { Metadata } from "next";
import { LoanCategoryCard } from "@/components/loans/LoanCategoryCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageBanner } from "@/components/sections/PageBanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowLink } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { Section, SectionHeading } from "@/components/ui/Section";
import { eligibilityContent } from "@/data/eligibility";
import { loanRepository } from "@/lib/content/loans";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Loan Categories: Personal, Business, Home, Property, Car, Machinery and More",
  description:
    "Compare the loan categories we can help with. See typical uses, what lenders usually consider and the documents to prepare for personal, business, home, property, car, machinery, project and OD/CC financing.",
  path: "/loans",
  keywords: ["loan comparison", "types of loans India", "loan categories"],
});

export default async function LoansPage() {
  const loans = await loanRepository.listCategories();
  const individual = loans.filter((l) => l.audience === "individual");
  const business = loans.filter((l) => l.audience === "business");

  return (
    <>
      <PageBanner
        breadcrumbs={<Breadcrumbs items={[{ name: "Loans", href: "/loans" }]} />}
        banner={{
          eyebrow: "Loan categories",
          heading: "Explore loan options by what you need",
          description:
            "Each category explains typical uses, what lenders usually look at and the documents to prepare. Choose one to see the full guide, or contact us if you are unsure where to start.",
          primaryCta: { label: "Not sure? Contact us", href: "/contact-us" },
          secondaryCta: { label: "Check eligibility factors", href: "/eligibility" },
          theme: "light",
        }}
      />

      <Section labelledBy="individual-title">
        <SectionHeading id="individual-title" title="For individuals and families" intro="Loans for personal goals and property, assessed mainly on your income and credit history." />
        <div className="loan-grid">
          {individual.map((loan) => (
            <LoanCategoryCard key={loan.slug} loan={loan} variant="detailed" />
          ))}
        </div>
      </Section>

      {business.length ? (
        <Section tone="white" labelledBy="business-title">
          <div className="section-head-row">
            <SectionHeading
              id="business-title"
              title="For businesses"
              intro="Financing for proprietors, partnerships and companies, from premises and machinery to projects and working capital. Lenders look closely at business records, turnover and banking."
            />
            <ArrowLink href="/blog/loan-documents-checklist">Business documents checklist</ArrowLink>
          </div>
          <div className="loan-grid">
            {business.map((loan) => (
              <LoanCategoryCard key={loan.slug} loan={loan} variant="detailed" />
            ))}
          </div>
        </Section>
      ) : null}

      <Section labelledBy="compare-title">
        <SectionHeading id="compare-title" title="How the categories compare" intro="A quick view of what each category is secured by and what lenders usually focus on." />
        <div className="table-wrap" tabIndex={0} role="region" aria-label={eligibilityContent.comparison.caption}>
          <table className="data-table">
            <caption className="visually-hidden">{eligibilityContent.comparison.caption}</caption>
            <thead>
              <tr>
                {eligibilityContent.comparison.headers.map((h) => (
                  <th scope="col" key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {eligibilityContent.comparison.rows.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {cells.map((c) => (
                    <td key={c}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Notice>
          This is general guidance. Each lender applies its own criteria and decides approval, rates and terms. We list only
          the categories we are currently prepared to help with; more may be added as arrangements with lending partners are confirmed.
        </Notice>
      </Section>

      <CtaBanner
        heading="Need help choosing a category?"
        description="Tell us what the funds are for and we will explain the options and next steps."
        primaryCta={{ label: "Contact Us", href: "/contact-us" }}
        secondaryCta={{ label: "Use the EMI calculator", href: "/emi-calculator" }}
      />
    </>
  );
}
