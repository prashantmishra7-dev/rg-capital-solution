import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Notice, Placeholder } from "@/components/ui/Notice";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { loanRepository } from "@/lib/content/loans";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us: Make a Loan Enquiry",
  description:
    "Contact RG Capital Solution about personal, business, home, property, car, machinery, project funding or OD/CC loan options. An enquiry is not a loan application and carries no obligation.",
  path: "/contact-us",
});

type Row = { icon: typeof Phone; label: string; value: string | null; href?: string };

export default async function ContactPage() {
  const loans = await loanRepository.listCategories();
  const options = loans.map((l) => ({ value: l.slug, label: l.name }));
  const { contact } = siteConfig;
  const hasPhones = contact.phones.length > 0;
  const phoneText = contact.phones.join(" / ");
  const directContact = contact.email || hasPhones
    ? `Please contact us directly${contact.email ? ` at ${contact.email}` : ""}${contact.email && hasPhones ? " or" : ""}${hasPhones ? ` on ${phoneText}` : ""}.`
    : "Direct contact details will be published on this page shortly.";

  const phoneRows: Row[] = hasPhones
    ? contact.phones.map((p, i) => ({
        icon: Phone,
        label: i === 0 ? "Phone" : `Phone ${i + 1}`,
        value: p,
        href: `tel:${p.replace(/\s/g, "")}`,
      }))
    : [{ icon: Phone, label: "Phone", value: null }];

  const rows: Row[] = [
    { icon: Mail, label: "Email", value: contact.email, href: contact.email ? `mailto:${contact.email}` : undefined },
    ...phoneRows,
    { icon: Clock, label: "Hours", value: contact.hours },
    { icon: MapPin, label: "Office", value: contact.address },
  ];

  return (
    <>
      <section className="page-banner page-banner--light page-banner--compact" aria-labelledby="page-title">
        <div className="container">
          <Breadcrumbs items={[{ name: "Contact Us", href: "/contact-us" }]} />
          <p className="eyebrow">Contact Us</p>
          <h1 id="page-title">Tell us what you need</h1>
          <p className="page-banner__lead">
            Share your requirement and we will explain the options and next steps. An enquiry is not a loan application and carries no obligation.
          </p>
        </div>
      </section>

      <Section tone="white" labelledBy="form-title">
        <div className="contact">
          <div className="contact__form">
            <h2 id="form-title">Enquiry form</h2>
            <ContactForm loanOptions={options} directContact={directContact} />
          </div>
          <aside className="contact__aside" aria-labelledby="contact-details-title">
            <h2 id="contact-details-title">Other ways to reach us</h2>
            <dl className="contact-list">
              {rows.map(({ icon: IconCmp, label, value, href }) => (
                <div key={label}>
                  <dt>
                    <IconCmp size={18} aria-hidden="true" />
                    {label}
                  </dt>
                  <dd>{value ? href ? <a href={href}>{value}</a> : value : <Placeholder />}</dd>
                </div>
              ))}
            </dl>
            <Notice tone="caution" title="Stay safe">
              We never ask for upfront payments to approve a loan, or for passwords or one-time passwords. Verify anyone claiming to represent us using the details on this page.
            </Notice>
             <div className="contact-map">
              <iframe
                src="https://maps.google.com/maps?q=Duttani+Prism+IT+Park,+Vasai+West,+Maharashtra+401207&z=17&output=embed"
                title="RG Capital Solution office location"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: "12px", marginTop: "24px" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
