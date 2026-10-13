import { labelOf, setNativeValue } from "@/lib/formCapture";

/*
 * Describe the form the user is working in, and fill it with values from the AI assistant.
 * Fields are keyed "<label>#<n>" (n = occurrence of that label), the same keys the assistant
 * receives and sends back. Filled fields are highlighted until the user edits them; nothing is
 * saved - the user still clicks the form's own Save.
 */

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const SELECTOR =
  "input:not([type=hidden]):not([type=file]):not([type=password]):not([type=search]):not([type=button]):not([type=submit]):not([type=reset]), select, textarea";

export type FormFieldInfo = { key: string; label: string; type: string; value: string; options?: string[] };

const visible = (el: Element) => {
  const r = (el as HTMLElement).getBoundingClientRect();
  return r.width > 0 || r.height > 0;
};

function fieldsIn(container: HTMLElement): { el: Field; key: string; label: string }[] {
  const seen = new Map<string, number>();
  const out: { el: Field; key: string; label: string }[] = [];
  container.querySelectorAll<Field>(SELECTOR).forEach((el, i) => {
    if (el.closest("[data-assistant-panel], [role=menu], [data-no-autofill]") || el.disabled || !visible(el)) return;
    if (!(el instanceof HTMLSelectElement) && el.readOnly) return;
    // fields inside a dialog only belong to that dialog's form
    if (container.tagName === "MAIN" && el.closest('[role="dialog"]')) return;
    const label = labelOf(el, container, i);
    const n = seen.get(label) ?? 0;
    seen.set(label, n + 1);
    out.push({ el, key: `${label}#${n}`, label });
  });
  return out;
}

/** The form the user is working in: the open dialog if it has fields, otherwise the page. */
export function activeFormContainer(): HTMLElement | null {
  const dialogs = [...document.querySelectorAll<HTMLElement>('[role="dialog"]')].filter(
    (d) => visible(d) && !d.closest("[data-assistant-panel]") && d.querySelector(SELECTOR),
  );
  return dialogs.pop() ?? document.querySelector("main");
}

export function describeForm(container: HTMLElement | null, limit = 80): FormFieldInfo[] {
  if (!container) return [];
  return fieldsIn(container)
    .slice(0, limit)
    .map(({ el, key, label }) => {
      const info: FormFieldInfo = {
        key,
        label,
        type: el instanceof HTMLSelectElement ? "select" : el instanceof HTMLTextAreaElement ? "textarea" : el.type || "text",
        value: el instanceof HTMLInputElement && el.type === "checkbox" ? (el.checked ? "yes" : "no") : el.value,
      };
      if (el instanceof HTMLSelectElement) info.options = [...el.options].map((o) => o.value || o.text).filter(Boolean).slice(0, 40);
      return info;
    });
}

/** True when the form looks like it records a bill (invoice/receipt/ticket/amount fields). */
export function looksLikeBillForm(fields: FormFieldInfo[]) {
  return fields.some((f) => /invoice|bill|receipt|ticket|amount|gst|tax|vendor|supplier|total|pnr/i.test(f.label));
}

function normalise(el: Field, value: string): string | null {
  const v = value.trim();
  if (el instanceof HTMLSelectElement) {
    const opt = [...el.options].find(
      (o) => o.value.toLowerCase() === v.toLowerCase() || o.text.trim().toLowerCase() === v.toLowerCase(),
    );
    return opt ? opt.value : null;
  }
  if (el instanceof HTMLInputElement) {
    if (el.type === "number") {
      const n = v.replace(/[₹,\s]/g, "").replace(/[^\d.-]/g, "");
      return n && !Number.isNaN(Number(n)) ? n : null;
    }
    if (el.type === "date") return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
  }
  return v;
}

const HIGHLIGHT = "ai-filled";

function highlight(el: Field) {
  el.classList.add(HIGHLIGHT);
  el.style.outline = "2px solid var(--primary)";
  el.style.outlineOffset = "1px";
  el.style.backgroundColor = "color-mix(in oklab, var(--primary) 7%, transparent)";
  const clear = () => {
    el.classList.remove(HIGHLIGHT);
    el.style.outline = "";
    el.style.outlineOffset = "";
    el.style.backgroundColor = "";
  };
  // our own input event has already fired; the next one is the user's edit
  setTimeout(() => el.addEventListener("input", clear, { once: true }), 0);
}

/** Fill fields by key. Returns the labels that were filled and an undo function. */
export function fillForm(container: HTMLElement | null, fills: { key: string; value: string }[]) {
  const applied: string[] = [];
  const previous: { el: Field; value: string; checked?: boolean }[] = [];
  if (!container) return { applied, undo: () => {} };
  const byKey = new Map(fieldsIn(container).map((f) => [f.key, f]));
  // keys without "#n" mean the first field with that label
  for (const fill of fills) {
    const f = byKey.get(fill.key) ?? byKey.get(`${fill.key}#0`);
    if (!f) continue;
    const { el } = f;
    if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
      const want = /^(yes|true|1|checked)$/i.test(fill.value.trim());
      if (el.checked !== want) {
        previous.push({ el, value: el.value, checked: el.checked });
        el.click();
      }
      highlight(el);
      applied.push(f.label);
      continue;
    }
    const value = normalise(el, fill.value);
    if (value == null || value === el.value) continue;
    previous.push({ el, value: el.value });
    setNativeValue(el, value);
    highlight(el);
    applied.push(f.label);
  }
  container.querySelector(`.${HIGHLIGHT}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
  const undo = () => {
    for (const p of previous.reverse()) {
      if (p.checked != null && p.el instanceof HTMLInputElement) {
        if (p.el.checked !== p.checked) p.el.click();
      } else setNativeValue(p.el, p.value);
      p.el.classList.remove(HIGHLIGHT);
      p.el.style.outline = "";
      p.el.style.backgroundColor = "";
    }
  };
  return { applied, undo };
}
