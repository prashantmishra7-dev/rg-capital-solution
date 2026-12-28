import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { EmiCalculator } from "@/components/calculator/EmiCalculator";
import { LoanCategoryCard } from "@/components/loans/LoanCategoryCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { LenderStrip } from "@/components/sections/LenderStrip";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { QuickPicker } from "@/components/sections/QuickPicker";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { ArrowLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { faqsById } from "@/data/faqs";
import { heroSlides, homeContent, marketplaceSteps } from "@/data/pages";
import { blogRepository } from "@/lib/content/blog";
import { loanRepository } from "@/lib/content/loans";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: `${siteConfig.name}: Loan Options Explained Clearly`,
    description:
      "Explore personal, business, home and other loan options in India. Understand eligibility, documents and EMIs. We are a marketplace, not a lender.",
    path: "/",
    keywords: ["loan marketplace India", "compare loan options", "loan eligibility", "EMI calculator"],
  }),
  title: { absolute: `${siteConfig.name}: Loan Options Explained Clearly` },
};

export default async function HomePage() {
  const [loans, articles] = await Promise.all([loanRepository.listCategories(), blogRepository.list()]);
  const featured = loans.filter((l) => l.featured);
  const others = loans.filter((l) => !l.featured);
  const [leadArticle, ...moreArticles] = articles;
  const c = homeContent;

  return (
    <>
      <HeroCarousel slides={heroSlides} title={`${siteConfig.name}: find the right loan for your next move`} />
      <QuickPicker loans={loans} />
      <TrustSection />
      <LenderStrip />

      <Section labelledBy="categories-title">
        <SectionHeading id="categories-title" eyebrow={c.categories.eyebrow} title={c.categories.heading} intro={c.categories.intro} />
        <div className="loan-showcase">
          {featured.map((loan) => (
            <LoanCategoryCard key={loan.slug} loan={loan} variant="feature" />
          ))}
          {others.length ? (
            <div className="loan-showcase__more">
              <p className="loan-showcase__label">More categories</p>
              <div className="loan-showcase__rows">
                {others.map((loan) => (
                  <LoanCategoryCard key={loan.slug} loan={loan} variant="compact" />
                ))}
              </div>
              <ArrowLink href="/loans">Compare all loan categories</ArrowLink>
            </div>
          ) : null}
        </div>
      </Section>

      <Section tone="white" labelledBy="how-title">
        <SectionHeading id="how-title" eyebrow={c.howItWorks.eyebrow} title={c.howItWorks.heading} intro={c.howItWorks.intro} />
        <ProcessSteps steps={marketplaceSteps} />
        <div className="section-footer">
          <ArrowLink href="/how-it-works">Read how the marketplace works</ArrowLink>
        </div>
      </Section>

      <Section tone="navy" labelledBy="emi-title" className="emi-preview">
        <div className="emi-preview__grid">
          <SectionHeading id="emi-title" eyebrow={c.emiPreview.eyebrow} title={c.emiPreview.heading} intro={c.emiPreview.intro}>
            <ArrowLink href="/emi-calculator" className="arrow-link--on-dark">
              Open the full calculator with yearly breakdown
            </ArrowLink>
          </SectionHeading>
          <div className="calc-panel">
            <EmiCalculator
              idPrefix="home"
              headingLevel={3}
              preset={{ principal: 500000, annualRate: 11, tenureMonths: 60, minPrincipal: 10000, maxPrincipal: 10000000, maxTenureMonths: 360 }}
            />
          </div>
        </div>
      </Section>

      <Section labelledBy="why-title">
        <div className="why">
          <SectionHeading id="why-title" eyebrow={c.whyUs.eyebrow} title={c.whyUs.heading} />
          <ul className="why__list">
            {c.whyUs.points.map((p) => (
              <li key={p.title} className="why__item">
                <Icon name={p.icon} className="why__icon" />
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {leadArticle ? (
        <Section tone="white" labelledBy="resources-title">
          <div className="section-head-row">
            <SectionHeading id="resources-title" eyebrow={c.resources.eyebrow} title={c.resources.heading} />
            <ArrowLink href="/blog">View all resources</ArrowLink>
          </div>
          <div className="resources">
            <ArticleCard article={leadArticle} variant="feature" />
            <div className="resources__list">
              {moreArticles.slice(0, 3).map((a) => (
                <ArticleCard key={a.slug} article={a} variant="compact" />
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      <TestimonialsSection />

      <FaqSection eyebrow={c.faq.eyebrow} title={c.faq.heading} items={faqsById(c.faq.ids)} />

      <CtaBanner
        heading={c.finalCta.heading}
        description={c.finalCta.description}
        primaryCta={c.finalCta.primaryCta}
        secondaryCta={c.finalCta.secondaryCta}
      />
    </>
  );
}
