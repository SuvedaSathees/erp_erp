import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileSpreadsheet,
  FileText,
  Calendar,
  Clock,
  Building2,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Plus,
  Trash2,
  Tag,
  AlertTriangle,
  UserCheck,
  ExternalLink,
  Shield,
  Search,
  Filter,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/reporting-returns")({
  head: () => ({
    meta: [
      { title: "Reporting & Returns · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage reporting obligations, prepare returns, track submissions, and maintain official acknowledgements for Magnertia Private Limited.",
      },
    ],
  }),
  component: ReportingReturnsPage,
});

const CHECKLIST_ITEMS = [
  "Reporting obligation and applicability verified",
  "Official authority and reporting source recorded",
  "Reporting frequency and period confirmed",
  "Official deadline independently verified",
  "Applicable form and submission method identified",
  "Required data sources and records identified",
  "Reporting owner and reviewer assigned",
  "Source data collected and reconciled",
  "Supporting schedules and calculations prepared",
  "Required attachments compiled",
  "Draft report / return prepared",
  "Internal review completed",
  "Authorized signatory confirmed",
  "Required approval obtained",
  "Submission made through authorized channel",
  "Submission acknowledgement / reference retained",
  "Payment or filing fee confirmed where applicable",
  "Authority queries and corrections tracked",
  "Accepted / processed status verified where available",
  "Final submitted copy retained",
  "Related ERP registers updated",
  "Reporting obligation closed with evidence",
];

const EVIDENCE_ITEMS = [
  "Official Reporting Requirement / Instruction",
  "Prescribed Form / Template",
  "Reporting Period Source Records",
  "Operational / Production Records",
  "Financial / Accounting Schedules",
  "Tax / Statutory Supporting Data, if applicable",
  "Employee / HR Records, if applicable",
  "Manufacturing / Quality Records",
  "Electrical / EVSE Technical Records, if applicable",
  "Environmental / EHS Data, if applicable",
  "Inspection / Audit / Certification Reports",
  "Supporting Declarations / Undertakings",
  "Internal Review / Reconciliation Worksheet",
  "Approval / Sign-off Record",
  "Authorized Signatory Evidence, if required",
  "Payment Challan / Receipt, if applicable",
  "Submitted Report / Return Copy",
  "Portal Submission Acknowledgement",
  "Filing / Tracking Reference",
  "Authority Query / Correction Notice",
  "Response / Revised Submission Evidence",
  "Acceptance / Processing Confirmation",
  "Reporting Closure Record",
];

const FREQUENCIES = ["Monthly", "Quarterly", "Half-Yearly", "Annual", "Event-Triggered", "As prescribed by authority"];

