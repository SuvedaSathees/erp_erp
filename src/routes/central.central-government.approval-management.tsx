import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileCheck2,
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
  ClipboardCheck,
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

export const Route = createFileRoute("/central/central-government/approval-management")({
  head: () => ({
    meta: [
      { title: "Approval Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage government approvals, departmental clearances, technical authorizations, and regulatory decisions for Magnertia Private Limited.",
      },
    ],
  }),
  component: ApprovalManagementPage,
});

const CHECKLIST_ITEMS = [
  "Approval requirement and applicability reviewed",
  "Official issuing authority and process verified",
  "Entity, project, site and product scope confirmed",
  "Eligibility and prerequisite registrations checked",
  "Required technical documents collected",
  "Application reviewed before submission",
  "Application number and acknowledgement retained",
  "Fees and payment evidence recorded where applicable",
  "Authority queries and clarifications tracked",
  "Technical assessment or inspection coordinated",
  "Review findings and corrective actions recorded",
  "Formal approval decision verified",
  "Approval scope and conditions documented",
  "Validity and amendment requirements checked",
  "Conditions assigned to responsible departments",
  "Approval communicated to project or operations teams",
  "Approval evidence stored in document register",
  "Closure and audit history updated",
];

const EVIDENCE_ITEMS = [
  "Approval Application / Submission Copy",
  "Application Acknowledgement",
  "Formal Approval Letter / Order",
  "Technical Specification / Datasheet",
  "Engineering Drawings / Design Documents",
  "Test Reports / Validation Evidence",
  "Site Plan / Installation Layout",
  "Preceding Registration / Licence / Permit",
  "NOC / Departmental Clearance, if applicable",
  "Inspection / Assessment Report",
  "Authority Queries / Clarification Responses",
  "Fee Receipt / Payment Evidence",
  "Approval Conditions / Annexures",
  "Corrective Action / Closure Evidence",
  "Amendment / Extension / Renewal Decision",
  "Management Review / Authorization",
  "Authority Correspondence",
];

const APPROVAL_CATEGORIES = [
  "Technical / Product Approval",
  "Type Approval & Homologation",
  "Safety & High Voltage Clearance",
  "Environmental & Pollution Clearance",
  "Import / Foreign Collaboration Clearance",
  "Incentive / Subsidy Disbursement Approval",
  "Defence / Dual-use Technology Authorization",
];

