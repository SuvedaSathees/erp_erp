import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, LogOut } from "lucide-react";
import { Logo } from "@/components/erp/Logo";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/authClient";
import { MODULES, homeFor, ruleForPath, moduleLabel } from "@/lib/modules";
import { useViewer } from "@/lib/viewer";

export const Route = createFileRoute("/no-access")({
  validateSearch: (s: Record<string, unknown>): { from?: string } => ({
    from: typeof s.from === "string" ? s.from : undefined,
  }),
  head: () => ({ meta: [{ title: "No access · Magnertia ERP" }] }),
  component: NoAccessPage,
});

function NoAccessPage() {
  const { from } = Route.useSearch();
  const viewer = useViewer();
  const rule = from ? ruleForPath(from) : null;
  const what =
    rule?.kind === "module" ? `the ${moduleLabel(rule.module)} module` : rule?.kind === "admin" ? "admin pages" : "this page";
  const mine = viewer ? (viewer.isAdmin ? MODULES : MODULES.filter((m) => viewer.modules.includes(m.key))) : [];
  const waiting = viewer && !viewer.isAdmin && viewer.modules.length === 0;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-[460px] rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3">
          <Logo className="h-10 w-10" />
          <div>
            <div className="text-sm font-semibold text-foreground">Magnertia ERP</div>
            {viewer && <div className="text-xs text-muted-foreground">{viewer.email}</div>}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <Lock className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              {waiting ? "Your access is being set up" : `You don't have access to ${what}`}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {waiting
                ? "You're signed in, but an admin hasn't given you any modules yet. Ask them to open Users & Access and tick your department."
                : "Ask an admin to add this module to your access if you need it."}
            </p>
          </div>
        </div>

        {mine.length > 0 && (
          <div className="mt-6">
            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Your modules</div>
            <ul className="mt-2 flex flex-wrap gap-2">
              {mine.map((m) => (
                <li key={m.key}>
                  <Link
                    to={homeFor({ ...viewer!, isAdmin: false, modules: [m.key] })}
                    className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary hover:bg-secondary/70"
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-2">
          {viewer && !waiting && (
            <Button asChild>
              <Link to={homeFor(viewer)}>Go to my home page</Link>
            </Button>
          )}
          <Button variant="outline" onClick={() => void signOut()} className="gap-2">
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
