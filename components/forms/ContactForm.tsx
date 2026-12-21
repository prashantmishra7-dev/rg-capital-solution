"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Info } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { enquiryAdapter, type SubmissionResult } from "@/lib/enquiry/adapter";
import { enquirySchema, type Enquiry, type EnquiryInput } from "@/lib/enquiry/schema";
import { Field } from "./Field";

interface ContactFormProps {
  loanOptions: { value: string; label: string }[];
  /** Shown when the enquiry endpoint is not configured. */
  directContact: string;
}

const fieldOrder = ["name", "email", "phone", "loanCategory", "message", "consent"] as const;
const fieldLabels: Record<(typeof fieldOrder)[number], string> = {
  name: "Full name",
  email: "Email address",
  phone: "Mobile number",
  loanCategory: "Loan category",
  message: "Your requirement",
  consent: "Consent",
};

/**
 * Enquiry form. Nothing is stored in browser storage. Submission goes through
 * `enquiryAdapter` (emailed by /api/enquiry); if email is not configured the visitor is told plainly
 * that the enquiry was NOT sent, and what they entered is kept on screen.
 */
export function ContactForm({ loanOptions, directContact }: ContactFormProps) {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [summaryErrors, setSummaryErrors] = useState<FieldErrors<EnquiryInput> | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    // Focus goes to the error summary instead; its links jump to each field.
    shouldFocusError: false,
    defaultValues: { name: "", email: "", phone: "", loanCategory: "", message: "", website: "", consent: false },
  });

  const onValid = async (data: Enquiry) => {
    setSummaryErrors(null);
    const res = await enquiryAdapter.submit(data);
    setResult(res);
    if (res.status === "sent") reset();
  };

  const onInvalid = (errs: FieldErrors<EnquiryInput>) => {
    setResult(null);
    setSummaryErrors(errs);
  };

  // Preselect the category from links such as /contact-us?loan=home-loan. Read after
  // hydration so the form itself is server-rendered without a layout shift.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("loan");
    if (requested && loanOptions.some((o) => o.value === requested)) setValue("loanCategory", requested);
  }, [loanOptions, setValue]);

  // Move focus to the error summary or status message once it has rendered.
  useEffect(() => {
    if (summaryErrors) summaryRef.current?.focus();
  }, [summaryErrors]);
  useEffect(() => {
    if (result) statusRef.current?.focus();
  }, [result]);

  const errorList = summaryErrors ? fieldOrder.filter((k) => summaryErrors[k]) : [];
  const liveErrors = (k: keyof EnquiryInput) => errors[k]?.message;

  return (
    // method="post" keeps personal details out of the URL if the form is submitted before JavaScript loads.
    <form className="form" method="post" noValidate onSubmit={(e) => handleSubmit(onValid, onInvalid)(e)} aria-describedby="form-required-note">
      <p id="form-required-note" className="form__note">
        All fields are required unless marked optional. Please do not include bank details, card numbers, passwords or documents.
      </p>

      {errorList.length > 0 ? (
        <div className="form-status form-status--error" role="alert" tabIndex={-1} ref={summaryRef} aria-labelledby="error-summary-title">
          <CircleAlert size={20} aria-hidden="true" />
          <div>
            <p id="error-summary-title" className="form-status__title">
              Please correct {errorList.length === 1 ? "1 field" : `${errorList.length} fields`} to continue
            </p>
            <ul>
              {errorList.map((k) => (
                <li key={k}>
                  <a href={`#enquiry-${k}`}>{fieldLabels[k]}: {summaryErrors?.[k]?.message as string}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <div className="form__grid">
        <Field id="enquiry-name" label="Full name" required error={liveErrors("name")}>
          {(p) => <input {...p} className="field__control" type="text" autoComplete="name" {...register("name")} />}
        </Field>
        <Field id="enquiry-email" label="Email address" required error={liveErrors("email")}>
          {(p) => <input {...p} className="field__control" type="email" autoComplete="email" inputMode="email" {...register("email")} />}
        </Field>
        <Field id="enquiry-phone" label="Mobile number" hint="10-digit Indian mobile number. You may add +91." required error={liveErrors("phone")}>
          {(p) => <input {...p} className="field__control" type="tel" autoComplete="tel-national" inputMode="tel" {...register("phone")} />}
        </Field>
        <Field id="enquiry-loanCategory" label="Loan category" required error={liveErrors("loanCategory")}>
          {(p) => (
            <select {...p} className="field__control" {...register("loanCategory")}>
              <option value="">Select a category</option>
              {loanOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
              <option value="not-sure">Not sure yet</option>
            </select>
          )}
        </Field>
      </div>

      <Field id="enquiry-message" label="Your requirement" hint="For example, the purpose of the loan and the approximate amount. Up to 1,000 characters." required error={liveErrors("message")}>
        {(p) => <textarea {...p} className="field__control" rows={5} {...register("message")} />}
      </Field>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input id="enquiry-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className={errors.consent ? "field field--error" : "field"}>
        <div className="checkbox">
          <input
            id="enquiry-consent"
            type="checkbox"
            aria-required="true"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "enquiry-consent-error" : undefined}
            {...register("consent")}
          />
          <label htmlFor="enquiry-consent">
            I agree that {siteConfig.name} may contact me about this enquiry, as described in the{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>. I understand this is not a loan application.
          </label>
        </div>
        {errors.consent ? <p id="enquiry-consent-error" className="field__error">{errors.consent.message}</p> : null}
      </div>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting} aria-disabled={isSubmitting}>
          <span>{isSubmitting ? "Sending…" : "Send enquiry"}</span>
        </button>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="form__status-region">
        {result?.status === "sent" ? (
          <div className="form-status form-status--success" role="status">
            <CircleCheck size={20} aria-hidden="true" />
            <div>
              <p className="form-status__title">Thank you. Your enquiry has been sent.</p>
              <p>
                {result.reference ? `Your reference is ${result.reference}. ` : ""}A member of our team will contact you using the details you provided.
              </p>
            </div>
          </div>
        ) : null}
        {result?.status === "not-configured" ? (
          <div className="form-status form-status--info" role="status">
            <Info size={20} aria-hidden="true" />
            <div>
              <p className="form-status__title">Your enquiry has not been sent.</p>
              <p>
                Online enquiries are not active yet, so nothing has been submitted. Your details are still in the form and have not been saved
                anywhere. {directContact}
              </p>
            </div>
          </div>
        ) : null}
        {result?.status === "error" ? (
          <div className="form-status form-status--error" role="alert">
            <CircleAlert size={20} aria-hidden="true" />
            <div>
              <p className="form-status__title">Your enquiry was not sent.</p>
              <p>{result.message} Your details are still in the form.</p>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
