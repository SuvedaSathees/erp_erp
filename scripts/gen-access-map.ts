// Works out which department module each server-function file belongs to, from the import graph:
// a *Fns.server.ts file used only by pages of one module is locked to that module; a file used by
// several modules, or by the shared shell (sidebar, dashboard widgets, assistant), stays open to
// every signed-in person. Runs before every build and dev start; writes src/lib/serverFnAccess.gen.ts.
import fs from "node:fs";
import path from "node:path";
import { ruleForPath } from "../src/lib/modules";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(SRC, "lib", "serverFnAccess.gen.ts");

// Files whose functions are never module-locked: sign-in status is public, access management is admin-only.
const SPECIAL: Record<string, string> = {
  "authFns.server.ts": "public",
  "accessFns.server.ts": "admin",
  "activityLogFns.server.ts": "admin",
  // Everyone reads the company look (the sign-in page too); saving checks for an admin itself.
  "appearanceFns.server.ts": "public",
};

function walk(dir: string, out: string[] = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "generated") walk(p, out);
    } else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

const files = walk(SRC);
const fileSet = new Set(files);
const IMPORT_RE = /(?:import|export)\s[^'"]*?from\s*["']([^"']+)["']|import\s*\(\s*["']([^"']+)["']\s*\)|import\s+["']([^"']+)["']/g;

function resolve(from: string, spec: string): string | null {
  spec = spec.split("?")[0];
  let base: string;
  if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(from), spec);
  else return null;
  for (const c of [base, base + ".ts", base + ".tsx", path.join(base, "index.ts"), path.join(base, "index.tsx")]) {
    if (fileSet.has(c)) return c;
  }
  return null;
}

// The services barrel re-exports every service; follow only the names a file actually imports from it,
// otherwise every page would look like it uses every data file.
const BARREL = path.join(SRC, "services", "index.ts");
const barrelNames = new Map<string, string>(); // exported name → source file
{
  const text = fs.readFileSync(BARREL, "utf8");
  for (const m of text.matchAll(/export\s+\*\s+as\s+(\w+)\s+from\s+["']([^"']+)["']/g)) {
    const r = resolve(BARREL, m[2]);
    if (r) barrelNames.set(m[1], r);
  }
  for (const m of text.matchAll(/export\s+(?:type\s+)?\{([^}]*)\}\s*from\s+["']([^"']+)["']/g)) {
    const r = resolve(BARREL, m[2]);
    if (!r) continue;
    for (const part of m[1].split(",")) {
      const name = part.trim().split(/\s+as\s+/).pop()?.replace(/^type\s+/, "").trim();
      if (name) barrelNames.set(name, r);
    }
  }
  for (const m of text.matchAll(/export\s+\*\s+from\s+["']([^"']+)["']/g)) {
    const r = resolve(BARREL, m[1]);
    if (!r) continue;
    const src = fs.readFileSync(r, "utf8");
    for (const e of src.matchAll(/export\s+(?:async\s+)?(?:function\*?|const|let|class)\s+(\w+)/g)) barrelNames.set(e[1], r);
  }
}
const BARREL_IMPORT_RE = /import\s+(type\s+)?\{([^}]*)\}\s*from\s*["']@\/services(?:\/index)?["']/g;

const graph = new Map<string, string[]>();
for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  const deps: string[] = [];
  for (const m of text.matchAll(IMPORT_RE)) {
    const r = resolve(f, m[1] ?? m[2] ?? m[3]);
    if (r) deps.push(r);
  }
  if (f !== BARREL && deps.includes(BARREL)) {
    // Replace the barrel edge with edges to the named services, unless the file imports it some other way.
    const named = [...text.matchAll(BARREL_IMPORT_RE)];
    const allBarrelImports = text.match(/["']@\/services(?:\/index)?["']/g)?.length ?? 0;
    if (named.length === allBarrelImports) {
      const targets = new Set<string>();
      let unknown = false;
      for (const m of named) {
        if (m[1]) continue; // type-only import
        for (const part of m[2].split(",")) {
          const p = part.trim();
          if (!p || p.startsWith("type ")) continue;
          const name = p.split(/\s+as\s+/)[0].trim();
          const target = barrelNames.get(name);
          if (target) targets.add(target);
          else unknown = true;
        }
      }
      if (!unknown) {
        const without = deps.filter((d) => d !== BARREL);
        graph.set(f, [...without, ...targets]);
        continue;
      }
    }
  }
  graph.set(f, deps);
}

function reachableFns(start: string): Set<string> {
  const seen = new Set<string>([start]);
  const stack = [start];
  const fns = new Set<string>();
  while (stack.length) {
    const f = stack.pop()!;
    if (/Fns\.server\.ts$/.test(f)) fns.add(path.basename(f));
    for (const d of graph.get(f) ?? []) if (!seen.has(d)) (seen.add(d), stack.push(d));
  }
  return fns;
}

// Module(s) of every page that can call each file; "*" = shared shell or a page open to everyone.
const users = new Map<string, Set<string>>();
const mark = (fn: string, who: string) => {
  if (!users.has(fn)) users.set(fn, new Set());
  users.get(fn)!.add(who);
};

const routesDir = path.join(SRC, "routes");
for (const f of files) {
  const inRoutes = path.dirname(f) === routesDir;
  const name = path.basename(f);
  if (inRoutes && name !== "__root.tsx") {
    const m = fs.readFileSync(f, "utf8").match(/createFileRoute\(\s*["']([^"']+)["']/);
    if (!m) continue;
    const rule = ruleForPath(m[1]);
    const who = rule.kind === "module" ? rule.module : "*";
    for (const fn of reachableFns(f)) mark(fn, who);
  }
}
// Everything the shared shell pulls in (root layout, sidebar, widgets, assistant) is used on every page.
// (Not router.tsx: it imports the route tree, i.e. every page.)
for (const shell of ["routes/__root.tsx", "components/erp/AppShell.tsx"]) {
  const f = path.join(SRC, shell);
  if (fileSet.has(f)) for (const fn of reachableFns(f)) mark(fn, "*");
}

const map: Record<string, string> = {};
for (const f of files) {
  const name = path.basename(f);
  if (!/Fns\.server\.ts$/.test(name)) continue;
  if (SPECIAL[name]) {
    map[name] = SPECIAL[name];
    continue;
  }
  const who = users.get(name);
  if (who && who.size === 1 && !who.has("*")) map[name] = [...who][0];
  else if (process.env.ACCESS_DEBUG) console.log(`shared ${name}: ${who ? [...who].join(", ") : "no page uses it"}`);
}

const body = Object.keys(map)
  .sort()
  .map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(map[k])},`)
  .join("\n");
const out = `// Generated by scripts/gen-access-map.ts — do not edit by hand.
// Server-function file → the module a person needs to call it ("admin" = admins only, "public" = anyone).
// Files not listed are open to every signed-in, approved person.
export const SERVER_FN_ACCESS: Record<string, string> = {
${body}
};
`;
const prev = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
if (prev !== out) fs.writeFileSync(OUT, out);
const locked = Object.values(map).filter((v) => v !== "admin" && v !== "public").length;
console.log(`access map: ${locked} data files locked to a module, ${Object.keys(map).length - locked} special, rest shared`);
