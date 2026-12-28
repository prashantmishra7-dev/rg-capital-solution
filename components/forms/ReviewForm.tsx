"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Info, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { reviewSchema, type Review, type ReviewInput } from "@/lib/review/schema";
import { Field } from "./Field";

interface ReviewFormProps {
  loanOptions: { value: string; label: string }[];
  /** Shown when review emails are not configured on the server. */
  directContact: string;
}

type Result = { status: "sent"; reference?: string } | { status: "not-configured" } | { status: "error"; message: string };

const fieldOrder = ["rating", "review", "name", "city", "loanCategory", "phone", "consent"] as const;
const fieldLabels: Record<(typeof fieldOrder)[number], string> = {
  rating: "Rating",
  review: "Your review",
  name: "Your name",
  city: "City",
  loanCategory: "Loan",
  phone: "Mobile number",
  consent: "Permission to publish",
};
const fieldTarget: Record<(typeof fieldOrder)[number], string> = {
  rating: "review-rating-5",
  review: "review-review",
  name: "review-name",
  city: "review-city",
  loanCategory: "review-loanCategory",
  phone: "review-phone",
  consent: "review-consent",
};
const RATING_WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];
const MAX_REVIEW = 800;

async function submitReview(data: Review): Promise<Result> {
  try {
    const res = await fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const body = (await res.json().catch(() => ({}))) as { reference?: string; status?: string; error?: string };
    if (res.status === 503 && body.status === "not-configured") return { status: "not-configured" };
    if (!res.ok) return { status: "error", message: body.error ?? "We could not send your review. Please try again in a few minutes." };
    return { status: "sent", reference: body.reference };
  } catch {
    return { status: "error", message: "We could not reach our server. Check your connection and try again." };
  }
}

/**
 * Review form for customers. The review is emailed to the team by /api/review and published only
 * after it is checked. Nothing is stored in browser storage.
 */
