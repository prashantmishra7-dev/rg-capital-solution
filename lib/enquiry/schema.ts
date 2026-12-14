import { z } from "zod";

/** Accepts 10-digit Indian mobile numbers starting 6–9, optionally prefixed with +91, 91 or 0. */
export const INDIAN_MOBILE_PATTERN = /^(?:\+?91|0)?[6-9]\d{9}$/;

export function normaliseIndianMobile(raw: string): string {
  const digits = raw.replace(/[\s()-]/g, "");
  return digits.replace(/^(?:\+?91|0)(?=[6-9]\d{9}$)/, "");
}

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().min(1, "Enter your email address.").pipe(z.email("Enter an email address in the format name@example.com.")),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your mobile number.")
    .refine((v) => INDIAN_MOBILE_PATTERN.test(v.replace(/[\s()-]/g, "")), {
      message: "Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9, for example 98765 43210.",
    }),
  loanCategory: z.string().min(1, "Choose the loan category you are interested in."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little about your requirement (at least 10 characters).")
    .max(1000, "Message must be 1,000 characters or fewer."),
  /** Honeypot. Hidden from people; anything typed here marks the submission as spam. */
  website: z.string().optional(),
  consent: z.boolean().refine((v) => v, { message: "Please confirm that we may contact you about this enquiry." }),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
