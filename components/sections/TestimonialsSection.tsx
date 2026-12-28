import { Section } from "@/components/ui/Section";
import { testimonials } from "@/data/pages";
import { ReviewFeed } from "./ReviewFeed";

/** Homepage customer reviews, with a link for customers to write their own. */
export function TestimonialsSection() {
  return (
    <Section tone="subtle" labelledBy="reviews-title">
      <ReviewFeed variant="home" initial={testimonials.filter((t) => t.verified)} />
    </Section>
  );
}
