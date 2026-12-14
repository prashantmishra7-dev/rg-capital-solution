import type { Metadata } from "next";
import { Check, Landmark, Store } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Notice } from "@/components/ui/Notice";
import { Section, SectionHeading } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { faqsById } from "@/data/faqs";
import { howItWorksContent, marketplaceSteps } from "@/data/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "How It Works: From Loan Discovery to the Lender's Decision",
  description:
    "See how our loan marketplace works: what we do, what information you may need, how enquiries are handled, and which decisions rest with the lending institution.",
  path: "/how-it-works",
  keywords: ["how loan marketplace works", "DSA loan process", "loan enquiry process"],
});

export default function HowItWorksPage() {
  const c = howItWorksContent;
  return (
    <>
      <PageBanner banner={c.banner} breadcrumbs={<Breadcrumbs items={[{ name: "How It Works", href: "/how-it-works" }]} />} />

      <Section tone="white" labelledBy="journey-title">
        <SectionHeading
          id="journey-title"
          eyebrow="The journey"
          title="Four stages, with clear responsibilities"
          intro="An enquiry with us is not a loan application. You stay in control of whether to proceed at every stage."
        />
        <ProcessSteps steps={marketplaceSteps} />
      </Section>

      <Section labelledBy="roles-title">
        <SectionHeading id="roles-title" eyebrow="Who does what" title="What we do, and what the lender decides" intro={siteConfig.roleStatement} />
        <div className="roles">
          <div className="roles__col">
            <h3>
              <Store size={22} aria-hidden="true" /> {siteConfig.name}
            </h3>
            <ul className="tick-list">
              {c.roles.we.map((r) => (
                <li key={r}><Check size={16} aria-hidden="true" />{r}</li>
              ))}
            </ul>
          </div>
          <div className="roles__col roles__col--lender">
            <h3>
              <Landmark size={22} aria-hidden="true" /> The lending institution
            </h3>
            <ul className="tick-list">
              {c.roles.lender.map((r) => (
                <li key={r}><Check size={16} aria-hidden="true" />{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="info-title">
        <div className="split">
          <SectionHeading
            id="info-title"
            eyebrow="Before you enquire"
            title="Information that helps us respond"
            intro="You do not need documents to make an enquiry. These details help us understand your requirement."
          />
          <div>
            <ul className="numbered-list">
              {c.information.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <Notice tone="caution" title="Keep sensitive details private">
              Do not share bank account numbers, card details, passwords or one-time passwords with anyone claiming to represent us.
            </Notice>
          </div>
        </div>
      </Section>

      <Section labelledBy="handling-title">
        <SectionHeading id="handling-title" eyebrow="After you enquire" title="How we handle your enquiry" />
        <ProcessSteps steps={c.enquiryHandling} />
        <Notice>
          Online enquiry submission will be enabled once our enquiry system is live. Until then, the contact page explains how to
          reach us. Final eligibility, approval, interest rates and terms always depend on the relevant lender.
        </Notice>
      </Section>

      <FaqSection tone="white" title="Questions about the process" items={faqsById(["who-decides", "all-lenders", "fees-to-us", "enquiry-next"])} />

      <CtaBanner
        heading="Start by exploring the loan categories"
        description="Each category guide explains typical uses, eligibility considerations and the documents to prepare."
        primaryCta={{ label: "Explore Loan Options", href: "/loans" }}
        secondaryCta={{ label: "Contact Us", href: "/contact-us" }}
      />
    </>
  );
}
