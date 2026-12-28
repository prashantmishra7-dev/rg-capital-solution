import { z } from "zod";
import { INDIAN_MOBILE_PATTERN } from "../enquiry/schema.ts";

/** A review written by a customer on the website. It is emailed to the team and published only after it is checked. */
export const reviewSchema = z.object({
  rating: z.coerce
    .number({ error: "Choose a star rating from 1 to 5." })
    .int("Choose a star rating from 1 to 5.")
    .min(1, "Choose a star rating from 1 to 5.")
    .max(5, "Choose a star rating from 1 to 5."),
  review: z
    .string()
    .trim()
    .min(20, "Write a few words about your experience (at least 20 characters).")
    .max(800, "Your review must be 800 characters or fewer."),
  name: z
    .string()
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(60, "Name must be 60 characters or fewer."),
  city: z.string().trim().max(40, "City must be 40 characters or fewer."),
  loanCategory: z.string().min(1, "Choose the loan we helped you with."),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your mobile number.")
    .refine((v) => INDIAN_MOBILE_PATTERN.test(v.replace(/[\s()-]/g, "")), {
      message: "Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9, for example 98765 43210.",
    }),
  /** Honeypot. Hidden from people; anything typed here marks the submission as spam. */
  website: z.string().optional(),
  consent: z.boolean().refine((v) => v, { message: "Please confirm that we may publish your review." }),
});

export type ReviewInput = z.input<typeof reviewSchema>;
export type Review = z.output<typeof reviewSchema>;

/** The name shown with a published review: first name and last initial, e.g. "Priya Sharma" becomes "Priya S.". */
export function publicName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return parts[0] ?? "";
  const last = parts[parts.length - 1]!;
  return `${parts[0]} ${last.charAt(0).toUpperCase()}.`;
}
