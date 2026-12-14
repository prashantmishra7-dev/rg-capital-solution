import assert from "node:assert/strict";
import { test } from "node:test";
import { createHttpAdapter, toPayload } from "../../lib/enquiry/adapter.ts";
import { enquirySchema, normaliseIndianMobile } from "../../lib/enquiry/schema.ts";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  loanCategory: "home-loan",
  message: "Looking to buy a flat next year.",
  consent: true,
};

test("accepts a valid enquiry", () => {
  assert.equal(enquirySchema.safeParse(valid).success, true);
});

test("validates Indian mobile numbers", () => {
  for (const ok of ["9876543210", "+919876543210", "09876543210", "98765 43210", "+91-98765-43210"]) {
    assert.equal(enquirySchema.safeParse({ ...valid, phone: ok }).success, true, ok);
  }
  for (const bad of ["12345", "5876543210", "98765432101", "abcdefghij"]) {
    assert.equal(enquirySchema.safeParse({ ...valid, phone: bad }).success, false, bad);
  }
  assert.equal(normaliseIndianMobile("+91 98765 43210"), "9876543210");
});

test("requires consent, a category and a meaningful message", () => {
  assert.equal(enquirySchema.safeParse({ ...valid, consent: false }).success, false);
  assert.equal(enquirySchema.safeParse({ ...valid, loanCategory: "" }).success, false);
  assert.equal(enquirySchema.safeParse({ ...valid, message: "hi" }).success, false);
  assert.equal(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success, false);
});

test("adapter reports not-configured instead of pretending to send", async () => {
  const adapter = createHttpAdapter(undefined);
  const res = await adapter.submit(enquirySchema.parse(valid));
  assert.deepEqual(res, { status: "not-configured" });
});

test("adapter posts JSON and reports server errors honestly", async () => {
  let body = "";
  const okFetch = (async (_url: string, init: RequestInit) => {
    body = String(init.body);
    return new Response(JSON.stringify({ reference: "ENQ-1" }), { status: 200 });
  }) as unknown as typeof fetch;
  const sent = await createHttpAdapter("https://api.example.test/enquiries", okFetch).submit(enquirySchema.parse(valid));
  assert.deepEqual(sent, { status: "sent", reference: "ENQ-1" });
  assert.equal(JSON.parse(body).phone, "9876543210");

  const failFetch = (async () => new Response("", { status: 500 })) as unknown as typeof fetch;
  const failed = await createHttpAdapter("https://api.example.test/enquiries", failFetch).submit(enquirySchema.parse(valid));
  assert.equal(failed.status, "error");
  assert.equal(toPayload(enquirySchema.parse(valid)).source, "website-contact-form");
});

test("adapter maps the route's 503 not-configured reply to not-configured", async () => {
  const fetch503 = (async () => new Response(JSON.stringify({ status: "not-configured" }), { status: 503 })) as unknown as typeof fetch;
  const res = await createHttpAdapter("/api/enquiry", fetch503).submit(enquirySchema.parse(valid));
  assert.deepEqual(res, { status: "not-configured" });
});

test("honeypot value is never forwarded in the payload", () => {
  const payload = toPayload(enquirySchema.parse({ ...valid, website: "" }));
  assert.equal("website" in payload, false);
});
