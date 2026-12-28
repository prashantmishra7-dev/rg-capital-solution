"use client";

import { PenLine } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/Section";
import { retranslate } from "@/lib/translate";
import type { Testimonial } from "@/types/content";
import { ReviewList } from "./ReviewList";

const HOME_LIMIT = 6;

/**
 * Published reviews. The page is built with the reviews from data/pages.ts; approved reviews
 * from the Google Sheet are then loaded from /api/reviews, which re-checks the sheet every
 * few minutes, so the page itself never needs rebuilding.
 */
export function ReviewFeed({ initial, variant }: { initial: Testimonial[]; variant: "home" | "page" }) {
  const [reviews, setReviews] = useState(initial);

  useEffect(() => {
    let active = true;
    // Skip the browser cache: Vercel caches this for 5 minutes, and the browser would otherwise
    // show its own older copy first.
    fetch("/api/reviews", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { reviews?: Testimonial[] } | null) => {
        if (active && Array.isArray(data?.reviews)) {
          setReviews(data.reviews);
          retranslate();
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  if (variant === "page") {
    return reviews.length ? (
      <ReviewList reviews={reviews} />
    ) : (
      <p className="reviews__empty">No reviews have been published yet. Have we helped you? Be the first to share your experience below.</p>
    );
  }

  return (
    <>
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
    </>
  );
}
