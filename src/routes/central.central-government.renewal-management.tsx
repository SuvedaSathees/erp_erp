import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  RotateCcw,
  FileText,
  Calendar,
  Clock,
  Building2,
  CheckCircle2,
  AlertCircle,
  Copy,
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

export const Route = createFileRoute("/central/central-government/renewal-management")({
  head: () => ({
    meta: [
      { title: "Renewal Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Monitor validity, prepare renewal applications, track deadlines, and verify renewed records for Magnertia Private Limited.",
      },
    ],
  }),
  component: RenewalManagementPage,
});

const CHECKLIST_ITEMS = [
  "Renewal requirement and applicability verified",
  "Current record and issuing authority verified",
  "Official renewal deadline confirmed",
  "Eligibility and renewal conditions reviewed",
  "Required forms and supporting documents identified",
  "Updated technical or business records prepared",
  "Application owner and reviewer assigned",
  "Internal approval obtained where required",
  "Renewal application submitted",
  "Submission acknowledgement / reference retained",
  "Fees assessed and payment requirement confirmed",
  "Payment evidence retained where applicable",
  "Authority queries or deficiencies tracked",
  "Additional documents submitted where requested",
  "Inspection / assessment completed where required",
  "Renewal decision received from issuing authority",
  "New record number and validity dates verified",
  "Conditions or restrictions reviewed and assigned",
  "Updated certificate / licence stored in document register",
  "Old record and renewal history retained",
  "Related ERP records and stakeholders updated",
  "Renewal closure approved and evidenced",
];

const EVIDENCE_ITEMS = [
  "Existing Licence / Registration / Certificate",
  "Official Renewal Notice / Reminder",
  "Official Application Form / Portal Acknowledgement",
  "Entity / Incorporation Details",
  "PAN / GST / Udyam or Other Applicable IDs",
  "Previous Approval / Permit / Licence Reference",
  "Applicable Technical Documents / Test Reports",
  "Inspection / Audit Reports, if required",
  "Updated Address / Facility / Equipment Details",
  "Declarations / Undertakings, if required",
  "Fee Demand / Challan / Payment Receipt",
  "Supporting Certificates / Attachments",
  "Authority Query / Deficiency Notice",
  "Response and Additional Submission Evidence",
  "Renewal Approval / Grant Order",
  "Renewed Licence / Registration / Certificate",
  "Updated Validity / Conditions Record",
  "Renewal Closure Approval",
  "Official Correspondence / Communication",
];

const RENEWAL_TYPES = [
  "Licence Renewal",
  "Registration Renewal",
  "Permit Renewal",
  "Statutory Certificate Renewal",
  "Vendor Empanelment Renewal",
  "Environmental Consent Renewal",
];

