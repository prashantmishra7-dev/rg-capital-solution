"use client";

import { useEffect, useId, useState } from "react";
import { calculateEmi, toMonths, validateEmiInput, type EmiInput } from "@/lib/emi";
import { formatIndianNumber, formatInr, parseAmount, spokenInr } from "@/lib/format";
import type { CalculatorPreset } from "@/types/content";

type TenureUnit = "years" | "months";

interface EmiCalculatorProps {
  preset: CalculatorPreset;
  /** Shows the yearly repayment breakdown table. */
  showSchedule?: boolean;
  /** Heading level for the results title, to fit the surrounding outline. */
  headingLevel?: 2 | 3;
  idPrefix?: string;
}

interface YearRow {
  year: number;
  principal: number;
  interest: number;
  balance: number;
}

function yearlySchedule({ principal, annualRate, tenureMonths }: EmiInput, emi: number): YearRow[] {
  const r = annualRate / 12 / 100;
  let balance = principal;
  const rows: YearRow[] = [];
  for (let m = 1; m <= tenureMonths; m++) {
    const interest = balance * r;
    const principalPart = Math.min(emi - interest, balance);
    balance = Math.max(balance - principalPart, 0);
    const yearIndex = Math.ceil(m / 12) - 1;
    const row = (rows[yearIndex] ??= { year: yearIndex + 1, principal: 0, interest: 0, balance: 0 });
    row.principal += principalPart;
    row.interest += interest;
    row.balance = balance;
  }
  return rows;
}

