import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  FileText,
  Calendar,
  Clock,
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

export const Route = createFileRoute("/central/central-government/registration-management")({
  head: () => ({
    meta: [
      { title: "Registration Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage statutory registrations, identification numbers, certificates, renewals, and registration evidence for Magnertia Private Limited.",
      },
    ],
  }),
  component: RegistrationManagementPage,
});

const CHECKLIST_ITEMS = [
  "Registration applicability reviewed",
  "Official authority and portal verified",
  "Legal entity name and identifiers verified",
  "Eligibility and prerequisites confirmed",
  "Required documents collected",
  "Application details reviewed",
  "Application submitted and acknowledgement retained",
  "Fees and payment evidence recorded where applicable",
  "Authority queries resolved",
  "Registration number and certificate verified",
  "Approved scope and registered details checked",
  "Validity or renewal requirements verified",
  "Registered address and contact details checked",
  "Responsible department informed",
  "Amendment requirements documented",
  "Certificate and supporting evidence stored",
  "Annual returns / linked obligations assessed where applicable",
  "Closure or cancellation decision recorded where applicable",
];

const EVIDENCE_ITEMS = [
  "Registration Application",
  "Application Acknowledgement",
  "Certificate of Incorporation / Entity Proof",
  "PAN / TAN Evidence",
  "GST Registration Certificate",
  "Udyam / MSME Certificate",
  "DPIIT Startup Recognition Certificate",
  "GeM Seller Registration Evidence",
  "IEC Certificate, if applicable",
  "EPFO / ESIC Registration Evidence, if applicable",
  "StartupTN / Scheme Enrolment Evidence",
  "Address / Premises Proof",
  "Director / Authorized Signatory Proof",
  "Fee Receipt / Payment Evidence",
  "Authority Correspondence",
  "Amendment / Update Evidence",
  "Renewal / Annual Filing Evidence",
  "Closure / Cancellation Evidence",
];

const REGISTRATION_CATEGORIES = [
  "Company / Corporate",
  "Taxation (GST / PAN / TAN)",
  "Startup & Innovation (DPIIT / Startup India)",
  "MSME (Udyam)",
  "Public Procurement (GeM)",
  "Foreign Trade (IEC)",
  "Labour & Social Security (EPFO / ESIC)",
  "Intellectual Property (Patents / Trademarks)",
];

const SCOPES = ["Company-wide", "Namakkal Manufacturing Facility", "Chennai R&D Centre", "Product-Specific", "Export Business Unit"];

export function RegistrationManagementPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "REG-CG-2026-0001",
    registrationName: "",
    registrationType: "Statutory Registration",
    jurisdiction: "Central Government",
    registrationCategory: "Startup & Innovation (DPIIT / Startup India)",
    issuingAuthority: "Department for Promotion of Industry and Internal Trade (DPIIT)",
    registrationNumber: "",
    portalUrl: "https://www.startupindia.gov.in",
    entityScope: "Company-wide",
    // Section 2
    applicability: "Under Assessment",
    registrationStatus: "Not Started",
    sourceVerification: "Pending Verification",
    priority: "High",
    applicationNumber: "",
    applicationDate: "",
    // Section 3
    approvalDate: "",
    validFrom: "",
    expiryDate: "",
    renewalReviewDate: "",
    responsibleDepartment: "Legal & Compliance",
    reviewFrequency: "Annual",
    registeredScope: "",
    // Section 4
    owner: "Vignesh Rajan (Legal Officer)",
    nextAction: "Verify DPIIT self-certification and certificate download",
    internalNotes: "Required for angel tax exemptions and public procurement exemptions under DPIIT notification.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "application" | "validity" | "checklist">("register");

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
    toast.success("Registration record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Registration Management"
      breadcrumb="Central Government › Registration Management"
      description="Manage statutory registrations, identification numbers, certificates, renewals, and registration evidence."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Registration ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">Status: {form.registrationStatus}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Progress</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Verification items</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Documents verified</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Priority / Scope</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.priority}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.entityScope}</div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Registration Identification
          </button>
          <button
            onClick={() => setActiveTab("application")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "application" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Applicability & Application
          </button>
          <button
            onClick={() => setActiveTab("validity")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "validity" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Approval & Validity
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
            <h3 className="text-base font-bold text-foreground">1. Registration Identification</h3>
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
                <label className="text-xs font-medium text-muted-foreground">Internal Registration Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Registration Name<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. DPIIT Startup Recognition Certificate"
                  value={form.registrationName}
                  onChange={(e) => setForm({ ...form, registrationName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Registration Type<RequiredMark /></label>
                <select
                  value={form.registrationType}
                  onChange={(e) => setForm({ ...form, registrationType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Statutory Registration</option>
                  <option>Government Recognition</option>
                  <option>Portal Seller Enrollment</option>
                  <option>Tax Identifier</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Registration Category<RequiredMark /></label>
                <select
                  value={form.registrationCategory}
                  onChange={(e) => setForm({ ...form, registrationCategory: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {REGISTRATION_CATEGORIES.map((cat) => (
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
                <label className="text-xs font-medium text-muted-foreground">Registration Number / ID</label>
                <input
                  type="text"
                  placeholder="e.g. DIPP109482"
                  value={form.registrationNumber}
                  onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Entity / Facility Scope<RequiredMark /></label>
                <select
                  value={form.entityScope}
                  onChange={(e) => setForm({ ...form, entityScope: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {SCOPES.map((scope) => (
                    <option key={scope}>{scope}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "application" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Applicability & Registration Status</h3>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-700 dark:text-blue-300">
              <strong>Registration verification control:</strong> Verify the legal entity, registration category, eligibility, issuing authority, official number, registered details, and renewal requirements. Keep source documents with the record.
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
                  <option>Applicable — Mandated by Law</option>
                  <option>Applicable — Scheme / Portal Benefit</option>
                  <option>Not Applicable</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Registration Status<RequiredMark /></label>
                <select
                  value={form.registrationStatus}
                  onChange={(e) => setForm({ ...form, registrationStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Not Started</option>
                  <option>In Progress / Drafted</option>
                  <option>Submitted — Pending Approval</option>
                  <option>Active & Verified</option>
                  <option>Renewal / Periodic Review Required</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Application / Ack Number</label>
                <input
                  type="text"
                  placeholder="e.g. DIPP-ACK-2026-9041"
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
        {activeTab === "validity" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Approval, Validity & Renewal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Approval / Registration Date</label>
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
                <label className="text-xs font-medium text-muted-foreground">Planned Renewal / Review Date</label>
                <input
                  type="date"
                  value={form.renewalReviewDate}
                  onChange={(e) => setForm({ ...form, renewalReviewDate: e.target.value })}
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
              <div>
                <label className="text-xs font-medium text-muted-foreground">Review Frequency</label>
                <select
                  value={form.reviewFrequency}
                  onChange={(e) => setForm({ ...form, reviewFrequency: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Annual</option>
                  <option>Bi-Annual</option>
                  <option>Perpetual / Ongoing</option>
                  <option>Event-Triggered</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Registered Scope / Conditions / Linked Obligations</label>
                <textarea
                  rows={2}
                  value={form.registeredScope}
                  onChange={(e) => setForm({ ...form, registeredScope: e.target.value })}
                  placeholder="Record business activities covered, annual return requirements, turnover thresholds, or compliance conditions."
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
              <h3 className="text-base font-bold text-foreground mb-4">5. Registration Management Checklist</h3>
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
            Prototype only: this form does not submit government applications, verify registrations, or save to a live database.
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
              <Copy className="h-3.5 w-3.5" /> Copy Registration Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

