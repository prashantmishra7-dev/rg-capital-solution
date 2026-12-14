import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { IconName, LoanCategory } from "@/types/content";

const tools: { icon: IconName; label: string; detail: string; href: string }[] = [
  { icon: "calculator", label: "EMI Calculator", detail: "Estimate your monthly payment", href: "/emi-calculator" },
  { icon: "clipboard", label: "Eligibility", detail: "What lenders usually look at", href: "/eligibility" },
];

/** Icon shortcuts under the homepage carousel: one tile per public loan category plus the two main tools. */
export function QuickPicker({ loans }: { loans: LoanCategory[] }) {
  const items = [
    ...loans.map((l) => ({ icon: l.icon, label: l.name, detail: l.audience === "business" ? "For businesses" : "For individuals", href: `/loans/${l.slug}` })),
    ...tools,
  ];
  return (
    <section className="quick-picker" aria-labelledby="quick-picker-title">
      <div className="container">
        <div className="quick-picker__panel">
          <h2 id="quick-picker-title" className="quick-picker__title">
            What do you need a loan for?
          </h2>
          <ul className="quick-picker__list" data-reveal-group>
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="quick-picker__item">
                  <span className="quick-picker__icon">
                    <Icon name={item.icon} size={24} />
                  </span>
                  <span className="quick-picker__text">
                    <span className="quick-picker__label">{item.label}</span>
                    <span className="quick-picker__detail">{item.detail}</span>
                  </span>
                  <ArrowRight className="quick-picker__arrow" size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
