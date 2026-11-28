import React, { useEffect, useRef, useState } from "react";
import { ClipboardCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/* ===========================================================================
   Form completion banner
   ---------------------------------------------------------------------------
   Scores are how much of the form on this page is filled in: the overall
   gauge counts every field, and the smaller gauges count the fields in each
   section (card) of the form. There is no AI scoring behind these numbers.
   Pages without a form show no banner.
   =========================================================================== */

export interface ScoreItem {
  label: string;
  score: number;
  max?: number;
  sub?: string;
  size?: "normal" | "large";
}

function toneFor(score: number) {
  if (score >= 100) return "text-success";
  if (score >= 70) return "text-primary";
  if (score >= 40) return "text-warning";
  return "text-destructive";
}

export function ScoreGauge({ label, score, max = 100, sub, size = "normal" }: ScoreItem) {
  const pct = Math.min(100, Math.max(0, (score / max) * 100));
  const isLarge = size === "large";
  const circleSize = isLarge ? 84 : 64;
  const radius = isLarge ? 36 : 26;
  const stroke = isLarge ? 7 : 5;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (circumference * pct) / 100;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-border bg-card text-center shadow-xs",
        isLarge ? "p-4" : "p-3",
      )}
    >
      <div className="relative grid place-items-center" style={{ width: circleSize, height: circleSize }}>
        <svg
          className="-rotate-90 transform"
          width={circleSize}
          height={circleSize}
          viewBox={`0 0 ${circleSize} ${circleSize}`}
          aria-hidden
        >
          <circle
            cx={circleSize / 2}
            cy={circleSize / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={stroke}
            className="text-muted"
            fill="transparent"
          />
          <circle
            cx={circleSize / 2}
            cy={circleSize / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={stroke}
            className={cn("transition-all duration-500 ease-out", toneFor(pct))}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className={cn("font-display font-bold text-foreground tabular", isLarge ? "text-xl" : "text-sm")}>
            {Math.round(pct)}%
          </span>
        </div>
      </div>
      <span
        title={label}
        className={cn("max-w-[125px] truncate font-bold text-foreground", isLarge ? "mt-2 text-xs" : "mt-1.5 text-[11px]")}
      >
        {label}
      </span>
      {sub && <span className="max-w-[120px] truncate text-[10px] font-medium text-muted-foreground tabular">{sub}</span>}
    </div>
  );
}

/* ---------- measuring the form ---------- */

type SectionCompletion = { label: string; filled: number; total: number };
type Completion = { filled: number; total: number; sections: SectionCompletion[] };

const FIELD_SELECTOR = [
  "input:not([type=hidden]):not([type=search]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=button]):not([type=submit]):not([type=reset]):not([type=range]):not([type=color])",
  "textarea",
  "select",
  "button[role=combobox]",
].join(",");

/** Search boxes, filter dropdowns and anything in a dialog or the banner itself are not form fields. */
function isFormField(el: HTMLElement): boolean {
  if ((el as HTMLInputElement).disabled || el.getAttribute("aria-disabled") === "true") return false;
  if ((el as HTMLInputElement).readOnly) return false;
  if (el.closest("[role=dialog], [data-completion-ignore], header, nav, table, [role=tablist]")) return false;
  const hint = `${el.getAttribute("placeholder") ?? ""} ${el.getAttribute("aria-label") ?? ""}`.toLowerCase();
  if (/search|filter/.test(hint)) return false;
  if (el.getAttribute("role") === "combobox" && /^all\b/i.test((el.textContent ?? "").trim())) return false;
  // Hidden (e.g. inside a collapsed panel) fields still count; fields in inactive tabs are not in the page at all.
  return true;
}

function isFilled(el: HTMLElement): boolean {
  if (el.getAttribute("role") === "combobox") {
    return !el.hasAttribute("data-placeholder") && (el.textContent ?? "").trim() !== "";
  }
  const value = ((el as HTMLInputElement).value ?? "").trim();
  // Number boxes start at 0, so 0 counts as not filled in yet.
  if ((el as HTMLInputElement).type === "number") return value !== "" && Number(value) !== 0;
  return value !== "";
}

