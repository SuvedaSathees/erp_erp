import { useState, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileText,
  Calendar,
  Clock,
  Building2,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Plus,
  Trash2,
  Tag,
  AlertTriangle,
  ClipboardCheck,
  UserCheck,
  ExternalLink,
  Shield,
  Search,
  Filter,
  HelpCircle,
  CheckCircle,
  IndianRupee,
  Scale,
  Send,
  ArrowRight,
  BarChart3,
  TrendingUp,
  PieChart,
  LineChart,
  Layers,
  FileCheck,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/dashboard-analytics")({
  head: () => ({
    meta: [
      { title: "State Government Analytics Dashboard · Magnertia ERP" },
      {
        name: "description",
        content:
          "Monitor Tamil Nadu state government activities across industrial approvals, EV charging permissions, licences, compliance, grants, and management KPI targets.",
      },
    ],
  }),
  component: StateDashboardAnalyticsPage,
});

const CHECKLIST_ITEMS = [
  "Dashboard owner and audience defined",
  "Reporting period and state filters selected",
  "KPI definitions and targets documented",
  "Application counts reconciled",
  "Compliance numerator and denominator validated",
  "Grant amounts supported by records",
  "Data sources and last update date documented",
  "Sensitive information excluded or access-restricted",
  "Management review and publication approval completed",
];

const REPORTING_PERIODS = ["Monthly", "Quarterly", "Annual", "Year-to-Date (YTD)"];
const DEPARTMENTS = ["All Departments", "Energy & TEDA", "Industries & Commerce", "DISH / CEIG", "TNPCB / Environment", "Revenue & Municipal"];
const PROCESS_FILTERS = ["All Government Processes", "Industrial Approvals", "Substation Energisation", "Capital Subsidies", "Factory Compliance", "e-Tenders"];
const AUDIENCES = ["Management Only", "Board of Directors", "Compliance Committee", "Operations Executive Team"];

