import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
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
  HelpCircle,
  CheckCircle,
  IndianRupee,
  Scale,
  Send,
  ArrowRight,
  FolderLock,
  FileCode,
  HardDrive,
  Lock,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/document-repository")({
  head: () => ({
    meta: [
      { title: "Document Repository Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Central document repository register for EVSE engineering files, statutory compliance certificates, government applications, contracts, and version archival.",
      },
    ],
  }),
  component: DocumentRepositoryPage,
});

const CHECKLIST_ITEMS = [
  "Unique document ID assigned",
  "Title, category and department recorded",
  "Actual file name and format recorded",
  "Repository location or file link documented",
  "Version and revision identified",
  "Document owner and approval status recorded",
  "Security classification and access scope assigned",
  "Review and expiry dates checked where applicable",
  "Related documents and evidence linked",
  "Retention and archival requirements reviewed",
];

const DOCUMENT_TYPES = [
  "Technical Document & Specifications",
  "Statutory Approval & License Certificate",
  "Government Application & Filing Copy",
  "Contract & Legal Agreement",
  "Standard Operating Procedure (SOP)",
  "Policy Manual & Quality Procedure",
  "Test Report & Commissioning Protocol",
  "Finance & Tax Statutory Return",
  "Patent & Intellectual Property Filing",
];

const DOCUMENT_CATEGORIES = [
  "Engineering & R&D",
  "Government Relations & Regulatory Affairs",
  "Industrial Compliance & Safety",
  "Operations & EVSE Manufacturing",
  "Finance, Taxation & Accounts",
  "Legal, Secretarial & Board Matters",
  "Quality Assurance & HSE",
];

const STORAGE_PLATFORMS = [
  "Secure Internal Cloud DMS (AWS S3 Encrypted)",
  "Encrypted On-Premise Enterprise NAS",
  "Restricted Legal & Secretarial Vault",
  "Engineering Git / LFS Repository",
  "Government Portal Submission Archive",
  "To Be Assigned",
];

const SECURITY_CLASSIFICATIONS = [
  "Public (Open Access)",
  "Internal (Company Wide)",
  "Confidential (Departmental Restricted)",
  "Restricted / Trade Secret (Board & Executive Only)",
];

