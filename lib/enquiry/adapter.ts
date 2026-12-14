import { normaliseIndianMobile, type Enquiry } from "./schema.ts";

/**
 * Enquiry submission adapter.
 *
 * By default enquiries are POSTed as JSON to the site's own route
 * (`/api/enquiry`), which emails them to the company inbox. Set
 * `NEXT_PUBLIC_ENQUIRY_ENDPOINT` to send them to a CRM or other API instead,
 * or provide another `EnquiryAdapter` implementation.
 *
 * If email delivery is not configured on the server (HTTP 503 with
 * `status: "not-configured"`), the form tells the visitor plainly that
 * nothing was sent.
 */
export type SubmissionResult =
  | { status: "sent"; reference?: string }
  | { status: "not-configured" }
  | { status: "error"; message: string };

export interface EnquiryAdapter {
  submit(enquiry: Enquiry): Promise<SubmissionResult>;
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  loanCategory: string;
  message: string;
  consent: boolean;
  submittedAt: string;
  source: "website-contact-form";
}

export function toPayload(enquiry: Enquiry, now = new Date()): EnquiryPayload {
  // The honeypot field is never forwarded.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { website, ...fields } = enquiry;
  return {
    ...fields,
    phone: normaliseIndianMobile(enquiry.phone),
    submittedAt: now.toISOString(),
    source: "website-contact-form",
  };
}

export function createHttpAdapter(endpoint: string | undefined, fetchImpl: typeof fetch = fetch): EnquiryAdapter {
  return {
    async submit(enquiry) {
      if (!endpoint) return { status: "not-configured" };
      try {
        const res = await fetchImpl(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(toPayload(enquiry)),
        });
        const data = (await res.json().catch(() => ({}))) as { reference?: string; status?: string; error?: string };
        if (res.status === 503 && data.status === "not-configured") return { status: "not-configured" };
        if (!res.ok) {
          return { status: "error", message: data.error ?? "We could not send your enquiry. Please try again in a few minutes." };
        }
        return { status: "sent", reference: data.reference };
      } catch {
        return { status: "error", message: "We could not reach our server. Check your connection and try again." };
      }
    },
  };
}

export const DEFAULT_ENQUIRY_ENDPOINT = "/api/enquiry";

export const enquiryAdapter: EnquiryAdapter = createHttpAdapter(process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || DEFAULT_ENQUIRY_ENDPOINT);
