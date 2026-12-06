import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileCheck,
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

export const Route = createFileRoute("/central/central-government/audit-management")({
  head: () => ({
    meta: [
      { title: "Audit Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Plan audits, capture evidence, track findings, and verify corrective actions for Magnertia Private Limited.",
      },
    ],
  }),
  component: AuditManagementPage,
});

const CHECKLIST_ITEMS = [
  "Audit objective and scope approved",
  "Audit criteria and requirements identified",
  "Auditor independence and competence checked",
  "Audit plan and schedule communicated",
  "Departments and auditees notified",
  "Previous audit findings reviewed",
  "Required records and evidence identified",
  "Opening meeting / kickoff documented where applicable",
  "Interviews, observations and sampling recorded",
  "Evidence linked to audit criteria",
  "Findings classified and supported by evidence",
  "Non-conformities assigned to accountable owners",
  "Root-cause analysis completed where required",
  "Corrective / preventive actions and due dates recorded",
  "Action evidence reviewed",
  "Effectiveness verification completed where required",
  "Audit report reviewed and issued",
  "Follow-up or re-audit requirements confirmed",
  "Closure approved by authorized reviewer",
  "Audit records retained in document register",
];

const EVIDENCE_ITEMS = [
  "Audit Plan / Schedule",
  "Audit Scope and Criteria",
  "Applicable Regulations / Standards",
  "Auditor Appointment / Competence Records",
  "Opening / Closing Meeting Notes",
  "Process Documents and Procedures",
  "Permits / Licences / Approval References",
  "Training and Competency Records",
  "Production / Quality Records",
  "Engineering Drawings and Test Reports",
  "EHS / Environmental Records",
  "Supplier Audit Evidence",
  "Interview / Observation Notes",
  "Sample / Measurement Records",
  "Audit Findings / Non-conformity Report",
  "Root-Cause Analysis",
  "Corrective Action Plan",
  "Corrective Action Evidence",
  "Effectiveness Verification Record",
  "Final Audit Report",
  "Follow-up / Re-audit Report",
  "Audit Closure Approval",
  "Authority / Certification Body Correspondence",
];

const AUDIT_TYPES = [
  "Internal Compliance Audit",
  "Statutory / Regulatory Audit",
  "EHS & Sustainability Audit",
  "Quality Management System (ISO/BIS)",
  "Information Security & Data Protection",
  "Supply Chain Due Diligence",
];

