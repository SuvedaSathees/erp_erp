import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  ShieldAlert,
  Clock,
  Calendar,
  Layers,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Sliders,
  Filter,
  FileSpreadsheet,
  FileText,
  Download,
  Building,
  Users,
  Eye,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { logPageAction } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/dashboard-analytics")({
  head: () => ({
    meta: [
      { title: "Dashboard & Analytics · Central Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Centralized KPI dashboards, operational reports, trend analysis, and management compliance insights for Magnertia Private Limited.",
      },
    ],
  }),
  component: DashboardAnalyticsPage,
});

const SOURCE_MODULES = [
  "Registration Management",
  "Permit Management",
  "Approval Management",
  "Inspection Management",
  "Audit Management",
  "Renewal Management",
  "Reporting & Returns",
  "Government Correspondence",
  "Meeting Management",
  "Document Repository",
  "Contact Directory",
  "Timeline Tracker",
  "Workflow Automation",
  "Alerts & Notifications",
];

const DEFAULT_SELECTED_MODULES = [
  "Registration Management",
  "Permit Management",
  "Approval Management",
  "Inspection Management",
  "Audit Management",
  "Renewal Management",
  "Reporting & Returns",
  "Government Correspondence",
  "Timeline Tracker",
  "Alerts & Notifications",
];

const KPI_METRICS = [
  "Open Activities",
  "Completed Activities",
  "Overdue Activities",
  "Upcoming Deadlines",
  "Compliance Completion Rate",
  "Pending Approvals",
  "Registrations in Progress",
  "Permits in Progress",
  "Renewals Due",
  "Inspections Scheduled",
  "Open Audit Findings",
  "Corrective Actions Overdue",
  "Reports / Returns Due",
  "Correspondence Awaiting Reply",
  "Workflow Success Rate",
  "Notification Delivery Success",
  "Average Resolution Time",
  "Department Workload",
];

const DEFAULT_SELECTED_KPIS = [
  "Open Activities",
  "Completed Activities",
  "Overdue Activities",
  "Upcoming Deadlines",
  "Compliance Completion Rate",
  "Pending Approvals",
  "Permits in Progress",
  "Renewals Due",
];

const DASHBOARD_WIDGETS = [
  "Compliance Status",
  "Deadline Calendar",
  "Permit & Approval Pipeline",
  "Overdue Activities",
  "Monthly Trends",
  "Module-Wise Workload",
  "Department Performance",
  "Renewal Calendar",
  "Audit Findings by Severity",
  "Workflow Execution Results",
  "Notification Delivery Trends",
  "Activity Aging Analysis",
];

const DEFAULT_SELECTED_WIDGETS = [
  "Compliance Status",
  "Deadline Calendar",
  "Permit & Approval Pipeline",
  "Overdue Activities",
  "Monthly Trends",
];

const FILTER_CONTROLS = [
  "Status",
  "Department",
  "Responsible Owner",
  "Date Range",
  "Source Module",
  "Regulatory Authority",
  "State / Jurisdiction",
  "Severity / Priority",
  "Record Category",
  "Compliance Category",
  "Workflow Status",
  "Overdue Age",
  "Permit / Registration Type",
  "Benchmark / Target View",
];

const DEFAULT_SELECTED_FILTERS = [
  "Status",
  "Department",
  "Date Range",
  "Source Module",
];

const VALIDATION_CHECKLIST = [
  "Dashboard objective and audience defined",
  "Dashboard owner assigned",
  "Source modules identified",
  "KPI definitions documented",
  "Metric calculation rules validated",
  "Data owners identified",
  "Source data completeness reviewed",
  "Date ranges and time zone confirmed",
  "Status categories standardized",
  "Overdue calculation rules defined",
  "Filters and drill-downs specified",
  "Charts selected for relevant questions",
  "Comparison period defined",
  "Targets and thresholds approved",
  "Role-based access configured",
  "Sensitive fields excluded or restricted",
  "Data refresh policy documented",
  "Export permissions reviewed",
  "Reconciliation and validation tests completed",
  "Approval and release plan recorded",
];