export function RenewalManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "RNW-CG-2026-0001",
    renewalTitle: "",
    renewalType: "Licence Renewal",
    renewalCategory: "Regulatory Licence",
    jurisdiction: "Central Government",
    issuingAuthority: "Bureau of Indian Standards (BIS)",
    existingLicenceNo: "CM/L-8941203",
    coveredSite: "Manufacturing Facility",
    linkedRecord: "LIC-CG-2026-0001",
    // Section 2
    renewalStatus: "Draft",
    priority: "High",
    originalIssueDate: "",
    currentExpiryDate: "",
    submissionDeadline: "",
    plannedSubmissionDate: "",
    actualSubmissionDate: "",
    approvalDate: "",
    newExpiryDate: "",
    // Section 3
    estimatedCost: "₹ 85,000",
    paymentStatus: "Not Started",
    portalRef: "BIS-E-PORTAL-891",
    readinessRisk: "Under Review",
    officialRequirements: "Annual marking fees, periodic factory test audit report, calibration certificates of lab equipment.",
    deficiencies: "",
    // Section 4
    owner: "Vignesh Rajan (Compliance Lead)",
    department: "Government Affairs",
    nextAction: "Audit calibration test records before submitting BIS renewal portal dossier",
    internalNotes: "Official renewal window opened 90 days before expiry date.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "validity" | "fees" | "checklist">("register");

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
    toast.success("Renewal record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Renewal Management"
      breadcrumb="Central Government › Renewal Management"
      description="Monitor validity, prepare renewal applications, track deadlines, and verify renewed records."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Renewal ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Status: {form.renewalStatus}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Milestones</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Due diligence steps</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Certificates & fees</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Priority / Readiness</span>
            <div className="text-lg font-bold text-rose-600 mt-1">{form.priority}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.readinessRisk}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Renewal Identification
          </button>
          <button
            onClick={() => setActiveTab("validity")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "validity" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Validity & Deadlines
          </button>
          <button
            onClick={() => setActiveTab("fees")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "fees" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Fees & Requirements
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
            <h3 className="text-base font-bold text-foreground">1. Renewal Identification</h3>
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
                <label className="text-xs font-medium text-muted-foreground">Internal Renewal Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Renewal Name / Title<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Annual BIS Product Mark License Renewal"
                  value={form.renewalTitle}
                  onChange={(e) => setForm({ ...form, renewalTitle: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Renewal Type<RequiredMark /></label>
                <select
                  value={form.renewalType}
                  onChange={(e) => setForm({ ...form, renewalType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {RENEWAL_TYPES.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Issuing Authority / Organization<RequiredMark /></label>
                <input
                  type="text"
                  value={form.issuingAuthority}
                  onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Existing Licence / Registration Number</label>
                <input
                  type="text"
                  value={form.existingLicenceNo}
                  onChange={(e) => setForm({ ...form, existingLicenceNo: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Covered Site / Facility<RequiredMark /></label>
                <input
                  type="text"
                  value={form.coveredSite}
                  onChange={(e) => setForm({ ...form, coveredSite: e.target.value })}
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
        {activeTab === "validity" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Validity, Expiry & Renewal Schedule</h3>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-700 dark:text-amber-300">
              <strong>Renewal deadline control:</strong> Record the official deadline separately from current expiry and internal target dates. Do not assume application automatically extends existing validity.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Renewal Status<RequiredMark /></label>
                <select
                  value={form.renewalStatus}
                  onChange={(e) => setForm({ ...form, renewalStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Draft</option>
                  <option>Document Preparation</option>
                  <option>Submitted — Under Verification</option>
                  <option>Renewed & Active</option>
                  <option>Expired / Action Overdue</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Business Priority<RequiredMark /></label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>High</option>
                  <option>Critical</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Current Expiry / Valid-Until Date<RequiredMark /></label>
                <input
                  type="date"
                  value={form.currentExpiryDate}
                  onChange={(e) => setForm({ ...form, currentExpiryDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Renewal Submission Deadline</label>
                <input
                  type="date"
                  value={form.submissionDeadline}
                  onChange={(e) => setForm({ ...form, submissionDeadline: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Planned Submission Date</label>
                <input
                  type="date"
                  value={form.plannedSubmissionDate}
                  onChange={(e) => setForm({ ...form, plannedSubmissionDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">New Validity / Expiry Date (Renewed)</label>
                <input
                  type="date"
                  value={form.newExpiryDate}
                  onChange={(e) => setForm({ ...form, newExpiryDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "fees" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Application, Fees & Requirements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Renewal Fee / Estimated Cost</label>
                <input
                  type="text"
                  value={form.estimatedCost}
                  onChange={(e) => setForm({ ...form, estimatedCost: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Payment Status</label>
                <select
                  value={form.paymentStatus}
                  onChange={(e) => setForm({ ...form, paymentStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Not Started</option>
                  <option>Challan Generated</option>
                  <option>Paid — Receipt Uploaded</option>
                  <option>Exempt / Nil Fee</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Official Renewal Requirements / Conditions</label>
                <textarea
                  rows={2}
                  value={form.officialRequirements}
                  onChange={(e) => setForm({ ...form, officialRequirements: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Application Deficiencies / Authority Queries</label>
                <textarea
                  rows={2}
                  value={form.deficiencies}
                  onChange={(e) => setForm({ ...form, deficiencies: e.target.value })}
                  placeholder="Record authority observations, clarifications requested, or missing documents."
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
              <h3 className="text-base font-bold text-foreground mb-4">5. Renewal Management Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark items complete only when supporting evidence is available.</p>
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
              <p className="text-xs text-muted-foreground mb-4">Select evidence collected for this renewal.</p>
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
              <Copy className="h-3.5 w-3.5" /> Copy Renewal Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

