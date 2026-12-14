import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { toPayload } from "@/lib/enquiry/adapter";
import { readMailSettings, sendEnquiryEmail } from "@/lib/enquiry/mail";
import { enquirySchema } from "@/lib/enquiry/schema";
import { loanRepository } from "@/lib/content/loans";

/**
 * Receives contact-form enquiries and emails them to the company inbox.
 * Responses: 200 sent, 400 invalid, 413 too large, 429 rate limited,
 * 502 delivery failed, 503 email not configured.
 */
export const runtime = "nodejs";

// Simple per-instance rate limit. Use a shared store (e.g. Redis) when running several instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function newReference(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `ENQ-${date}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: NextRequest) {
  const raw = await request.text();
  if (raw.length > 10_000) return NextResponse.json({ error: "Your enquiry is too long." }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "We could not read your enquiry." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Reply as if sent, but send nothing.
  if (typeof body === "object" && body !== null && "website" in body && String((body as { website: unknown }).website).trim() !== "") {
    return NextResponse.json({ reference: newReference() });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many enquiries from this connection. Please try again later." }, { status: 429 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Some details were missing or invalid. Please check the form and try again." }, { status: 400 });
  }

  const settings = readMailSettings();
  if (!settings) {
    return NextResponse.json({ status: "not-configured" }, { status: 503 });
  }

  const category = await loanRepository.getCategory(parsed.data.loanCategory);
  const loanLabel = category?.name ?? (parsed.data.loanCategory === "not-sure" ? "Not sure yet" : "Other");
  const reference = newReference();
  try {
    await sendEnquiryEmail(settings, toPayload(parsed.data), reference, loanLabel);
  } catch (error) {
    console.error("Enquiry email failed", reference, error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "We could not send your enquiry right now. Please try again in a few minutes." }, { status: 502 });
  }
  return NextResponse.json({ reference });
}
