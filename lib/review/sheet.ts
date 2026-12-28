import { z } from "zod";
import type { Testimonial } from "../../types/content.ts";
import { normaliseIndianMobile } from "../enquiry/schema.ts";
import { publicName, type Review } from "./schema.ts";

/**
 * Reviews stored in a Google Sheet through a small Google Apps Script web app
 * (docs/google-sheet-reviews/). New reviews are added as rows; rows ticked
 * "Approved" are shown on the website.
 *
 *   REVIEWS_SCRIPT_URL    the web app URL from Deploy > Manage deployments (ends in /exec)
 *   REVIEWS_SCRIPT_TOKEN  long random text, the same as the script's TOKEN property
 */
export interface SheetSettings {
  url: string;
  token: string;
}

export function readSheetSettings(env: Record<string, string | undefined> = process.env): SheetSettings | null {
  const url = env.REVIEWS_SCRIPT_URL?.trim();
  const token = env.REVIEWS_SCRIPT_TOKEN?.trim();
  // HTTPS only; plain http is allowed for a local test server.
  if (!url || !token || !/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:/])/.test(url)) return null;
  return { url, token };
}

/** What the website sends to the sheet for a new review. */
export function toSheetPayload(review: Review, reference: string, loanLabel: string, token: string) {
  return {
    token,
    reference,
    rating: review.rating,
    review: review.review,
    shownAs: publicName(review.name),
    city: review.city,
    loan: loanLabel,
    name: review.name,
    mobile: normaliseIndianMobile(review.phone),
    consent: review.consent,
  };
}

export async function saveReviewToSheet(
  settings: SheetSettings,
  review: Review,
  reference: string,
  loanLabel: string,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const res = await fetchImpl(settings.url, {
    method: "POST",
    // text/plain avoids a CORS preflight; Apps Script reads the body either way.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(toSheetPayload(review, reference, loanLabel, settings.token)),
    redirect: "follow",
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !data?.ok) throw new Error(`Review sheet rejected the review (${res.status} ${data?.error ?? "no response"})`);
}

const sheetReview = z.object({
  reference: z.string().min(1).max(60),
  rating: z.number().int().min(1).max(5).nullable().optional(),
  quote: z.string().trim().min(1).max(1200),
  name: z.string().trim().min(1).max(80),
  city: z.string().trim().max(60).optional().default(""),
  loan: z.string().trim().max(100).optional().default(""),
});

/** Turns the script's answer into reviews for the website. Malformed rows are skipped, never shown. */
export function parseSheetReviews(data: unknown): Testimonial[] {
  if (typeof data !== "object" || data === null || !("reviews" in data) || !Array.isArray((data as { reviews: unknown }).reviews)) return [];
  const out: Testimonial[] = [];
  for (const item of (data as { reviews: unknown[] }).reviews) {
    const parsed = sheetReview.safeParse(item);
    if (!parsed.success) continue;
    const r = parsed.data;
    const rating = r.rating ?? undefined;
    out.push({
      id: `sheet-${r.reference.toLowerCase()}`,
      quote: r.quote,
      name: r.name,
      context: [r.loan, r.city].filter(Boolean).join(", "),
      ...(rating ? { rating: rating as 1 | 2 | 3 | 4 | 5 } : {}),
      verified: true,
    });
  }
  return out;
}

/** How often the homepage and /reviews check the sheet for newly approved reviews. */
export const SHEET_REFRESH_SECONDS = 300;

/** Approved reviews from the sheet, newest first. Throws if the sheet can't be read. */
export async function fetchApprovedReviews(settings: SheetSettings, fetchImpl: typeof fetch = fetch): Promise<Testimonial[]> {
  const url = `${settings.url}${settings.url.includes("?") ? "&" : "?"}token=${encodeURIComponent(settings.token)}`;
  const res = await fetchImpl(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(15_000),
    next: { revalidate: SHEET_REFRESH_SECONDS },
  } as RequestInit);
  const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
  if (!res.ok || !data?.ok) throw new Error(`Review sheet could not be read (${res.status})`);
  return parseSheetReviews(data);
}
