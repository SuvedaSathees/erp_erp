// Company-wide look of the ERP, set by an admin in Settings → Appearance and applied on every page
// (server-rendered, so the old look never flashes). Empty values keep the built-in design.

export type TextStyle = { font: string; size: number; weight: number; color: string };

export type Appearance = {
  colors: { primary: string; accent: string; background: string; sidebar: string; card: string };
  heading: TextStyle;
  subheading: TextStyle;
  paragraph: TextStyle;
};

const blankText = (): TextStyle => ({ font: "", size: 0, weight: 0, color: "" });

export const DEFAULT_APPEARANCE: Appearance = {
  colors: { primary: "", accent: "", background: "", sidebar: "", card: "" },
  heading: blankText(),
  subheading: blankText(),
  paragraph: blankText(),
};

/** What the built-in design uses, shown as the starting value in the pickers. */
export const BUILT_IN = {
  colors: { primary: "#0A3C75", accent: "#E2EDF7", background: "#FAF9F5", sidebar: "#06101E", card: "#FFFFFF" },
  heading: { font: "Inter", size: 28, weight: 700, color: "#14202E" },
  subheading: { font: "Inter", size: 18, weight: 600, color: "#14202E" },
  paragraph: { font: "Inter", size: 16, weight: 400, color: "#14202E" },
} as const;

/** Fonts offered (all on Google Fonts). */
export const FONT_OPTIONS = [
  "Inter",
  "Roboto",
  "Open Sans",
  "Lato",
  "Poppins",
  "Montserrat",
  "Nunito Sans",
  "Work Sans",
  "IBM Plex Sans",
  "Source Sans 3",
  "Noto Sans",
  "DM Sans",
  "Manrope",
  "Merriweather",
  "Lora",
  "Playfair Display",
] as const;

export const WEIGHT_OPTIONS = [300, 400, 500, 600, 700, 800] as const;

const HEX = /^#[0-9a-f]{6}$/i;
const color = (v: unknown) => (typeof v === "string" && HEX.test(v.trim()) ? v.trim().toUpperCase() : "");
const font = (v: unknown) => (typeof v === "string" && (FONT_OPTIONS as readonly string[]).includes(v) ? v : "");
const clamp = (v: unknown, lo: number, hi: number) => (typeof v === "number" && v >= lo && v <= hi ? Math.round(v) : 0);
const weight = (v: unknown) => ((WEIGHT_OPTIONS as readonly number[]).includes(v as number) ? (v as number) : 0);

function cleanText(v: unknown, lo: number, hi: number): TextStyle {
  const t = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  return { font: font(t.font), size: clamp(t.size, lo, hi), weight: weight(t.weight), color: color(t.color) };
}

/** Accept only known fonts, #RRGGBB colours, sizes in range and listed weights (the result is put into CSS). */
export function cleanAppearance(v: unknown): Appearance {
  const a = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const c = (a.colors && typeof a.colors === "object" ? a.colors : {}) as Record<string, unknown>;
  return {
    colors: { primary: color(c.primary), accent: color(c.accent), background: color(c.background), sidebar: color(c.sidebar), card: color(c.card) },
    heading: cleanText(a.heading, 18, 48),
    subheading: cleanText(a.subheading, 13, 32),
    paragraph: cleanText(a.paragraph, 12, 20),
  };
}

export const isDefaultAppearance = (a: Appearance) => JSON.stringify(cleanAppearance(a)) === JSON.stringify(DEFAULT_APPEARANCE);

/** Black or white text, whichever reads better on the colour. */
function onColor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const lin = (x: number) => {
    const s = x / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L > 0.4 ? "#0B1420" : "#FFFFFF";
}

const family = (f: string) => `"${f}", system-ui, sans-serif`;

function textRules(sel: string, t: TextStyle) {
  const r: string[] = [];
  if (t.font) r.push(`font-family:${family(t.font)}`);
  if (t.size) r.push(`font-size:${t.size}px`);
  if (t.weight) r.push(`font-weight:${t.weight}`);
  if (t.color) r.push(`color:${t.color}`);
  return r.length ? `${sel}{${r.join(";")}}` : "";
}

/**
 * CSS for an appearance. `scope` limits it to one element (the live preview); without it the rules
 * apply to the whole app. Headings = h1 (page titles); subheadings = h2/h3 (section titles); paragraph =
 * body text (font, colour, base size: Tailwind sizes are in rem, so the base size scales all text).
 */
export function appearanceCss(input: Appearance, scope?: string): string {
  const a = cleanAppearance(input);
  const root = scope ?? ":root";
  const vars: string[] = [];
  const { primary, accent, background, sidebar, card } = a.colors;
  if (primary) {
    const fg = onColor(primary);
    vars.push(`--primary:${primary}`, `--primary-foreground:${fg}`, `--blue-brand:${primary}`, `--ring:${primary}`, `--sidebar-primary:${primary}`, `--sidebar-primary-foreground:${fg}`, `--sidebar-ring:${primary}`, `--widget-accent-default:${primary}`);
  }
  if (accent) vars.push(`--secondary:${accent}`, `--accent:${accent}`, `--blue-soft:${accent}`, `--secondary-foreground:${onColor(accent) === "#FFFFFF" ? "#FFFFFF" : primary || "var(--blue-brand)"}`, `--accent-foreground:${onColor(accent) === "#FFFFFF" ? "#FFFFFF" : primary || "var(--blue-brand)"}`);
  if (background) vars.push(`--background:${background}`, `--beige-bg:${background}`);
  if (sidebar) vars.push(`--sidebar:${sidebar}`, `--sidebar-foreground:${onColor(sidebar)}`);
  if (card) vars.push(`--card:${card}`, `--popover:${card}`);
  const p = a.paragraph;
  if (p.font) vars.push(`--font-sans:${family(p.font)}`);
  if (p.color) vars.push(`--foreground:${p.color}`, `--card-foreground:${p.color}`);
  if (a.heading.font || a.subheading.font) vars.push(`--font-display:${family(a.heading.font || a.subheading.font || "Inter")}`);

  const css: string[] = [];
  if (vars.length) css.push(`${root}{${vars.join(";")}}`);
  if (p.size) css.push(scope ? `${scope}{font-size:${p.size}px}` : `html{font-size:${p.size}px}`);
  if (p.weight) css.push(`${scope ?? "body"}{font-weight:${p.weight}}`);
  const s = scope ? `${scope} ` : "";
  css.push(textRules(`${s}h1`, a.heading), textRules(`${s}h2,${s}h3`, a.subheading));
  if (p.font || p.color) css.push(`${scope ?? "body"}{${[p.font && `font-family:${family(p.font)}`, p.color && `color:${p.color}`].filter(Boolean).join(";")}}`);
  return css.filter(Boolean).join("\n");
}

/** Google Fonts stylesheet for the fonts an appearance uses (Inter is always loaded). */
export function appearanceFontHref(input: Appearance): string | null {
  const a = cleanAppearance(input);
  const fonts = [...new Set([a.heading.font, a.subheading.font, a.paragraph.font].filter((f) => f && f !== "Inter"))];
  if (!fonts.length) return null;
  return `https://fonts.googleapis.com/css2?${fonts.map((f) => `family=${f.replace(/ /g, "+")}:wght@300;400;500;600;700;800`).join("&")}&display=swap`;
}
