import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ClipboardCheck,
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

export const Route = createFileRoute("/central/central-government/inspection-management")({
  head: () => ({
    meta: [
      { title: "Inspection Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Plan inspections, coordinate site readiness, record findings, and manage corrective actions for Magnertia Private Limited.",
      },
    ],
  }),
  component: InspectionManagementPage,
});

const CHECKLIST_ITEMS = [
  "Inspection requirement and scope confirmed",
  "Authority / inspection body verified",
  "Applicable criteria and standards identified",
  "Inspection request and reference recorded",
  "Date and site access coordinated",
  "Responsible personnel assigned",
  "Site / equipment readiness assessed",
  "Drawings, records and certificates available",
  "Safety controls and access arrangements checked",
  "Pre-inspection review completed",
  "Inspector observations recorded",
  "Measurements, samples or tests documented where applicable",
  "Non-conformities classified and assigned",
  "Corrective action owner and due date recorded",
  "Evidence submitted to inspector where required",
  "Re-inspection / follow-up requirements confirmed",
  "Official report or result received",
  "Acceptance / closure status verified",
  "Records and evidence stored in document register",
];

const EVIDENCE_ITEMS = [
  "Inspection Request / Notice",
  "Inspection Schedule Confirmation",
  "Authority / Inspector Credentials or Reference",
  "Inspection Plan / Scope",
  "Applicable Standards / Acceptance Criteria",
  "Site Readiness Checklist",
  "Engineering Drawings / Site Layout",
  "Equipment / Installation Records",
  "Calibration Certificates, if applicable",
  "Test Reports / Measurements",
  "Safety / EHS Records",
  "Previous Inspection Reports",
  "Inspector Notes / Observations",
  "Non-Conformity Report",
  "Corrective Action Evidence",
  "Photographs / Supporting Evidence",
  "Official Inspection Report / Result",
  "Re-inspection Report",
  "Closure / Acceptance Confirmation",
  "Authority Correspondence",
];

const INSPECTION_CATEGORIES = [
  "Factory / Manufacturing",
  "Electrical Installation / Substation",
  "EHS / Environmental Compliance",
  "Fire & Life Safety",
  "Wireless & EMC Testing Site",
  "Boiler & Pressure Vessel",
  "Third-Party Quality Audit",
];

