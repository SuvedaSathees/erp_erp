import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  RotateCcw,
  Calendar,
  Clock,
  Building2,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Copy,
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
  DollarSign,
  History,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/renewal-management")({
  head: () => ({
    meta: [
      { title: "Renewal Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage renewals for licences, permits, statutory registrations, product certifications, insurance policies, software subscriptions, and government enrolments for Magnertia Private Limited.",
      },
    ],
  }),
  component: RenewalManagementPage,
});

const CHECKLIST_ITEMS = [
  "Expiry date and renewal requirement verified",
  "Renewal applicability and eligibility confirmed",
  "Responsible owner and reviewer assigned",
  "Renewal lead time and internal reminder agreed",
  "Current certificate / contract retrieved",
  "Updated company / site / product details checked",
  "Supporting reports and declarations collected",
  "Application form and attachments reviewed",
  "Required internal approval obtained",
  "Fee verified and payment evidence retained",
  "Renewal application submitted where applicable",
  "Acknowledgement / tracking reference recorded",
  "Renewed document checked for scope and validity",
  "Updated register and evidence repository maintained",
];

const RENEWAL_ITEM_TYPES = [
  "License",
  "Permit",
  "Statutory Registration",
  "Product Certification",
  "Insurance Policy",
  "Software Subscription",
  "Intellectual Property Registration",
  "Vendor Registration",
  "Government Programme Enrolment",
];

