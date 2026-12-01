import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { Loader2, Palette, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  BUILT_IN,
  DEFAULT_APPEARANCE,
  FONT_OPTIONS,
  WEIGHT_OPTIONS,
  appearanceCss,
  appearanceFontHref,
  cleanAppearance,
  isDefaultAppearance,
  type Appearance,
  type TextStyle,
} from "@/lib/appearance";
import { appearanceQuery } from "@/lib/appearanceQuery";
import { saveAppearanceFn } from "@/lib/appearanceFns.server";
import { useViewer } from "@/lib/viewer";

const COLOR_FIELDS: { key: keyof Appearance["colors"]; label: string; hint: string }[] = [
  { key: "primary", label: "Primary", hint: "Buttons, active menu item, links" },
  { key: "accent", label: "Accent", hint: "Chips, table headers, highlights" },
  { key: "background", label: "Background", hint: "Page background" },
  { key: "sidebar", label: "Sidebar", hint: "Left menu" },
  { key: "card", label: "Cards", hint: "Panels and dialogs" },
];

const TEXT_FIELDS: { key: "heading" | "subheading" | "paragraph"; label: string; hint: string; min: number; max: number }[] = [
  { key: "heading", label: "Headings", hint: "Page titles", min: 18, max: 48 },
  { key: "subheading", label: "Subheadings", hint: "Section and card titles", min: 13, max: 32 },
  { key: "paragraph", label: "Paragraphs", hint: "Body text; the size scales all text", min: 12, max: 20 },
];

const selectCls = "h-9 w-full rounded-md border border-border bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40";

function ColorInput({ id, value, fallback, onChange, disabled }: { id: string; value: string; fallback: string; onChange: (v: string) => void; disabled: boolean }) {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <div className="flex items-center gap-2">
      <input
        id={`${id}-picker`}
        type="color"
        aria-label={`${id} colour`}
        disabled={disabled}
        value={value || fallback}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        className="h-9 w-10 shrink-0 cursor-pointer rounded-md border border-border bg-background p-0.5 disabled:cursor-not-allowed"
      />
      <input
        id={id}
        disabled={disabled}
        value={text}
        placeholder={fallback}
        onChange={(e) => {
          setText(e.target.value);
          if (/^#[0-9a-f]{6}$/i.test(e.target.value)) onChange(e.target.value.toUpperCase());
          if (e.target.value === "") onChange("");
        }}
        className="tabular h-9 min-w-0 flex-1 rounded-md border border-border bg-background px-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary/40"
      />
    </div>
  );
}

