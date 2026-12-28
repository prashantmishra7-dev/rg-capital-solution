import { testimonials } from "@/data/pages";
import type { Testimonial } from "@/types/content";

/**
 * Customer reviews. Reviews written on /reviews are emailed to the team and, once checked,
 * added to `data/pages.ts`. To read them from a database later, replace this function's
 * body and keep its signature. Only verified reviews are ever returned.
 */
export async function listTestimonials(): Promise<Testimonial[]> {
  return testimonials.filter((t) => t.verified);
}
