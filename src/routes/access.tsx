import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Clock, Pencil, Plus, Power, Search, ShieldCheck, Trash2, UserCheck, Users } from "lucide-react";
import { AppShell } from "@/components/erp/AppShell";
import { StatCard } from "@/components/erp/StatCard";
import { StatusBadge } from "@/components/erp/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { listAccessFn, removeAccessFn, saveAccessFn, type AccessEntry } from "@/lib/accessFns.server";
import { MODULES, moduleLabel } from "@/lib/modules";
import { useViewer } from "@/lib/viewer";

export const Route = createFileRoute("/access")({
  head: () => ({ meta: [{ title: "Users & Access · Magnertia ERP" }] }),
  component: AccessPage,
});

const GROUPS = ["Development", "Management", "Professionals", "Government Affairs"] as const;
const accessKey = ["access", "list"] as const;

type Draft = { email: string; name: string; isAdmin: boolean; modules: string[]; active: boolean; isNew: boolean };
const emptyDraft: Draft = { email: "", name: "", isAdmin: false, modules: [], active: true, isNew: true };

const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");
const when = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "Never";

function AccessPage() {
  const viewer = useViewer();
  const qc = useQueryClient();
  const { data: people = [], isLoading, error } = useQuery({ queryKey: accessKey, queryFn: () => listAccessFn() });
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [removing, setRemoving] = useState<AccessEntry | null>(null);

  const save = useMutation({
    mutationFn: (d: Draft) =>
      saveAccessFn({ data: { email: d.email, name: d.name, isAdmin: d.isAdmin, modules: d.modules, active: d.active } }),
    onSuccess: (row, d) => {
      void qc.invalidateQueries({ queryKey: accessKey });
      toast.success(d.isNew ? `${row.email} can now sign in` : `Access updated for ${row.email}`);
      setDraft(null);
    },
    onError: (e) => toast.error(errMsg(e)),
  });
  const toggle = useMutation({
    mutationFn: (p: AccessEntry) =>
      saveAccessFn({ data: { email: p.email, name: p.name, isAdmin: p.isAdmin, modules: p.modules, active: !p.active } }),
    onSuccess: (row) => {
      void qc.invalidateQueries({ queryKey: accessKey });
      toast.success(row.active ? `${row.email} switched on` : `${row.email} switched off and signed out`);
    },
    onError: (e) => toast.error(errMsg(e)),
  });
  const remove = useMutation({
    mutationFn: (p: AccessEntry) => removeAccessFn({ data: p.email }),
    onSuccess: (_r, p) => {
      void qc.invalidateQueries({ queryKey: accessKey });
      toast.success(`${p.email} removed`);
      setRemoving(null);
    },
    onError: (e) => toast.error(errMsg(e)),
  });

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return people;
    return people.filter((p) => p.email.includes(q) || (p.name ?? "").toLowerCase().includes(q));
  }, [people, search]);

  const admins = people.filter((p) => p.isAdmin && p.active).length;
  const active = people.filter((p) => p.active).length;
  const waiting = people.filter((p) => p.active && !p.isAdmin && p.modules.length === 0).length;

  return (
    <AppShell
      title="Users & Access"
      breadcrumbs={[{ label: "Administration" }, { label: "Users & Access" }]}
      description="Who can sign in, and which modules each person can open"
      hideScoreBanner
      topbarActions={
        <Button onClick={() => setDraft({ ...emptyDraft })} className="gap-2">
          <Plus className="h-4 w-4" /> Add person
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="People" value={String(people.length)} icon={<Users className="h-5 w-5" />} iconBg="bg-secondary" iconColor="text-primary" neutralText="On the access list" />
        <StatCard label="Active" value={String(active)} icon={<UserCheck className="h-5 w-5" />} iconBg="bg-success/10" iconColor="text-success" neutralText="Can sign in" />
        <StatCard label="Admins" value={String(admins)} icon={<ShieldCheck className="h-5 w-5" />} iconBg="bg-secondary" iconColor="text-primary" neutralText="Open everything" />
        <StatCard label="Waiting for modules" value={String(waiting)} icon={<Clock className="h-5 w-5" />} iconBg="bg-warning/10" iconColor="text-warning" neutralText="Signed in, nothing ticked yet" />
      </div>

      <div className="mt-4 rounded-xl border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground">
        Anyone with a <span className="font-medium">@magnertia.in</span> Google account can sign in and appears here with no modules
        until you tick some. Other emails (like Gmail) can only sign in after you add them.
      </div>

      <div className="mt-4 rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="text-sm font-semibold text-foreground">
            People <span className="tabular text-muted-foreground">({shown.length})</span>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or email" className="pl-8" />
          </div>
        </div>

        {error ? (
          <div className="px-4 py-10 text-center text-sm text-destructive">Couldn't load the access list: {errMsg(error)}</div>
        ) : isLoading ? (
          <div className="px-4 py-10 text-center text-sm text-muted-foreground">Loading…</div>
        ) : shown.length === 0 ? (
          <div className="px-4 py-10 text-center text-sm text-muted-foreground">
            {people.length === 0 ? "No one on the list yet." : "No one matches that search."}
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {shown.map((p) => {
              const me = p.email === viewer?.email;
              return (
                <li key={p.id} className="flex flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center">
                  <div className="min-w-0 lg:w-64">
                    <div className="truncate text-sm font-medium text-foreground">
                      {p.name || p.email}
                      {me && <span className="ml-1.5 text-xs font-normal text-muted-foreground">(you)</span>}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">{p.email}</div>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                    {p.isAdmin ? (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">Admin · all modules</span>
                    ) : p.modules.length === 0 ? (
                      <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-xs font-medium text-foreground">No modules yet</span>
                    ) : (
                      p.modules.map((m) => (
                        <span key={m} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-primary">
                          {moduleLabel(m)}
                        </span>
                      ))
                    )}
                  </div>
                  <div className="flex items-center gap-4 lg:w-[360px] lg:justify-end">
                    <div className="text-xs text-muted-foreground">
                      <div>Last sign-in</div>
                      <div className="tabular text-foreground">{when(p.lastLoginAt)}</div>
                    </div>
                    <StatusBadge status={p.active ? "Active" : "Inactive"} />
                    <div className="ml-auto flex gap-1 lg:ml-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Edit ${p.email}`}
                        title="Edit access"
                        onClick={() =>
                          setDraft({ email: p.email, name: p.name ?? "", isAdmin: p.isAdmin, modules: p.modules, active: p.active, isNew: false })
                        }
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={p.active ? `Switch off ${p.email}` : `Switch on ${p.email}`}
                        title={p.active ? "Switch off (signs them out)" : "Switch on"}
                        disabled={me || toggle.isPending}
                        onClick={() => toggle.mutate(p)}
                      >
                        <Power className={p.active ? "h-4 w-4" : "h-4 w-4 text-success"} />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Remove ${p.email}`}
                        title="Remove from the list"
                        disabled={me}
                        onClick={() => setRemoving(p)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Dialog open={draft !== null} onOpenChange={(o) => !o && setDraft(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {draft && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                save.mutate(draft);
              }}
            >
              <DialogHeader>
                <DialogTitle>{draft.isNew ? "Add person" : `Access for ${draft.email}`}</DialogTitle>
                <DialogDescription>
                  They sign in with this Google account and see only the modules you tick.
                </DialogDescription>
              </DialogHeader>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label htmlFor="acc-email">Google email</Label>
                  <Input
                    id="acc-email"
                    type="email"
                    required
                    disabled={!draft.isNew}
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    placeholder="name@magnertia.in"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="acc-name">Name (optional)</Label>
                  <Input id="acc-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 rounded-lg border border-border p-3">
                <label className="flex items-center justify-between gap-4">
                  <span>
                    <span className="block text-sm font-medium text-foreground">Admin</span>
                    <span className="block text-xs text-muted-foreground">Opens every module and manages this page</span>
                  </span>
                  <Switch checked={draft.isAdmin} onCheckedChange={(v) => setDraft({ ...draft, isAdmin: v })} />
                </label>
                <label className="flex items-center justify-between gap-4">
                  <span>
                    <span className="block text-sm font-medium text-foreground">Can sign in</span>
                    <span className="block text-xs text-muted-foreground">Switching off signs them out straight away</span>
                  </span>
                  <Switch checked={draft.active} onCheckedChange={(v) => setDraft({ ...draft, active: v })} />
                </label>
              </div>

              <fieldset className="mt-4" disabled={draft.isAdmin}>
                <legend className="text-sm font-medium text-foreground">
                  Modules {draft.isAdmin && <span className="font-normal text-muted-foreground">(admins open all)</span>}
                </legend>
                <div className="mt-2 grid gap-4">
                  {GROUPS.map((g) => {
                    const mods = MODULES.filter((m) => m.group === g);
                    const all = mods.every((m) => draft.modules.includes(m.key));
                    return (
                      <div key={g}>
                        <div className="flex items-center justify-between">
                          <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{g}</div>
                          <button
                            type="button"
                            className="text-xs font-medium text-primary hover:underline disabled:opacity-50"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                modules: all
                                  ? draft.modules.filter((k) => !mods.some((m) => m.key === k))
                                  : [...new Set([...draft.modules, ...mods.map((m) => m.key)])],
                              })
                            }
                          >
                            {all ? "Clear" : "Select all"}
                          </button>
                        </div>
                        <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {mods.map((m) => {
                            const on = draft.isAdmin || draft.modules.includes(m.key);
                            return (
                              <label
                                key={m.key}
                                className="flex cursor-pointer items-center gap-2 rounded-md border border-border px-2.5 py-2 text-sm hover:bg-muted has-[:disabled]:cursor-default"
                              >
                                <Checkbox
                                  checked={on}
                                  onCheckedChange={(v) =>
                                    setDraft({
                                      ...draft,
                                      modules: v ? [...draft.modules, m.key] : draft.modules.filter((k) => k !== m.key),
                                    })
                                  }
                                />
                                {m.label}
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              <DialogFooter className="mt-6">
                <Button type="button" variant="outline" onClick={() => setDraft(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={save.isPending}>
                  {save.isPending ? "Saving…" : draft.isNew ? "Add person" : "Save access"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={removing !== null} onOpenChange={(o) => !o && setRemoving(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove {removing?.email}?</AlertDialogTitle>
            <AlertDialogDescription>
              They're signed out and taken off the list.
              {removing?.email.endsWith("@magnertia.in") &&
                " Because this is a @magnertia.in account they can sign in again and will come back with no modules. To keep them out, switch them off instead."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={(e) => {
                e.preventDefault();
                if (removing) remove.mutate(removing);
              }}
            >
              {remove.isPending ? "Removing…" : "Remove"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
}
