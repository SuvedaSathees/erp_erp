import { useState } from "react";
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
  Layers,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/reporting-returns")({
  head: () => ({
    meta: [
      { title: "Reporting & Returns Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage statutory returns, tax filings, corporate compliance, labour returns, environmental reporting, and grant utilisation statements for Magnertia Private Limited.",
      },
    ],
  }),
  component: ReportingReturnsPage,
});

const CHECKLIST_ITEMS = [
  "Reporting obligation and applicability verified",
  "Correct reporting period selected",
  "Source data collected from responsible departments",
  "Ledger / source records reconciled",
  "Supporting schedules and calculations checked",
  "Required attachments collected",
  "Report prepared using the correct prescribed format",
  "Preparer completed accuracy review",
  "Reviewer approval obtained",
  "Authorised signatory confirmed where required",
  "Submission completed through the applicable channel",
  "Submission receipt / acknowledgement retained",
  "Acceptance or rejection status verified",
  "Final report and evidence archived",
];

const REPORT_CATEGORIES = [
  "Taxation & GST",
  "Corporate & MCA",
  "Labour & Employment",
  "Environmental & Safety",
  "Product & Engineering",
  "Government Funding & Grants",
  "Procurement & Contracts",
  "Internal Management",
];

const SUGGESTED_CATEGORIES_GUIDE = [
  { category: "Corporate", examples: "Annual company filings, financial statements and statutory disclosures" },
  { category: "Taxation", examples: "GST returns (GSTR-1, GSTR-3B), TDS statements, income-tax filings & reconciliations" },
  { category: "Labour", examples: "EPF returns, ESI returns, Professional Tax returns and annual factory muster rolls" },
  { category: "Environmental & Safety", examples: "TNPCB environmental compliance reports, bio-waste and hazardous waste returns" },
  { category: "Product & Engineering", examples: "ARAI conformity of production (CoP) reports, testing reports and ISO metrics" },
  { category: "Government Funding", examples: "Milestone progress, expenditure statements, utilisation certificates & grant outcomes" },
  { category: "Procurement & Contracts", examples: "Tender declarations, delivery performance, service-level and contractual reports" },
  { category: "Internal Management", examples: "Monthly financial performance, cash flow, production, quality, inventory & project KPIs" },
];

