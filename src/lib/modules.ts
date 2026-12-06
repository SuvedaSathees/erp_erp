// Department modules for access control. Admins pick which of these each person can open.
// Shared by the server (request checks) and the browser (sidebar, page guard), so no secrets here.

export type ModuleDef = {
  key: string;
  label: string;
  group: "Development" | "Management" | "Professionals" | "Government Affairs";
  /** Path prefixes that belong to this module (longest match wins). */
  prefixes: string[];
};

export const MODULES: ModuleDef[] = [
  { key: "business-development", label: "Business Development", group: "Development", prefixes: ["/development/business-development"] },
  { key: "product-development", label: "Product Development", group: "Development", prefixes: ["/development/product-development", "/product-development"] },
  { key: "manufacturing-development", label: "Manufacturing Development", group: "Development", prefixes: ["/development/manufacturing-development", "/manufacturing-development"] },
  { key: "research-innovation", label: "Research, Innovation & IP", group: "Development", prefixes: ["/development/research-innovation", "/development/ip-development"] },
  { key: "strategy", label: "Strategy", group: "Management", prefixes: ["/management/strategy-management"] },
  { key: "executive", label: "Executive", group: "Management", prefixes: ["/management/executive-management"] },
  { key: "organization", label: "Organization & Administration", group: "Management", prefixes: ["/management/administration-management", "/administration"] },
  { key: "sales", label: "Sales", group: "Management", prefixes: ["/management/sales-management"] },
  { key: "marketing", label: "Marketing", group: "Management", prefixes: ["/management/marketing-management"] },
  { key: "crm", label: "CRM", group: "Management", prefixes: ["/management/crm-management"] },
  { key: "hrm", label: "HRM", group: "Management", prefixes: ["/management/hrm-management"] },
  {
    key: "finance",
    label: "Finance & Accounting",
    group: "Management",
    prefixes: ["/management/finance", "/ledger", "/expenses", "/revenue", "/transactions", "/vendors", "/overview"],
  },
  { key: "procurement", label: "Procurement", group: "Management", prefixes: ["/management/procurement-management"] },
  { key: "project", label: "Project", group: "Management", prefixes: ["/management/project-management"] },
  { key: "risk-compliance", label: "Risk & Compliance", group: "Management", prefixes: ["/management/risk-management", "/grc"] },
  { key: "asset", label: "Asset", group: "Management", prefixes: ["/management/asset-management"] },
  { key: "quality", label: "Quality", group: "Management", prefixes: ["/management/quality-management", "/operations/quality-management"] },
  { key: "knowledge", label: "Knowledge", group: "Management", prefixes: ["/management/knowledge-management"] },
  { key: "communication", label: "Communication", group: "Management", prefixes: ["/management/communication-management"] },
  { key: "supply-chain", label: "Supply Chain", group: "Management", prefixes: ["/management/supply-chain-management"] },
  { key: "sustainability", label: "Sustainability", group: "Management", prefixes: ["/management/sustainability-management"] },
  { key: "security", label: "Security", group: "Management", prefixes: ["/management/security-management"] },
  {
    key: "business-intelligence",
    label: "Business Intelligence",
    group: "Management",
    prefixes: ["/management/business-intelligence", "/development/digital-development"],
  },
  { key: "state-government", label: "State Government", group: "Government Affairs", prefixes: ["/state"] },
  { key: "central-government", label: "Central Government", group: "Government Affairs", prefixes: ["/central"] },
  { key: "professional-firms", label: "Professional Firms", group: "Professionals", prefixes: ["/professionals"] },
];

export const MODULE_KEYS = MODULES.map((m) => m.key);
export const moduleLabel = (key: string) => MODULES.find((m) => m.key === key)?.label ?? key;

/** Pages anyone can open without signing in. */
const PUBLIC_PATHS = ["/login"];
/** Pages every signed-in person can open, whatever their modules. */
const SIGNED_IN_PATHS = ["/home", "/no-access", "/settings", "/development"];
/** Pages only admins can open (people & access management, the activity log). */
const ADMIN_PATHS = ["/access", "/users", "/administration/home/users", "/administration/home/roles", "/activity-log"];

const clean = (path: string) => {
  const p = (path.split(/[?#]/)[0] || "/").replace(/\/+$/, "");
  return p === "" ? "/" : p;
};
const under = (path: string, prefix: string) => path === prefix || path.startsWith(prefix + "/");

export type PathRule =
  | { kind: "public" }
  | { kind: "signed-in" }
  | { kind: "admin" }
  | { kind: "module"; module: string };

export function ruleForPath(rawPath: string): PathRule {
  const path = clean(rawPath);
  if (PUBLIC_PATHS.some((p) => under(path, p))) return { kind: "public" };
  if (ADMIN_PATHS.some((p) => under(path, p))) return { kind: "admin" };
  // The home dashboard is the finance overview.
  if (path === "/") return { kind: "module", module: "finance" };
  let best: { module: string; len: number } | null = null;
  for (const m of MODULES) {
    for (const prefix of m.prefixes) {
      if (under(path, prefix) && (!best || prefix.length > best.len)) best = { module: m.key, len: prefix.length };
    }
  }
  if (best) return { kind: "module", module: best.module };
  if (SIGNED_IN_PATHS.some((p) => under(path, p))) return { kind: "signed-in" };
  // Anything not listed (new pages) needs at least a signed-in, approved person.
  return { kind: "signed-in" };
}

export type Viewer = {
  email: string;
  name: string;
  image: string | null;
  isAdmin: boolean;
  modules: string[];
};

export function canOpenPath(viewer: Viewer | null, path: string): boolean {
  const rule = ruleForPath(path);
  if (rule.kind === "public") return true;
  if (!viewer) return false;
  if (viewer.isAdmin) return true;
  if (rule.kind === "admin") return false;
  if (rule.kind === "module") return viewer.modules.includes(rule.module);
  return true;
}

/** A module's landing page: most have an /overview, finance opens on its dashboard, government pages start elsewhere. */
export function moduleHome(key: string): string {
  if (key === "finance") return "/";
  if (key === "central-government") return "/central/central-government/ministries";
  if (key === "state-government") return "/state/state-government/secretariat";
  if (key === "risk-compliance") return "/management/risk-management/overview";
  if (key === "professional-firms") return "/professionals/professional-firms/overview";
  const m = MODULES.find((x) => x.key === key);
  return m ? `${m.prefixes[0]}/overview` : "/home";
}

/** Where to send someone after sign-in or when a page is off-limits: Home, or the waiting page if they have no modules yet. */
export function homeFor(viewer: Viewer): string {
  if (!viewer.isAdmin && !MODULES.some((m) => viewer.modules.includes(m.key))) return "/no-access";
  return "/home";
}
