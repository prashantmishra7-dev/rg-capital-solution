import { NextResponse } from "next/server";
import { listTestimonials } from "@/lib/content/testimonials";

/**
 * Published reviews (approved rows in the reviews Google Sheet, then any added in data/pages.ts),
 * as JSON for the homepage and /reviews. Re-checks the sheet at most every 5 minutes
 * (matches SHEET_REFRESH_SECONDS). Public fields only.
 */
export const revalidate = 300;

export async function GET() {
  const reviews = await listTestimonials();
  return NextResponse.json({ reviews });
}
