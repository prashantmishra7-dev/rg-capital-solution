import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { LoanCategoryCard } from "@/components/loans/LoanCategoryCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { blogRepository } from "@/lib/content/blog";
import { loanRepository } from "@/lib/content/loans";
import { formatDate } from "@/lib/format";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await blogRepository.list()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await blogRepository.get(slug);
  if (!article) return {};
  const base = buildMetadata({ ...article.seo, ogImage: article.seo.ogImage });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: article.publishedOn, modifiedTime: article.updatedOn },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = await blogRepository.get(slug);
  if (!article) notFound();

  const [related, loans] = await Promise.all([
    blogRepository.related(slug, 2),
    Promise.all(article.relatedLoanSlugs.map((s) => loanRepository.getCategory(s))),
  ]);
  const relatedLoans = loans.filter((l) => l !== undefined);
  const headings = article.body.filter((b): b is Extract<typeof b, { type: "heading" }> => b.type === "heading");

  return (
    <>
      <article aria-labelledby="article-title">
        <header className="article-hero">
          <div className="container container--article">
            <Breadcrumbs
              items={[
                { name: "Resources", href: "/blog" },
                { name: article.title, href: `/blog/${slug}` },
              ]}
            />
            <p className="eyebrow">{article.category}</p>
            <h1 id="article-title">{article.title}</h1>
            <p className="article-hero__excerpt">{article.excerpt}</p>
            <dl className="article-meta">
              <div><dt>Written by</dt><dd>{article.author.name}</dd></div>
              {article.reviewer && !article.reviewer.isPlaceholder ? (
                <div><dt>Reviewed by</dt><dd>{article.reviewer.name}, {article.reviewer.role}</dd></div>
              ) : null}
              <div><dt>Published</dt><dd><time dateTime={article.publishedOn}>{formatDate(article.publishedOn)}</time></dd></div>
              <div><dt>Updated</dt><dd><time dateTime={article.updatedOn}>{formatDate(article.updatedOn)}</time></dd></div>
              <div><dt>Reading time</dt><dd>{article.readingMinutes} minutes</dd></div>
            </dl>
          </div>
        </header>

        <div className="container container--article">
          <div className="article-image">
            <Image src={article.image.src} alt={article.image.alt} width={article.image.width} height={article.image.height} priority sizes="(min-width: 52rem) 760px, 100vw" />
          </div>

          <section className="takeaways" aria-labelledby="takeaways-title">
            <h2 id="takeaways-title">Key takeaways</h2>
            <ul>
              {article.keyTakeaways.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>

          {headings.length > 2 ? (
            <nav className="toc toc--inline" aria-label="Table of contents">
              <p className="toc__title">In this article</p>
              <ol>
                {headings.map((h) => (
                  <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>
                ))}
              </ol>
            </nav>
          ) : null}

          <ArticleBody blocks={article.body} />

          {article.faqs.length ? (
            <section className="article-section" aria-labelledby="article-faq-title">
              <h2 id="article-faq-title">Frequently asked questions</h2>
              <Accordion items={article.faqs} />
            </section>
          ) : null}

          {article.sources.length ? (
            <section className="article-section sources" aria-labelledby="sources-title">
              <h2 id="sources-title">Sources and further reading</h2>
              <ul>
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.title}
                      <ExternalLink size={14} aria-hidden="true" />
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                    <span className="sources__publisher">{s.publisher}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <p className="fine-print">
            This article is general information, not financial advice. Lenders set their own eligibility criteria, rates and terms.
          </p>
        </div>
      </article>

      {relatedLoans.length || related.length ? (
        <section className="section section--white" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title" className="related__title">Related loans and guides</h2>
            <div className="related">
              {relatedLoans.map((l) => <LoanCategoryCard key={l.slug} loan={l} variant="compact" />)}
              {related.map((a) => <ArticleCard key={a.slug} article={a} variant="compact" />)}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        heading="Put this into practice"
        description="Estimate your EMI or explore the loan categories we can help with."
        primaryCta={{ label: "Open EMI Calculator", href: "/emi-calculator" }}
        secondaryCta={{ label: "Explore Loan Options", href: "/loans" }}
      />
      <JsonLd data={articleJsonLd(article)} />
    </>
  );
}
