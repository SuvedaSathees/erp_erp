import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FolderArchive,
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

export const Route = createFileRoute("/central/central-government/document-repository")({
  head: () => ({
    meta: [
      { title: "Document Repository · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register controlled documents, maintain versions, and connect evidence to Central Government ERP records for Magnertia Private Limited.",
      },
    ],
  }),
  component: DocumentRepositoryPage,
});

const CHECKLIST_ITEMS = [
  "Document title and type recorded",
  "Issuing authority / source identified",
  "Document reference number captured, if available",
  "Legal entity and business scope confirmed",
  "Document category and tags assigned",
  "Document owner assigned",
  "Confidentiality classification assigned",
  "Authenticity / source verification completed where required",
  "Issue and receipt dates recorded where applicable",
  "Expiry / review date checked where applicable",
  "Version number and document status recorded",
  "Related ERP record linked",
  "Required approvals or signatures checked",
  "Storage location / document ID recorded",
  "Access permissions reviewed",
  "Retention requirement identified",
  "Duplicate or superseded version checked",
  "Document quality and legibility checked",
  "Required attachments and annexures accounted for",
  "Review / renewal reminder configured where applicable",
  "Audit history and access logging enabled where supported",
  "Document record reviewed for closure",
];

const EVIDENCE_ITEMS = [
  "Original issued document",
  "Digitally signed document",
  "Scanned signed copy",
  "Official portal download",
  "Issuing authority verification record",
  "Official email / transmission evidence",
  "Application / submission copy",
  "Approval / authorization record",
  "Annexures and schedules",
  "Technical report / certificate",
  "Inspection / audit report",
  "Correspondence and acknowledgement",
  "Version comparison / revision history",
  "Internal review / approval record",
  "Document receipt / handover record",
  "Retention / disposal authorization, if applicable",
];

const DOC_TYPES = [
  "Government Correspondence",
  "Gazette Notification",
  "Statutory Licence / Approval",
  "Homologation / Test Certificate",
  "Meeting Minutes & Presentation",
  "Periodic Filing & Return Copy",
  "Policy Guideline / Advisory",
];

export function DocumentRepositoryPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "DOC-CG-2026-0001",
    documentTitle: "",
    documentType: "Statutory Licence / Approval",
    category: "Government Affairs",
    jurisdiction: "Central Government",
    issuingAuthority: "Bureau of Indian Standards (BIS)",
    officialRef: "BIS-CRS-2026/89410",
    documentSource: "Government Authority",
    description: "Official Gazette and testing certificate for 100kW wireless EVSE equipment.",
    linkedRecord: "LIC-CG-2026-0001",
    // Section 2
    issueDate: "",
    receivedDate: "",
    expiryDate: "",
    version: "v1.0",
    verificationStatus: "Verified Authentic",
    owner: "Vignesh Rajan (Compliance Lead)",
    department: "Government Affairs",
    // Section 3
    confidentiality: "Internal",
    accessPermission: "Restricted to Assigned Team",
    storageLocation: "S3://magnertia-erp-vault/central-gov/2026/bis-lic-89410.pdf",
    retentionPolicy: "Retain for 10 years per Companies Act and BIS licensing norms.",
    notes: "SHA-256 digital signature verified against BIS portal public key.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "validity" | "storage" | "checklist">("register");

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
    toast.success("Document repository record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Document Repository"
      breadcrumb="Central Government › Document Repository"
      description="Register controlled documents, maintain versions, and connect evidence to ERP records."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Repository ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">{form.version}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Control Checklist</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Controls verified</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Evidence Files</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Artifacts attached</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Verification Status</span>
            <div className="text-lg font-bold text-emerald-600 mt-1">{form.verificationStatus}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.confidentiality}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Document Identification
          </button>
          <button
            onClick={() => setActiveTab("validity")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "validity" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Dates, Version & Validity
          </button>
          <button
            onClick={() => setActiveTab("storage")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "storage" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Storage & Retention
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
            <h3 className="text-base font-bold text-foreground">1. Document Identification</h3>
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
                <label className="text-xs font-medium text-muted-foreground">Internal Document Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Document Title<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. BIS IS 17017 Certificate of Conformity for 100kW EVSE"
                  value={form.documentTitle}
                  onChange={(e) => setForm({ ...form, documentTitle: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Document Type<RequiredMark /></label>
                <select
                  value={form.documentType}
                  onChange={(e) => setForm({ ...form, documentType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {DOC_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Issuing Authority / Source<RequiredMark /></label>
                <input
                  type="text"
                  value={form.issuingAuthority}
                  onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Document / Reference Number</label>
                <input
                  type="text"
                  value={form.officialRef}
                  onChange={(e) => setForm({ ...form, officialRef: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Document Description / Purpose</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "validity" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Dates, Version & Validity</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Document Issue Date</label>
                <input
                  type="date"
                  value={form.issueDate}
                  onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Date Received / Uploaded</label>
                <input
                  type="date"
                  value={form.receivedDate}
                  onChange={(e) => setForm({ ...form, receivedDate: e.target.value })}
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
                <label className="text-xs font-medium text-muted-foreground">Version / Revision</label>
                <input
                  type="text"
                  value={form.version}
                  onChange={(e) => setForm({ ...form, version: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Verification Status<RequiredMark /></label>
                <select
                  value={form.verificationStatus}
                  onChange={(e) => setForm({ ...form, verificationStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Verified Authentic</option>
                  <option>Pending Verification</option>
                  <option>Superseded by New Version</option>
                  <option>Archived / Expired</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Document Owner</label>
                <input
                  type="text"
                  value={form.owner}
                  onChange={(e) => setForm({ ...form, owner: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "storage" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Storage, Access & Retention</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Confidentiality Classification<RequiredMark /></label>
                <select
                  value={form.confidentiality}
                  onChange={(e) => setForm({ ...form, confidentiality: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Public</option>
                  <option>Internal</option>
                  <option>Restricted / Confidential</option>
                  <option>Legally Privileged</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Access Permission<RequiredMark /></label>
                <select
                  value={form.accessPermission}
                  onChange={(e) => setForm({ ...form, accessPermission: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Restricted to Assigned Team</option>
                  <option>Company-wide Read</option>
                  <option>Executive Only</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Storage Location / Vault Reference</label>
                <input
                  type="text"
                  value={form.storageLocation}
                  onChange={(e) => setForm({ ...form, storageLocation: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg font-mono text-xs"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Retention Policy / Review Requirement</label>
                <input
                  type="text"
                  value={form.retentionPolicy}
                  onChange={(e) => setForm({ ...form, retentionPolicy: e.target.value })}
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
              <h3 className="text-base font-bold text-foreground mb-4">4. Document Control Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark each item only after the control is verified.</p>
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
              <h3 className="text-base font-bold text-foreground mb-4">5. Document Evidence & Attachments</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark evidence types associated with this record.</p>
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
              <Copy className="h-3.5 w-3.5" /> Copy Document Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

