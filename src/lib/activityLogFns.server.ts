import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { prisma } from "./prisma.server";
import { moduleLabel, ruleForPath } from "./modules";

// Activity Log (admins only): one list of everything the ERP records about saves and changes.
// The request middleware already blocks non-admins from this file; the handler checks again.

export type ActivitySource = "record" | "page" | "system";

export type ActivityLogEntry = {
  id: string;
  at: string; // ISO time
  source: ActivitySource;
  module: string; // department module label, e.g. "Business Development"
  area: string; // the page or record type, e.g. "Market Research"
  record: string | null; // record name, when there is one
  user: string;
  action: string;
  details: string | null;
  path: string | null; // page to open, when known
};

async function requireAdmin() {
  const { viewerFromHeaders } = await import("./auth.server");
  const viewer = await viewerFromHeaders(getRequest().headers);
  if (!viewer?.isAdmin) throw new Error("Only admins can see the activity log.");
  return viewer;
}

const LIMIT = 1000;

const titleCase = (s: string) =>
  s
    .replace(/[-_.]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());

const moduleOfPath = (path: string) => {
  const rule = ruleForPath(path);
  return rule.kind === "module" ? moduleLabel(rule.module) : "General";
};

// Page Activity History lines carry display strings ("06 Dec 2026", "14:05" or "02:05 pm"); newer lines also
// carry an ISO "at". Times were entered in India, so parse them as IST.
function entryTime(item: Record<string, unknown>, fallback: Date): Date {
  if (typeof item.at === "string" && !Number.isNaN(Date.parse(item.at))) return new Date(item.at);
  const date = typeof item.date === "string" ? item.date : "";
  const time = typeof item.time === "string" ? item.time : "";
  const parsed = Date.parse(`${date} ${time} GMT+0530`.trim());
  if (date && !Number.isNaN(parsed)) return new Date(parsed);
  const dayOnly = Date.parse(`${date} GMT+0530`);
  return date && !Number.isNaN(dayOnly) ? new Date(dayOnly) : fallback;
}

export const listActivityLogFn = createServerFn({ method: "GET" }).handler(async (): Promise<ActivityLogEntry[]> => {
  await requireAdmin();

  const [recordLogs, datasets, audits] = await Promise.all([
    // 1) Logs written by the server whenever a module record is created, saved, submitted or reviewed.
    prisma.developmentActivityLog.findMany({
      take: LIMIT,
      orderBy: { timestamp: "desc" },
      include: { record: { select: { moduleType: true, projectName: true } } },
    }),
    // 2) Each page's own "Activity History" list (stored as a JSON list on the page's dataset row).
    prisma.developmentRecord.findMany({
      where: { recordCode: { startsWith: "dataset:" } },
      select: { id: true, formCode: true, projectName: true, formData: true, updatedAt: true },
    }),
    // 3) System audit log: assistant/agent saves, appearance changes, sign-ins.
    prisma.auditLog.findMany({ take: LIMIT, orderBy: { timestamp: "desc" } }),
  ]);

  const out: ActivityLogEntry[] = [];

  for (const l of recordLogs) {
    const moduleType = l.record?.moduleType ?? "";
    if (moduleType.startsWith("dataset:")) continue;
    out.push({
      id: `r-${l.id}`,
      at: l.timestamp.toISOString(),
      source: "record",
      module: "Development",
      area: titleCase(moduleType) || "Record",
      record: l.record?.projectName || null,
      user: l.user || "System",
      action: l.action,
      details: l.description || null,
      path: null,
    });
  }

  for (const d of datasets) {
    const list = (d.formData as Record<string, unknown> | null)?.activityHistory;
    if (!Array.isArray(list) || list.length === 0) continue;
    const key = d.formCode || "";
    const path = key ? "/" + key.split(".").join("/") : null;
    list.forEach((raw, i) => {
      if (!raw || typeof raw !== "object") return;
      const item = raw as Record<string, unknown>;
      out.push({
        id: `p-${d.id}-${String(item.id ?? i)}`,
        at: entryTime(item, d.updatedAt).toISOString(),
        source: "page",
        module: path ? moduleOfPath(path) : "General",
        area: d.projectName || titleCase(key.split(".").pop() ?? key),
        record: null,
        user: typeof item.user === "string" && item.user.trim() ? item.user : "Unknown user",
        action: typeof item.action === "string" ? item.action : "Activity",
        details: typeof item.status === "string" ? item.status : null,
        path,
      });
    });
  }

  for (const a of audits) {
    out.push({
      id: `s-${a.id}`,
      at: a.timestamp.toISOString(),
      source: "system",
      module: titleCase(a.module) || "System",
      area: a.entity ? titleCase(a.entity) : titleCase(a.module) || "System",
      record: a.entityId ?? null,
      user: a.performedBy || "System",
      action: a.action,
      details: a.description ?? null,
      path: null,
    });
  }

  out.sort((x, y) => (x.at < y.at ? 1 : x.at > y.at ? -1 : 0));
  return out.slice(0, LIMIT * 2);
});