export function StateDashboardAnalyticsPage() {
  const initialForm = {
    companyEntity: "Magnertia Private Limited",
    dashboardId: "SGD-2026-0001",
    dashboardName: "State Government Operations & Statutory Compliance Dashboard",
    state: "Tamil Nadu",
    reportingPeriod: "Monthly",
    departmentFilter: "All Departments",
    processFilter: "All Government Processes",
    dashboardOwner: "VP Government Relations & Corporate Affairs",
    intendedAudience: "Management Only",
    dashboardStatus: "Active",
    // Section 2 - Targets
    metricSet: "Government Relations Overview",
    targetApprovalRate: 90,
    targetOnTimeCompletion: 95,
    targetComplianceCompletion: 100,
    targetAvgResponseDays: 15,
    // Section 3 - Metrics
    totalApplications: 24,
    pendingApplications: 5,
    approvedApplications: 18,
    rejectedApplications: 1,
    overdueApplications: 2,
    complianceItemsDue: 32,
    complianceItemsCompleted: 30,
    avgResponseTimeDays: 14,
    grantApplications: 4,
    grantsApproved: 3,
    approvedGrantAmount: 3500000,
    tendersTracked: 6,
    inspectionsTracked: 8,
    openAlertsEscalations: 2,
    // Section 4
    dataSource: "Manual Entry (Reconciled from ERP Registers)",
    refreshFrequency: "On Demand",
    accessVisibility: "Management Only",
    reportOutputFormat: "Dashboard + PDF Export",
    reportingNotes: "Q3 performance reflects successful CEIG transformer sign-offs and SIPCOT land clearance.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      dashboardId: "SGD-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  // Calculated Metrics
  const approvalRate = useMemo(() => {
    if (form.totalApplications <= 0) return 0;
    return Math.round((form.approvedApplications / form.totalApplications) * 100);
  }, [form.approvedApplications, form.totalApplications]);

  const onTimeProxy = useMemo(() => {
    if (form.totalApplications <= 0) return 0;
    const onTimeCount = Math.max(0, form.totalApplications - form.overdueApplications);
    return Math.round((onTimeCount / form.totalApplications) * 100);
  }, [form.totalApplications, form.overdueApplications]);

  const complianceCompletionRate = useMemo(() => {
    if (form.complianceItemsDue <= 0) return 0;
    return Math.round((form.complianceItemsCompleted / form.complianceItemsDue) * 100);
  }, [form.complianceItemsCompleted, form.complianceItemsDue]);

  const grantConversionRate = useMemo(() => {
    if (form.grantApplications <= 0) return 0;
    return Math.round((form.grantsApproved / form.grantApplications) * 100);
  }, [form.grantsApproved, form.grantApplications]);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Dashboard metrics copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.dashboardId.trim() || !form.dashboardName.trim()) {
      toast.error("Please enter Dashboard ID and Dashboard Name.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Dashboard ${form.dashboardId} saved to register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active dashboard register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Dashboard & Analytics"
      description="State Government Analytics · Compliance scores, clearance turnaround & subsidies"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>ERP</span>
              <span>/</span>
              <span>Government Relations</span>
              <span>/</span>
              <span>Dashboard & Analytics</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 68</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <BarChart3 className="h-6 w-6 text-primary" />
              State Government Analytics Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Monitor Tamil Nadu state government activities across industrial approvals, EV charging permissions, licences, compliance items, subsidies, and SLA performance targets.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Approval Rate: {approvalRate}%
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              Compliance: {complianceCompletionRate}%
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Top KPI Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <div className="text-xs text-muted-foreground font-medium">Applications Recorded</div>
            <div className="text-2xl font-bold text-foreground mt-1">{form.totalApplications}</div>
            <div className="text-[11px] text-muted-foreground mt-1">
              <span className="text-emerald-600 font-semibold">{form.approvedApplications} Approved</span> · {form.pendingApplications} Pending
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <div className="text-xs text-muted-foreground font-medium">Approval Rate</div>
            <div className="text-2xl font-bold text-foreground mt-1">{approvalRate}%</div>
            <div className="text-[11px] text-muted-foreground mt-1">
              Target: <span className="font-semibold">{form.targetApprovalRate}%</span>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <div className="text-xs text-muted-foreground font-medium">Compliance Completion</div>
            <div className="text-2xl font-bold text-foreground mt-1">{complianceCompletionRate}%</div>
            <div className="text-[11px] text-muted-foreground mt-1">
              {form.complianceItemsCompleted} of {form.complianceItemsDue} items completed
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <div className="text-xs text-muted-foreground font-medium">Approved Subsidies</div>
            <div className="text-2xl font-bold text-primary mt-1">₹{Number(form.approvedGrantAmount).toLocaleString("en-IN")}</div>
            <div className="text-[11px] text-muted-foreground mt-1">
              {form.grantsApproved} of {form.grantApplications} schemes sanctioned
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Dashboard Configuration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company / Entity</label>
                  <input
                    type="text"
                    value={form.companyEntity}
                    onChange={(e) => setForm({ ...form, companyEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Dashboard ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.dashboardId}
                    onChange={(e) => setForm({ ...form, dashboardId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">State</label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Dashboard Name<RequiredMark /></label>
                <input
                  type="text"
                  value={form.dashboardName}
                  onChange={(e) => setForm({ ...form, dashboardName: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Reporting Period</label>
                  <select
                    value={form.reportingPeriod}
                    onChange={(e) => setForm({ ...form, reportingPeriod: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {REPORTING_PERIODS.map((rp) => (
                      <option key={rp} value={rp}>
                        {rp}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Department Filter</label>
                  <select
                    value={form.departmentFilter}
                    onChange={(e) => setForm({ ...form, departmentFilter: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Process Filter</label>
                  <select
                    value={form.processFilter}
                    onChange={(e) => setForm({ ...form, processFilter: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {PROCESS_FILTERS.map((pf) => (
                      <option key={pf} value={pf}>
                        {pf}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Dashboard Owner</label>
                  <input
                    type="text"
                    value={form.dashboardOwner}
                    onChange={(e) => setForm({ ...form, dashboardOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Intended Audience</label>
                  <select
                    value={form.intendedAudience}
                    onChange={(e) => setForm({ ...form, intendedAudience: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {AUDIENCES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <TrendingUp className="h-4 w-4 text-primary" />
                2. KPI Targets & Benchmark Rules
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Target Approval Rate (%)</label>
                  <input
                    type="number"
                    value={form.targetApprovalRate}
                    onChange={(e) => setForm({ ...form, targetApprovalRate: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Target On-Time (%)</label>
                  <input
                    type="number"
                    value={form.targetOnTimeCompletion}
                    onChange={(e) => setForm({ ...form, targetOnTimeCompletion: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Target Compliance (%)</label>
                  <input
                    type="number"
                    value={form.targetComplianceCompletion}
                    onChange={(e) => setForm({ ...form, targetComplianceCompletion: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Avg Response SLA (Days)</label>
                  <input
                    type="number"
                    value={form.targetAvgResponseDays}
                    onChange={(e) => setForm({ ...form, targetAvgResponseDays: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <FileCheck className="h-4 w-4 text-primary" />
                3. Government Operations Metrics
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Total Applications</label>
                  <input
                    type="number"
                    value={form.totalApplications}
                    onChange={(e) => setForm({ ...form, totalApplications: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Pending</label>
                  <input
                    type="number"
                    value={form.pendingApplications}
                    onChange={(e) => setForm({ ...form, pendingApplications: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Approved</label>
                  <input
                    type="number"
                    value={form.approvedApplications}
                    onChange={(e) => setForm({ ...form, approvedApplications: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-emerald-600 font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Rejected</label>
                  <input
                    type="number"
                    value={form.rejectedApplications}
                    onChange={(e) => setForm({ ...form, rejectedApplications: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-red-500 focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Overdue Applications</label>
                  <input
                    type="number"
                    value={form.overdueApplications}
                    onChange={(e) => setForm({ ...form, overdueApplications: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-amber-500 font-bold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Compliance Items Due</label>
                  <input
                    type="number"
                    value={form.complianceItemsDue}
                    onChange={(e) => setForm({ ...form, complianceItemsDue: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Compliance Completed</label>
                  <input
                    type="number"
                    value={form.complianceItemsCompleted}
                    onChange={(e) => setForm({ ...form, complianceItemsCompleted: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Avg Response (Days)</label>
                  <input
                    type="number"
                    value={form.avgResponseTimeDays}
                    onChange={(e) => setForm({ ...form, avgResponseTimeDays: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Grant Applications</label>
                  <input
                    type="number"
                    value={form.grantApplications}
                    onChange={(e) => setForm({ ...form, grantApplications: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Grants Approved</label>
                  <input
                    type="number"
                    value={form.grantsApproved}
                    onChange={(e) => setForm({ ...form, grantsApproved: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-emerald-600 font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Approved Grant Amount (₹)</label>
                  <input
                    type="number"
                    value={form.approvedGrantAmount}
                    onChange={(e) => setForm({ ...form, approvedGrantAmount: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-foreground focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Layers className="h-4 w-4 text-primary" />
                4. Data Source, Refresh & Access Control
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Metric Data Source</label>
                  <input
                    type="text"
                    value={form.dataSource}
                    onChange={(e) => setForm({ ...form, dataSource: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Refresh Frequency</label>
                  <select
                    value={form.refreshFrequency}
                    onChange={(e) => setForm({ ...form, refreshFrequency: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="On Demand">On Demand</option>
                    <option value="Daily Batch">Daily Batch</option>
                    <option value="Weekly Executive Review">Weekly Executive Review</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Report Output Format</label>
                  <input
                    type="text"
                    value={form.reportOutputFormat}
                    onChange={(e) => setForm({ ...form, reportOutputFormat: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Reporting Notes / Limitations</label>
                <textarea
                  rows={2}
                  value={form.reportingNotes}
                  onChange={(e) => setForm({ ...form, reportingNotes: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Checklist */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4 text-primary" />
                  5. Dashboard Governance Checklist
                </h3>
                <span className="text-xs font-bold font-mono text-primary">{progressPercent}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-secondary/40 text-xs text-foreground cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[idx])}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded border-border text-primary focus:ring-primary shrink-0"
                    />
                    <span className={cn(checklist[idx] && "line-through text-muted-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Live Dashboard Preview */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                6. Live KPI Preview & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Dashboard ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.dashboardId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Scope:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.state} · {form.reportingPeriod}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Applications:</span>
                  <span className="text-foreground font-semibold">{form.totalApplications} total ({form.approvedApplications} app / {form.pendingApplications} pend)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Overdue / Alerts:</span>
                  <span className="text-amber-500 font-bold">{form.overdueApplications} / {form.openAlertsEscalations}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Compliance:</span>
                  <span className="text-foreground font-bold">{complianceCompletionRate}% ({form.complianceItemsCompleted}/{form.complianceItemsDue})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Grant Subsidies:</span>
                  <span className="text-primary font-bold">₹{Number(form.approvedGrantAmount).toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleAddToRegister}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Save Dashboard Config
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyRegister}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Register
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:bg-destructive/10 hover:text-destructive text-xs font-medium transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Form & Register
                </button>
              </div>
            </div>

            {/* Recommended Workflow */}
            <div className="bg-card rounded-xl border border-border p-4 space-y-3 text-xs shadow-sm">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
                Recommended Management KPIs
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">Approval Rate:</strong> Approved applications ÷ Total applications.</li>
                <li><strong className="text-foreground">Compliance:</strong> Completed compliance items ÷ Items due.</li>
                <li><strong className="text-foreground">SLA Target:</strong> Government turnaround vs. 15-day benchmark.</li>
                <li><strong className="text-foreground">Grants Converted:</strong> Sanctioned incentives vs. applications filed.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> State Government Performance Report Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Dashboard Config Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                State Government Analytics Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Saved dashboard configurations, monthly statutory metrics, and KPI baselines
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyRegister}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary text-xs font-medium transition-colors"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy Register Data
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-secondary/40 text-muted-foreground uppercase font-semibold border-b border-border">
                <tr>
                  <th className="py-2.5 px-3">Dashboard ID</th>
                  <th className="py-2.5 px-3">Dashboard Name</th>
                  <th className="py-2.5 px-3">State & Period</th>
                  <th className="py-2.5 px-3">Applications</th>
                  <th className="py-2.5 px-3">Approval Rate</th>
                  <th className="py-2.5 px-3">Compliance</th>
                  <th className="py-2.5 px-3">Subsidies</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.dashboardId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.dashboardId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground truncate max-w-[220px]">{item.dashboardName}</div>
                      <div className="text-[10px] text-muted-foreground">{item.intendedAudience}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground">{item.state}</div>
                      <div className="text-[10px] text-muted-foreground">{item.reportingPeriod}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground">{item.totalApplications} total</div>
                      <div className="text-[10px] text-amber-500">{item.overdueApplications} overdue</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {Math.round((item.approvedApplications / Math.max(1, item.totalApplications)) * 100)}%
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">
                        {Math.round((item.complianceItemsCompleted / Math.max(1, item.complianceItemsDue)) * 100)}%
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-foreground font-bold">
                      ₹{Number(item.approvedGrantAmount).toLocaleString("en-IN")}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.dashboardId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove dashboard"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
