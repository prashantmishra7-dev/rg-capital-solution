import { PenLine } from "lucide-react";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { listTestimonials } from "@/lib/content/testimonials";
import { ReviewList } from "./ReviewList";

const HOME_LIMIT = 6;

/** Homepage customer reviews, with a link for customers to write their own. */
export async function TestimonialsSection() {
  const reviews = await listTestimonials();
  return (
    <Section tone="subtle" labelledBy="reviews-title">
      <SectionHeading
        id="reviews-title"
        eyebrow="Customer reviews"
        title="What our customers say"
        intro={
          reviews.length
            ? "Written by our customers and published with their permission. Every experience is individual; loan approval and terms are always decided by the lender."
            : "Have we helped you with a loan? Tell other customers about your experience. Reviews appear here after our team checks them."
        }
      />
      {reviews.length ? <ReviewList reviews={reviews.slice(0, HOME_LIMIT)} /> : null}
      <div className="reviews__actions">
        <Link href="/reviews#write-review" className="btn btn--primary">
          <PenLine size={18} aria-hidden="true" />
          <span>Write a review</span>
        </Link>
        {reviews.length > HOME_LIMIT ? (
          <Link href="/reviews" className="btn btn--secondary">
            <span>Read all reviews</span>
          </Link>
        ) : null}
      </div>
    </Section>
  );
}
