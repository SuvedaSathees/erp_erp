/*
 * Date-range choices for page headers, worked out from today's date (not fixed months).
 * Ranges are written "01 Nov 2026 - 30 Nov 2026"; the Indian financial year runs April to March.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const fmt = (d: Date) => `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
const span = (a: Date, b: Date) => `${fmt(a)} - ${fmt(b)}`;
const monthEnd = (y: number, m: number) => new Date(y, m + 1, 0);

export type DateRangeOption = {
  /** Menu text, e.g. "November 2026 (Current Month)". */
  label: string;
  /** Short name, e.g. "November 2026". */
  name: string;
  /** "01 Nov 2026 - 30 Nov 2026". */
  range: string;
};

export function dateRangeOptions(now = new Date()): DateRangeOption[] {
  const y = now.getFullYear();
  const m = now.getMonth();
  const prev = new Date(y, m - 1, 1);
  const q = Math.floor(m / 3);
  const fyStart = m >= 3 ? y : y - 1;
  const fy = `FY ${fyStart}-${String((fyStart + 1) % 100).padStart(2, "0")}`;
  return [
    { label: `${LONG[m]} ${y} (Current Month)`, name: `${LONG[m]} ${y}`, range: span(new Date(y, m, 1), monthEnd(y, m)) },
    {
      label: `${LONG[prev.getMonth()]} ${prev.getFullYear()} (Previous Month)`,
      name: `${LONG[prev.getMonth()]} ${prev.getFullYear()}`,
      range: span(prev, monthEnd(prev.getFullYear(), prev.getMonth())),
    },
    { label: `Q${q + 1} ${y} (Quarter-to-Date)`, name: `Q${q + 1} ${y}`, range: span(new Date(y, q * 3, 1), monthEnd(y, q * 3 + 2)) },
    { label: `${fy} (Full Financial Year)`, name: fy, range: span(new Date(fyStart, 3, 1), new Date(fyStart + 1, 2, 31)) },
  ];
}

/** "01 Nov 2026 - 30 Nov 2026" -> "01–30 Nov 2026" when both ends are in the same month. */
export function compactRange(range: string) {
  const m = range.match(/^(\d{2})\s([A-Za-z]{3})\s(\d{4})\s*-\s*(\d{2})\s\2\s\3$/);
  return m ? `${m[1]}–${m[4]} ${m[2]} ${m[3]}` : range;
}
