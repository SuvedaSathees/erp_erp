import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Activity, CalendarClock, FileClock, History, RefreshCw, Search, Server } from "lucide-react";
import { AppShell } from "@/components/erp/AppShell";
import { StatCard } from "@/components/erp/StatCard";
import { FilterSelect } from "@/components/erp/FilterButton";
import { PaginationFooter } from "@/components/erp/PaginationFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listActivityLogFn, type ActivityLogEntry, type ActivitySource } from "@/lib/activityLogFns.server";

export const Route = createFileRoute("/activity-log")({
  head: () => ({ meta: [{ title: "Activity Log · Magnertia ERP" }] }),
  component: ActivityLogPage,
});

const SOURCE_LABEL: Record<ActivitySource, string> = {
  record: "Record save",
  page: "Page history",
  system: "System",
};
const SOURCE_STYLE: Record<ActivitySource, string> = {
  record: "bg-primary text-primary-foreground",
  page: "bg-secondary text-primary",
  system: "bg-muted text-foreground",
};

const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");
const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString();

function ActivityLogPage() {
  const { data: entries = [], isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["activity-log"],
    queryFn: () => listActivityLogFn(),
    refetchInterval: 60_000,
  });
  const [search, setSearch] = useState("");
  const [source, setSource] = useState<"all" | ActivitySource>("all");
  const [area, setArea] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  const areas = useMemo(() => [...new Set(entries.map((e) => e.area))].sort(), [entries]);

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter(
      (e) =>
        (source === "all" || e.source === source) &&
        (area === "all" || e.area === area) &&
        (!q || [e.user, e.action, e.area, e.module, e.record ?? "", e.details ?? ""].some((v) => v.toLowerCase().includes(q))),
    );
  }, [entries, search, source, area]);

  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize));
  const current = Math.min(page, pageCount);
  const rows = shown.slice((current - 1) * pageSize, current * pageSize);
  const today = entries.filter((e) => isToday(e.at)).length;
  const people = new Set(entries.map((e) => e.user)).size;
  const records = entries.filter((e) => e.source === "record").length;

  const resetPage = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setPage(1);
  };

  return (
    <AppShell
      title="Activity Log"
      breadcrumbs={[{ label: "Administration" }, { label: "Activity Log" }]}
      description="Every save, submission and change recorded across the ERP, newest first"
      hideScoreBanner
      topbarActions={
        <Button variant="outline" onClick={() => void refetch()} disabled={isFetching} className="gap-2">
          <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} /> Refresh
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Log entries" value={String(entries.length)} icon={<History className="h-5 w-5" />} iconBg="bg-secondary" iconColor="text-primary" neutralText="Most recent first" />
        <StatCard label="Today" value={String(today)} icon={<CalendarClock className="h-5 w-5" />} iconBg="bg-success/10" iconColor="text-success" neutralText="Entries since midnight" />
        <StatCard label="Record saves" value={String(records)} icon={<FileClock className="h-5 w-5" />} iconBg="bg-secondary" iconColor="text-primary" neutralText="Created, saved, submitted, reviewed" />
        <StatCard label="People" value={String(people)} icon={<Activity className="h-5 w-5" />} iconBg="bg-warning/10" iconColor="text-warning" neutralText="Named in the log" />
      </div>

      <div className="mt-4 rounded-xl border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground">
        <span className="font-medium">Record save</span> lines are written by the server whenever a module record is saved, submitted or
        reviewed, and name the signed-in person. <span className="font-medium">Page history</span> lines are what each page shows in
        its own Activity History box. <span className="font-medium">System</span> lines cover sign-ins, assistant saves and settings.
      </div>

      <div className="mt-4 rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="text-sm font-semibold text-foreground">
            Entries <span className="tabular text-muted-foreground">({shown.length})</span>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <FilterSelect
              value={source}
              onChange={resetPage((v: string) => setSource(v as "all" | ActivitySource))}
              options={[
                { label: "All sources", value: "all" },
                { label: SOURCE_LABEL.record, value: "record" },
                { label: SOURCE_LABEL.page, value: "page" },
                { label: SOURCE_LABEL.system, value: "system" },
              ]}
            />
            <FilterSelect
              value={area}
              onChange={resetPage(setArea)}
              options={[{ label: "All pages", value: "all" }, ...areas.map((a) => ({ label: a, value: a }))]}
            />
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={search} onChange={(e) => resetPage(setSearch)(e.target.value)} placeholder="Search person, action, record" className="pl-8" />
            </div>
          </div>
        </div>

        {error ? (
          <div className="px-4 py-10 text-center text-sm text-destructive">Couldn't load the activity log: {errMsg(error)}</div>
        ) : isLoading ? (
          <div className="px-4 py-10 text-center text-sm text-muted-foreground">Loading…</div>
        ) : shown.length === 0 ? (
          <div className="px-4 py-10 text-center text-sm text-muted-foreground">
            {entries.length === 0 ? "Nothing has been logged yet." : "No entries match these filters."}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left text-[13px]">
                <thead className="bg-secondary/60 text-xs font-semibold text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2.5">When</th>
                    <th className="px-4 py-2.5">Who</th>
                    <th className="px-4 py-2.5">Page / record</th>
                    <th className="px-4 py-2.5">Action</th>
                    <th className="px-4 py-2.5">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map((e) => (
                    <LogRow key={e.id} e={e} />
                  ))}
                </tbody>
              </table>
            </div>
            <PaginationFooter
              page={current}
              pageSize={pageSize}
              total={shown.length}
              entityLabel="entries"
              onPageChange={setPage}
              onPageSizeChange={resetPage(setPageSize)}
            />
          </>
        )}
      </div>
    </AppShell>
  );
}

function LogRow({ e }: { e: ActivityLogEntry }) {
  return (
    <tr className="align-top">
      <td className="whitespace-nowrap px-4 py-3 tabular text-foreground">{when(e.at)}</td>
      <td className="px-4 py-3 text-foreground">{e.user}</td>
      <td className="px-4 py-3">
        {e.path ? (
          <Link to={e.path} className="font-medium text-primary hover:underline">
            {e.area}
          </Link>
        ) : (
          <span className="font-medium text-foreground">{e.area}</span>
        )}
        <div className="text-xs text-muted-foreground">
          {e.module}
          {e.record ? ` · ${e.record}` : ""}
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="text-foreground">{e.action}</div>
        {e.details && <div className="text-xs text-muted-foreground">{e.details}</div>}
      </td>
      <td className="whitespace-nowrap px-4 py-3">
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${SOURCE_STYLE[e.source]}`}>
          {e.source === "system" && <Server className="h-3 w-3" />}
          {SOURCE_LABEL[e.source]}
        </span>
      </td>
    </tr>
  );
}