export function RenewalManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    renewalRecordId: "REN-2026-0001",
    renewalItemType: "License",
    renewalItemName: "",
    existingReferenceNumber: "",
    issuingAuthorityProvider: "",
    siteScope: "Company-wide",
    applicability: "To be verified",
    // Section 2
    validityStartDate: "",
    expiryDeadline: "",
    reminderDate: "",
    plannedSubmissionDate: "",
    completionDate: "",
    renewalFrequency: "Annual",
    workflowStatus: "Not started",
    priority: "Medium",
    // Section 3
    renewalOwner: "",
    reviewer: "",
    expectedCost: "",
    paymentReference: "",
    requiredDocuments: "",
    evidenceLocation: "",
    // Section 5
    delayRiskIssue: "",
    mitigationPlan: "",
    actionOwner: "",
    actionDueDate: "",
    managementReviewNotes: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  const [register, setRegister] = useState<Array<typeof initialForm & { id: string; completedChecklist: number }>>([
    {
      ...initialForm,
      renewalRecordId: "REN-2026-0001",
      renewalItemType: "License",
      renewalItemName: "Factory Inspectorate Industrial License Renewal",
      existingReferenceNumber: "LIC-FAC-TN-2025-081",
      issuingAuthorityProvider: "Directorate of Industrial Safety & Health (Tamil Nadu)",
      validityStartDate: "2025-03-01",
      expiryDeadline: "2026-02-28",
      reminderDate: "2026-01-15",
      plannedSubmissionDate: "2026-01-25",
      completionDate: "2026-02-14",
      renewalFrequency: "Annual",
      workflowStatus: "Completed / Extended",
      priority: "Critical",
      renewalOwner: "V. R. Balaji (Plant Head)",
      reviewer: "S. Natesan (VP Operations)",
      expectedCost: "25000",
      paymentReference: "CHQ-SBIN-2026-00412",
      id: "REN-2026-0001",
      completedChecklist: 14,
    },
    {
      ...initialForm,
      renewalRecordId: "REN-2026-0002",
      renewalItemType: "Product Certification",
      renewalItemName: "ARAI EVSE Safety & Compatibility Type Approval Revalidation",
      existingReferenceNumber: "ARAI-EVSE-TYPE-440",
      issuingAuthorityProvider: "Automotive Research Association of India (ARAI)",
      validityStartDate: "2024-04-15",
      expiryDeadline: "2027-04-14",
      reminderDate: "2027-01-15",
      plannedSubmissionDate: "2027-02-01",
      completionDate: "",
      renewalFrequency: "Multi-year",
      workflowStatus: "Active / Monitoring",
      priority: "High",
      renewalOwner: "K. Mohan (Lead Hardware Architect)",
      reviewer: "P. R. Krishnan (CTO)",
      expectedCost: "150000",
      paymentReference: "Pending Renewal Window",
      id: "REN-2026-0002",
      completedChecklist: 13,
    },
    {
      ...initialForm,
      renewalRecordId: "REN-2026-0003",
      renewalItemType: "Insurance Policy",
      renewalItemName: "Plant Industrial All Risk & Product Liability Cover",
      existingReferenceNumber: "POL-IAR-2025-NKL-992",
      issuingAuthorityProvider: "United India Insurance Co. Ltd.",
      validityStartDate: "2025-05-01",
      expiryDeadline: "2026-04-30",
      reminderDate: "2026-03-15",
      plannedSubmissionDate: "2026-04-01",
      completionDate: "",
      renewalFrequency: "Annual",
      workflowStatus: "Under review / Preparing",
      priority: "High",
      renewalOwner: "R. Venkat (Head of Accounts)",
      reviewer: "S. Natesan (Director)",
      expectedCost: "85000",
      paymentReference: "Draft Premium Quote Received",
      id: "REN-2026-0003",
      completedChecklist: 12,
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
    toast.success("Renewal record copied to clipboard as JSON!");
  };

  const handleAddToRegister = () => {
    if (!form.renewalItemName.trim()) {
      toast.error("Please enter the Renewal Item Name");
      return;
    }
    const newEntry = {
      ...form,
      id: form.renewalRecordId || `REN-2026-${String(register.length + 1).padStart(4, "0")}`,
      completedChecklist: completedCount,
    };
    setRegister([newEntry, ...register]);
    toast.success(`Renewal record ${newEntry.id} added to the register!`);
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default values.");
  };

  const filteredRegister = register.filter((item) => {
    const matchSearch =
      item.renewalItemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.renewalRecordId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.issuingAuthorityProvider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = filterType === "All" || item.renewalItemType === filterType;
    return matchSearch && matchType;
  });

  return (
    <AppShell
      breadcrumb="State Government"
      title="Renewal Management"
      description="Statutory Renewal Lifecycle · Expiry date tracking, renewal applications & fees"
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
                <span>Renewal Management</span>
                <span>/</span>
                <span className="text-primary">State Government</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground mt-1 flex items-center gap-2.5">
                <RotateCcw className="h-6 w-6 text-primary" />
                Renewal Register
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Expiry Monitoring · Reminders · Renewal Submission · Closure & Compliance Tracking
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Continuous Surveillance
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Statutory & Commercial
              </span>
            </div>
          </div>
        </div>

        {/* Global Tab Bar for State Government */}
<div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Top Live Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Renewal ID</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.renewalRecordId}</p>
              <span className="text-[10px] text-muted-foreground">Serial reference</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Renewal Checklist</span>
              <p className="text-base font-bold text-primary mt-1">
                {completedCount}/14 <span className="text-xs font-normal text-muted-foreground">({readinessScore}%)</span>
              </p>
              <div className="w-full bg-muted rounded-full h-1.5 mt-1.5">
                <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${readinessScore}%` }} />
              </div>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Expiry Deadline</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.expiryDeadline || "Not set"}</p>
              <span className="text-[10px] text-muted-foreground">Hard stop date</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Priority</span>
              <p className="text-base font-bold text-foreground mt-1">
                <span
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-bold",
                    form.priority === "Critical" && "bg-destructive/15 text-destructive",
                    form.priority === "High" && "bg-amber-500/15 text-amber-500",
                    form.priority === "Medium" && "bg-blue-500/15 text-blue-500",
                    form.priority === "Low" && "bg-muted text-muted-foreground"
                  )}
                >
                  {form.priority}
                </span>
              </p>
              <span className="text-[10px] text-muted-foreground">Business risk</span>
            </div>
            <div className="bg-card border border-border/70 rounded-lg p-3.5 shadow-sm">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Workflow Status</span>
              <p className="text-base font-bold text-foreground mt-1 truncate">{form.workflowStatus}</p>
              <span className="text-[10px] text-muted-foreground">{form.renewalFrequency}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Renewal Item Identification */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Building2 className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    1. Renewal Item Identification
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
                    <label className="text-xs font-semibold text-foreground">Renewal Record ID *</label>
                    <input
                      type="text"
                      value={form.renewalRecordId}
                      onChange={(e) => setForm({ ...form, renewalRecordId: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Renewal Item Type *</label>
                    <select
                      value={form.renewalItemType}
                      onChange={(e) => setForm({ ...form, renewalItemType: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {RENEWAL_ITEM_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Renewal Item Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Factory License / ARAI EVSE Certificate"
                      value={form.renewalItemName}
                      onChange={(e) => setForm({ ...form, renewalItemName: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Existing Reference Number</label>
                    <input
                      type="text"
                      placeholder="e.g. LIC-FAC-TN-2025-081"
                      value={form.existingReferenceNumber}
                      onChange={(e) => setForm({ ...form, existingReferenceNumber: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Issuing Authority / Provider</label>
                    <input
                      type="text"
                      placeholder="e.g. DISH / ARAI / Insurance Company"
                      value={form.issuingAuthorityProvider}
                      onChange={(e) => setForm({ ...form, issuingAuthorityProvider: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Applicable Site / Scope</label>
                    <input
                      type="text"
                      value={form.siteScope}
                      onChange={(e) => setForm({ ...form, siteScope: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Applicability</label>
                    <select
                      value={form.applicability}
                      onChange={(e) => setForm({ ...form, applicability: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["To be verified", "Applicable — verified", "Exempt", "Not applicable"].map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Validity & Renewal Calendar */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Calendar className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    2. Validity & Renewal Calendar
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Current Validity Start Date</label>
                    <input
                      type="date"
                      value={form.validityStartDate}
                      onChange={(e) => setForm({ ...form, validityStartDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Expiry / Renewal Deadline *</label>
                    <input
                      type="date"
                      value={form.expiryDeadline}
                      onChange={(e) => setForm({ ...form, expiryDeadline: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Internal Reminder Date</label>
                    <input
                      type="date"
                      value={form.reminderDate}
                      onChange={(e) => setForm({ ...form, reminderDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Planned Submission Date</label>
                    <input
                      type="date"
                      value={form.plannedSubmissionDate}
                      onChange={(e) => setForm({ ...form, plannedSubmissionDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Renewal Completion Date</label>
                    <input
                      type="date"
                      value={form.completionDate}
                      onChange={(e) => setForm({ ...form, completionDate: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Renewal Frequency</label>
                    <select
                      value={form.renewalFrequency}
                      onChange={(e) => setForm({ ...form, renewalFrequency: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {["Annual", "Biannual", "Quarterly", "Multi-year", "As needed"].map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Renewal Workflow Status</label>
                    <select
                      value={form.workflowStatus}
                      onChange={(e) => setForm({ ...form, workflowStatus: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {[
                        "Not started",
                        "Documents in compilation",
                        "Internal review",
                        "Submitted to authority",
                        "Under verification",
                        "Completed / Extended",
                        "Lapsed / Overdue",
                      ].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Priority</label>
                    <div className="grid grid-cols-4 gap-1.5 mt-1">
                      {["Critical", "High", "Medium", "Low"].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setForm({ ...form, priority: p })}
                          className={cn(
                            "py-1 text-xs font-semibold rounded border transition-colors",
                            form.priority === p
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

              {/* Section 3: Ownership, Cost & Evidence */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <DollarSign className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    3. Ownership, Cost & Evidence
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground">Renewal Owner</label>
                    <input
                      type="text"
                      placeholder="e.g. V. R. Balaji (Plant Head)"
                      value={form.renewalOwner}
                      onChange={(e) => setForm({ ...form, renewalOwner: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Reviewer / Approver</label>
                    <input
                      type="text"
                      placeholder="e.g. S. Natesan (VP Operations)"
                      value={form.reviewer}
                      onChange={(e) => setForm({ ...form, reviewer: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Expected Renewal Cost (₹)</label>
                    <input
                      type="number"
                      placeholder="e.g. 25000"
                      value={form.expectedCost}
                      onChange={(e) => setForm({ ...form, expectedCost: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground">Payment Reference</label>
                    <input
                      type="text"
                      placeholder="e.g. Challan / Transaction ID / Cheque No."
                      value={form.paymentReference}
                      onChange={(e) => setForm({ ...form, paymentReference: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Required Renewal Documents</label>
                  <textarea
                    rows={2}
                    placeholder="List required certificates, calibration test reports, board resolutions, or financial audits..."
                    value={form.requiredDocuments}
                    onChange={(e) => setForm({ ...form, requiredDocuments: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Evidence / Repository Location</label>
                  <input
                    type="text"
                    placeholder="e.g. //sec-share/grc/renewals/2026/FAC-TN-081-renewed.pdf"
                    value={form.evidenceLocation}
                    onChange={(e) => setForm({ ...form, evidenceLocation: e.target.value })}
                    className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 4: Renewal Readiness Checklist */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                      4. Renewal Readiness Checklist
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

              {/* Section 5: Delay, Risk & Escalation */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    5. Delay, Risk & Escalation
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Delay / Renewal Risk / Issue</label>
                    <textarea
                      rows={2}
                      placeholder="Describe any delay in department processing, inspection scheduling, or document queries..."
                      value={form.delayRiskIssue}
                      onChange={(e) => setForm({ ...form, delayRiskIssue: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Mitigation / Escalation Plan</label>
                    <textarea
                      rows={2}
                      placeholder="Escalation route to nodal officer, interim acknowledgement, or emergency operational protocols..."
                      value={form.mitigationPlan}
                      onChange={(e) => setForm({ ...form, mitigationPlan: e.target.value })}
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
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-foreground">Management Review Notes</label>
                    <input
                      type="text"
                      placeholder="Leadership review remarks, board approvals, or audit committee disclosures"
                      value={form.managementReviewNotes}
                      onChange={(e) => setForm({ ...form, managementReviewNotes: e.target.value })}
                      className="mt-1 w-full bg-background border border-input rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Summary & Actions */}
            <div className="space-y-6">
              {/* Section 6: Live Renewal Summary Card */}
              <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4 sticky top-6">
                <div className="flex items-center gap-2 pb-2 border-b border-border/60">
                  <Shield className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    6. Renewal Summary & Actions
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Renewal ID</span>
                    <span className="font-mono font-bold text-foreground">{form.renewalRecordId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Renewal Item</span>
                    <span className="font-semibold text-foreground text-right max-w-[170px] truncate">
                      {form.renewalItemName || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Type / Reference</span>
                    <span className="text-foreground text-right max-w-[170px] truncate">
                      {form.renewalItemType} / {form.existingReferenceNumber || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Expiry Date</span>
                    <span className="font-bold text-destructive">{form.expiryDeadline || "Not set"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Reminder Date</span>
                    <span className="text-foreground">{form.reminderDate || "Not set"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Planned Submission</span>
                    <span className="text-foreground">{form.plannedSubmissionDate || "Not set"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Completion Date</span>
                    <span className="text-foreground">{form.completionDate || "Not completed"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Owner / Reviewer</span>
                    <span className="text-foreground">
                      {form.renewalOwner || "Unassigned"} / {form.reviewer || "Unassigned"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Status / Priority</span>
                    <span className="font-semibold text-foreground">
                      {form.workflowStatus} / {form.priority}
                    </span>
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

                <div className="text-[11px] text-muted-foreground p-3 rounded-md bg-muted/40 border border-border/50 space-y-1.5">
                  <p className="font-semibold text-foreground">Recommended Renewal Workflow</p>
                  <ul className="list-disc pl-3 space-y-1 text-[10.5px]">
                    <li>
                      <strong>Identify:</strong> Import licences, permits & registrations from master.
                    </li>
                    <li>
                      <strong>Schedule:</strong> Record expiry deadlines, required lead times & reminders.
                    </li>
                    <li>
                      <strong>Prepare:</strong> Gather updated documents, approvals & fees.
                    </li>
                    <li>
                      <strong>Submit:</strong> Record application references & payment evidence.
                    </li>
                    <li>
                      <strong>Verify & Close:</strong> Check renewed certificate & update master records.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Master Register Table */}
          <div className="bg-card border border-border/70 rounded-lg p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/60">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Active Renewal Management Register ({filteredRegister.length})
                </h3>
                <p className="text-xs text-muted-foreground">
                  Comprehensive tracking of validity, deadlines, reminders, fees, and approval extensions
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search renewals..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 pr-3 py-1 bg-background border border-input rounded-md text-xs focus:ring-1 focus:ring-primary focus:outline-none w-48"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="bg-background border border-input rounded-md px-2.5 py-1 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="All">All Types</option>
                  {RENEWAL_ITEM_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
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
                    <th className="py-2.5 px-3">Renewal Item</th>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3">Authority / Provider</th>
                    <th className="py-2.5 px-3">Expiry Deadline</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Cost (₹)</th>
                    <th className="py-2.5 px-3">Checklist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {filteredRegister.map((reg) => (
                    <tr key={reg.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-foreground">{reg.renewalRecordId}</td>
                      <td className="py-2.5 px-3 font-medium text-foreground">{reg.renewalItemName}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{reg.renewalItemType}</td>
                      <td className="py-2.5 px-3 text-foreground">{reg.issuingAuthorityProvider}</td>
                      <td className="py-2.5 px-3 font-semibold text-foreground whitespace-nowrap">
                        {reg.expiryDeadline || "—"}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary border border-primary/20">
                          {reg.workflowStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-muted-foreground">
                        {reg.expectedCost ? `₹${Number(reg.expectedCost).toLocaleString("en-IN")}` : "—"}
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
