import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  RotateCcw,
  ShieldCheck,
  Building,
  ArrowRight,
  FileCheck2,
  Tag,
  IndianRupee,
  UserCheck,
  AlertCircle,
  FileSpreadsheet,
  AlertTriangle,
  Scale,
  ListCheck,
  Briefcase,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";

import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/state/state-government/audit-management")({
  head: () => ({
    meta: [
      { title: "Internal Audit Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Plan, conduct, document, and close internal audits across finance, procurement, manufacturing, quality, engineering, cybersecurity, and statutory compliance.",
      },
    ],
  }),
  component: AuditManagementPage,
});

const AUDIT_CHECKLIST = [
  "Audit scope and objectives approved",
  "Applicable policies, SOPs and legal requirements identified",
  "Previous audit findings reviewed",
  "Transaction / production samples selected and recorded",
  "Procurement approvals, quotations and purchase orders checked",
  "Inventory records, stock movements and physical counts reconciled",
  "Production traceability, BOM and work orders reviewed",
  "Inspection, testing and calibration records verified",
  "Finance, invoices, bank reconciliation and approvals reviewed",
  "Grant, subsidy and funded-project expenditure checked, if applicable",
  "Employee, contractor and statutory records checked, if applicable",
  "Access controls, backups and cybersecurity evidence reviewed",
  "Supplier qualification and incoming inspection records checked",
  "Product safety, technical files and compliance evidence reviewed",
  "Non-conformities and supporting evidence documented",
  "Findings discussed with process owner",
  "Corrective actions assigned with deadlines",
  "Audit report reviewed and closure evidence archived",
];

const INTERNAL_CONTROLS = [
  "Segregation of duties and approval authority reviewed",
  "Access rights and authorisation controls tested",
  "Supporting documents and transaction trail verified",
  "Physical assets and inventory safeguards reviewed",
  "Regulatory deadlines and compliance evidence checked",
  "Risk register and mitigation measures reviewed",
  "Data integrity, backup and record retention checked",
  "Exceptions escalated to authorised management",
  "Corrective actions assigned and tracked",
  "Audit evidence retained with appropriate access controls",
];

const AUDIT_TYPES = [
  "Internal process audit",
  "Financial & statutory audit",
  "Quality management audit (ISO 9001)",
  "Environmental & safety audit (ISO 14001 / 45001)",
  "Information security audit (ISO 27001)",
  "Government grant / subsidy audit",
  "Procurement & vendor audit",
  "Engineering & R&D audit",
  "Management review audit",
];

const DEPARTMENTS = [
  "Quality Engineering",
  "Finance & Accounts",
  "Supply Chain & Procurement",
  "Manufacturing",
  "R&D & Engineering",
  "HR & Administration",
  "IT & Cybersecurity",
  "Legal & Compliance",
];

const AUDIT_STATUS_OPTIONS = [
  "Planned",
  "Audit in progress",
  "Fieldwork completed",
  "Draft report issued",
  "Management response awaited",
  "Final report approved",
  "Corrective actions in progress",
  "Closed / Verified",
];

const AUDIT_RATING_OPTIONS = [
  "Not assessed",
  "Satisfactory / Strong controls",
  "Needs minor improvement",
  "Significant deficiencies",
  "Unsatisfactory / High risk",
];

