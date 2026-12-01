import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Factory, Landmark, LayoutDashboard, Settings, Users } from "lucide-react";
import { AppShell } from "@/components/erp/AppShell";
import { MODULES, canOpenPath, moduleHome, type ModuleDef } from "@/lib/modules";
import { useViewer } from "@/lib/viewer";

export const Route = createFileRoute("/home")({
  head: () => ({ meta: [{ title: "Home · Magnertia ERP" }] }),
  component: HomePage,
});

const GROUP_ICON: Record<ModuleDef["group"], typeof Factory> = {
  Development: Factory,
  Management: Building2,
  Professionals: Users,
  "Government Affairs": Landmark,
};

// Everyone's start page: the modules this person can open. The finance overview is the separate Dashboard.
function HomePage() {
  const viewer = useViewer();
  const firstName = (viewer?.name || viewer?.email || "").split(/[\s@]/)[0];
  const mine = MODULES.filter((m) => viewer?.isAdmin || viewer?.modules.includes(m.key));
  const groups = (["Development", "Management", "Professionals", "Government Affairs"] as const)
    .map((g) => ({ group: g, modules: mine.filter((m) => m.group === g) }))
    .filter((g) => g.modules.length > 0);
  const showDashboard = canOpenPath(viewer, "/");

  return (
    <AppShell title="Home" description={firstName ? `Welcome, ${firstName}.` : "Welcome."}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {showDashboard && (
          <ShortcutCard to="/" icon={LayoutDashboard} title="Financial dashboard" text="Revenue, expenses, cash and aging at a glance." />
        )}
        {viewer?.isAdmin && (
          <ShortcutCard to="/access" icon={Users} title="Users & Access" text="Add people and choose the modules each person can open." />
        )}
        <ShortcutCard to="/settings" icon={Settings} title="Settings" text="Company profile, tax, currency and notifications." />
      </div>

      <div className="mt-8 space-y-8">
        {groups.map(({ group, modules }) => {
          const Icon = GROUP_ICON[group];
          return (
            <section key={group}>
              <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Icon className="h-4 w-4 text-primary" />
                {group}
                <span className="tabular text-xs font-normal text-muted-foreground">({modules.length})</span>
              </h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {modules.map((m) => (
                  <li key={m.key}>
                    <Link
                      to={moduleHome(m.key)}
                      className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground shadow-[var(--shadow-card)] transition-colors hover:border-primary/40 hover:bg-secondary/40"
                    >
                      {m.label}
                      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {groups.length === 0 && (
          <p className="rounded-xl border border-dashed border-border bg-muted/40 p-6 text-sm text-muted-foreground">
            You don't have any modules yet. An admin can give you access on Users &amp; Access.
          </p>
        )}
      </div>
    </AppShell>
  );
}

function ShortcutCard({ to, icon: Icon, title, text }: { to: string; icon: typeof Users; title: string; text: string }) {
  return (
    <Link
      to={to}
      className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-colors hover:border-primary/40"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-foreground">{title}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{text}</span>
      </span>
    </Link>
  );
}