export function AuditManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "AUD-CG-2026-0001",
    auditTitle: "",
    auditType: "Internal Compliance Audit",
    auditCategory: "Regulatory & Compliance",
    jurisdiction: "Central Government",
    auditingAuthority: "Bureau of Indian Standards (BIS) / Internal Quality Council",
    officialRef: "",
    coveredSite: "Manufacturing Facility",
    linkedRecord: "LIC-CG-2026-0001",
    // Section 2
    auditStatus: "Draft",
    priority: "Medium",
    leadAuditor: "Lead Auditor",
    responsibleDepartment: "Legal & Compliance",
    plannedDate: "",
    startDate: "",
    completionDate: "",
    reportDate: "",
    scopeObjectives: "Assess EVSE manufacturing line conformity with BIS IS 17017 standards and Central EHS mandates.",
    criteriaRequirements: "BIS CRS requirements, Central Factories Act safety guidelines, CEA substation standards.",
    // Section 3
    outcome: "Pending",
    ncrRef: "",
    findings: "",
    capa: "",
    // Section 4
    owner: "Vignesh Rajan (Compliance Lead)",
    nextAction: "Complete opening meeting checklist and department kickoff briefings",
    internalNotes: "Previous internal audit findings from Q3 have been fully resolved with closure documentation.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "planning" | "findings" | "checklist">("register");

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
    toast.success("Audit record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Audit Management"
      breadcrumb="Central Government › Audit Management"
      description="Plan audits, capture evidence, track findings, and verify corrective actions."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Audit Record ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Status: {form.auditStatus}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Audit Checklist</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Execution milestones</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Documents mapped</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Audit Outcome</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.outcome}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.auditType}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Audit Identification
          </button>
          <button
            onClick={() => setActiveTab("planning")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "planning" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Planning & Schedule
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
            <h3 className="text-base font-bold text-foreground">1. Audit Identification</h3>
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
                <label className="text-xs font-medium text-muted-foreground">Internal Audit Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Audit Name / Title<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. BIS IS 17017 Manufacturing Quality Compliance Audit"
                  value={form.auditTitle}
                  onChange={(e) => setForm({ ...form, auditTitle: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Audit Type<RequiredMark /></label>
                <select
                  value={form.auditType}
                  onChange={(e) => setForm({ ...form, auditType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {AUDIT_TYPES.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Jurisdiction / Audit Authority<RequiredMark /></label>
                <input
                  type="text"
                  value={form.jurisdiction}
                  onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Auditing Authority / Organization</label>
                <input
                  type="text"
                  value={form.auditingAuthority}
                  onChange={(e) => setForm({ ...form, auditingAuthority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official / Internal Reference Number</label>
                <input
                  type="text"
                  placeholder="e.g. BIS/AUD/2026/092"
                  value={form.officialRef}
                  onChange={(e) => setForm({ ...form, officialRef: e.target.value })}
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
        {activeTab === "planning" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Audit Planning & Schedule</h3>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-700 dark:text-blue-300">
              <strong>Audit planning control:</strong> Confirm audit objective, scope, criteria, auditor independence, sampling method, access arrangements, and reporting process. Record evidence against criteria.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Audit Status<RequiredMark /></label>
                <select
                  value={form.auditStatus}
                  onChange={(e) => setForm({ ...form, auditStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Draft</option>
                  <option>Planned & Scheduled</option>
                  <option>In Execution</option>
                  <option>Findings Review / CAPA</option>
                  <option>Closed & Archived</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Lead Auditor / Coordinator</label>
                <input
                  type="text"
                  value={form.leadAuditor}
                  onChange={(e) => setForm({ ...form, leadAuditor: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Planned Audit Date</label>
                <input
                  type="date"
                  value={form.plannedDate}
                  onChange={(e) => setForm({ ...form, plannedDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Actual Completion Date</label>
                <input
                  type="date"
                  value={form.completionDate}
                  onChange={(e) => setForm({ ...form, completionDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Audit Scope / Objectives</label>
                <textarea
                  rows={2}
                  value={form.scopeObjectives}
                  onChange={(e) => setForm({ ...form, scopeObjectives: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Applicable Criteria / Requirements</label>
                <textarea
                  rows={2}
                  value={form.criteriaRequirements}
                  onChange={(e) => setForm({ ...form, criteriaRequirements: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "findings" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Findings, Non-conformities & CAPA</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Audit Outcome</label>
                <select
                  value={form.outcome}
                  onChange={(e) => setForm({ ...form, outcome: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Pending</option>
                  <option>Conforming — Zero Non-conformities</option>
                  <option>Minor Observations / Opportunities</option>
                  <option>Major Non-Conformity Raised</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Finding / NCR Reference</label>
                <input
                  type="text"
                  placeholder="e.g. NCR-BIS-2026-01"
                  value={form.ncrRef}
                  onChange={(e) => setForm({ ...form, ncrRef: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Findings / Observations / Non-conformities</label>
                <textarea
                  rows={2}
                  value={form.findings}
                  onChange={(e) => setForm({ ...form, findings: e.target.value })}
                  placeholder="Record objective evidence, deviation references, and risk levels."
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Corrective / Preventive Actions & Evidence</label>
                <textarea
                  rows={2}
                  value={form.capa}
                  onChange={(e) => setForm({ ...form, capa: e.target.value })}
                  placeholder="Root-cause analysis, corrective action plan, responsible owner, due date, and verification evidence."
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
              <h3 className="text-base font-bold text-foreground mb-4">5. Audit Management Checklist</h3>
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
            Prototype only: values and checklist selections are local to this conversation view.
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
              <Copy className="h-3.5 w-3.5" /> Copy Audit Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