export function AuditManagementPage() {
  const initialData = {
    legalEntity: "Magnertia Private Limited",
    auditId: "AUD-2026-0001",
    auditType: "Internal process audit",
    auditScope: "Procurement, inventory valuation, quality traceability, and grant fund utilisation",
    department: "Quality Engineering",
    auditLocation: "Namakkal Works / Coimbatore Development Centre",
    periodStart: "",
    periodEnd: "",
    plannedAuditDate: "",
    riskPriority: "Medium",
    auditObjective: "",
    auditCriteria: "Internal SOPs & Policies, ISO 9001:2015, Companies Act",
    auditCriteriaDetails: "",
    leadAuditor: "",
    auditeeOwner: "",
    auditTeamReviewer: "",
    auditStatus: "Planned",
    reportNumber: "",
    reportIssueDate: "",
    overallRating: "Not assessed",
    findingsDescription: "",
    rootCauseAnalysis: "",
    capaPlan: "",
    actionOwner: "",
    actionDueDate: "",
    closureVerificationDate: "",
    potentialFinancialImpact: "",
    nextAuditDate: "",
    managementComments: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [checkedAuditItems, setCheckedAuditItems] = useState<Record<number, boolean>>({});
  const [checkedControls, setCheckedControls] = useState<Record<number, boolean>>({});
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const toggleAuditItem = (index: number) => {
    setCheckedAuditItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleControl = (index: number) => {
    setCheckedControls((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const completedAuditCount = Object.values(checkedAuditItems).filter(Boolean).length;
  const completedControlsCount = Object.values(checkedControls).filter(Boolean).length;

  const handleReset = () => {
    setFormData(initialData);
    setCheckedAuditItems({});
    setCheckedControls({});
    toast.info("Audit form reset to defaults.");
  };

  const handleCopyJson = () => {
    const payload = {
      formData,
      auditChecklist: AUDIT_CHECKLIST.map((item, idx) => ({
        item,
        completed: !!checkedAuditItems[idx],
      })),
      internalControls: INTERNAL_CONTROLS.map((ctrl, idx) => ({
        control: ctrl,
        completed: !!checkedControls[idx],
      })),
      metrics: {
        auditChecklistCompletion: `${completedAuditCount}/${AUDIT_CHECKLIST.length}`,
        controlReviewCompletion: `${completedControlsCount}/${INTERNAL_CONTROLS.length}`,
      },
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Audit record JSON copied to clipboard!");
  };

  const handleLogActivity = () => {
    void savePageState("Log activity", { message: "Activity logged in internal audit engagement log." });
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Internal Audit Management"
      description="Internal & Statutory Audit · Compliance audit schedules, auditor observations & rectification"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex flex-col min-h-screen bg-background">
        

        <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Governance, Risk & Compliance</span>
              <span>&rarr;</span>
              <span>Internal Audit</span>
              <span>&rarr;</span>
              <span className="text-foreground font-medium">Audit Management</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <FileCheck2 className="h-6 w-6 text-primary" />
                  Audit Register
                </h1>
                <p className="text-sm text-muted-foreground">
                  Audit planning · Evidence · Findings · Corrective action · Closure
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  {formData.auditStatus}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Internal Audit
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Confidential
                </span>
              </div>
            </div>
          </div>

          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-primary" />
                <span>Audit status</span>
              </div>
              <div className="text-sm font-semibold truncate text-foreground">
                {formData.auditStatus}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <ListCheck className="h-3.5 w-3.5 text-blue-500" />
                <span>Audit checklist</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {completedAuditCount} / {AUDIT_CHECKLIST.length}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                <span>Control review</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {completedControlsCount} / {INTERNAL_CONTROLS.length}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-indigo-500" />
                <span>Audit rating</span>
              </div>
              <div className="text-sm font-semibold text-foreground truncate">
                {formData.overallRating}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <IndianRupee className="h-3.5 w-3.5 text-rose-500" />
                <span>Potential financial impact</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.potentialFinancialImpact ? `₹ ${Number(formData.potentialFinancialImpact).toLocaleString("en-IN")}` : "—"}
              </div>
            </div>
          </div>

          {/* Form & Sidebar Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Audit Identification & Planning */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Briefcase className="h-4 w-4 text-primary" />
                  1. Audit Identification & Planning
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Legal Entity <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.legalEntity}
                      onChange={(e) => setFormData({ ...formData, legalEntity: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Audit ID <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.auditId}
                      onChange={(e) => setFormData({ ...formData, auditId: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Audit Type</label>
                    <select
                      value={formData.auditType}
                      onChange={(e) => setFormData({ ...formData, auditType: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {AUDIT_TYPES.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Audit Scope <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.auditScope}
                      onChange={(e) => setFormData({ ...formData, auditScope: e.target.value })}
                      placeholder="e.g., Procurement, inventory valuation, quality traceability..."
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Department</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {DEPARTMENTS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Audit Location</label>
                    <input
                      type="text"
                      value={formData.auditLocation}
                      onChange={(e) => setFormData({ ...formData, auditLocation: e.target.value })}
                      placeholder="e.g., Namakkal Works / Corporate Office / Remote"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Period Start</label>
                    <input
                      type="date"
                      value={formData.periodStart}
                      onChange={(e) => setFormData({ ...formData, periodStart: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Period End</label>
                    <input
                      type="date"
                      value={formData.periodEnd}
                      onChange={(e) => setFormData({ ...formData, periodEnd: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Planned Audit Date</label>
                    <input
                      type="date"
                      value={formData.plannedAuditDate}
                      onChange={(e) => setFormData({ ...formData, plannedAuditDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Risk Priority</label>
                    <select
                      value={formData.riskPriority}
                      onChange={(e) => setFormData({ ...formData, riskPriority: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Audit Objective</label>
                    <textarea
                      rows={2}
                      value={formData.auditObjective}
                      onChange={(e) => setFormData({ ...formData, auditObjective: e.target.value })}
                      placeholder="Define the specific objectives, benchmarks, and risk areas to be addressed..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Audit Criteria / Standards</label>
                    <input
                      type="text"
                      value={formData.auditCriteria}
                      onChange={(e) => setFormData({ ...formData, auditCriteria: e.target.value })}
                      placeholder="e.g., ISO 9001:2015, Companies Act, Internal Financial Controls"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Audit Criteria Details</label>
                    <input
                      type="text"
                      value={formData.auditCriteriaDetails}
                      onChange={(e) => setFormData({ ...formData, auditCriteriaDetails: e.target.value })}
                      placeholder="Specific clauses, standards, rules, or procedural criteria..."
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Audit Team & Status */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <UserCheck className="h-4 w-4 text-primary" />
                  2. Audit Team & Status
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Lead Auditor</label>
                    <input
                      type="text"
                      value={formData.leadAuditor}
                      onChange={(e) => setFormData({ ...formData, leadAuditor: e.target.value })}
                      placeholder="e.g., Internal Audit Lead / Chartered Accountant"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Auditee / Process Owner</label>
                    <input
                      type="text"
                      value={formData.auditeeOwner}
                      onChange={(e) => setFormData({ ...formData, auditeeOwner: e.target.value })}
                      placeholder="e.g., Head of Operations / Quality Manager"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Audit Team / Reviewer</label>
                    <input
                      type="text"
                      value={formData.auditTeamReviewer}
                      onChange={(e) => setFormData({ ...formData, auditTeamReviewer: e.target.value })}
                      placeholder="e.g., Audit Committee Member / External Specialist"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Audit Status</label>
                    <select
                      value={formData.auditStatus}
                      onChange={(e) => setFormData({ ...formData, auditStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {AUDIT_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Report Number</label>
                    <input
                      type="text"
                      value={formData.reportNumber}
                      onChange={(e) => setFormData({ ...formData, reportNumber: e.target.value })}
                      placeholder="e.g., IAR-2026-0012"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Report Issue Date</label>
                    <input
                      type="date"
                      value={formData.reportIssueDate}
                      onChange={(e) => setFormData({ ...formData, reportIssueDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Overall Audit Rating</label>
                    <select
                      value={formData.overallRating}
                      onChange={(e) => setFormData({ ...formData, overallRating: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {AUDIT_RATING_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Audit Checklist & Evidence */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <ListCheck className="h-4 w-4 text-primary" />
                    3. Audit Checklist & Evidence
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {completedAuditCount} / {AUDIT_CHECKLIST.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {AUDIT_CHECKLIST.map((item, idx) => {
                    const isChecked = !!checkedAuditItems[idx];
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleAuditItem(idx)}
                        className={cn(
                          "flex items-start gap-2.5 p-2 rounded-lg text-left text-xs transition-colors border",
                          isChecked
                            ? "bg-primary/5 border-primary/30 text-foreground"
                            : "bg-background border-border/60 text-muted-foreground hover:bg-muted/50"
                        )}
                      >
                        <div
                          className={cn(
                            "h-4 w-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors",
                            isChecked
                              ? "bg-primary border-primary text-primary-foreground"
                              : "border-muted-foreground/40 bg-background"
                          )}
                        >
                          {isChecked && <CheckCircle2 className="h-3 w-3" />}
                        </div>
                        <span className="leading-snug">{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 4: Findings & Corrective Action Management */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <AlertTriangle className="h-4 w-4 text-primary" />
                  4. Findings & Corrective Action Management
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Audit Findings / Non-conformities</label>
                    <textarea
                      rows={2}
                      value={formData.findingsDescription}
                      onChange={(e) => setFormData({ ...formData, findingsDescription: e.target.value })}
                      placeholder="Document specific findings, observation details, exceptions, or control weaknesses..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Root Cause Analysis</label>
                    <textarea
                      rows={2}
                      value={formData.rootCauseAnalysis}
                      onChange={(e) => setFormData({ ...formData, rootCauseAnalysis: e.target.value })}
                      placeholder="Underlying causes contributing to the identified finding..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Corrective & Preventive Action (CAPA)</label>
                    <textarea
                      rows={2}
                      value={formData.capaPlan}
                      onChange={(e) => setFormData({ ...formData, capaPlan: e.target.value })}
                      placeholder="Agreed remediation actions, process changes, or policy updates..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Action Owner</label>
                    <input
                      type="text"
                      value={formData.actionOwner}
                      onChange={(e) => setFormData({ ...formData, actionOwner: e.target.value })}
                      placeholder="e.g., Process Owner / Department Head"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Action Due Date</label>
                    <input
                      type="date"
                      value={formData.actionDueDate}
                      onChange={(e) => setFormData({ ...formData, actionDueDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Closure / Verification Date</label>
                    <input
                      type="date"
                      value={formData.closureVerificationDate}
                      onChange={(e) => setFormData({ ...formData, closureVerificationDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Potential Financial Impact (₹)</label>
                    <input
                      type="number"
                      value={formData.potentialFinancialImpact}
                      onChange={(e) => setFormData({ ...formData, potentialFinancialImpact: e.target.value })}
                      placeholder="e.g., 250000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Next Audit / Follow-up Date</label>
                    <input
                      type="date"
                      value={formData.nextAuditDate}
                      onChange={(e) => setFormData({ ...formData, nextAuditDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Management Comments</label>
                    <textarea
                      rows={2}
                      value={formData.managementComments}
                      onChange={(e) => setFormData({ ...formData, managementComments: e.target.value })}
                      placeholder="Management response, justification, or target closure remarks..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 5: Internal Control Effectiveness Review */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    5. Internal Control Effectiveness Review
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {completedControlsCount} / {INTERNAL_CONTROLS.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {INTERNAL_CONTROLS.map((ctrl, idx) => {
                    const isChecked = !!checkedControls[idx];
                    return (
                      <button
                        key={ctrl}
                        type="button"
                        onClick={() => toggleControl(idx)}
                        className={cn(
                          "flex items-start gap-2.5 p-2 rounded-lg text-left text-xs transition-colors border",
                          isChecked
                            ? "bg-primary/5 border-primary/30 text-foreground"
                            : "bg-background border-border/60 text-muted-foreground hover:bg-muted/50"
                        )}
                      >
                        <div
                          className={cn(
                            "h-4 w-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors",
                            isChecked
                              ? "bg-primary border-primary text-primary-foreground"
                              : "border-muted-foreground/40 bg-background"
                          )}
                        >
                          {isChecked && <CheckCircle2 className="h-3 w-3" />}
                        </div>
                        <span className="leading-snug">{ctrl}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar / Section 6: Audit Summary & Actions */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4 sticky top-6">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary" />
                  6. Audit Summary & Actions
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Audit ID</span>
                    <span className="font-medium text-foreground text-right">{formData.auditId}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Audit type</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.auditType}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Department</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.department}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Audit period</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.periodStart || "Not entered"} – {formData.periodEnd || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Planned date</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.plannedAuditDate || "Not scheduled"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Lead auditor</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.leadAuditor || "Not assigned"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Risk priority</span>
                    <span className="font-medium text-foreground text-right">{formData.riskPriority}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Audit status / rating</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.auditStatus} / {formData.overallRating}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Report number</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.reportNumber || "Not issued"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Corrective action owner</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.actionOwner || "Not assigned"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Action due / closure</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.actionDueDate || "Not scheduled"} / {formData.closureVerificationDate || "Not closed"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Readiness</span>
                    <span className="font-medium text-foreground text-right">
                      {completedAuditCount}/{AUDIT_CHECKLIST.length} audit items · {completedControlsCount}/{INTERNAL_CONTROLS.length} controls
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-secondary text-secondary-foreground text-xs font-medium hover:bg-secondary/80 transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview Record
                  </button>

                  <button
                    type="button"
                    onClick={handleLogActivity}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-foreground text-xs font-medium hover:bg-muted transition-colors"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Log Activity
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-muted-foreground text-xs font-medium hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>

                {/* Preview Drawer / Modal */}
                {isPreviewOpen && (
                  <div className="p-3 bg-muted/60 rounded-lg border text-xs space-y-2">
                    <div className="font-semibold text-foreground flex items-center justify-between">
                      <span>Audit Record Preview</span>
                      <button
                        type="button"
                        onClick={() => setIsPreviewOpen(false)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        &times;
                      </button>
                    </div>
                    <pre className="max-h-48 overflow-y-auto text-[11px] bg-background p-2 rounded border">
                      {JSON.stringify({ formData, completedAuditCount, completedControlsCount }, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                  <div className="font-semibold flex items-center gap-1.5 mb-1">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    Prototype Notice
                  </div>
                  Prototype disclaimer: this form does not issue an audit opinion, certify statutory compliance, or permanently store records. Statutory audits must be conducted by appropriately qualified professionals where required. Retain evidence and approvals in your controlled document system.
                </div>

                {/* Recommended Audit Programme for Magnertia */}
                <div className="p-3 bg-card border rounded-lg text-xs space-y-2">
                  <h4 className="font-semibold text-foreground text-xs">Recommended audit programme for Magnertia</h4>
                  <div className="space-y-1.5 text-[11px] text-muted-foreground divide-y">
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Finance & accounts:</span> Bank reconciliation, expenses, revenue recognition, fixed assets and financial reporting.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Procurement & inventory:</span> Vendor selection, purchase approvals, stock records, traceability and obsolete stock.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Engineering & R&D:</span> BOM revisions, design approvals, prototype costs, testing evidence and IP records.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Manufacturing & quality:</span> Work orders, inspection records, calibration, non-conformances and corrective actions.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Government funding:</span> Grant conditions, eligible expenditure, milestone evidence and utilisation reporting.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">IT & cybersecurity:</span> User access, backups, change management, data retention and incident records.
                    </div>
                    <div className="pt-1">
                      <span className="font-medium text-foreground">Statutory compliance:</span> Applicable filings, licences, renewals, contracts and documented compliance evidence.
                    </div>
                  </div>
                </div>

                {/* Suggested Next Form */}
                <div className="p-3 rounded-lg border border-primary/20 bg-primary/5 text-xs space-y-1">
                  <span className="text-[11px] text-muted-foreground">Suggested next module:</span>
                  <div className="font-medium text-foreground flex items-center gap-1 text-primary">
                    <span>Risk Assessment & Internal Control Register</span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Enterprise risk matrix, likelihood vs. impact assessment, mitigation ownership, and periodic review controls.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
