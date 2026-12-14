import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, FileText } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { EmiCalculator } from "@/components/calculator/EmiCalculator";
import { LoanCategoryCard } from "@/components/loans/LoanCategoryCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageBanner } from "@/components/sections/PageBanner";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { blogRepository } from "@/lib/content/blog";
import { loanRepository } from "@/lib/content/loans";
import { formatDate } from "@/lib/format";
import { buildMetadata, loanServiceJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await loanRepository.listSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/loans/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const detail = await loanRepository.getDetail(slug);
  return detail ? buildMetadata(detail.seo) : {};
}

const toc = [
  { id: "overview", label: "Overview" },
  { id: "uses", label: "Typical uses" },
  { id: "eligibility", label: "Eligibility" },
  { id: "documents", label: "Documents" },
  { id: "process", label: "Process" },
  { id: "rates", label: "Rates and fees" },
  { id: "calculator", label: "EMI estimate" },
  { id: "faqs", label: "FAQs" },
];

export default async function LoanDetailPage({ params }: PageProps<"/loans/[slug]">) {
  const { slug } = await params;
  const [category, detail] = await Promise.all([loanRepository.getCategory(slug), loanRepository.getDetail(slug)]);
  if (!category || !detail) notFound();

  const [related, articles] = await Promise.all([
    Promise.all(detail.relatedSlugs.map((s) => loanRepository.getCategory(s))),
    blogRepository.bySlugs(detail.relatedArticleSlugs),
  ]);
  const relatedLoans = related.filter((r) => r !== undefined);
  const phrase = category.phrase ?? `a ${category.name.toLowerCase()}`;
  const sections = detail.calculator ? toc : toc.filter((t) => t.id !== "calculator");
  const verifiedRates = [...detail.rates, ...detail.fees].filter((f) => f.verified && f.value);

  return (
    <>
      <PageBanner
        banner={detail.banner}
        breadcrumbs={
          <Breadcrumbs
            onDark={detail.banner.theme === "navy" || detail.banner.theme === "teal"}
            items={[
              { name: "Loans", href: "/loans" },
              { name: category.name, href: `/loans/${slug}` },
            ]}
          />
        }
      />

      <div className="container detail-layout">
        <aside className="detail-aside" aria-label="Page contents and enquiry">
          <nav aria-label="On this page" className="toc">
            <p className="toc__title">On this page</p>
            <ol>
              {sections.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="aside-cta">
            <p className="aside-cta__title">Talk to us about {phrase}</p>
            <p>An enquiry is not an application and carries no obligation.</p>
            <ButtonLink href={`/contact-us?loan=${slug}`}>Make an enquiry</ButtonLink>
          </div>
        </aside>

        <div className="detail-main prose-sections">
          <section id="overview" aria-labelledby="overview-title" className="detail-section">
            <h2 id="overview-title">{detail.definition.term}</h2>
            <p className="answer-box">{detail.definition.meaning}</p>
            {detail.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="reviewed">
              Content reviewed on <time dateTime={detail.reviewedOn}>{formatDate(detail.reviewedOn)}</time>
            </p>
          </section>

          <section id="uses" aria-labelledby="uses-title" className="detail-section">
            <h2 id="uses-title">Typical uses</h2>
            <ul className="feature-grid">
              {detail.useCases.map((u) => (
                <li key={u.title}>
                  <h3>{u.title}</h3>
                  <p>{u.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="eligibility" aria-labelledby="eligibility-title" className="detail-section">
            <h2 id="eligibility-title">General eligibility considerations</h2>
            <p>These are the factors lenders commonly assess. Each lender sets its own criteria and makes the final decision.</p>
            <dl className="definition-list">
              {detail.eligibility.map((e) => (
                <div key={e.title}>
                  <dt>{e.title}</dt>
                  <dd>{e.description}</dd>
                </div>
              ))}
            </dl>
            <Link href="/eligibility">Read the full eligibility guide</Link>
          </section>

          <section id="documents" aria-labelledby="documents-title" className="detail-section">
            <h2 id="documents-title">Documents lenders commonly request</h2>
            <div className="doc-groups">
              {detail.documents.map((g) => (
                <div key={g.title} className="doc-group">
                  <h3>
                    <FileText size={18} aria-hidden="true" />
                    {g.title}
                  </h3>
                  <ul className="tick-list">
                    {g.items.map((i) => (
                      <li key={i}>
                        <Check size={16} aria-hidden="true" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="muted">The exact list varies by lender. Please do not send documents through our enquiry form.</p>
          </section>

          <section id="process" aria-labelledby="process-title" className="detail-section">
            <h2 id="process-title">How the enquiry process works</h2>
            <ProcessSteps steps={detail.process} variant="vertical" />
          </section>

          <section id="rates" aria-labelledby="rates-title" className="detail-section">
            <h2 id="rates-title">Interest rates and fees</h2>
            {verifiedRates.length ? (
              <dl className="definition-list">
                {verifiedRates.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>
                      {f.value}
                      {f.source ? <span className="muted"> (Source: {f.source})</span> : null}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <Notice title="Set by the lender">{detail.disclaimer}</Notice>
          </section>

          {detail.calculator ? (
            <section id="calculator" aria-labelledby="calculator-title" className="detail-section">
              <h2 id="calculator-title">Estimate your EMI</h2>
              <p>Try different amounts and tenures. The starting values are illustrative only.</p>
              <div className="calc-panel">
                <EmiCalculator preset={detail.calculator} headingLevel={3} idPrefix={slug} />
              </div>
            </section>
          ) : null}

          <section id="faqs" aria-labelledby="faqs-title" className="detail-section">
            <h2 id="faqs-title">{category.name} FAQs</h2>
            <Accordion items={detail.faqs} />
          </section>

          <aside className="detail-section" aria-label="Disclaimer">
            <p className="fine-print">
              This page provides general information on {category.name} and is not an offer of credit. We are a loan
              marketplace, not a lender. Eligibility, approval, interest rates, fees and terms are decided solely by the lending institution.{" "}
              <Link href="/disclaimer">Read our disclaimer</Link>.
            </p>
          </aside>
        </div>
      </div>

      {relatedLoans.length || articles.length ? (
        <section className="section section--white" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title" className="related__title">Related categories and guides</h2>
            <div className="related">
              {relatedLoans.map((l) => (
                <LoanCategoryCard key={l.slug} loan={l} variant="compact" />
              ))}
              {articles.map((a) => (
                <ArticleCard key={a.slug} article={a} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        heading={`Ready to discuss ${phrase}?`}
        description="Share your requirement and we will explain the options and the next steps with a relevant lending partner."
        primaryCta={{ label: "Make an enquiry", href: `/contact-us?loan=${slug}` }}
        secondaryCta={{ label: "Explore other loans", href: "/loans" }}
      />

      <JsonLd data={loanServiceJsonLd(category, detail.seo.path)} />
    </>
  );
}
