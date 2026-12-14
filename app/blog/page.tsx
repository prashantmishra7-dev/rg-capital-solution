import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { blogRepository } from "@/lib/content/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Resources: Guides to EMI, Eligibility and Loan Documents",
  description:
    "Plain-language guides on EMI planning, loan eligibility, credit reports, loan documents and responsible borrowing in India.",
  path: "/blog",
  keywords: ["loan guides", "EMI planning", "credit score guide"],
});

export default async function BlogIndexPage() {
  const articles = await blogRepository.list();
  const [lead, ...rest] = articles;
  return (
    <>
      <section className="page-banner page-banner--light page-banner--compact" aria-labelledby="page-title">
        <div className="container">
          <Breadcrumbs items={[{ name: "Resources", href: "/blog" }]} />
          <p className="eyebrow">Resources</p>
          <h1 id="page-title">Guides to help you borrow with confidence</h1>
          <p className="page-banner__lead">
            Practical explanations of EMIs, eligibility, documents and responsible borrowing, with links to official sources.
          </p>
        </div>
      </section>
      <Section tone="white" labelledBy="articles-title">
        <h2 id="articles-title" className="visually-hidden">All articles</h2>
        {lead ? <ArticleCard article={lead} variant="feature" /> : <p>No articles have been published yet.</p>}
        {rest.length ? (
          <div className="article-grid">
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        ) : null}
      </Section>
    </>
  );
}
