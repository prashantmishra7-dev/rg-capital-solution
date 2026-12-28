import { testimonials } from "@/data/pages";
import { fetchApprovedReviews, readSheetSettings } from "@/lib/review/sheet";
import type { Testimonial } from "@/types/content";

/**
 * Customer reviews: rows ticked "Approved" in the reviews Google Sheet (newest first),
 * followed by any reviews added by hand in `data/pages.ts`. Only verified reviews are returned.
 * If the sheet can't be reached, the hand-added reviews are still shown.
 */
export async function listTestimonials(): Promise<Testimonial[]> {
  const manual = testimonials.filter((t) => t.verified);
  const settings = readSheetSettings();
  if (!settings) return manual;
  try {
    const fromSheet = await fetchApprovedReviews(settings);
    const ids = new Set(fromSheet.map((t) => t.id));
    return [...fromSheet, ...manual.filter((t) => !ids.has(t.id))];
  } catch (error) {
    console.error("Reviews sheet unavailable", error instanceof Error ? error.message : error);
    return manual;
  }
}