export function DocumentRepositoryPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    documentId: "DOC-2026-0001",
    documentTitle: "Autonomous Wireless EVSE 22kW Magnetic Resonance Transmitter Specification",
    documentType: "Technical Document & Specifications",
    documentCategory: "Engineering & R&D",
    department: "R&D / Hardware Engineering",
    relatedProduct: "Magnertia Wireless EVSE 22kW Commercial Unit",
    documentDescription:
      "Core technical specification, coil geometry, thermal dissipation limits, and foreign object detection (FOD) protocols for commercial mass deployment.",
    keywordsTags: "wireless-evse, magnetic-resonance, 22kw, ceig, safety-spec, transmitter",
    // Section 2
    fileName: "MAG-RND-EVSE-22KW-TX-SPEC-v1.0.pdf",
    fileFormat: "PDF",
    storagePlatform: "Secure Internal Cloud DMS (AWS S3 Encrypted)",
    folderPath: "/engineering/rnd/wpt/22kw/specs/2026/",
    documentUrl: "https://dms.magnertia.internal/files/MAG-RND-EVSE-22KW-TX-SPEC-v1.0.pdf",
    checksumSha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    relatedDocuments: "DOC-2025-WPT-TEST-004.pdf, CEIG-CLEARANCE-778.pdf",
    // Section 3
    version: "1.0",
    revisionRef: "Rev A — Baseline Engineering Release",
    createdDate: "2026-11-01",
    nextReviewDate: "2027-11-01",
    expiryDate: "2029-11-01",
    lifecycleStatus: "Active",
    retentionPolicy: "Permanent (Core IP & Product Architecture)",
    // Section 4
    documentOwner: "Dr. K. Arunkumar (VP R&D & Power Electronics)",
    authorOriginator: "P. Vignesh (Senior Electromagnetic Systems Engineer)",
    approver: "Chief Technology Officer & Managing Director",
    approvalStatus: "Approved",
    securityClassification: "Confidential (Departmental Restricted)",
    accessScope: "Engineering & Operations Only",
    reviewedBy: "Quality Assurance Committee",
    adminRemarks: "Controlled document; print and export restricted without watermarking.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      documentId: "DOC-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Document repository record copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.documentId.trim() || !form.documentTitle.trim() || !form.fileName.trim()) {
      toast.error("Please enter Document ID, Title, and File Name.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Document ${form.documentId} added to active register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active document register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Document Repository"
      description="Statutory Document Vault · Certified deeds, NOC certificates & sanctioned blueprints"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>ERP</span>
              <span>/</span>
              <span>Document Management System (DMS)</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 63</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <FolderLock className="h-6 w-6 text-primary" />
              Document Repository Management Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Central document register for EVSE hardware designs, government filings, statutory certificates, board resolutions, version control, access policies, and archival lifecycles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {form.lifecycleStatus} · {form.approvalStatus}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              v{form.version} ({form.securityClassification.split("(")[0]})
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Metadata Disclaimer Banner */}
        <div className="rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground flex items-start gap-3 shadow-sm">
          <HardDrive className="h-4 w-4 shrink-0 text-primary mt-0.5" />
          <div>
            <span className="font-semibold text-foreground">Controlled Document Metadata Engine:</span> This interactive form records official DMS metadata, version numbers, checksum hashes, retention schedules and approver sign-offs. It stores verified metadata references for compliance and ISO-9001 audits.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Document Registration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Legal Entity<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.legalEntity}
                    onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Document ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.documentId}
                    onChange={(e) => setForm({ ...form, documentId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Document Type</label>
                  <select
                    value={form.documentType}
                    onChange={(e) => setForm({ ...form, documentType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {DOCUMENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Document Category</label>
                  <select
                    value={form.documentCategory}
                    onChange={(e) => setForm({ ...form, documentCategory: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {DOCUMENT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Document Title<RequiredMark /></label>
                <input
                  type="text"
                  value={form.documentTitle}
                  onChange={(e) => setForm({ ...form, documentTitle: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Department</label>
                  <input
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Related Product / Project</label>
                  <input
                    type="text"
                    value={form.relatedProduct}
                    onChange={(e) => setForm({ ...form, relatedProduct: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Document Description / Purpose</label>
                <textarea
                  rows={2}
                  value={form.documentDescription}
                  onChange={(e) => setForm({ ...form, documentDescription: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Keywords / Search Tags</label>
                <input
                  type="text"
                  value={form.keywordsTags}
                  onChange={(e) => setForm({ ...form, keywordsTags: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <FileCode className="h-4 w-4 text-primary" />
                2. File & Repository Location
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground block mb-1">File Name<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.fileName}
                    onChange={(e) => setForm({ ...form, fileName: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">File Format</label>
                  <select
                    value={form.fileFormat}
                    onChange={(e) => setForm({ ...form, fileFormat: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="PDF">PDF (Portable Document Format)</option>
                    <option value="DOCX">DOCX (Word Document)</option>
                    <option value="XLSX">XLSX (Excel Workbook)</option>
                    <option value="CAD / STEP / DXF">CAD / STEP / DXF</option>
                    <option value="ZIP Archive">ZIP Archive</option>
                    <option value="TIFF / Signed Scan">TIFF / Signed Scan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Repository / Storage Platform</label>
                  <select
                    value={form.storagePlatform}
                    onChange={(e) => setForm({ ...form, storagePlatform: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {STORAGE_PLATFORMS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Folder Path / Directory</label>
                  <input
                    type="text"
                    value={form.folderPath}
                    onChange={(e) => setForm({ ...form, folderPath: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Document URL / Direct Link</label>
                <input
                  type="text"
                  value={form.documentUrl}
                  onChange={(e) => setForm({ ...form, documentUrl: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Checksum / Integrity Reference (SHA-256)</label>
                  <input
                    type="text"
                    value={form.checksumSha256}
                    onChange={(e) => setForm({ ...form, checksumSha256: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Related Documents</label>
                  <input
                    type="text"
                    value={form.relatedDocuments}
                    onChange={(e) => setForm({ ...form, relatedDocuments: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Layers className="h-4 w-4 text-primary" />
                3. Version Control & Document Lifecycle
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Version<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.version}
                    onChange={(e) => setForm({ ...form, version: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Revision / Change Reference</label>
                  <input
                    type="text"
                    value={form.revisionRef}
                    onChange={(e) => setForm({ ...form, revisionRef: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Created / Issued Date</label>
                  <input
                    type="date"
                    value={form.createdDate}
                    onChange={(e) => setForm({ ...form, createdDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Next Review Date</label>
                  <input
                    type="date"
                    value={form.nextReviewDate}
                    onChange={(e) => setForm({ ...form, nextReviewDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Expiry / Validity Date</label>
                  <input
                    type="date"
                    value={form.expiryDate}
                    onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Lifecycle Status</label>
                  <select
                    value={form.lifecycleStatus}
                    onChange={(e) => setForm({ ...form, lifecycleStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Active">Active (In Effect)</option>
                    <option value="Draft">Draft (Work in Progress)</option>
                    <option value="In Review">In Review</option>
                    <option value="Superseded">Superseded (Replaced by newer version)</option>
                    <option value="Archived">Archived</option>
                    <option value="Obsolete">Obsolete</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Retention Policy</label>
                  <input
                    type="text"
                    value={form.retentionPolicy}
                    onChange={(e) => setForm({ ...form, retentionPolicy: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Lock className="h-4 w-4 text-primary" />
                4. Ownership, Approval & Access Control
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Document Owner<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.documentOwner}
                    onChange={(e) => setForm({ ...form, documentOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Author / Originator</label>
                  <input
                    type="text"
                    value={form.authorOriginator}
                    onChange={(e) => setForm({ ...form, authorOriginator: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Approver</label>
                  <input
                    type="text"
                    value={form.approver}
                    onChange={(e) => setForm({ ...form, approver: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Approval Status</label>
                  <select
                    value={form.approvalStatus}
                    onChange={(e) => setForm({ ...form, approvalStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Approved">Approved</option>
                    <option value="Draft">Draft</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Pending Revisions">Pending Revisions</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Security Classification</label>
                  <select
                    value={form.securityClassification}
                    onChange={(e) => setForm({ ...form, securityClassification: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {SECURITY_CLASSIFICATIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Access Scope</label>
                  <input
                    type="text"
                    value={form.accessScope}
                    onChange={(e) => setForm({ ...form, accessScope: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Reviewed By</label>
                  <input
                    type="text"
                    value={form.reviewedBy}
                    onChange={(e) => setForm({ ...form, reviewedBy: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Administrative Remarks</label>
                  <input
                    type="text"
                    value={form.adminRemarks}
                    onChange={(e) => setForm({ ...form, adminRemarks: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Checklist */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4 text-primary" />
                  5. Repository Quality Checklist
                </h3>
                <span className="text-xs font-bold font-mono text-primary">{progressPercent}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-secondary/40 text-xs text-foreground cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[idx])}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded border-border text-primary focus:ring-primary shrink-0"
                    />
                    <span className={cn(checklist[idx] && "line-through text-muted-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Live Document Summary */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                6. Live Document Summary & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Document ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.documentId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Title:</span>
                  <span className="text-foreground truncate max-w-[180px] font-semibold">{form.documentTitle}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Type / Cat:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.documentCategory}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">File / Version:</span>
                  <span className="text-foreground font-mono">{form.fileName} (v{form.version})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Owner:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.documentOwner}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Status / Lifecycle:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{form.approvalStatus} · {form.lifecycleStatus}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Classification:</span>
                  <span className="text-foreground">{form.securityClassification.split("(")[0]}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Repository:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.storagePlatform.split("(")[0]}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleAddToRegister}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Register
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyRegister}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Register
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:bg-destructive/10 hover:text-destructive text-xs font-medium transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Form & Register
                </button>
              </div>
            </div>

            {/* Recommended Workflow */}
            <div className="bg-card rounded-xl border border-border p-4 space-y-3 text-xs shadow-sm">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
                DMS Lifecycle Management
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">1. Register:</strong> Assign unique document ID and file format.</li>
                <li><strong className="text-foreground">2. Store:</strong> Place file in secure storage path & compute SHA-256.</li>
                <li><strong className="text-foreground">3. Control:</strong> Manage version revisions, baseline dates & sign-offs.</li>
                <li><strong className="text-foreground">4. Secure:</strong> Restrict departmental permissions & watermarks.</li>
                <li><strong className="text-foreground">5. Archive:</strong> Enforce ISO-compliant retention rules.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Document Approval & Version Change Request Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Document Repository Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <FolderLock className="h-4 w-4 text-primary" />
                Active Document Repository Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Official DMS records, engineering specifications, statutory filings and version histories
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyRegister}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary text-xs font-medium transition-colors"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy Register Data
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-secondary/40 text-muted-foreground uppercase font-semibold border-b border-border">
                <tr>
                  <th className="py-2.5 px-3">Document ID</th>
                  <th className="py-2.5 px-3">Title & Category</th>
                  <th className="py-2.5 px-3">File Name & Format</th>
                  <th className="py-2.5 px-3">Ver / Rev</th>
                  <th className="py-2.5 px-3">Owner & Dept</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Classification</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.documentId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.documentId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground truncate max-w-[220px]">{item.documentTitle}</div>
                      <div className="text-[10px] text-muted-foreground">{item.documentCategory}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-mono text-foreground font-medium truncate max-w-[180px]">{item.fileName}</div>
                      <div className="text-[10px] text-muted-foreground">{item.fileFormat}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">v{item.version}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[120px]">{item.revisionRef}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium truncate max-w-[150px]">{item.documentOwner}</div>
                      <div className="text-[10px] text-muted-foreground">{item.department}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        {item.approvalStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">
                      {item.securityClassification.split("(")[0]}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.documentId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove document"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
