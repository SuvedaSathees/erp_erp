// Indian fiscal year: 1 April to 31 March, written "FY 2026-27".

/** The fiscal year a date falls in. */
export function fiscalYearOf(date: Date): string {
  const startYear = date.getMonth() >= 3 ? date.getFullYear() : date.getFullYear() - 1;
  return `FY ${startYear}-${String(startYear + 1).slice(2)}`;
}

/** First instant of the fiscal year and first instant of the next one (UTC), or null for an unreadable label. */
export function fiscalYearRange(label: string): { start: Date; end: Date } | null {
  const m = /(\d{4})/.exec(label);
  if (!m) return null;
  const startYear = Number(m[1]);
  return { start: new Date(Date.UTC(startYear, 3, 1)), end: new Date(Date.UTC(startYear + 1, 3, 1)) };
}

/** The current fiscal year and the `count - 1` before it, newest first. */
export function recentFiscalYears(count = 3, today = new Date()): string[] {
  const startYear = Number(fiscalYearOf(today).slice(3, 7));
  return Array.from({ length: count }, (_, i) => `FY ${startYear - i}-${String(startYear - i + 1).slice(2)}`);
}

export const company = {
  name: "Magnertia",
  tagline: "EV Manufacturing",
  currency: "INR",
  fiscalYear: fiscalYearOf(new Date()),
};