export function ReportingReturnsPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "RET-CG-2026-0001",
    reportName: "",
    reportType: "Periodic Statutory Return",
    reportingCategory: "Regulatory & Compliance",
    jurisdiction: "Central Government",
    issuingAuthority: "Ministry of Corporate Affairs (MCA) / DPIIT",
    formRef: "Form DPT-3 / MGT-7 / Startup Annual Filing",
    coveredFunction: "Corporate / Administrative Function",
    linkedRecord: "REG-CG-2026-0001",
    // Section 2
    reportingStatus: "Draft",
    priority: "High",
    frequency: "Annual",
    periodLabel: "FY 2025-26",
    periodStart: "",
    periodEnd: "",
    submissionDeadline: "",
    internalTargetDate: "",
    actualSubmissionDate: "",
    acknowledgementDate: "",
    // Section 3
    owner: "Vignesh Rajan (Compliance Lead)",
    department: "Government Affairs",
    reviewer: "Finance Controller",
    signatory: "Managing Director",
    portalChannel: "MCA V3 / National Single Window",
    ackId: "",
    filingFeeStatus: "Not Assessed",
    filingFeeAmount: "₹ 500",
    reportingScope: "Annual startup reporting of innovation milestones, employment generated, and capital expenditures.",
    officialInstructions: "To be verified with ROC and uploaded with valid DSC of authorized director.",
    // Section 4
    returnResult: "Pending",
    nextAction: "Reconcile balance sheet schedules with ROC form fields",
    internalNotes: "Statutory deadline falls on October 30; internal target set for October 15.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "period" | "preparation" | "checklist">("register");

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const completedEvidenceCount = Object.values(checkedEvidence).filter(Boolean).length;

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleEvidence = (idx: number) => {
    setCheckedEvidence((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, checklist: checkedItems, evidence: checkedEvidence }, null, 2));
    toast.success("Reporting record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Reporting & Returns"
      breadcrumb="Central Government › Reporting & Returns"
      description="Manage reporting obligations, prepare returns, track submissions, and maintain official acknowledgements."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Return Record ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Status: {form.reportingStatus}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Milestones</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Filing requirements</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Worksheets & ACKs</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Filing Result</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.returnResult}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.frequency}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Return Identification
          </button>
          <button
            onClick={() => setActiveTab("period")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "period" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Period & Deadlines
          </button>
          <button
            onClick={() => setActiveTab("preparation")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "preparation" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Preparation & Submission
          </button>
          <button
            onClick={() => setActiveTab("checklist")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "checklist" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            4. Checklist & Evidence
          </button>
        </div>

        {/* Tab 1 */}
        {activeTab === "register" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">1. Reporting Identification</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Company / Legal Entity<RequiredMark /></label>
                <input
                  type="text"
                  value={form.legalEntity}
                  onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Internal Return Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Report / Return Name<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Annual MCA MGT-7 Return of Company Affairs"
                  value={form.reportName}
                  onChange={(e) => setForm({ ...form, reportName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Report / Return Type<RequiredMark /></label>
                <select
                  value={form.reportType}
                  onChange={(e) => setForm({ ...form, reportType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Periodic Statutory Return</option>
                  <option>Event-Based Regulatory Declaration</option>
                  <option>Incentive / Subsidy Utilization Report</option>
                  <option>Environmental Compliance Statement</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Issuing Authority / Department<RequiredMark /></label>
                <input
                  type="text"
                  value={form.issuingAuthority}
                  onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Requirement / Form Reference</label>
                <input
                  type="text"
                  value={form.formRef}
                  onChange={(e) => setForm({ ...form, formRef: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Covered Site / Function<RequiredMark /></label>
                <input
                  type="text"
                  value={form.coveredFunction}
                  onChange={(e) => setForm({ ...form, coveredFunction: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Linked ERP Record</label>
                <input
                  type="text"
                  value={form.linkedRecord}
                  onChange={(e) => setForm({ ...form, linkedRecord: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "period" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Reporting Period & Submission Schedule</h3>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-700 dark:text-blue-300">
              <strong>Deadline & reporting control:</strong> Record the official due date, prescribed format, and signatory rules. Keep the internal target date separate from the statutory deadline.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Reporting Status<RequiredMark /></label>
                <select
                  value={form.reportingStatus}
                  onChange={(e) => setForm({ ...form, reportingStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Draft</option>
                  <option>Data Gathering & Reconciliation</option>
                  <option>Internal Review & Sign-off</option>
                  <option>Submitted — Pending ACK</option>
                  <option>Processed & Accepted</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Reporting Frequency<RequiredMark /></label>
                <select
                  value={form.frequency}
                  onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {FREQUENCIES.map((freq) => (
                    <option key={freq}>{freq}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Reporting Period Label</label>
                <input
                  type="text"
                  value={form.periodLabel}
                  onChange={(e) => setForm({ ...form, periodLabel: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Submission Deadline<RequiredMark /></label>
                <input
                  type="date"
                  value={form.submissionDeadline}
                  onChange={(e) => setForm({ ...form, submissionDeadline: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Internal Target Date</label>
                <input
                  type="date"
                  value={form.internalTargetDate}
                  onChange={(e) => setForm({ ...form, internalTargetDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Actual Submission Date</label>
                <input
                  type="date"
                  value={form.actualSubmissionDate}
                  onChange={(e) => setForm({ ...form, actualSubmissionDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "preparation" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Report Preparation, Review & Submission</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Responsible Department</label>
                <input
                  type="text"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Authorized Signatory</label>
                <input
                  type="text"
                  value={form.signatory}
                  onChange={(e) => setForm({ ...form, signatory: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Portal / Submission Channel</label>
                <input
                  type="text"
                  value={form.portalChannel}
                  onChange={(e) => setForm({ ...form, portalChannel: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Submission Acknowledgement / SRN</label>
                <input
                  type="text"
                  placeholder="e.g. SRN-MCA-2026-99410"
                  value={form.ackId}
                  onChange={(e) => setForm({ ...form, ackId: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Reporting Scope / Required Data</label>
                <textarea
                  rows={2}
                  value={form.reportingScope}
                  onChange={(e) => setForm({ ...form, reportingScope: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Official Instructions / Criteria</label>
                <textarea
                  rows={2}
                  value={form.officialInstructions}
                  onChange={(e) => setForm({ ...form, officialInstructions: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4 */}
        {activeTab === "checklist" && (
          <div className="space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">5. Reporting & Returns Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Select completed items only when supported by records or evidence.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedItems[idx]}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className={cn(checkedItems[idx] && "font-semibold text-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">6. Supporting Documents & Evidence</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark applicable evidence categories verified.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {EVIDENCE_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedEvidence[idx]}
                      onChange={() => toggleEvidence(idx)}
                      className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className={cn(checkedEvidence[idx] && "font-semibold text-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-border/60">
          <div className="text-xs text-muted-foreground">
            Prototype only: form values and checklist selections are local to this conversation view.
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-medium border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Form
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" /> Copy Reporting Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

