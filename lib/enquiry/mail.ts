import { createTransport } from "nodemailer";
import { siteConfig } from "../../config/site.ts";
import type { EnquiryPayload } from "./adapter.ts";

/**
 * Server-only email delivery for contact-form enquiries.
 *
 * Configure with environment variables (see .env.example):
 *   ENQUIRY_TO_EMAIL    company inbox (defaults to siteConfig.enquiryInbox)
 *   ENQUIRY_FROM_EMAIL  sender address on your mail domain
 *   SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS
 */
export interface MailSettings {
  to: string;
  from: string;
  host: string;
  port: number;
  secure: boolean;
  user?: string;
  pass?: string;
}

export function readMailSettings(env: NodeJS.ProcessEnv = process.env): MailSettings | null {
  if (!env.SMTP_HOST || !env.ENQUIRY_FROM_EMAIL) return null;
  const port = Number(env.SMTP_PORT ?? 587);
  return {
    to: env.ENQUIRY_TO_EMAIL || siteConfig.enquiryInbox,
    from: env.ENQUIRY_FROM_EMAIL,
    host: env.SMTP_HOST,
    port,
    secure: env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465,
    user: env.SMTP_USER || undefined,
    pass: env.SMTP_PASS || undefined,
  };
}

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Removes line breaks so visitor input can never add email headers. */
const singleLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

export function buildEnquiryEmail(payload: EnquiryPayload, reference: string, loanLabel: string) {
  const rows: [string, string][] = [
    ["Reference", reference],
    ["Name", payload.name],
    ["Email", payload.email],
    ["Mobile", payload.phone],
    ["Loan category", loanLabel],
    ["Consent to contact", payload.consent ? "Yes" : "No"],
    ["Submitted at", payload.submittedAt],
  ];
  const subject = singleLine(`New enquiry ${reference}: ${loanLabel} from ${payload.name}`);
  const text = [
    `New website enquiry for ${siteConfig.name}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    payload.message,
  ].join("\n");
  const html = `<h2 style="font-family:Arial,sans-serif;color:#102A43">New website enquiry</h2>
<table style="font-family:Arial,sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><th style="text-align:left;padding:4px 12px 4px 0">${escapeHtml(k)}</th><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
<h3 style="font-family:Arial,sans-serif;color:#102A43">Message</h3>
<p style="font-family:Arial,sans-serif;white-space:pre-wrap">${escapeHtml(payload.message)}</p>`;
  return { subject, text, html };
}

export async function sendEnquiryEmail(settings: MailSettings, payload: EnquiryPayload, reference: string, loanLabel: string) {
  const transport = createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    auth: settings.user ? { user: settings.user, pass: settings.pass ?? "" } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  const { subject, text, html } = buildEnquiryEmail(payload, reference, loanLabel);
  await transport.sendMail({
    to: settings.to,
    from: settings.from,
    replyTo: { name: singleLine(payload.name), address: payload.email },
    subject,
    text,
    html,
  });
}