export function ApprovalManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "APP-CG-2026-0001",
    approvalName: "",
    approvalType: "Regulatory Approval",
    jurisdiction: "Central Government",
    approvalCategory: "Technical / Product Approval",
    issuingAuthority: "Ministry of Heavy Industries / ARAI",
    officialRef: "",
    portalUrl: "",
    coveredEntity: "Specific Product / Project",
    // Section 2
    applicability: "Under Assessment",
    approvalStatus: "Not Started",
    sourceVerification: "Pending Verification",
    priority: "High",
    applicationNumber: "",
    applicationDate: "",
    // Section 3
    reviewMeetingDate: "",
    inspectionDate: "",
    approvalDate: "",
    effectiveFrom: "",
    expiryDate: "",
    responsibleDepartment: "Legal & Compliance",
    approvalScope: "",
    reviewFindings: "",
    // Section 4
    approvalOwner: "Regulatory Head",
    nextAction: "Submit homologation dossier and testing certificates",
    internalNotes: "Required under Central EV safety norms for autonomous wireless power transfer.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "application" | "decision" | "checklist">("register");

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
    toast.success("Approval record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Approval Management"
      breadcrumb="Central Government › Approval Management"
      description="Manage government approvals, departmental clearances, technical decisions, conditions, and evidence."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Top Status Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Approval Record ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Status: {form.approvalStatus}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Progress</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Due diligence steps</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Collected</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Supporting artifacts</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Business Priority</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.priority}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.jurisdiction}</div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Approval Identification
          </button>
          <button
            onClick={() => setActiveTab("application")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "application" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Applicability & Application
          </button>
          <button
            onClick={() => setActiveTab("decision")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "decision" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Review & Decision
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
            <h3 className="text-base font-bold text-foreground">1. Approval Identification</h3>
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
                <label className="text-xs font-medium text-muted-foreground">Internal Approval Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Approval / Clearance Name<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Wireless EVSE High-Power Induction Homologation Clearance"
                  value={form.approvalName}
                  onChange={(e) => setForm({ ...form, approvalName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Approval Type<RequiredMark /></label>
                <select
                  value={form.approvalType}
                  onChange={(e) => setForm({ ...form, approvalType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Regulatory Approval</option>
                  <option>Type Approval</option>
                  <option>Departmental Clearance</option>
                  <option>Technical Authorization</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Approval Category<RequiredMark /></label>
                <select
                  value={form.approvalCategory}
                  onChange={(e) => setForm({ ...form, approvalCategory: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {APPROVAL_CATEGORIES.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Issuing Authority<RequiredMark /></label>
                <input
                  type="text"
                  value={form.issuingAuthority}
                  onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Approval Reference</label>
                <input
                  type="text"
                  placeholder="e.g. MHI/EV/2026/AP-104"
                  value={form.officialRef}
                  onChange={(e) => setForm({ ...form, officialRef: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Covered Entity / Project / Site<RequiredMark /></label>
                <input
                  type="text"
                  value={form.coveredEntity}
                  onChange={(e) => setForm({ ...form, coveredEntity: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "application" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Applicability & Application Status</h3>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-700 dark:text-amber-300">
              <strong>Approval verification control:</strong> Verify the authority, applicable process, entity and project scope, prerequisites, formal decision, conditions, and validity. Do not treat an application acknowledgement as an issued approval.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Applicability Assessment<RequiredMark /></label>
                <select
                  value={form.applicability}
                  onChange={(e) => setForm({ ...form, applicability: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Under Assessment</option>
                  <option>Applicable — Mandated</option>
                  <option>Conditional Requirement</option>
                  <option>Not Applicable</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Approval Status<RequiredMark /></label>
                <select
                  value={form.approvalStatus}
                  onChange={(e) => setForm({ ...form, approvalStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Not Started</option>
                  <option>Documentation Under Review</option>
                  <option>Submitted — Under Technical Review</option>
                  <option>Inspection Scheduled</option>
                  <option>Formally Granted</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Application / Ack Number</label>
                <input
                  type="text"
                  placeholder="e.g. ACK-MHI-2026-7731"
                  value={form.applicationNumber}
                  onChange={(e) => setForm({ ...form, applicationNumber: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Application Submission Date</label>
                <input
                  type="date"
                  value={form.applicationDate}
                  onChange={(e) => setForm({ ...form, applicationDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "decision" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Review, Inspection & Decision</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Authority Review / Meeting Date</label>
                <input
                  type="date"
                  value={form.reviewMeetingDate}
                  onChange={(e) => setForm({ ...form, reviewMeetingDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Planned / Confirmed Inspection Date</label>
                <input
                  type="date"
                  value={form.inspectionDate}
                  onChange={(e) => setForm({ ...form, inspectionDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Formal Decision / Approval Date</label>
                <input
                  type="date"
                  value={form.approvalDate}
                  onChange={(e) => setForm({ ...form, approvalDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Approval Effective From</label>
                <input
                  type="date"
                  value={form.effectiveFrom}
                  onChange={(e) => setForm({ ...form, effectiveFrom: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Expiry / Review Date, if applicable</label>
                <input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Responsible Department</label>
                <input
                  type="text"
                  value={form.responsibleDepartment}
                  onChange={(e) => setForm({ ...form, responsibleDepartment: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Approval Scope / Decision Conditions</label>
                <textarea
                  rows={2}
                  value={form.approvalScope}
                  onChange={(e) => setForm({ ...form, approvalScope: e.target.value })}
                  placeholder="Conditions attached to the approval, operational parameters, and reporting requirements."
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Review Findings / Authority Queries / Corrective Actions</label>
                <textarea
                  rows={2}
                  value={form.reviewFindings}
                  onChange={(e) => setForm({ ...form, reviewFindings: e.target.value })}
                  placeholder="Record formal technical observations and compliance resolution notes."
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
              <h3 className="text-base font-bold text-foreground mb-4">5. Approval Management Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Select completed items only when supported by documented evidence.</p>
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
              <p className="text-xs text-muted-foreground mb-4">Mark documents verified and linked in repository.</p>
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
            Prototype only: this form does not submit applications, contact authorities, or validate approvals.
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
              <Copy className="h-3.5 w-3.5" /> Copy Approval Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

