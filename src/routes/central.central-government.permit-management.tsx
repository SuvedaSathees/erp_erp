import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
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
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/permit-management")({
  head: () => ({
    meta: [
      { title: "Permit Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track site permissions, operating permits, inspections, conditions, and approvals for Magnertia Private Limited.",
      },
    ],
  }),
  component: PermitManagementPage,
});

const CHECKLIST_ITEMS = [
  "Permit requirement and applicability reviewed",
  "Official issuing authority and portal verified",
  "Site, activity and technical scope confirmed",
  "Eligibility and prerequisite approvals checked",
  "Application requirements and fees verified",
  "Required drawings and supporting documents collected",
  "Application submitted and acknowledgement retained",
  "Inspection or site visit requirements confirmed",
  "Authority queries and observations recorded",
  "Approval number and conditions verified",
  "Permitted activity and operating limits recorded",
  "Issue and validity dates recorded",
  "Renewal or amendment requirements verified",
  "Permit conditions communicated to responsible teams",
  "Inspection findings and corrective actions closed where required",
  "Permit evidence stored in document register",
  "Closure or renewal decision recorded",
];

const EVIDENCE_ITEMS = [
  "Permit Application / Submission Copy",
  "Application Acknowledgement",
  "Permit / Permission / Approval Letter",
  "Site Plan / Layout Drawing",
  "Building / Construction Approval",
  "Electrical Installation Documents",
  "Fire & Safety Approval / Report",
  "Environmental Consent / Approval",
  "Inspection Report / Site Visit Record",
  "Technical Drawings / Engineering Documents",
  "Fee Payment Receipt",
  "Authority Query / Clarification",
  "Permit Conditions / Annexures",
  "Renewal / Amendment Application",
  "Corrective Action / Closure Evidence",
  "Management Approval",
  "Authority Correspondence",
];

const PERMIT_CATEGORIES = [
  "Electrical / Safety",
  "Factory / Industrial",
  "EV Charging Station Deployment",
  "Environmental & Pollution Control",
  "Equipment & Machinery Operation",
  "Wireless & Telecommunications (WPC)",
  "Explosives / Hazardous Chemicals (PESO)",
  "Construction & Land Development",
];

const SITES = [
  "EV Charging Installation Site",
  "Namakkal Manufacturing Facility",
  "Chennai R&D Testing Center",
  "Commercial Highway Hub",
  "Fleet Depot Charging Substation",
];