function sectionLabel(el: HTMLElement, index: number): { key: Element | null; label: string } {
  const card = el.closest("[data-slot=card]");
  if (!card) return { key: null, label: "Other fields" };
  const title = card.querySelector("[data-slot=card-title], h2, h3, h4");
  const text = (title?.textContent ?? "").replace(/\s+/g, " ").trim();
  return { key: card, label: text || `Section ${index + 1}` };
}

function measure(root: Element): Completion {
  const fields = Array.from(root.querySelectorAll<HTMLElement>(FIELD_SELECTOR)).filter(isFormField);
  const bySection = new Map<Element | null, SectionCompletion>();
  let filled = 0;
  for (const el of fields) {
    const done = isFilled(el);
    if (done) filled++;
    const { key, label } = sectionLabel(el, bySection.size);
    const section = bySection.get(key) ?? { label, filled: 0, total: 0 };
    section.total++;
    if (done) section.filled++;
    bySection.set(key, section);
  }
  const sections = Array.from(bySection.values())
    .filter((s) => s.total >= 2)
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);
  return { filled, total: fields.length, sections };
}

/** Live completion of the form in the page's <main>, re-measured as people type or the form changes. */
function useFormCompletion(anchor: React.RefObject<HTMLElement | null>): Completion | null {
  const [completion, setCompletion] = useState<Completion | null>(null);
  useEffect(() => {
    const root = anchor.current?.closest("main") ?? document.querySelector("main");
    if (!root) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = measure(root);
        setCompletion((prev) =>
          prev && prev.filled === next.filled && prev.total === next.total && JSON.stringify(prev.sections) === JSON.stringify(next.sections)
            ? prev
            : next,
        );
      });
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-placeholder", "value", "disabled"] });
    root.addEventListener("input", update, true);
    root.addEventListener("change", update, true);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener("input", update, true);
      root.removeEventListener("change", update, true);
    };
  }, [anchor]);
  return completion;
}

/** Fewer fields than this is a toolbar, not a form. */
const MIN_FIELDS = 4;

export interface ProductScoreBannerProps {
  /** Kept for existing callers; the banner always measures the form on the page. */
  submoduleKey?: string;
  className?: string;
}

export function ProductScoreBanner({ className }: ProductScoreBannerProps) {
  const anchor = useRef<HTMLDivElement>(null);
  const completion = useFormCompletion(anchor);
  const show = completion !== null && completion.total >= MIN_FIELDS;
  const overall = show ? (completion.filled / completion.total) * 100 : 0;
  const stage = overall >= 100 ? "Complete" : overall > 0 ? "In progress" : "Not started";

  return (
    <div ref={anchor} data-completion-ignore className={cn(!show && "hidden")}>
      {show && (
        <div className={cn("grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7", className)}>
          <ScoreGauge
            label="Form completion"
            score={overall}
            sub={`${completion.filled} of ${completion.total} fields`}
          />
          {completion.sections.map((s) => (
            <ScoreGauge
              key={s.label}
              label={s.label}
              score={(s.filled / s.total) * 100}
              sub={`${s.filled} of ${s.total} filled`}
            />
          ))}
          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-3 text-center shadow-xs">
            <div className="rounded-full bg-secondary p-2 text-primary">
              <ClipboardCheck className="h-6 w-6" />
            </div>
            <span className="mt-2 text-xs font-bold text-foreground">Form status</span>
            <span className="text-[11px] font-bold text-primary">{stage}</span>
            <span className="mt-0.5 text-[10px] text-muted-foreground">Based on fields filled</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Aliases for clear semantic usage across modules
export const ModuleScoreBanner = ProductScoreBanner;
export const ScoreBanner = ProductScoreBanner;
