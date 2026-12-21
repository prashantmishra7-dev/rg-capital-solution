import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerColumns } from "@/data/navigation";
import { loanRepository } from "@/lib/content/loans";
import { Placeholder } from "@/components/ui/Notice";
import { Logo } from "./Logo";

function ContactValue({ value, href }: { value: string | null; href?: string }) {
  if (!value) return <Placeholder />;
  return href ? <a href={href}>{value}</a> : <>{value}</>;
}

export async function Footer() {
  const loans = await loanRepository.listCategories();
  const columns = footerColumns.map((col) =>
    col.title === "Loans"
      ? { ...col, links: [...loans.map((l) => ({ label: l.name, href: `/loans/${l.slug}` })), { label: "All loan categories", href: "/loans" }] }
      : col,
  );
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo onDark />
            <p className="site-footer__tagline">{siteConfig.tagline}</p>
            <p className="site-footer__role">{siteConfig.roleStatement}</p>
          </div>
          <nav aria-label="Footer" className="site-footer__nav">
            {columns.map((col) => (
              <div key={col.title} className="site-footer__col">
                <h2 className="site-footer__heading">{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer__info">
          <section aria-labelledby="footer-contact">
            <h2 id="footer-contact" className="site-footer__heading">Contact</h2>
            <dl className="site-footer__dl">
              <div><dt>Email</dt><dd><ContactValue value={contact.email} href={contact.email ? `mailto:${contact.email}` : undefined} /></dd></div>
              <div>
                <dt>Phone</dt>
                <dd>
                  {contact.phones.length > 0
                    ? contact.phones.map((p) => (
                        <span key={p} style={{ display: "block" }}>
                          <a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>
                        </span>
                      ))
                    : <Placeholder />}
                </dd>
              </div>
              <div><dt>Office</dt><dd><ContactValue value={contact.address} /></dd></div>
            </dl>
          </section>
          {/* Grievance officer box hidden. Remove these comment marks to show it again.
          <section aria-labelledby="footer-grievance">
            <h2 id="footer-grievance" className="site-footer__heading">Grievance officer</h2>
            <dl className="site-footer__dl">
              <div><dt>Name</dt><dd><ContactValue value={siteConfig.grievanceOfficer.name} /></dd></div>
              <div><dt>Email</dt><dd><ContactValue value={siteConfig.grievanceOfficer.email} href={siteConfig.grievanceOfficer.email ? `mailto:${siteConfig.grievanceOfficer.email}` : undefined} /></dd></div>
            </dl>
            <p className="site-footer__small">
              <Link href="/grievance-redressal">How to raise a complaint</Link>
            </p>
          </section> */}
          <section aria-labelledby="footer-company">
            <h2 id="footer-company" className="site-footer__heading">Company details</h2>
            <dl className="site-footer__dl">
              <div><dt>Legal name</dt><dd><ContactValue value={siteConfig.legalEntityName} /></dd></div>
              {siteConfig.registrations.map((r) => (
                <div key={r.label}><dt>{r.label}</dt><dd><ContactValue value={r.value} /></dd></div>
              ))}
            </dl>
          </section>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} {siteConfig.legalEntityName ?? siteConfig.name}. All rights reserved.</p>
          <p>
            We are not a lender. Loan approval and terms are at the sole discretion of the lending institution.{" "}
            <Link href="/disclaimer">Read the full disclaimer</Link>.
          </p>
        </div>
      </div>
    </footer>
  );
}
