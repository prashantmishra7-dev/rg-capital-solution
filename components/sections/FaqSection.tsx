import { Accordion } from "@/components/ui/Accordion";
import { ArrowLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { FaqItem } from "@/types/content";

export function FaqSection({
  id = "faq-title",
  eyebrow = "FAQs",
  title,
  intro,
  items,
  tone = "default",
  showAllLink = true,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  items: FaqItem[];
  tone?: "default" | "white" | "subtle";
  showAllLink?: boolean;
}) {
  if (!items.length) return null;
  return (
    <Section tone={tone} labelledBy={id}>
      <div className="split">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} intro={intro}>
          {showAllLink ? <ArrowLink href="/faq">See all frequently asked questions</ArrowLink> : null}
        </SectionHeading>
        <Accordion items={items} />
      </div>
    </Section>
  );
}