const EVIDENCE_CHECKLIST = [
  "Dashboard requirements specification",
  "KPI dictionary",
  "Data source register",
  "Data mapping document",
  "Metric calculation worksheet",
  "Sample dashboard screenshot",
  "Data quality assessment",
  "Reconciliation test results",
  "Access-control matrix",
  "Refresh schedule specification",
  "Filter and drill-down specification",
  "Threshold and target register",
  "Report export sample",
  "User acceptance test record",
  "Dashboard approval record",
  "Version history and change log",
];

const SUGGESTED_DATA_FIELDS = [
  { group: "Dashboard identity", purpose: "Dashboard ID, name, code, type, owner, audience and status" },
  { group: "Data sources", purpose: "Source modules, record types, data owners and field mappings" },
  { group: "KPI definitions", purpose: "Metric name, formula, numerator, denominator, exclusions and target" },
  { group: "Reporting period", purpose: "Date range, financial year, time zone and comparison period" },
  { group: "Visualization", purpose: "Widget type, chart configuration, sorting and display layout" },
  { group: "Filters & drill-downs", purpose: "Status, owner, department, authority, jurisdiction and record category" },
  { group: "Performance targets", purpose: "Baseline, target, actual, variance and threshold" },
  { group: "Data refresh", purpose: "Refresh method, last successful refresh, freshness status and errors" },
  { group: "Access control", purpose: "Roles, authorized users, row-level restrictions and export permissions" },
  { group: "Validation", purpose: "Reconciliation rules, data quality checks, test results and approval" },
  { group: "Audit history", purpose: "Configuration version, change author, timestamp and reason" },
];

const RECOMMENDED_KPIS = [
  { kpi: "Compliance completion rate", calc: "Completed applicable obligations ÷ total applicable obligations × 100" },
  { kpi: "Overdue activity count", calc: "Open activities whose validated due dates have passed" },
  { kpi: "Upcoming deadline count", calc: "Applicable open records due within a defined future window" },
  { kpi: "Approval turnaround time", calc: "Average elapsed time between submission and approval decision" },
  { kpi: "Renewal readiness", calc: "Renewals completed or prepared by their defined internal milestones" },
  { kpi: "Audit action closure rate", calc: "Closed audit actions ÷ total audit actions due in the selected period × 100" },
  { kpi: "Reporting timeliness", calc: "Reports submitted by the required deadline ÷ reports due × 100" },
  { kpi: "Workflow success rate", calc: "Successful workflow executions ÷ eligible completed executions × 100" },
  { kpi: "Notification delivery success", calc: "Successfully delivered notifications ÷ valid delivery attempts × 100" },
  { kpi: "Department workload", calc: "Open assigned records grouped by department or responsible owner" },
];

const IMPLEMENTATION_PRIORITIES = [
  "Establish a centralized KPI dictionary with consistent definitions and calculation rules.",
  "Map each metric to its authoritative ERP source and accountable data owner.",
  "Build executive, operational and compliance views from the same validated data model.",
  "Configure filters, drill-downs and date comparisons without bypassing access restrictions.",
  "Implement data-quality checks, reconciliation and visible data freshness indicators.",
  "Set approved targets and thresholds with documented ownership.",
  "Add export permissions, audit history and dashboard version control.",
  "Test KPI calculations against sample records before publishing dashboards.",
];

