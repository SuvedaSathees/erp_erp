// Form completion: the share of a record's fields that are filled in.
// Used for the development modules' scores until real assessments exist.

/** Keys that are outputs or bookkeeping, not answers someone types into the form. */
const NOT_A_FIELD =
  /(Score|score|Readiness|readiness)$|^(id|avatar|auditTrail|attachments|reviewers|workflowStatus|status|stages|createdOn|dateCreated|lastModified|lastModifiedBy|lastUpdated|createdAt|createdBy|updatedAt|updatedBy|moduleType|recordCode|projectName|ownerName|formCode|approvalDecision|approvalDate|reviewComments|aiAssessment|aiAnalytics|readinessSummary|summary|keyHighlights|recommendation|currentStage|currentStageLabel|stageHistory)$|(Id|Avatar|Url)$/;

export type Tally = { filled: number; total: number };

function walk(value: unknown, path: string, include: (path: string) => boolean, into: Tally) {
  const key = path.split(".").pop() ?? "";
  if (path && NOT_A_FIELD.test(key)) return;
  if (Array.isArray(value)) {
    if (!include(path)) return;
    into.total++;
    if (value.length > 0) into.filled++;
    return;
  }
  if (value !== null && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k, include, into);
    return;
  }
  if (typeof value === "boolean" || !include(path)) return; // a switch is always "answered"
  into.total++;
  if (typeof value === "number" ? value !== 0 : typeof value === "string" ? value.trim() !== "" : value != null) {
    into.filled++;
  }
}

/** Filled and total fields in `value`; with `match`, only fields whose path ("section.field") matches. */
export function tallyFields(value: unknown, match?: RegExp): Tally {
  const into: Tally = { filled: 0, total: 0 };
  walk(value, "", match ? (p) => match.test(p) : () => true, into);
  return into;
}

/** Whole-number percentage of the fields that are filled (0 when there are none). */
export function completionPct(value: unknown, match?: RegExp): number {
  const { filled, total } = tallyFields(value, match);
  return total > 0 ? Math.round((filled / total) * 100) : 0;
}

/** Weighted average of section percentages, rounded. Weights need not add up to 1. */
export function weighted(parts: [pct: number, weight: number][]): number {
  const w = parts.reduce((s, [, x]) => s + x, 0);
  return w > 0 ? Math.round(parts.reduce((s, [p, x]) => s + p * x, 0) / w) : 0;
}

export type SectionSpec = { label: string; fields: readonly string[] };

/**
 * Completion of each named section of a form. A section lists top-level field names or
 * sub-object names ("securityPolicy" covers every field inside it). `overall` covers the whole form.
 */
export function scoreSections<K extends string>(input: unknown, sections: Record<K, SectionSpec>) {
  const pct = {} as Record<K, number>;
  const lines: [string, Tally][] = [];
  for (const key of Object.keys(sections) as K[]) {
    const { label, fields } = sections[key];
    const tally = tallyFields(input, new RegExp(`^(${fields.join("|")})(\\.|$)`));
    pct[key] = tally.total > 0 ? Math.round((tally.filled / tally.total) * 100) : 0;
    lines.push([label, tally]);
  }
  const overall = tallyFields(input);
  return {
    pct,
    overall,
    overallPct: overall.total > 0 ? Math.round((overall.filled / overall.total) * 100) : 0,
    highlights: completionHighlights(lines),
  };
}

/** Plain-language status lines: "Power system: 6 of 9 fields filled". */
export function completionHighlights(sections: [label: string, tally: Tally][]): string[] {
  return sections
    .filter(([, t]) => t.total > 0)
    .map(([label, t]) => `${label}: ${t.filled} of ${t.total} fields filled`);
}

/** What to do next, from the overall completion. */
/** Plain-words band for a 0–100 score; 0 means nothing has been scored yet. */
export function scoreBand(pct: number): string {
  if (!Number.isFinite(pct) || pct <= 0) return "Not scored yet";
  if (pct >= 90) return "Excellent";
  if (pct >= 80) return "Very good";
  if (pct >= 70) return "Good";
  if (pct >= 50) return "Fair";
  return "Needs work";
}

export function completionRecommendation(overall: Tally, nextStep: string): string {
  const left = overall.total - overall.filled;
  if (overall.total === 0 || overall.filled === 0) return "Start filling in the form";
  if (left === 0) return nextStep;
  return `Fill in the remaining ${left} field${left === 1 ? "" : "s"} before review`;
}
