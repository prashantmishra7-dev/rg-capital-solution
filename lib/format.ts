const inrFormatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const numberFormatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹12,34,567 (Indian digit grouping, no paise). */
export function formatInr(value: number): string {
  return inrFormatter.format(Math.round(value));
}

export function formatIndianNumber(value: number): string {
  return numberFormatter.format(Math.round(value));
}

/** Screen-reader friendly amount, e.g. "12,34,567 rupees". */
export function spokenInr(value: number): string {
  return `${formatIndianNumber(value)} rupees`;
}

/** Parses user-typed amounts like "5,00,000" or "₹ 500000". Returns NaN when empty or invalid. */
export function parseAmount(raw: string): number {
  const cleaned = raw.replace(/[₹,\s]/g, "");
  if (cleaned === "" || !/^\d*\.?\d*$/.test(cleaned)) return Number.NaN;
  return Number(cleaned);
}

const dateFormatter = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(`${iso}T00:00:00+05:30`));
}