export function EmiCalculator({ preset, showSchedule = false, headingLevel = 2, idPrefix = "emi" }: EmiCalculatorProps) {
  const uid = useId();
  const id = (name: string) => `${idPrefix}-${uid}-${name}`;
  const startInYears = preset.tenureMonths % 12 === 0;

  const [amountText, setAmountText] = useState(formatIndianNumber(preset.principal));
  const [rateText, setRateText] = useState(String(preset.annualRate));
  const [unit, setUnit] = useState<TenureUnit>(startInYears ? "years" : "months");
  const [tenureText, setTenureText] = useState(String(startInYears ? preset.tenureMonths / 12 : preset.tenureMonths));

  const principal = parseAmount(amountText);
  const annualRate = rateText.trim() === "" ? Number.NaN : Number(rateText);
  const tenureValue = tenureText.trim() === "" ? Number.NaN : Number(tenureText);
  const tenureMonths = toMonths(tenureValue, unit);

  const validation = validateEmiInput({ principal, annualRate, tenureMonths });
  const result = validation.ok ? calculateEmi(validation.value) : null;
  const schedule = showSchedule && validation.ok && result ? yearlySchedule(validation.value, result.emi) : [];

  // Announce a concise summary after the user pauses, instead of on every keystroke.
  const summary = result
    ? `Estimated monthly EMI ${spokenInr(result.emi)}. Total interest ${spokenInr(result.totalInterest)}. Total repayment ${spokenInr(result.totalPayment)}.`
    : "Enter valid values to see your estimate.";
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    const t = window.setTimeout(() => setAnnouncement(summary), 700);
    return () => window.clearTimeout(t);
  }, [summary]);

  const errors = validation.ok ? {} : validation.errors;
  const interestShare = result && result.totalPayment > 0 ? (result.totalInterest / result.totalPayment) * 100 : 0;
  const maxTenure = unit === "years" ? Math.floor(preset.maxTenureMonths / 12) : preset.maxTenureMonths;
  const sliderTenure = Number.isFinite(tenureValue) ? Math.min(Math.max(tenureValue, 1), maxTenure) : 1;
  const sliderAmount = Number.isFinite(principal) ? Math.min(Math.max(principal, preset.minPrincipal), preset.maxPrincipal) : preset.minPrincipal;
  const sliderRate = Number.isFinite(annualRate) ? Math.min(Math.max(annualRate, 0), 30) : 0;
  const ResultHeading = `h${headingLevel}` as "h2" | "h3";

  const switchUnit = (next: TenureUnit) => {
    if (next === unit) return;
    if (Number.isFinite(tenureValue)) {
      setTenureText(next === "months" ? String(Math.round(tenureValue * 12)) : String(Math.round((tenureValue / 12) * 10) / 10));
    }
    setUnit(next);
  };

  return (
    <div className="calc">
      <form className="calc__inputs" onSubmit={(e) => e.preventDefault()} aria-label="EMI calculator inputs" noValidate>
        <div className="calc__field">
          <div className="calc__label-row">
            <label htmlFor={id("amount")}>Loan amount</label>
            <span className="calc__unit" aria-hidden="true">₹</span>
          </div>
          <input
            id={id("amount")}
            className="field__control calc__number"
            inputMode="numeric"
            autoComplete="off"
            value={amountText}
            onChange={(e) => setAmountText(e.target.value)}
            onBlur={() => Number.isFinite(principal) && setAmountText(formatIndianNumber(principal))}
            aria-invalid={Boolean(errors.principal)}
            aria-describedby={`${id("amount-hint")}${errors.principal ? ` ${id("amount-error")}` : ""}`}
          />
          <input
            type="range"
            className="calc__range"
            min={preset.minPrincipal}
            max={preset.maxPrincipal}
            step={preset.minPrincipal}
            value={sliderAmount}
            onChange={(e) => setAmountText(formatIndianNumber(Number(e.target.value)))}
            aria-label="Loan amount slider"
            aria-valuetext={spokenInr(sliderAmount)}
          />
          <p id={id("amount-hint")} className="field__hint">In rupees, for example 5,00,000.</p>
          {errors.principal ? <p id={id("amount-error")} className="field__error">{errors.principal}</p> : null}
        </div>

        <div className="calc__field">
          <div className="calc__label-row">
            <label htmlFor={id("rate")}>Interest rate (per year)</label>
            <span className="calc__unit" aria-hidden="true">%</span>
          </div>
          <input
            id={id("rate")}
            className="field__control calc__number"
            inputMode="decimal"
            autoComplete="off"
            value={rateText}
            onChange={(e) => setRateText(e.target.value)}
            aria-invalid={Boolean(errors.annualRate)}
            aria-describedby={`${id("rate-hint")}${errors.annualRate ? ` ${id("rate-error")}` : ""}`}
          />
          <input
            type="range"
            className="calc__range"
            min={0}
            max={30}
            step={0.1}
            value={sliderRate}
            onChange={(e) => setRateText(e.target.value)}
            aria-label="Interest rate slider"
            aria-valuetext={`${sliderRate} percent per year`}
          />
          <p id={id("rate-hint")} className="field__hint">Annual rate. Enter 0 for an interest-free loan.</p>
          {errors.annualRate ? <p id={id("rate-error")} className="field__error">{errors.annualRate}</p> : null}
        </div>

        <div className="calc__field">
          <div className="calc__label-row">
            <label htmlFor={id("tenure")}>Loan tenure</label>
            <fieldset className="segmented">
              <legend className="visually-hidden">Tenure unit</legend>
              {(["years", "months"] as const).map((u) => (
                <label key={u} className="segmented__option">
                  <input type="radio" name={id("unit")} value={u} checked={unit === u} onChange={() => switchUnit(u)} />
                  <span>{u === "years" ? "Years" : "Months"}</span>
                </label>
              ))}
            </fieldset>
          </div>
          <input
            id={id("tenure")}
            className="field__control calc__number"
            inputMode="decimal"
            autoComplete="off"
            value={tenureText}
            onChange={(e) => setTenureText(e.target.value)}
            aria-invalid={Boolean(errors.tenureMonths)}
            aria-describedby={`${id("tenure-hint")}${errors.tenureMonths ? ` ${id("tenure-error")}` : ""}`}
          />
          <input
            type="range"
            className="calc__range"
            min={1}
            max={maxTenure}
            step={1}
            value={sliderTenure}
            onChange={(e) => setTenureText(e.target.value)}
            aria-label={`Loan tenure slider, in ${unit}`}
            aria-valuetext={`${sliderTenure} ${unit}`}
          />
          <p id={id("tenure-hint")} className="field__hint">
            {unit === "years" ? "In years. Part years are rounded to the nearest month." : "In whole months."}
          </p>
          {errors.tenureMonths ? <p id={id("tenure-error")} className="field__error">{errors.tenureMonths}</p> : null}
        </div>
      </form>

      <div className="calc__results" aria-labelledby={id("results-title")}>
        <ResultHeading id={id("results-title")} className="calc__results-title">
          Your estimate
        </ResultHeading>
        <dl className="calc__figures">
          <div className="calc__figure calc__figure--main">
            <dt>Monthly EMI</dt>
            {/* Keyed on the value so the figure replays a short highlight when it changes. */}
            <dd key={result ? result.emi : "none"} className="calc__pop notranslate" translate="no">
              {result ? formatInr(result.emi) : "—"}
            </dd>
          </div>
          <div className="calc__figure">
            <dt>Principal</dt>
            <dd className="notranslate" translate="no">{result ? formatInr(principal) : "—"}</dd>
          </div>
          <div className="calc__figure">
            <dt>Total interest</dt>
            <dd className="notranslate" translate="no">{result ? formatInr(result.totalInterest) : "—"}</dd>
          </div>
          <div className="calc__figure">
            <dt>Total repayment</dt>
            <dd className="notranslate" translate="no">{result ? formatInr(result.totalPayment) : "—"}</dd>
          </div>
        </dl>

        {result ? (
          <div className="calc__split">
            <div className="calc__bar" aria-hidden="true">
              <span className="calc__bar-principal" style={{ width: `${100 - interestShare}%` }} />
              <span className="calc__bar-interest" style={{ width: `${interestShare}%` }} />
            </div>
            <ul className="calc__legend">
              <li><span className="calc__swatch calc__swatch--principal" aria-hidden="true" />Principal {(100 - interestShare).toFixed(1)}%</li>
              <li><span className="calc__swatch calc__swatch--interest" aria-hidden="true" />Interest {interestShare.toFixed(1)}%</li>
            </ul>
          </div>
        ) : (
          <p className="calc__empty">Enter valid values to see your estimate.</p>
        )}

        <p className="calc__note">
          Estimate based on the reducing-balance method. Starting values are illustrative and are not a loan offer. Actual
          rates, fees and repayment schedules are set by the lending institution.
        </p>
        <p className="visually-hidden" aria-live="polite" aria-atomic="true">
          {announcement}
        </p>
      </div>

      {showSchedule && schedule.length > 0 ? (
        <details className="calc__schedule">
          <summary>Show year-by-year repayment breakdown</summary>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Year-by-year repayment breakdown">
            <table className="data-table">
              <caption className="visually-hidden">Principal and interest repaid each year, and balance at year end</caption>
              <thead>
                <tr>
                  <th scope="col">Year</th>
                  <th scope="col">Principal repaid</th>
                  <th scope="col">Interest paid</th>
                  <th scope="col">Balance at year end</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row.year}>
                    <th scope="row">{row.year}</th>
                    <td>{formatInr(row.principal)}</td>
                    <td>{formatInr(row.interest)}</td>
                    <td>{formatInr(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ) : null}
    </div>
  );
}
