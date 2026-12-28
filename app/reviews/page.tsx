import type { Metadata } from "next";
import { ReviewForm } from "@/components/forms/ReviewForm";
import { ReviewList } from "@/components/sections/ReviewList";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { loanRepository } from "@/lib/content/loans";
import { listTestimonials } from "@/lib/content/testimonials";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Customer Reviews: Share Your Experience",
  description: "Read reviews from RG Capital Solution customers and write your own about the help you received with your loan.",
  path: "/reviews",
});

export default async function ReviewsPage() {
  const [reviews, loans] = await Promise.all([listTestimonials(), loanRepository.listCategories()]);
  const options = loans.map((l) => ({ value: l.slug, label: l.name }));
  const { contact } = siteConfig;
  const ways = [contact.whatsapp ? `on WhatsApp at ${contact.whatsapp}` : "", contact.email ? `by email to ${contact.email}` : ""].filter(Boolean);
  const directContact = ways.length ? `You can send your review to us ${ways.join(" or ")}.` : "Please send your review to us using the details on our Contact page.";

  return (
    <>
      <section className="page-banner page-banner--light page-banner--compact" aria-labelledby="page-title">
        <div className="container">
          <Breadcrumbs items={[{ name: "Customer Reviews", href: "/reviews" }]} />
          <p className="eyebrow">Customer Reviews</p>
          <h1 id="page-title">What our customers say</h1>
          <p className="page-banner__lead">
            Reviews written by our customers about the help they received. Every experience is individual; loan approval and terms are always decided by the
            lender.
          </p>
        </div>
      </section>

      <Section tone="subtle" labelledBy="reviews-list-title">
        <h2 id="reviews-list-title" className="visually-hidden">
          Published reviews
        </h2>
        {reviews.length ? (
          <ReviewList reviews={reviews} />
        ) : (
          <p className="reviews__empty">No reviews have been published yet. Have we helped you? Be the first to share your experience below.</p>
        )}
      </Section>

      <Section tone="white" labelledBy="write-review">
        <div className="review-write">
          <div className="review-write__intro">
            <h2 id="write-review">Write a review</h2>
            <p>Tell other customers how our team helped you with your loan.</p>
            <h3>How we publish reviews</h3>
            <ul>
              <li>We check each review to confirm that it comes from one of our customers.</li>
              <li>We publish positive and critical reviews alike, and we do not change what you wrote.</li>
              <li>We do not publish reviews that contain personal details, offensive language or advertising.</li>
              <li>Only your first name, last initial, city, loan and rating are shown. Your mobile number is never published.</li>
            </ul>
          </div>
          <ReviewForm loanOptions={options} directContact={directContact} />
        </div>
      </Section>
    </>
  );
}