export function PermitManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "PRM-CG-2026-0001",
    permitName: "",
    permitType: "Operating Permit",
    jurisdiction: "Central Government",
    permitCategory: "Electrical / Safety",
    issuingAuthority: "Central Electricity Authority (CEA)",
    officialRefNumber: "",
    portalUrl: "",
    coveredSite: "EV Charging Installation Site",
    // Section 2
    applicability: "Under Assessment",
    permitStatus: "Not Started",
    sourceVerification: "Pending Verification",
    priority: "High",
    applicationNumber: "",
    applicationDate: "",
    // Section 3
    inspectionDate: "",
    approvalDate: "",
    validFrom: "",
    expiryDate: "",
    renewalSubmissionDate: "",
    responsibleDepartment: "Facilities / Site Operations",
    approvedScope: "",
    inspectionFindings: "",
    // Section 4
    permitOwner: "Site Operations Lead",
    nextAction: "Submit formal application via central single window portal",
    internalNotes: "Reviewing CEA wireless high-power inductive coupling safety regulations.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "application" | "inspection" | "validity">("register");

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
    toast.success("Permit record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Permit Management"
      breadcrumb="Central Government › Permit Management"
      description="Track site permissions, operating permits, inspections, conditions, and approvals."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Top Status Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Permit Record ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Status: {form.permitStatus}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Readiness</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Verified milestones</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Collected</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Documents attached</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Business Priority</span>
            <div className="text-lg font-bold text-rose-600 mt-1">{form.priority}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.jurisdiction}</div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Identification & Category
          </button>
          <button
            onClick={() => setActiveTab("application")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "application" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Applicability & Application
          </button>
          <button
            onClick={() => setActiveTab("inspection")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "inspection" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Inspection & Validity
          </button>
          <button
            onClick={() => setActiveTab("validity")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "validity" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            4. Checklist & Evidence
          </button>
        </div>

        {/* Form Body */}
        {activeTab === "register" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">1. Permit Identification</h3>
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
                <label className="text-xs font-medium text-muted-foreground">Internal Permit Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Permit / Permission Name<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. High Voltage Wireless Substation Operating Permission"
                  value={form.permitName}
                  onChange={(e) => setForm({ ...form, permitName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Permit Type<RequiredMark /></label>
                <select
                  value={form.permitType}
                  onChange={(e) => setForm({ ...form, permitType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Operating Permit</option>
                  <option>Installation Permit</option>
                  <option>Commissioning Consent</option>
                  <option>Site Development Authorization</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Permit Category<RequiredMark /></label>
                <select
                  value={form.permitCategory}
                  onChange={(e) => setForm({ ...form, permitCategory: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {PERMIT_CATEGORIES.map((cat) => (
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
                <label className="text-xs font-medium text-muted-foreground">Official Reference Number</label>
                <input
                  type="text"
                  placeholder="e.g. CEA/EL/2026/8941"
                  value={form.officialRefNumber}
                  onChange={(e) => setForm({ ...form, officialRefNumber: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Covered Site / Facility<RequiredMark /></label>
                <select
                  value={form.coveredSite}
                  onChange={(e) => setForm({ ...form, coveredSite: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {SITES.map((site) => (
                    <option key={site}>{site}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === "application" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Applicability & Application Status</h3>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-700 dark:text-amber-300">
              <strong>Permit verification control:</strong> Verify the authority, location, permitted activity, prerequisite approvals, inspection requirements, conditions and validity. Do not assume one permit covers every site or activity.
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
                  <option>Applicable — Requirement Verified</option>
                  <option>Not Applicable — Documented Rationale</option>
                  <option>Legal / Expert Review Required</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Permit Status<RequiredMark /></label>
                <select
                  value={form.permitStatus}
                  onChange={(e) => setForm({ ...form, permitStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Not Started</option>
                  <option>Under Preparation</option>
                  <option>Submitted — Pending Inspection</option>
                  <option>Issued & Active</option>
                  <option>Renewal Due</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Application / Ack Number</label>
                <input
                  type="text"
                  placeholder="e.g. ACK-2026-CEA-8812"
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

        {activeTab === "inspection" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Inspection, Approval & Validity</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <label className="text-xs font-medium text-muted-foreground">Approval / Issue Date</label>
                <input
                  type="date"
                  value={form.approvalDate}
                  onChange={(e) => setForm({ ...form, approvalDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Valid From</label>
                <input
                  type="date"
                  value={form.validFrom}
                  onChange={(e) => setForm({ ...form, validFrom: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Expiry / Valid Until</label>
                <input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Planned Renewal Submission Date</label>
                <input
                  type="date"
                  value={form.renewalSubmissionDate}
                  onChange={(e) => setForm({ ...form, renewalSubmissionDate: e.target.value })}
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
                <label className="text-xs font-medium text-muted-foreground">Approved Scope / Permit Conditions</label>
                <textarea
                  rows={2}
                  value={form.approvedScope}
                  onChange={(e) => setForm({ ...form, approvedScope: e.target.value })}
                  placeholder="Record operating limits, capacity thresholds (e.g. 100kW wireless EVSE), and safety clearance distances."
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Inspection Findings / Conditions to Close</label>
                <textarea
                  rows={2}
                  value={form.inspectionFindings}
                  onChange={(e) => setForm({ ...form, inspectionFindings: e.target.value })}
                  placeholder="List corrective observations raised during site inspection."
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "validity" && (
          <div className="space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">5. Permit Management Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Select completed items only when supported by evidence.</p>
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
            Prototype form: internal tracking aid for Magnertia Private Limited Central Government compliance.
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
              <Copy className="h-3.5 w-3.5" /> Copy Permit Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

