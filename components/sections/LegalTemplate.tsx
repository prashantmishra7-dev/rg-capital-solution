import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Placeholder } from "@/components/ui/Notice";
import { siteConfig } from "@/config/site";
import { getLegalPage } from "@/data/legal";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export function legalMetadata(slug: string): Metadata {
  const page = getLegalPage(slug);
  return page ? buildMetadata(page.seo) : {};
}

/** Shared template for legal and trust pages. Content lives in `data/legal.ts`. */
export function LegalTemplate({ slug }: { slug: string }) {
  const page = getLegalPage(slug);
  if (!page) notFound();
  const officer = siteConfig.grievanceOfficer;
  // Hidden until the officer's name is filled in `config/site.ts`.
  const showOfficer = slug === "grievance-redressal" && officer.name !== null;

  return (
    <>
      <section className="page-banner page-banner--light page-banner--compact" aria-labelledby="page-title">
        <div className="container container--article">
          <Breadcrumbs items={[{ name: page.title, href: `/${page.slug}` }]} />
          <h1 id="page-title">{page.title}</h1>
          <p className="page-banner__lead">{page.intro}</p>
          <p className="reviewed">
            Last updated <time dateTime={page.lastUpdated}>{formatDate(page.lastUpdated)}</time>
          </p>
        </div>
      </section>
      <div className="section section--white">
        <div className="container container--article">
          {/* Still to do: have a qualified legal professional review these pages (see data/legal.ts).
          <Notice tone="caution" title="Template pending legal review">
            Text in square brackets must be completed, and the whole page reviewed by a qualified legal professional, before this website goes live.
          </Notice> */}
          <nav className="toc toc--inline" aria-label="Sections on this page">
            <p className="toc__title">On this page</p>
            <ol>
              {page.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`}>{s.heading}</a></li>
              ))}
              {showOfficer ? <li><a href="#grievance-officer">Contact our grievance officer</a></li> : null}
            </ol>
          </nav>
          <div className="prose">
            {page.sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.heading}</h2>
                {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                {s.list ? <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul> : null}
              </section>
            ))}
            {showOfficer ? (
              <section aria-labelledby="grievance-officer">
                <h2 id="grievance-officer">Contact our grievance officer</h2>
                <dl className="facts facts--compact">
                  <div><dt>Name</dt><dd>{officer.name ?? <Placeholder />}</dd></div>
                  <div><dt>Email</dt><dd>{officer.email ? <a href={`mailto:${officer.email}`}>{officer.email}</a> : <Placeholder />}</dd></div>
                  <div><dt>Phone</dt><dd>{officer.phone ?? <Placeholder />}</dd></div>
                  <div><dt>Address</dt><dd>{officer.address ?? <Placeholder />}</dd></div>
                </dl>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
