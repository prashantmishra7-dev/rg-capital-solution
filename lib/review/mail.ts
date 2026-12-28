import { createTransport } from "nodemailer";
import { siteConfig } from "../../config/site.ts";
import { normaliseIndianMobile } from "../enquiry/schema.ts";
import type { MailSettings } from "../enquiry/mail.ts";
import { publicName, type Review } from "./schema.ts";

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Removes line breaks so visitor input can never add email headers. */
const singleLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

/**
 * The entry to paste into the `testimonials` list in data/pages.ts once the review is checked.
 * Values are JSON-encoded, so quotes or symbols in the review cannot break the file.
 */
export function reviewSnippet(review: Review, reference: string, loanLabel: string): string {
  const context = [loanLabel, review.city.trim()].filter(Boolean).join(", ");
  const fields = [
    `id: ${JSON.stringify(reference.toLowerCase())}`,
    `quote: ${JSON.stringify(review.review.replace(/\s+/g, " ").trim())}`,
    `name: ${JSON.stringify(publicName(review.name))}`,
    `context: ${JSON.stringify(context)}`,
    `rating: ${review.rating}`,
    "verified: true",
  ];
  return `{ ${fields.join(", ")} },`;
}

export function buildReviewEmail(review: Review, reference: string, loanLabel: string, submittedAt: string) {
  const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  const rows: [string, string][] = [
    ["Reference", reference],
    ["Rating", `${stars} (${review.rating} out of 5)`],
    ["Name", review.name],
    ["Shown on the website as", publicName(review.name)],
    ["City", review.city || "Not given"],
    ["Loan", loanLabel],
    ["Mobile (not published)", normaliseIndianMobile(review.phone)],
    ["Consent to publish", review.consent ? "Yes" : "No"],
    ["Submitted at", submittedAt],
  ];
  const snippet = reviewSnippet(review, reference, loanLabel);
  const steps = [
    "To publish this review:",
    "1. Check that this person is your customer (call the mobile number if needed).",
    "2. Open data/pages.ts and paste the line below inside the testimonials list, between [ and ].",
    "3. Save, build and deploy. The review then appears on the homepage and the reviews page.",
    "Do not change the customer's words, other than removing personal details.",
  ];
  const subject = singleLine(`New review ${reference}: ${review.rating} stars from ${review.name}`);
  const text = [
    `New customer review for ${siteConfig.name}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Review:",
    review.review,
    "",
    ...steps,
    "",
    snippet,
  ].join("\n");
  const html = `<h2 style="font-family:Arial,sans-serif;color:#102A43">New customer review</h2>
<table style="font-family:Arial,sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><th style="text-align:left;padding:4px 12px 4px 0">${escapeHtml(k)}</th><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
<h3 style="font-family:Arial,sans-serif;color:#102A43">Review</h3>
<p style="font-family:Arial,sans-serif;white-space:pre-wrap">${escapeHtml(review.review)}</p>
<h3 style="font-family:Arial,sans-serif;color:#102A43">To publish this review</h3>
<ol style="font-family:Arial,sans-serif">${steps
    .slice(1, 4)
    .map((s) => `<li>${escapeHtml(s.replace(/^\d\.\s*/, ""))}</li>`)
    .join("")}</ol>
<p style="font-family:Arial,sans-serif">${escapeHtml(steps[4]!)}</p>
<pre style="font-family:Consolas,monospace;background:#F1F5F9;padding:12px;white-space:pre-wrap">${escapeHtml(snippet)}</pre>`;
  return { subject, text, html };
}

export async function sendReviewEmail(settings: MailSettings, review: Review, reference: string, loanLabel: string, submittedAt: string) {
  const transport = createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    auth: settings.user ? { user: settings.user, pass: settings.pass ?? "" } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  const { subject, text, html } = buildReviewEmail(review, reference, loanLabel, submittedAt);
  await transport.sendMail({ to: settings.to, from: settings.from, subject, text, html });
}
