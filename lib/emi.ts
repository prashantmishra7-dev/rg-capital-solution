/**
 * EMI maths using the standard reducing-balance formula:
 *   EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
 * where P is principal, r the monthly rate (annual % / 12 / 100) and n the
 * number of monthly instalments. With r = 0 the EMI is P / n.
 */
export interface EmiInput {
  principal: number;
  annualRate: number;
  tenureMonths: number;
}

export interface EmiResult {
  emi: number;
  totalPayment: number;
  totalInterest: number;
}

export type EmiValidation = { ok: true; value: EmiInput } | { ok: false; errors: Partial<Record<keyof EmiInput, string>> };

export const EMI_LIMITS = {
  minPrincipal: 1000,
  maxPrincipal: 100_000_000,
  minRate: 0,
  maxRate: 50,
  minTenureMonths: 1,
  maxTenureMonths: 480,
} as const;

export function validateEmiInput(input: EmiInput): EmiValidation {
  const errors: Partial<Record<keyof EmiInput, string>> = {};
  const { principal, annualRate, tenureMonths } = input;

  if (!Number.isFinite(principal) || principal < EMI_LIMITS.minPrincipal || principal > EMI_LIMITS.maxPrincipal) {
    errors.principal = `Enter a loan amount between ₹${EMI_LIMITS.minPrincipal.toLocaleString("en-IN")} and ₹${EMI_LIMITS.maxPrincipal.toLocaleString("en-IN")}.`;
  }
  if (!Number.isFinite(annualRate) || annualRate < EMI_LIMITS.minRate || annualRate > EMI_LIMITS.maxRate) {
    errors.annualRate = `Enter an interest rate between ${EMI_LIMITS.minRate}% and ${EMI_LIMITS.maxRate}% a year.`;
  }
  if (
    !Number.isFinite(tenureMonths) ||
    !Number.isInteger(tenureMonths) ||
    tenureMonths < EMI_LIMITS.minTenureMonths ||
    tenureMonths > EMI_LIMITS.maxTenureMonths
  ) {
    errors.tenureMonths = `Enter a tenure between ${EMI_LIMITS.minTenureMonths} and ${EMI_LIMITS.maxTenureMonths} months (40 years), in whole months.`;
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: input };
}

export function calculateEmi({ principal, annualRate, tenureMonths }: EmiInput): EmiResult {
  const r = annualRate / 12 / 100;
  const n = tenureMonths;
  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

/** Converts a tenure entered in years or months into whole months. */
export function toMonths(value: number, unit: "years" | "months"): number {
  return unit === "years" ? Math.round(value * 12) : value;
}
