import { Star } from "lucide-react";
import type { Testimonial } from "@/types/content";

/** Published customer reviews as cards. Used on the homepage and the reviews page. */
export function ReviewList({ reviews }: { reviews: Testimonial[] }) {
  return (
    <ul className="reviews">
      {reviews.map((r) => (
        <li key={r.id} className="review">
          <figure>
            {r.rating ? (
              <p className="review__rating">
                <span className="visually-hidden">Rated {r.rating} out of 5</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={18} aria-hidden="true" className={n <= r.rating! ? "review__star is-filled" : "review__star"} />
                ))}
              </p>
            ) : null}
            <blockquote className="review__quote">
              <p>{r.quote}</p>
            </blockquote>
            <figcaption className="review__by">
              <span className="review__avatar" aria-hidden="true">
                {r.name.trim().charAt(0).toUpperCase()}
              </span>
              <span>
                <span className="review__name">{r.name}</span>
                <span className="review__context">{r.context}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