export function InspectionManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "INSP-CG-2026-0001",
    inspectionName: "",
    inspectionType: "Regulatory Inspection",
    jurisdiction: "Central Government",
    inspectionCategory: "Electrical Installation / Substation",
    inspectionBody: "Central Electricity Authority (CEA) Regional Inspectorate",
    officialNoticeRef: "",
    coveredSite: "Manufacturing Facility",
    linkedRecord: "PRM-CG-2026-0001",
    // Section 2
    inspectionStatus: "Planned",
    priority: "High",
    inspectorName: "Chief Electrical Inspector to Govt of India",
    requestNumber: "REQ-INSP-2026-190",
    plannedDate: "",
    confirmedDate: "",
    actualDate: "",
    reportReceivedDate: "",
    // Section 3
    responsibleDepartment: "Facilities / Site Operations",
    readinessStatus: "Under Review",
    outcome: "Pending",
    scopeCriteria: "Statutory inspection of 11kV substation and 150kW inductive power transfer test bed.",
    findings: "",
    correctiveActions: "",
    // Section 4
    owner: "Naveen Murthy (Chief Safety & Facilities Officer)",
    nextAction: "Complete pre-inspection calibration of all test instruments",
    internalNotes: "Ensure all high-voltage interlocks and grounding rods have valid test certificates.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "scheduling" | "findings" | "checklist">("register");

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
    toast.success("Inspection record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Inspection Management"
      breadcrumb="Central Government › Inspection Management"
      description="Plan inspections, coordinate site readiness, record findings, and manage corrective actions and closure evidence."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Inspection ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Status: {form.inspectionStatus}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Milestones</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Readiness verified</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Reports & certs</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Outcome</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.outcome}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.readinessStatus}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Inspection Identification
          </button>
          <button
            onClick={() => setActiveTab("scheduling")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "scheduling" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Scheduling & Readiness
          </button>
          <button
            onClick={() => setActiveTab("findings")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "findings" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Findings & CAPA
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
            <h3 className="text-base font-bold text-foreground">1. Inspection Identification</h3>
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
                <label className="text-xs font-medium text-muted-foreground">Internal Inspection Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Inspection Name / Title<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Annual CEA High Voltage Safety Inspection"
                  value={form.inspectionName}
                  onChange={(e) => setForm({ ...form, inspectionName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Inspection Type<RequiredMark /></label>
                <select
                  value={form.inspectionType}
                  onChange={(e) => setForm({ ...form, inspectionType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Regulatory Inspection</option>
                  <option>Periodic Safety Audit</option>
                  <option>Pre-Commissioning Verification</option>
                  <option>Special Authority Inquest</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Inspection Category<RequiredMark /></label>
                <select
                  value={form.inspectionCategory}
                  onChange={(e) => setForm({ ...form, inspectionCategory: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {INSPECTION_CATEGORIES.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Issuing Authority / Inspection Body<RequiredMark /></label>
                <input
                  type="text"
                  value={form.inspectionBody}
                  onChange={(e) => setForm({ ...form, inspectionBody: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Notice / Ref Number</label>
                <input
                  type="text"
                  placeholder="e.g. CEA/NOT/INSP-2026-4401"
                  value={form.officialNoticeRef}
                  onChange={(e) => setForm({ ...form, officialNoticeRef: e.target.value })}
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
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "scheduling" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Scheduling & Inspection Status</h3>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-700 dark:text-blue-300">
              <strong>Inspection verification control:</strong> Confirm inspection scope, authorized body, criteria, required records, and official reporting process. Do not mark passed without verified results.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Inspection Status<RequiredMark /></label>
                <select
                  value={form.inspectionStatus}
                  onChange={(e) => setForm({ ...form, inspectionStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Planned</option>
                  <option>Confirmed</option>
                  <option>Conducted — Awaiting Report</option>
                  <option>Closed — Passed</option>
                  <option>Action Required / Non-Conformity</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Inspector / Coordinator</label>
                <input
                  type="text"
                  value={form.inspectorName}
                  onChange={(e) => setForm({ ...form, inspectorName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Planned Inspection Date</label>
                <input
                  type="date"
                  value={form.plannedDate}
                  onChange={(e) => setForm({ ...form, plannedDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Confirmed Inspection Date</label>
                <input
                  type="date"
                  value={form.confirmedDate}
                  onChange={(e) => setForm({ ...form, confirmedDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Actual Inspection Date</label>
                <input
                  type="date"
                  value={form.actualDate}
                  onChange={(e) => setForm({ ...form, actualDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Report Received Date</label>
                <input
                  type="date"
                  value={form.reportReceivedDate}
                  onChange={(e) => setForm({ ...form, reportReceivedDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "findings" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Readiness, Findings & Outcome</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Responsible Department</label>
                <input
                  type="text"
                  value={form.responsibleDepartment}
                  onChange={(e) => setForm({ ...form, responsibleDepartment: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Inspection Outcome</label>
                <select
                  value={form.outcome}
                  onChange={(e) => setForm({ ...form, outcome: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Pending</option>
                  <option>Passed / Clean Report</option>
                  <option>Conditional Pass — Observations</option>
                  <option>Re-Inspection Required</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Inspection Scope / Applicable Criteria</label>
                <textarea
                  rows={2}
                  value={form.scopeCriteria}
                  onChange={(e) => setForm({ ...form, scopeCriteria: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Findings / Observations / Non-conformities</label>
                <textarea
                  rows={2}
                  value={form.findings}
                  onChange={(e) => setForm({ ...form, findings: e.target.value })}
                  placeholder="Record inspector remarks, deviation notices, or test result limits."
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Corrective Actions / Closure Evidence</label>
                <textarea
                  rows={2}
                  value={form.correctiveActions}
                  onChange={(e) => setForm({ ...form, correctiveActions: e.target.value })}
                  placeholder="Record rectification actions, owner assignments, and submission date of closure report."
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
              <h3 className="text-base font-bold text-foreground mb-4">5. Inspection Management Checklist</h3>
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
            Prototype only: this form does not book inspections or contact authorities.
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
              <Copy className="h-3.5 w-3.5" /> Copy Inspection Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