export function ReviewForm({ loanOptions, directContact }: ReviewFormProps) {
  const [result, setResult] = useState<Result | null>(null);
  const [summaryErrors, setSummaryErrors] = useState<FieldErrors<ReviewInput> | null>(null);
  const [hover, setHover] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ReviewInput, unknown, Review>({
    resolver: zodResolver(reviewSchema),
    mode: "onTouched",
    shouldFocusError: false,
    defaultValues: { rating: "", review: "", name: "", city: "", loanCategory: "", phone: "", website: "", consent: false },
  });

  const rating = Number(useWatch({ control, name: "rating" })) || 0;
  const reviewLength = String(useWatch({ control, name: "review" }) ?? "").length;
  const shown = hover || rating;

  const onValid = async (data: Review) => {
    setSummaryErrors(null);
    const res = await submitReview(data);
    setResult(res);
    if (res.status === "sent") reset();
  };
  const onInvalid = (errs: FieldErrors<ReviewInput>) => {
    setResult(null);
    setSummaryErrors(errs);
  };

  useEffect(() => {
    if (summaryErrors) summaryRef.current?.focus();
  }, [summaryErrors]);
  useEffect(() => {
    if (result) statusRef.current?.focus();
  }, [result]);

  const errorList = summaryErrors ? fieldOrder.filter((k) => summaryErrors[k]) : [];
  const liveError = (k: keyof ReviewInput) => errors[k]?.message as string | undefined;

  return (
    <form className="form review-form" method="post" noValidate onSubmit={(e) => handleSubmit(onValid, onInvalid)(e)} aria-describedby="review-required-note">
      <p id="review-required-note" className="form__note">
        All fields are required unless marked optional. Your mobile number is never published; we use it only to confirm that you are our customer.
      </p>

      {errorList.length > 0 ? (
        <div className="form-status form-status--error" role="alert" tabIndex={-1} ref={summaryRef} aria-labelledby="review-error-title">
          <CircleAlert size={20} aria-hidden="true" />
          <div>
            <p id="review-error-title" className="form-status__title">
              Please correct {errorList.length === 1 ? "1 field" : `${errorList.length} fields`} to continue
            </p>
            <ul>
              {errorList.map((k) => (
                <li key={k}>
                  <a href={`#${fieldTarget[k]}`}>
                    {fieldLabels[k]}: {summaryErrors?.[k]?.message as string}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <fieldset
        className={errors.rating ? "field field--error star-field" : "field star-field"}
        aria-describedby={errors.rating ? "review-rating-error" : undefined}
      >
        <legend className="field__label">
          Your rating<span className="field__req"> (required)</span>
        </legend>
        <div className="star-input" onMouseLeave={() => setHover(0)}>
          {/* Highest first in the markup would reverse arrow keys, so stars stay in order 1 to 5. */}
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={n <= shown ? "star-input__star is-on" : "star-input__star"} onMouseEnter={() => setHover(n)}>
              <input
                id={`review-rating-${n}`}
                type="radio"
                value={String(n)}
                className="visually-hidden"
                {...register("rating")}
              />
              <Star size={34} aria-hidden="true" />
              <span className="visually-hidden">
                {n} {n === 1 ? "star" : "stars"}, {RATING_WORDS[n]}
              </span>
            </label>
          ))}
          <span className="star-input__word" aria-hidden="true">
            {shown ? RATING_WORDS[shown] : "Tap a star"}
          </span>
        </div>
        {errors.rating ? (
          <p id="review-rating-error" className="field__error">
            {errors.rating.message as string}
          </p>
        ) : null}
      </fieldset>

      <Field
        id="review-review"
        label="Your review"
        hint="How did our team help you? What went well, and what could be better? Up to 800 characters."
        required
        error={liveError("review")}
      >
        {(p) => <textarea {...p} className="field__control" rows={5} maxLength={MAX_REVIEW} {...register("review")} />}
      </Field>
      <p className="review-form__count" aria-hidden="true">
        {reviewLength} / {MAX_REVIEW}
      </p>

      <div className="form__grid">
        <Field id="review-name" label="Your name" hint="Shown as your first name and last initial, for example Priya S." required error={liveError("name")}>
          {(p) => <input {...p} className="field__control" type="text" autoComplete="name" {...register("name")} />}
        </Field>
        <Field id="review-city" label="City" hint="Shown with your review." error={liveError("city")}>
          {(p) => <input {...p} className="field__control" type="text" autoComplete="address-level2" {...register("city")} />}
        </Field>
        <Field id="review-loanCategory" label="Loan we helped you with" required error={liveError("loanCategory")}>
          {(p) => (
            <select {...p} className="field__control" {...register("loanCategory")}>
              <option value="">Select a loan</option>
              {loanOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
              <option value="other">Other</option>
            </select>
          )}
        </Field>
        <Field id="review-phone" label="Mobile number" hint="Not published. Used only to confirm you are our customer." required error={liveError("phone")}>
          {(p) => <input {...p} className="field__control" type="tel" autoComplete="tel-national" inputMode="tel" {...register("phone")} />}
        </Field>
      </div>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="review-website">Leave this field empty</label>
        <input id="review-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className={errors.consent ? "field field--error" : "field"}>
        <div className="checkbox">
          <input
            id="review-consent"
            type="checkbox"
            aria-required="true"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "review-consent-error" : undefined}
            {...register("consent")}
          />
          <label htmlFor="review-consent">
            I am a customer of {siteConfig.name}, this review describes my own experience, and I agree that it may be published on this website with my
            first name, last initial, city, loan and rating, as described in the <Link href="/privacy-policy">Privacy Policy</Link>.
          </label>
        </div>
        {errors.consent ? (
          <p id="review-consent-error" className="field__error">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting} aria-disabled={isSubmitting}>
          <span>{isSubmitting ? "Sending…" : "Submit review"}</span>
        </button>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="form__status-region">
        {result?.status === "sent" ? (
          <div className="form-status form-status--success" role="status">
            <CircleCheck size={20} aria-hidden="true" />
            <div>
              <p className="form-status__title">Thank you for your review.</p>
              <p>
                {result.reference ? `Your reference is ${result.reference}. ` : ""}It will appear on our website after our team checks it.
              </p>
            </div>
          </div>
        ) : null}
        {result?.status === "not-configured" ? (
          <div className="form-status form-status--info" role="status">
            <Info size={20} aria-hidden="true" />
            <div>
              <p className="form-status__title">Your review has not been sent.</p>
              <p>
                Online reviews are not active yet, so nothing has been submitted. What you wrote is still in the form and has not been saved anywhere.{" "}
                {directContact}
              </p>
            </div>
          </div>
        ) : null}
        {result?.status === "error" ? (
          <div className="form-status form-status--error" role="alert">
            <CircleAlert size={20} aria-hidden="true" />
            <div>
              <p className="form-status__title">Your review was not sent.</p>
              <p>{result.message} What you wrote is still in the form.</p>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
