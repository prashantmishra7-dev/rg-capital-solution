import type { Metadata } from "next";
import Link from "next/link";
import { EmiCalculator } from "@/components/calculator/EmiCalculator";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Notice } from "@/components/ui/Notice";
import { Section } from "@/components/ui/Section";
import { faqsById } from "@/data/faqs";
import { buildMetadata, calculatorJsonLd } from "@/lib/seo";

const description =
  "Free EMI calculator in rupees. Enter the loan amount, interest rate and tenure in months or years to estimate your EMI, total interest and total repayment.";

export const metadata: Metadata = buildMetadata({
  title: "EMI Calculator for Loans in India",
  description,
  path: "/emi-calculator",
  keywords: ["EMI calculator", "loan EMI calculator India", "EMI calculation"],
});

export default function EmiCalculatorPage() {
  return (
    <>
      <section className="page-banner page-banner--light page-banner--compact" aria-labelledby="page-title">
        <div className="container">
          <Breadcrumbs items={[{ name: "EMI Calculator", href: "/emi-calculator" }]} />
          <p className="eyebrow">EMI Calculator</p>
          <h1 id="page-title">Estimate your monthly EMI</h1>
          <p className="page-banner__lead">
            Enter a loan amount, annual interest rate and tenure. Results update as you type.
          </p>
        </div>
      </section>

      <Section tone="white" labelledBy="calc-heading">
        <h2 id="calc-heading" className="visually-hidden">Calculator</h2>
        <div className="calc-panel calc-panel--page">
          <EmiCalculator
            idPrefix="page"
            showSchedule
            preset={{ principal: 500000, annualRate: 11, tenureMonths: 60, minPrincipal: 10000, maxPrincipal: 20000000, maxTenureMonths: 360 }}
          />
        </div>
        <Notice title="Important">
          This calculator gives an estimate using the standard reducing-balance formula. The starting values are illustrative and
          are not an offer. Actual interest rates, processing fees, repayment schedules and terms depend on the relevant lending
          institution and are confirmed in its Key Fact Statement and loan agreement.
        </Notice>
      </Section>

      <Section labelledBy="formula-title" narrow>
        <h2 id="formula-title">How the EMI is calculated</h2>
        <p>The calculator uses the reducing-balance formula that lenders commonly use for term loans:</p>
        <figure className="formula">
          <p className="formula__expr">EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1)</p>
          <figcaption>
            <dl className="definition-list definition-list--compact">
              <div><dt>P</dt><dd>Principal, the amount you borrow.</dd></div>
              <div><dt>r</dt><dd>Monthly interest rate: the annual rate divided by 12, then by 100.</dd></div>
              <div><dt>n</dt><dd>Number of monthly instalments.</dd></div>
            </dl>
          </figcaption>
        </figure>
        <p>
          When the interest rate is zero, the EMI is simply the principal divided by the number of instalments. Total repayment
          is the EMI multiplied by the number of instalments, and total interest is total repayment minus the principal. For a
          worked example, read <Link href="/blog/how-emi-is-calculated">how your EMI is calculated</Link>.
        </p>
      </Section>

      <FaqSection tone="white" title="EMI questions" items={faqsById(["emi-meaning", "emi-accuracy"])} />
      <JsonLd data={calculatorJsonLd("EMI Calculator", description, "/emi-calculator")} />
    </>
  );
}