export function AppearanceSettings() {
  const viewer = useViewer();
  const isAdmin = !!viewer?.isAdmin;
  const queryClient = useQueryClient();
  const router = useRouter();
  const { data: saved = DEFAULT_APPEARANCE } = useQuery(appearanceQuery);
  const [draft, setDraft] = useState<Appearance>(saved);
  const [saving, setSaving] = useState(false);
  useEffect(() => setDraft(saved), [saved]);

  const dirty = JSON.stringify(cleanAppearance(draft)) !== JSON.stringify(cleanAppearance(saved));
  const previewCss = appearanceCss(draft, "#appearance-preview");
  const previewFont = appearanceFontHref(draft);

  const setColor = (k: keyof Appearance["colors"], v: string) => setDraft((d) => ({ ...d, colors: { ...d.colors, [k]: v } }));
  const setText = (k: "heading" | "subheading" | "paragraph", patch: Partial<TextStyle>) => setDraft((d) => ({ ...d, [k]: { ...d[k], ...patch } }));

  const save = async (next: Appearance) => {
    setSaving(true);
    try {
      const res = await saveAppearanceFn({ data: next });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      queryClient.setQueryData(appearanceQuery.queryKey, res.appearance);
      await router.invalidate();
      toast.success(isDefaultAppearance(res.appearance) ? "Appearance reset to the Magnertia default for everyone." : "Appearance saved. Everyone sees the new look.");
    } catch (e) {
      toast.error((e as Error).message || "Couldn't save the appearance. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="card-soft mb-6 p-5" aria-labelledby="appearance-title">
      {previewFont && <link rel="stylesheet" href={previewFont} />}
      <style dangerouslySetInnerHTML={{ __html: previewCss }} />
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
            <Palette className="h-5 w-5" />
          </div>
          <div>
            <h2 id="appearance-title" className="font-display text-base font-semibold text-foreground">
              Appearance
            </h2>
            <p className="text-xs text-muted-foreground">
              Colours and text styles for the whole company. {isAdmin ? "Changes apply to everyone after you save." : "Only admins can change these."}
            </p>
          </div>
        </div>
        {isAdmin && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={saving || isDefaultAppearance(draft)}
              onClick={() => setDraft(DEFAULT_APPEARANCE)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" /> Reset to default
            </button>
            <button
              type="button"
              disabled={saving || !dirty}
              onClick={() => void save(draft)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save for everyone
            </button>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <fieldset className="flex flex-col gap-3" disabled={!isAdmin}>
            <legend className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Colours</legend>
            {COLOR_FIELDS.map((f) => (
              <div key={f.key} className="grid grid-cols-1 items-center gap-1 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-3">
                <label htmlFor={`color-${f.key}`} className="text-sm">
                  <span className="font-medium text-foreground">{f.label}</span>
                  <span className="block text-[11px] text-muted-foreground">{f.hint}</span>
                </label>
                <ColorInput id={`color-${f.key}`} value={draft.colors[f.key]} fallback={BUILT_IN.colors[f.key]} onChange={(v) => setColor(f.key, v)} disabled={!isAdmin} />
              </div>
            ))}
          </fieldset>

          {TEXT_FIELDS.map((f) => {
            const t = draft[f.key];
            const base = BUILT_IN[f.key];
            return (
              <fieldset key={f.key} className="flex flex-col gap-2" disabled={!isAdmin}>
                <legend className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {f.label} <span className="font-normal normal-case tracking-normal">· {f.hint}</span>
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,1fr)_minmax(0,1.4fr)]">
                  <label className="flex min-w-0 flex-col gap-1 text-[11px] text-muted-foreground">
                    Font
                    <select id={`${f.key}-font`} className={selectCls} value={t.font} onChange={(e) => setText(f.key, { font: e.target.value })}>
                      <option value="">Default (Inter)</option>
                      {FONT_OPTIONS.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex min-w-0 flex-col gap-1 text-[11px] text-muted-foreground">
                    Size (px)
                    <input
                      id={`${f.key}-size`}
                      type="number"
                      min={f.min}
                      max={f.max}
                      placeholder={String(base.size)}
                      value={t.size || ""}
                      onChange={(e) => setText(f.key, { size: e.target.value === "" ? 0 : Number(e.target.value) })}
                      className={cn(selectCls, "tabular")}
                    />
                  </label>
                  <label className="flex min-w-0 flex-col gap-1 text-[11px] text-muted-foreground">
                    Weight
                    <select id={`${f.key}-weight`} className={selectCls} value={t.weight || ""} onChange={(e) => setText(f.key, { weight: Number(e.target.value) || 0 })}>
                      <option value="">Default ({base.weight})</option>
                      {WEIGHT_OPTIONS.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex min-w-0 flex-col gap-1 text-[11px] text-muted-foreground">
                    Colour
                    <ColorInput id={`${f.key}-color`} value={t.color} fallback={base.color} onChange={(v) => setText(f.key, { color: v })} disabled={!isAdmin} />
                  </label>
                </div>
                {t.size !== 0 && (t.size < f.min || t.size > f.max) && (
                  <p className="text-[11px] text-destructive">
                    Size must be between {f.min} and {f.max} px; otherwise the default is kept.
                  </p>
                )}
              </fieldset>
            );
          })}
        </div>

        <div className="min-w-0">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Live preview{dirty ? " · not saved yet" : ""}</p>
          <div id="appearance-preview" className="overflow-hidden rounded-xl border border-border bg-background text-foreground font-sans">
            <div className="flex">
              <div className="w-24 shrink-0 bg-sidebar p-3 text-sidebar-foreground">
                <div className="mb-3 text-[11px] font-semibold opacity-70">Menu</div>
                <div className="mb-1 rounded-md bg-sidebar-primary px-2 py-1 text-[11px] font-semibold text-sidebar-primary-foreground">Finance</div>
                <div className="px-2 py-1 text-[11px] opacity-80">Sales</div>
                <div className="px-2 py-1 text-[11px] opacity-80">HRM</div>
              </div>
              <div className="min-w-0 flex-1 p-4">
                <h1 className="font-display text-2xl font-bold leading-tight">Accounts Payable</h1>
                <p className="mt-1 text-sm text-muted-foreground">Vendor bills awaiting payment this month.</p>
                <div className="mt-4 rounded-lg border border-border bg-card p-3 text-card-foreground">
                  <h2 className="font-display text-base font-semibold">Open invoices</h2>
                  <p className="mt-1">Three bills are due this week. Review them before Friday's payment run.</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">Due soon</span>
                    <button type="button" tabIndex={-1} className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                      Record payment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {!isAdmin && <p className="mt-2 text-xs text-muted-foreground">Ask an admin if the company look should change.</p>}
        </div>
      </div>
    </section>
  );
}