export function ReportingReturnsPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    reportRecordId: "RPT-2026-0001",
    reportType: "Statutory Return",
    reportName: "",
    reportingCategory: "Taxation & GST",
    jurisdiction: "India — Central",
    authorityRecipient: "",
    applicability: "Applicable — requirement verified",
    // Section 2
    reportingFrequency: "Monthly",
    periodStartDate: "",
    periodEndDate: "",
    filingDueDate: "",
    actualSubmissionDate: "",
    acknowledgementDate: "",
    workflowStatus: "Not started",
    riskPriority: "Medium",
    // Section 3
    preparerOwner: "",
    reviewerApprover: "",
    filingReference: "",
    evidenceLocation: "",
    reportedAmount: "",
    currency: "INR — Indian Rupee",
    reconciliationStatus: "Not started",
    varianceNotes: "",
    // Section 5
    issueDelay: "",
    resubmissionPlan: "",
    actionOwner: "",
    actionDueDate: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const [register, setRegister] = useState<Array<typeof initialForm & { id: string; completedChecklist: number }>>([
    {
      ...initialForm,
      reportRecordId: "RPT-2026-0001",
      reportType: "Statutory Return",
      reportName: "GSTR-3B Monthly Consolidated Summary Return",
      reportingCategory: "Taxation & GST",
      jurisdiction: "India — Central",
      authorityRecipient: "GSTN / Central Board of Indirect Taxes and Customs",
      reportingFrequency: "Monthly",
      periodStartDate: "2026-01-01",
      periodEndDate: "2026-01-31",
      filingDueDate: "2026-02-20",
      actualSubmissionDate: "2026-02-18",
      acknowledgementDate: "2026-02-18",
      workflowStatus: "Acknowledged / Accepted",
      riskPriority: "Critical",
      preparerOwner: "R. Venkat (Finance Manager)",
      reviewerApprover: "S. Natesan (Director)",
      filingReference: "ARN-AA3301260049210",
      reportedAmount: "1284500",
      reconciliationStatus: "Reconciled — zero variance",
      id: "RPT-2026-0001",
      completedChecklist: 14,
    },
    {
      ...initialForm,
      reportRecordId: "RPT-2026-0002",
      reportType: "Statutory Return",
      reportName: "Annual Factory Safety & Welfare Return (Form 21)",
      reportingCategory: "Labour & Employment",
      jurisdiction: "Tamil Nadu",
      authorityRecipient: "Directorate of Industrial Safety & Health (Namakkal)",
      reportingFrequency: "Annual",
      periodStartDate: "2025-01-01",
      periodEndDate: "2025-12-31",
      filingDueDate: "2026-01-31",
      actualSubmissionDate: "2026-01-28",
      acknowledgementDate: "2026-02-04",
      workflowStatus: "Acknowledged / Accepted",
      riskPriority: "High",
      preparerOwner: "V. R. Balaji (Plant Head)",
      reviewerApprover: "S. Natesan (VP Operations)",
      filingReference: "DISH-TN-RTN-2026-4412",
      reportedAmount: "",
      reconciliationStatus: "Reconciled — zero variance",
      id: "RPT-2026-0002",
      completedChecklist: 14,
    },
    {
      ...initialForm,
      reportRecordId: "RPT-2026-0003",
      reportType: "Government Funding Utilisation",
      reportName: "StartupTN TANSEED Phase-1 Grant Utilisation Certificate",
      reportingCategory: "Government Funding & Grants",
      jurisdiction: "Tamil Nadu",
      authorityRecipient: "Tamil Nadu Startup and Innovation Mission (TANSIM)",
      reportingFrequency: "Quarterly",
      periodStartDate: "2025-10-01",
      periodEndDate: "2025-12-31",
      filingDueDate: "2026-01-15",
      actualSubmissionDate: "2026-01-12",
      acknowledgementDate: "2026-01-20",
      workflowStatus: "Acknowledged / Accepted",
      riskPriority: "High",
      preparerOwner: "P. R. Krishnan (CTO)",
      reviewerApprover: "S. Natesan (Director)",
      filingReference: "TANSIM-UC-2026-081",
      reportedAmount: "1000000",
      reconciliationStatus: "Reconciled — zero variance",
      id: "RPT-2026-0003",
      completedChecklist: 14,
    },
  ]);

  const toggleCheck = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(checklist).filter(Boolean).length;
  const readinessScore = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJSON = () => {
    const payload = {
      ...form,
      completedChecklistItems: completedCount,
      readinessScore: `${readinessScore}%`,
      checklist: CHECKLIST_ITEMS.map((item, idx) => ({ item, verified: !!checklist[idx] })),
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Reporting record copied to clipboard as JSON!");
  };

  const handleAddToRegister = () => {
    if (!form.reportName.trim()) {
      toast.error("Please enter the Report / Return Name");
      return;
    }
    const newEntry = {
      ...form,
      id: form.reportRecordId || `RPT-2026-${String(register.length + 1).padStart(4, "0")}`,
      completedChecklist: completedCount,
    };
    setRegister([newEntry, ...register]);
    toast.success(`Report record ${newEntry.id} added to the register!`);
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default values.");
  };

  const filteredRegister = register.filter((item) => {
    const matchSearch =
      item.reportName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reportRecordId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.authorityRecipient.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = filterCategory === "All" || item.reportingCategory === filterCategory;
    return matchSearch && matchCategory;
  });

  return (
    <AppShell
      breadcrumb="State Government"
      title="Reporting & Returns"
      description="Statutory Returns · Annual returns, monthly filings & compliance reporting"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex-1 bg-background min-h-screen">
        {/* Module Header */}
        <div className="border-b border-border/70 bg-card px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Governance, Risk & Compliance</span>
                <span>/</span>
                <span>Reporting & Returns</span>
                <span>/</span>
                <span className="text-primary">State Government</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground mt-1 flex items-center gap-2.5">
                <FileText className="h-6 w-6 text-primary" />
                Reporting & Returns Register
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Periodic Reporting · Statutory Filings · Submission Tracking & Ledger Reconciliation for Magnertia Private Limited
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Audited Compliance
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Statutory & Grant Filings
              </span>
            </div>
          </div>
        </div>

        {/* Global Tab Bar for State Government */}
<div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Top Live Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Report ID</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.reportRecordId}</p>
              <span className="text-[10px] text-muted-foreground">Controlled sequence</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Preparation Checklist</span>
              <p className="text-base font-bold text-primary mt-1">
                {completedCount}/14 <span className="text-xs font-normal text-muted-foreground">({readinessScore}%)</span>
              </p>
              <div className="w-full bg-muted rounded-full h-1.5 mt-1.5">
                <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${readinessScore}%` }} />
              </div>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Filing Due Date</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.filingDueDate || "Not set"}</p>
              <span className="text-[10px] text-muted-foreground">Prescribed timeline</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Priority</span>
              <p className="text-base font-bold text-foreground mt-1">
                <span
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-bold",
                    form.riskPriority === "Critical" && "bg-destructive/15 text-destructive",
                    form.riskPriority === "High" && "bg-amber-500/15 text-amber-500",
                    form.riskPriority === "Medium" && "bg-blue-500/15 text-blue-500",
                    form.riskPriority === "Low" && "bg-muted text-muted-foreground"
                  )}
                >
                  {form.riskPriority}
                </span>
              </p>
              <span className="text-[10px] text-muted-foreground">Non-filing penalty impact</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Status</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.workflowStatus}</p>
              <span className="text-[10px] text-muted-foreground">{form.reconciliationStatus}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: Form Fields */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Report Identification */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Building2 className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    1. Report Identification
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Legal Entity *</label>
                    <input
                      type="text"
                      value={form.legalEntity}
                      onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Report Record ID *</label>
                    <input
                      type="text"
                      value={form.reportRecordId}
                      onChange={(e) => setForm({ ...form, reportRecordId: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Report Type *</label>
                    <select
                      value={form.reportType}
                      onChange={(e) => setForm({ ...form, reportType: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Statutory Return",
                        "Tax Filing",
                        "Corporate Compliance",
                        "Labour Return",
                        "Environmental Report",
                        "Government Funding Utilisation",
                        "Contractual Report",
                        "Internal Management",
                      ].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Report / Return Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. GSTR-3B / Factory Annual Return Form 21"
                      value={form.reportName}
                      onChange={(e) => setForm({ ...form, reportName: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reporting Category</label>
                    <select
                      value={form.reportingCategory}
                      onChange={(e) => setForm({ ...form, reportingCategory: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {REPORT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Jurisdiction</label>
                    <select
                      value={form.jurisdiction}
                      onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["India — Central", "Tamil Nadu", "District / Local", "International"].map((j) => (
                        <option key={j} value={j}>
                          {j}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Authority / Recipient / Portal</label>
                    <input
                      type="text"
                      placeholder="e.g. GST Portal / DISH Tamil Nadu / TANSIM"
                      value={form.authorityRecipient}
                      onChange={(e) => setForm({ ...form, authorityRecipient: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Applicability</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1.5">
                    {[
                      "Applicable — requirement verified",
                      "To be verified",
                      "Not applicable — rationale documented",
                      "Professional review required",
                    ].map((opt) => (
                      <label
                        key={opt}
                        className={cn(
                          "flex items-center gap-2 p-2 border rounded-md cursor-pointer text-xs transition-colors",
                          form.applicability === opt
                            ? "border-primary bg-primary/5 text-primary font-semibold"
                            : "border-border/70 hover:bg-muted/30 text-foreground"
                        )}
                      >
                        <input
                          type="radio"
                          name="applicability"
                          checked={form.applicability === opt}
                          onChange={() => setForm({ ...form, applicability: opt })}
                          className="h-3 w-3 text-primary"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 2: Reporting Period & Filing Calendar */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Calendar className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    2. Reporting Period & Filing Calendar
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reporting Frequency</label>
                    <select
                      value={form.reportingFrequency}
                      onChange={(e) => setForm({ ...form, reportingFrequency: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["Monthly", "Quarterly", "Half-yearly", "Annual", "Event-based", "Ad-hoc"].map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Filing / Submission Due Date *</label>
                    <input
                      type="date"
                      value={form.filingDueDate}
                      onChange={(e) => setForm({ ...form, filingDueDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-semibold text-destructive"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Period Start Date</label>
                    <input
                      type="date"
                      value={form.periodStartDate}
                      onChange={(e) => setForm({ ...form, periodStartDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Period End Date</label>
                    <input
                      type="date"
                      value={form.periodEndDate}
                      onChange={(e) => setForm({ ...form, periodEndDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Actual Submission Date</label>
                    <input
                      type="date"
                      value={form.actualSubmissionDate}
                      onChange={(e) => setForm({ ...form, actualSubmissionDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Acknowledgement / Acceptance Date</label>
                    <input
                      type="date"
                      value={form.acknowledgementDate}
                      onChange={(e) => setForm({ ...form, acknowledgementDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Workflow Status</label>
                    <select
                      value={form.workflowStatus}
                      onChange={(e) => setForm({ ...form, workflowStatus: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Not started",
                        "Data compilation",
                        "Draft review",
                        "Reconciled",
                        "Submitted",
                        "Acknowledged / Accepted",
                        "Queried / Resubmission required",
                      ].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Risk Priority</label>
                    <div className="grid grid-cols-4 gap-1.5 mt-1">
                      {["Critical", "High", "Medium", "Low"].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setForm({ ...form, riskPriority: p })}
                          className={cn(
                            "py-1 text-xs font-semibold rounded border transition-colors",
                            form.riskPriority === p
                              ? "bg-primary text-primary-foreground border-primary"
                              : "border-border/70 bg-background text-muted-foreground hover:bg-muted"
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Ownership & Submission Evidence */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <UserCheck className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    3. Ownership & Submission Evidence
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Report Preparer / Owner</label>
                    <input
                      type="text"
                      placeholder="e.g. R. Venkat (Finance Manager)"
                      value={form.preparerOwner}
                      onChange={(e) => setForm({ ...form, preparerOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reviewer / Approver</label>
                    <input
                      type="text"
                      placeholder="e.g. S. Natesan (Director)"
                      value={form.reviewerApprover}
                      onChange={(e) => setForm({ ...form, reviewerApprover: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Filing Ref / Acknowledgement No.</label>
                    <input
                      type="text"
                      placeholder="e.g. ARN-AA3301260049210"
                      value={form.filingReference}
                      onChange={(e) => setForm({ ...form, filingReference: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reported Amount (if applicable)</label>
                    <input
                      type="number"
                      placeholder="e.g. 1284500"
                      value={form.reportedAmount}
                      onChange={(e) => setForm({ ...form, reportedAmount: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reconciliation Status</label>
                    <select
                      value={form.reconciliationStatus}
                      onChange={(e) => setForm({ ...form, reconciliationStatus: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Not started",
                        "In progress",
                        "Reconciled — zero variance",
                        "Variance explained",
                        "Discrepancy noted",
                      ].map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Supporting Data & Evidence Location</label>
                    <input
                      type="text"
                      placeholder="e.g. //sec-share/grc/returns/2026/GSTR3B-JAN.pdf"
                      value={form.evidenceLocation}
                      onChange={(e) => setForm({ ...form, evidenceLocation: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Variance / Reconciliation Notes</label>
                  <textarea
                    rows={2}
                    placeholder="Document reconciliation findings between books of account and external portal figures..."
                    value={form.varianceNotes}
                    onChange={(e) => setForm({ ...form, varianceNotes: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 4: Report Preparation Checklist */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                      4. Report Preparation Checklist
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-primary">
                    {completedCount}/14 ({readinessScore}%)
                  </span>
                </div>

                <div className="space-y-2">
                  {CHECKLIST_ITEMS.map((item, idx) => (
                    <label
                      key={idx}
                      className={cn(
                        "flex items-center gap-3 p-2.5 rounded-md border text-xs cursor-pointer transition-colors",
                        checklist[idx]
                          ? "bg-primary/5 border-primary/40 text-foreground font-medium"
                          : "border-border/60 hover:bg-muted/30 text-muted-foreground"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={!!checklist[idx]}
                        onChange={() => toggleCheck(idx)}
                        className="h-3.5 w-3.5 rounded border-input text-primary focus:ring-primary"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Section 5: Exceptions & Corrective Action */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    5. Exceptions & Corrective Action
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Issue / Rejection / Filing Delay</label>
                    <textarea
                      rows={2}
                      placeholder="Describe any portal downtime, tax recalculation requirement, or missing subsidiary receipts..."
                      value={form.issueDelay}
                      onChange={(e) => setForm({ ...form, issueDelay: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Correction / Resubmission Plan</label>
                    <textarea
                      rows={2}
                      placeholder="Corrective adjustments, revised returns, interest calculation, or response to notice..."
                      value={form.resubmissionPlan}
                      onChange={(e) => setForm({ ...form, resubmissionPlan: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Action Owner</label>
                    <input
                      type="text"
                      placeholder="Person accountable"
                      value={form.actionOwner}
                      onChange={(e) => setForm({ ...form, actionOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Action Due Date</label>
                    <input
                      type="date"
                      value={form.actionDueDate}
                      onChange={(e) => setForm({ ...form, actionDueDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Summary & Actions */}
            <div className="space-y-6">
              {/* Section 6: Live Reporting Summary Card */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4 sticky top-6">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Shield className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    6. Live Reporting Summary
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Report ID</span>
                    <span className="font-mono font-bold text-foreground">{form.reportRecordId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Report / Return</span>
                    <span className="font-semibold text-foreground text-right max-w-[170px] truncate">
                      {form.reportName || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Type / Category</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.reportType} / {form.reportingCategory}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Authority / Recipient</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.authorityRecipient || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Applicability</span>
                    <span className="text-foreground text-right">{form.applicability}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Reporting Period</span>
                    <span className="text-foreground">
                      {form.periodStartDate || "—"} to {form.periodEndDate || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Due Date</span>
                    <span className="font-bold text-destructive">{form.filingDueDate || "Not scheduled"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Submission Date</span>
                    <span className="text-foreground">{form.actualSubmissionDate || "Not submitted"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Status / Priority</span>
                    <span className="font-semibold text-foreground">
                      {form.workflowStatus} / {form.riskPriority}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Reconciliation</span>
                    <span className="text-foreground">{form.reconciliationStatus}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Checklist</span>
                    <span className="font-bold text-primary">{completedCount}/14 complete</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 space-y-2">
                  <button
                    type="button"
                    onClick={handleAddToRegister}
                    className="w-full flex items-center justify-center gap-1.5 bg-primary text-primary-foreground font-semibold py-2 px-3 rounded-md text-xs hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Register
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleCopyJSON}
                      className="flex items-center justify-center gap-1 border border-border bg-background py-1.5 px-2.5 rounded-md text-xs font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy JSON
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex items-center justify-center gap-1 border border-border bg-background py-1.5 px-2.5 rounded-md text-xs font-medium text-muted-foreground hover:bg-muted transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                {/* Suggested Reporting Categories Guide */}
                <div className="text-[11px] text-muted-foreground p-3 rounded-md bg-muted/40 border border-border/50 space-y-1.5">
                  <p className="font-semibold text-foreground">Suggested Reporting Categories</p>
                  <div className="max-h-48 overflow-y-auto space-y-1 pr-1 text-[10.5px]">
                    {SUGGESTED_CATEGORIES_GUIDE.map((sc) => (
                      <div key={sc.category} className="border-b border-border/30 pb-1">
                        <strong className="text-foreground">{sc.category}:</strong> {sc.examples}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Master Register Table */}
          <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/60">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Reporting & Returns Master Register ({filteredRegister.length})
                </h3>
                <p className="text-xs text-muted-foreground">
                  Audited register of statutory returns, periodic disclosures, and grant reconciliations
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 pr-3 py-1 bg-background border border-input rounded-md text-xs focus:ring-1 focus:ring-primary focus:outline-none w-48"
                  />
                </div>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="bg-background border border-input rounded-md px-2.5 py-1 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {REPORT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/60 text-muted-foreground uppercase text-[10px]">
                    <th className="py-2.5 px-3">Record ID</th>
                    <th className="py-2.5 px-3">Report Name</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Authority / Portal</th>
                    <th className="py-2.5 px-3">Due Date</th>
                    <th className="py-2.5 px-3">Submission</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Reported ₹</th>
                    <th className="py-2.5 px-3">Checklist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {filteredRegister.map((reg) => (
                    <tr key={reg.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-foreground">{reg.reportRecordId}</td>
                      <td className="py-2.5 px-3 font-medium text-foreground">{reg.reportName}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{reg.reportingCategory}</td>
                      <td className="py-2.5 px-3 text-foreground">{reg.authorityRecipient}</td>
                      <td className="py-2.5 px-3 font-semibold text-foreground whitespace-nowrap">{reg.filingDueDate}</td>
                      <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">
                        {reg.actualSubmissionDate || "—"}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          {reg.workflowStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-muted-foreground">
                        {reg.reportedAmount ? `₹${Number(reg.reportedAmount).toLocaleString("en-IN")}` : "—"}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-primary">{reg.completedChecklist}/14</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