function DashboardAnalyticsPage() {
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [dashboardName, setDashboardName] = useState("");
  const [dashboardCode, setDashboardCode] = useState("");
  const [dashboardType, setDashboardType] = useState("Executive Dashboard");
  const [dashboardOwner, setDashboardOwner] = useState("");
  const [primaryAudience, setPrimaryAudience] = useState("Management");
  const [dashboardScope, setDashboardScope] = useState("All Central Government Activities");

  const [reportingPeriod, setReportingPeriod] = useState("Current Month");
  const [comparisonMethod, setComparisonMethod] = useState("Previous Period");
  const [refreshPolicy, setRefreshPolicy] = useState("Manual Refresh");
  const [department, setDepartment] = useState("");

  const [selectedModules, setSelectedModules] = useState<string[]>(DEFAULT_SELECTED_MODULES);
  const [selectedKPIs, setSelectedKPIs] = useState<string[]>(DEFAULT_SELECTED_KPIS);
  const [dashboardLayout, setDashboardLayout] = useState("KPI Cards + Charts + Tables");
  const [selectedWidgets, setSelectedWidgets] = useState<string[]>(DEFAULT_SELECTED_WIDGETS);
  const [selectedFilters, setSelectedFilters] = useState<string[]>(DEFAULT_SELECTED_FILTERS);

  const [accessPolicy, setAccessPolicy] = useState("Role-Based Access");
  const [exportFormats, setExportFormats] = useState<string[]>(["PDF Report", "Excel / CSV"]);
  const [governanceNotes, setGovernanceNotes] = useState("");

  const [validationChecked, setValidationChecked] = useState<Record<number, boolean>>({});
  const [evidenceChecked, setEvidenceChecked] = useState<Record<number, boolean>>({});

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const toggleKPI = (kpi: string) => {
    setSelectedKPIs((prev) =>
      prev.includes(kpi) ? prev.filter((k) => k !== kpi) : [...prev, kpi]
    );
  };

  const toggleWidget = (widget: string) => {
    setSelectedWidgets((prev) =>
      prev.includes(widget) ? prev.filter((w) => w !== widget) : [...prev, widget]
    );
  };

  const toggleFilter = (filt: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filt) ? prev.filter((f) => f !== filt) : [...prev, filt]
    );
  };

  const toggleExportFormat = (fmt: string) => {
    setExportFormats((prev) =>
      prev.includes(fmt) ? prev.filter((f) => f !== fmt) : [...prev, fmt]
    );
  };

  const validationCount = Object.values(validationChecked).filter(Boolean).length;
  const evidenceCount = Object.values(evidenceChecked).filter(Boolean).length;

  const handleCopyData = () => {
    const summary = {
      recordId: "DASH-CENTRAL-001",
      company,
      dashboardName,
      dashboardCode,
      dashboardType,
      reportingPeriod,
      comparison: comparisonMethod,
      refreshPolicy,
      department,
      dashboardScope,
      audience: primaryAudience,
      sourceModules: `${selectedModules.length} selected`,
      kpis: `${selectedKPIs.length} selected`,
      widgets: `${selectedWidgets.length} selected`,
      filters: `${selectedFilters.length} selected`,
      accessPolicy,
      exportFormats: exportFormats.join(", "),
      status: "Draft",
      validationChecklist: `${validationCount}/20`,
      evidenceTypes: `${evidenceCount}/16`,
    };

    navigator.clipboard.writeText(JSON.stringify(summary, null, 2));
    toast.success("Dashboard Configuration data copied to clipboard!");
  };

  const handleReset = () => {
    setDashboardName("Government Affairs Overview");
    setDashboardCode("GA-DASH-001");
    setDashboardType("Executive Dashboard");
    setDashboardOwner("Director - Government Affairs");
    setPrimaryAudience("Management");
    setDashboardScope("All Central Government Activities");
    setReportingPeriod("Current Month");
    setComparisonMethod("Previous Period");
    setRefreshPolicy("Manual Refresh");
    setDepartment("Government Affairs");
    setSelectedModules(DEFAULT_SELECTED_MODULES);
    setSelectedKPIs(DEFAULT_SELECTED_KPIS);
    setDashboardLayout("KPI Cards + Charts + Tables");
    setSelectedWidgets(DEFAULT_SELECTED_WIDGETS);
    setSelectedFilters(DEFAULT_SELECTED_FILTERS);
    setAccessPolicy("Role-Based Access");
    setExportFormats(["PDF Report", "Excel / CSV"]);
    setGovernanceNotes("");
    setValidationChecked({});
    setEvidenceChecked({});
    toast.info("Dashboard form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Dashboard & Analytics"
      description="Configure KPI dashboards, operational reports, trend analysis and management insights."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Header Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                KPI Monitoring
              </span>
              <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                Trend Analysis
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Compliance Tracking
              </span>
              <span className="rounded-md bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                Management Reporting
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path: <span className="font-semibold text-foreground">Government Affairs → Central Government → Dashboard & Analytics</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Dashboard ID</div>
            <div className="font-mono text-xs font-bold text-primary">Auto-generated on save</div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Dashboard Status: Draft</div>
          </div>
        </div>

        {/* Info Callout */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-300">
          <p className="font-semibold">Analytics governance:</p>
          <p className="mt-1 leading-relaxed">
            Every KPI should have a defined calculation, source module, reporting period, data owner and refresh policy. Display &ldquo;Unknown&rdquo; or &ldquo;Data unavailable&rdquo; when data is missing instead of treating missing records as zero.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form (Col 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Dashboard Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Dashboard Identification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Company / Legal Entity<RequiredMark /></label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Dashboard Name<RequiredMark /></label>
                  <input
                    type="text"
                    value={dashboardName}
                    onChange={(e) => setDashboardName(e.target.value)}
                    placeholder="e.g. Government Affairs Overview"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Dashboard Code</label>
                  <input
                    type="text"
                    value={dashboardCode}
                    onChange={(e) => setDashboardCode(e.target.value)}
                    placeholder="e.g. GA-DASH-001"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Dashboard Type<RequiredMark /></label>
                  <select
                    value={dashboardType}
                    onChange={(e) => setDashboardType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Executive Dashboard</option>
                    <option>Operational Dashboard</option>
                    <option>Compliance Dashboard</option>
                    <option>Strategic Scorecard</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Dashboard Owner</label>
                  <input
                    type="text"
                    value={dashboardOwner}
                    onChange={(e) => setDashboardOwner(e.target.value)}
                    placeholder="e.g. Director - Government Affairs"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Primary Audience<RequiredMark /></label>
                  <select
                    value={primaryAudience}
                    onChange={(e) => setPrimaryAudience(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Management</option>
                    <option>Executive Board</option>
                    <option>Department Heads</option>
                    <option>Operational Teams</option>
                    <option>Regulatory Compliance</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Dashboard Scope</label>
                  <input
                    type="text"
                    value={dashboardScope}
                    onChange={(e) => setDashboardScope(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Reporting Period & Refresh Rules */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Reporting Period & Refresh Rules
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Reporting Period<RequiredMark /></label>
                  <select
                    value={reportingPeriod}
                    onChange={(e) => setReportingPeriod(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Current Month</option>
                    <option>Previous Month</option>
                    <option>Current Quarter</option>
                    <option>Current Financial Year</option>
                    <option>Trailing 12 Months</option>
                    <option>Custom Range</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Comparison Method</label>
                  <select
                    value={comparisonMethod}
                    onChange={(e) => setComparisonMethod(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Previous Period</option>
                    <option>Previous Year</option>
                    <option>Target / Benchmark</option>
                    <option>None</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Data Refresh Policy</label>
                  <select
                    value={refreshPolicy}
                    onChange={(e) => setRefreshPolicy(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Manual Refresh</option>
                    <option>Scheduled Daily</option>
                    <option>Scheduled Hourly</option>
                    <option>Real-Time / Event-Driven</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Default Department</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Reporting preview callout */}
              <div className="rounded-lg border border-border/80 bg-muted/40 p-3 text-xs space-y-1">
                <div className="font-bold text-foreground uppercase tracking-wider text-[11px]">Reporting configuration preview</div>
                <div className="font-mono text-xs text-primary">
                  Period: {reportingPeriod} | Comparison: {comparisonMethod} | Refresh: {refreshPolicy}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Refresh options define the intended policy only. They require a connected data pipeline and a configured scheduler to operate.
                </div>
              </div>
            </div>

            {/* Section 3: Source Modules & Data Scope */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Source Modules & Data Scope
                </h3>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                    {selectedModules.length} modules selected
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedModules(DEFAULT_SELECTED_MODULES)}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Select Core Modules
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Choose the ERP modules included in the dashboard.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SOURCE_MODULES.map((mod) => {
                  const checked = selectedModules.includes(mod);
                  return (
                    <label
                      key={mod}
                      onClick={() => toggleModule(mod)}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-lg border p-2 text-xs font-medium transition-all",
                        checked
                          ? "border-primary/50 bg-primary/5 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}}
                        className="rounded border-border text-primary focus:ring-primary/30"
                      />
                      <span>{mod}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Section 4: KPI & Performance Metrics */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  KPI & Performance Metrics
                </h3>
                <span className="text-xs text-muted-foreground">
                  {selectedKPIs.length} selected
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Select the metrics to display. Final KPI values must be calculated from validated source records.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {KPI_METRICS.map((kpi) => {
                  const checked = selectedKPIs.includes(kpi);
                  return (
                    <label
                      key={kpi}
                      onClick={() => toggleKPI(kpi)}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-lg border p-2 text-xs font-medium transition-all",
                        checked
                          ? "border-primary/50 bg-primary/5 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}}
                        className="rounded border-border text-primary focus:ring-primary/30"
                      />
                      <span>{kpi}</span>
                    </label>
                  );
                })}
              </div>

              {/* Example KPI Cards */}
              <div className="mt-4 pt-3 border-t border-border space-y-2">
                <div className="text-xs font-bold text-foreground uppercase tracking-wider">Example KPI cards</div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-lg border border-border bg-muted/20 p-3 text-center space-y-1">
                    <div className="text-[11px] font-semibold text-muted-foreground">Open Activities</div>
                    <div className="text-lg font-bold text-foreground">—</div>
                    <div className="text-[10px] text-muted-foreground">Awaiting source data</div>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/20 p-3 text-center space-y-1">
                    <div className="text-[11px] font-semibold text-muted-foreground">Upcoming Deadlines</div>
                    <div className="text-lg font-bold text-foreground">—</div>
                    <div className="text-[10px] text-muted-foreground">Awaiting source data</div>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/20 p-3 text-center space-y-1">
                    <div className="text-[11px] font-semibold text-muted-foreground">Compliance Completion</div>
                    <div className="text-lg font-bold text-foreground">—%</div>
                    <div className="text-[10px] text-muted-foreground">Requires approved KPI definition</div>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/20 p-3 text-center space-y-1">
                    <div className="text-[11px] font-semibold text-muted-foreground">Overdue Activities</div>
                    <div className="text-lg font-bold text-foreground">—</div>
                    <div className="text-[10px] text-muted-foreground">Awaiting source data</div>
                  </div>
                </div>
                <div className="text-[11px] text-muted-foreground italic">
                  Dashes intentionally indicate unavailable live data, not zero activity.
                </div>
              </div>
            </div>

            {/* Section 5: Visualization & Report Layout */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">5</span>
                  Visualization & Report Layout
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Dashboard Layout</label>
                <select
                  value={dashboardLayout}
                  onChange={(e) => setDashboardLayout(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option>KPI Cards + Charts + Tables</option>
                  <option>Executive Summary + KPI Cards</option>
                  <option>Charts-First Analytics</option>
                  <option>Detailed Operational Tables</option>
                  <option>Custom Widget Layout</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-foreground">Charts and dashboard widgets</label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {DASHBOARD_WIDGETS.map((widget) => {
                    const checked = selectedWidgets.includes(widget);
                    return (
                      <label
                        key={widget}
                        onClick={() => toggleWidget(widget)}
                        className={cn(
                          "flex cursor-pointer items-center gap-2 rounded-lg border p-2 text-xs font-medium transition-all",
                          checked
                            ? "border-primary/50 bg-primary/5 text-primary"
                            : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {}}
                          className="rounded border-border text-primary focus:ring-primary/30"
                        />
                        <span>{widget}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Layout preview banner */}
              <div className="rounded-lg border border-border/80 bg-muted/40 p-3 text-xs space-y-1">
                <div className="font-bold text-foreground uppercase tracking-wider text-[11px]">Layout preview</div>
                <div className="font-mono text-xs text-primary">
                  {dashboardLayout} | {selectedWidgets.length} widgets selected
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Charts are configuration selections. Rendered analytics require mapped fields, validated calculations and actual source data.
                </div>
              </div>
            </div>

            {/* Section 6: Filters & Drill-Down Controls */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">6</span>
                  Filters & Drill-Down Controls
                </h3>
                <span className="text-xs text-muted-foreground">
                  {selectedFilters.length} selected
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Select the controls available to authorized dashboard users.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FILTER_CONTROLS.map((filter) => {
                  const checked = selectedFilters.includes(filter);
                  return (
                    <label
                      key={filter}
                      onClick={() => toggleFilter(filter)}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-lg border p-2 text-xs font-medium transition-all",
                        checked
                          ? "border-primary/50 bg-primary/5 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}}
                        className="rounded border-border text-primary focus:ring-primary/30"
                      />
                      <span>{filter}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Section 7: Access, Export & Governance */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">7</span>
                  Access, Export & Governance
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Access Policy<RequiredMark /></label>
                <select
                  value={accessPolicy}
                  onChange={(e) => setAccessPolicy(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                >
                  <option>Role-Based Access</option>
                  <option>Departmental Access</option>
                  <option>Restricted Executive</option>
                  <option>Open Internal</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Export Formats</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["PDF Report", "Excel / CSV", "PowerPoint"].map((fmt) => {
                    const checked = exportFormats.includes(fmt);
                    return (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => toggleExportFormat(fmt)}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 text-xs font-medium transition-all",
                          checked
                            ? "border-primary bg-primary/10 text-primary font-bold shadow-sm"
                            : "border-border bg-background text-muted-foreground hover:bg-muted"
                        )}
                      >
                        {fmt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Configuration / Governance Notes</label>
                <textarea
                  rows={2}
                  value={governanceNotes}
                  onChange={(e) => setGovernanceNotes(e.target.value)}
                  placeholder="Record authorization criteria, access limits or reconciliation instructions..."
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="rounded-lg border border-border/80 bg-muted/40 p-3 text-xs space-y-1">
                <div className="font-bold text-foreground">Access and data governance</div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Apply the same authorization rules to dashboard views, drill-down records and exported files. Restrict personal, confidential and legally sensitive data to authorized users, and log material access or configuration changes where appropriate.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Checklists & Summary */}
          <div className="space-y-6">
            {/* Section 8: Dashboard Validation Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  8. Validation Checklist
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {validationCount} / 20
                </span>
              </div>
              <div className="space-y-2 pt-1 max-h-[340px] overflow-y-auto pr-1">
                {VALIDATION_CHECKLIST.map((item, idx) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={!!validationChecked[idx]}
                      onChange={(e) =>
                        setValidationChecked({ ...validationChecked, [idx]: e.target.checked })
                      }
                      className="mt-0.5 rounded border-border"
                    />
                    <span className="text-xs text-foreground leading-snug">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 9: Supporting Evidence Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  9. Supporting Evidence
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {evidenceCount} / 16
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Mark evidence available in the linked repository or project records. This checklist does not upload files.
              </p>
              <div className="space-y-2 pt-1 max-h-[300px] overflow-y-auto pr-1">
                {EVIDENCE_CHECKLIST.map((item, idx) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={!!evidenceChecked[idx]}
                      onChange={(e) =>
                        setEvidenceChecked({ ...evidenceChecked, [idx]: e.target.checked })
                      }
                      className="mt-0.5 rounded border-border"
                    />
                    <span className="text-xs text-foreground leading-snug">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 10: Dashboard Configuration Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                10. Configuration Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dashboard Name:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{dashboardName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dashboard Code:</span>
                  <span className="font-mono text-foreground">{dashboardCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{dashboardType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reporting Period:</span>
                  <span className="font-semibold text-foreground">{reportingPeriod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Comparison:</span>
                  <span className="font-semibold text-foreground">{comparisonMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Refresh Policy:</span>
                  <span className="font-semibold text-foreground">{refreshPolicy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department:</span>
                  <span className="font-semibold text-foreground">{department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dashboard Scope:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{dashboardScope}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Audience:</span>
                  <span className="font-semibold text-foreground">{primaryAudience}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Source Modules:</span>
                  <span className="font-bold text-primary">{selectedModules.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">KPIs:</span>
                  <span className="font-bold text-primary">{selectedKPIs.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Widgets:</span>
                  <span className="font-bold text-primary">{selectedWidgets.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Filters:</span>
                  <span className="font-bold text-primary">{selectedFilters.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Access Policy:</span>
                  <span className="font-semibold text-foreground">{accessPolicy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Export Formats:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{exportFormats.join(", ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="font-semibold text-foreground">Draft</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Review / Evidence:</span>
                  <span className="font-mono text-foreground">{validationCount}/20 · {evidenceCount}/16</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-primary/20 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleCopyData}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-xs font-bold text-white shadow-sm hover:bg-primary/90 transition-colors"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Dashboard Data
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => void logPageAction("Create template for Dashboard Register", { kind: "request" })}
                    className="flex-1 rounded-lg border border-input bg-background py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    Create Register Template
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reference Section 2: Suggested ERP Data Fields */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">2. Suggested ERP Data Fields</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-2.5">Field group</th>
                  <th className="px-4 py-2.5">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SUGGESTED_DATA_FIELDS.map((f) => (
                  <tr key={f.group} className="hover:bg-muted/30">
                    <td className="px-4 py-2 font-semibold text-foreground">{f.group}</td>
                    <td className="px-4 py-2 text-muted-foreground">{f.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reference Section 3: Recommended Dashboard KPIs */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">3. Recommended Dashboard KPIs</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-2.5">KPI</th>
                  <th className="px-4 py-2.5">Suggested calculation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {RECOMMENDED_KPIS.map((k) => (
                  <tr key={k.kpi} className="hover:bg-muted/30">
                    <td className="px-4 py-2 font-semibold text-foreground">{k.kpi}</td>
                    <td className="px-4 py-2 text-muted-foreground">{k.calc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
            <strong className="text-foreground">Important:</strong> Define whether cancelled, exempt, withdrawn, duplicate or not-yet-applicable records are included in each KPI. Internal operational completion should not automatically be interpreted as legal or regulatory compliance.
          </div>
        </div>

        {/* Reference Section 4: Implementation Priorities */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">4. Implementation Priorities</h3>
          <div className="space-y-2">
            {IMPLEMENTATION_PRIORITIES.map((priority, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary font-bold text-[11px]">
                  {idx + 1}
                </span>
                <span className="leading-snug pt-0.5">{priority}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-border text-xs text-muted-foreground">
            <strong>Suggested next module:</strong> Management Reports & Report Builder Form — configure report templates, field selection, grouping, filters, scheduled report runs, approval workflows, export formats and distribution permissions.
          </div>
        </div>
      </div>
    </AppShell>
  );
}
