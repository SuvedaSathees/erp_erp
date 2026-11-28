import { useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import {
  FileText,
  Download,
  Printer,
  AlertTriangle,
  ExternalLink,
  Search,
  Layers,
  Share2,
  ArrowUpRight,
  BarChart3,
} from "lucide-react";
import { toast } from "sonner";
import { MODULE_REPORT_CONFIGS } from "./moduleReportConfigs";
import { exportRecords } from "@/lib/recordExport";

interface ModuleSummaryReportProps {
  moduleId: string;
}

/**
 * End-of-module report. It lists the module's submodules with links; figures, trends and
 * action items are shown only once the submodules hold records, never typed-in examples.
 */
export function ModuleSummaryReport({ moduleId }: ModuleSummaryReportProps) {
  const config = MODULE_REPORT_CONFIGS[moduleId];
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSubmodules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return (config?.submodules ?? []).filter((sub) => !q || sub.name.toLowerCase().includes(q));
  }, [config, searchQuery]);

  if (!config) {
    return (
      <div className="p-8 text-center bg-card border rounded-xl">
        <AlertTriangle className="h-10 w-10 text-warning mx-auto mb-3" />
        <h2 className="text-xl font-bold">Report Configuration Not Found</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          No report configuration exists for module id: <code>{moduleId}</code>
        </p>
      </div>
    );
  }

  const handleExport = () =>
    exportRecords(
      `${config.moduleName} submodules`,
      config.submodules.map((s) => ({ submodule: s.name, page: s.path })),
      "csv",
    );

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Report link copied to clipboard");
    } catch {
      toast.error("Couldn't copy the link. Copy it from the address bar instead.");
    }
  };

  return (
    <div className="space-y-6 pb-12 print:p-0 print:space-y-4">
      {/* Top Header Strip */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
              <Layers className="h-3 w-3" />
              {config.areaGroup}
            </span>
            <span className="text-xs text-muted-foreground">• End-of-Module Summary</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
            <FileText className="h-7 w-7 text-primary" />
            {config.moduleName} Report
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Every submodule in {config.moduleName}, with a link to its records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 print:hidden">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-card border hover:bg-muted text-foreground transition-colors shadow-sm cursor-pointer"
            title="Download the submodule list as CSV"
          >
            <Download className="h-3.5 w-3.5 text-muted-foreground" />
            CSV
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-card border hover:bg-muted text-foreground transition-colors shadow-sm cursor-pointer"
            title="Print or Save as PDF"
          >
            <Printer className="h-3.5 w-3.5 text-muted-foreground" />
            Print / PDF
          </button>
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm cursor-pointer"
            title="Copy Report Link"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share
          </button>
        </div>
      </div>

      {/* Figures appear only from real records */}
      <div className="rounded-xl border border-dashed bg-card p-6 text-center shadow-sm">
        <BarChart3 className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
        <h3 className="text-sm font-semibold text-foreground">No figures to report yet</h3>
        <p className="text-xs text-muted-foreground mt-1 max-w-md mx-auto">
          This report shows totals, trends and open actions once records are added in the
          submodules below. Nothing here is estimated or filled in with examples.
        </p>
      </div>

      {/* Submodule list */}
      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-muted/20">
          <div>
            <h3 className="text-base font-bold text-foreground">Submodules</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              <span className="tabular">{config.submodules.length}</span> submodules under {config.moduleName}
            </p>
          </div>
          <div className="relative">
            <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search submodules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-card border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary w-44 sm:w-56"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b bg-muted/40 text-muted-foreground font-semibold">
                <th className="py-3 px-4">Submodule</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredSubmodules.map((sub) => (
                <tr key={sub.path} className="hover:bg-muted/30 transition-colors group">
                  <td className="py-3 px-4 font-semibold text-foreground">
                    <Link to={sub.path} className="hover:text-primary transition-colors flex items-center gap-1.5">
                      <span>{sub.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                    </Link>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      to={sub.path}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-muted hover:bg-primary hover:text-primary-foreground transition-colors text-[11px] font-semibold text-foreground"
                    >
                      Open
                      <ExternalLink className="h-2.5 w-2.5" />
                    </Link>
                  </td>
                </tr>
              ))}
              {filteredSubmodules.length === 0 && (
                <tr>
                  <td colSpan={2} className="py-6 text-center text-muted-foreground">
                    No submodule matches “{searchQuery}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
