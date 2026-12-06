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
  Newspaper,
  BookMarked,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/gazette-notifications")({
  head: () => ({
    meta: [
      { title: "Gazette Notification Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track Central and Tamil Nadu State Gazette notifications, G.O. publications, regulatory impact assessments, electrical safety standards, and compliance deadlines.",
      },
    ],
  }),
  component: GazetteNotificationsPage,
});

const CHECKLIST_ITEMS = [
  "Official publication obtained or source reference recorded",
  "Gazette number, notification number and dates captured",
  "Authenticity and current status checked",
  "Topic and issuing authority classified",
  "Applicability assessment documented",
  "Effective date and transition provisions reviewed",
  "Mandatory actions and owners identified",
  "Internal deadlines assigned and verified",
  "Implementation evidence linked",
  "Review and monitoring arrangements recorded",
];

const JURISDICTIONS = [
  "Central Government (Government of India)",
  "Tamil Nadu State Government",
  "Other State / Union Territory",
];

const PUBLICATION_TYPES = [
  "Extraordinary Gazette (Urgent Statutory)",
  "Ordinary Gazette",
  "Government Order (G.O. Ms / G.O. Rt)",
  "Statutory Orders & Rules (S.O. / G.S.R.)",
  "State Regulatory Commission Order (TNERC / CERC)",
];

const PRIMARY_TOPICS = [
  "EV Charging / Electrical Safety Regulations",
  "Renewable Energy & Green Open Access",
  "Power Electronics & Hardware PLI Scheme",
  "Industrial Land & Factory Regulations",
  "Startup & Innovation Incentives",
  "Environmental & Pollution Control (TNPCB)",
  "Labour, Factories & Occupational Safety",
  "GST & State Fiscal Concessions",
  "Public Procurement & e-Tender Rules",
];

export function GazetteNotificationsPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited (R&D & Manufacturing Units)",
    recordId: "GAZ-2026-0001",
    issuingJurisdiction: "Tamil Nadu State Government",
    publicationType: "Extraordinary Gazette (Urgent Statutory)",
    notificationTitle:
      "Tamil Nadu Electric Vehicle Safety & Charging Infrastructure Standards Notification 2026",
    publicationDate: "2026-10-20",
    effectiveDate: "2026-11-01",
    issuingAuthority: "Energy Department, Government of Tamil Nadu",
    divisionDirectorate: "Chief Electrical Inspectorate to Government (CEIG)",
    gazetteNumber: "Gazette Issue No. 418, Part II—Section 2",
    notificationNumber: "G.O. (Ms) No. 54/2026/Energy",
    sectionPageRef: "Part II-Sec 2, pp. 12-28",
    // Section 2
    officialPublicationUrl: "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/gaz_54_energy.pdf",
    sourceDocumentRef: "DMS-GAZ-2026-TN-054.pdf",
    verificationStatus: "Authenticated from Official Gazette",
    // Section 3
    primaryTopic: "EV Charging / Electrical Safety Regulations",
    plainLanguageSummary:
      "Mandates automated residual current monitoring (Type B RCD) and dynamic thermal cutoff sensors for all public and commercial DC fast-charging installations exceeding 22 kW.",
    applicability: "Mandatory Compliance Required",
    applicabilityRationale:
      "Magnertia manufactures 22 kW and 50 kW CCS2 charging hardware installed across Tamil Nadu; internal design specifications must comply with revised CEIG testing protocols.",
    businessImpact:
      "Requires updating firmware thermal sensor thresholds and including CEIG-compliant test certificates in customer handover packages.",
    // Section 4
    mandatoryAction: "Engineering / Spec Revision Required",
    complianceOwner: "Head of Electrical Hardware Engineering & Chief Safety Officer",
    requiredAction:
      "Update factory BOM to mandate Type-B RCD modules in all 2026 production batches; submit declaration to CEIG Chennai.",
    internalDueDate: "2026-11-30",
    implementationStatus: "In Progress",
    riskRating: "High",
    amendmentReference: "Supersedes CEIG Safety Circular 2023-B",
    implementationEvidence: "HW-ENG-SPEC-2026-REV3.pdf, CEIG-FILING-ACK-902.pdf",
    // Section 5
    reviewedBy: "VP Corporate Quality & Head of Regulatory Affairs",
    reviewDate: "2026-11-05",
    reviewRemarks:
      "Reviewed in Executive Compliance Committee. Transition window granted till 31-Dec-2026 for existing inventory.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      recordId: "GAZ-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Gazette notification details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.recordId.trim() || !form.notificationTitle.trim() || !form.notificationNumber.trim()) {
      toast.error("Please enter Record ID, Title, and Notification Number.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Notification ${form.recordId} added to active register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active gazette register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Gazette Notifications"
      description="Gazette Notifications · Tamil Nadu Government Gazettes & statutory orders"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>Government Relations</span>
              <span>/</span>
              <span>Gazette Notifications</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 61</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Newspaper className="h-6 w-6 text-primary" />
              Gazette Notifications Management Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Track Central and Tamil Nadu State Gazette notifications, G.O. issuances, regulatory impact analyses, CEIG/TNERC mandates, and mandatory compliance timelines.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {form.verificationStatus}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.applicability}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Regulatory Alert Banner */}
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4 text-xs text-blue-900 dark:text-blue-200 flex items-start gap-3">
          <BookMarked className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400 mt-0.5" />
          <div>
            <span className="font-semibold">Official Source Verification:</span> Verify the original publication, issuing authority, Gazette volume, date and subsequent amendments from egazette.gov.in or stationeryprinting.tn.gov.in before enacting operational changes.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Notification Registration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Legal Entity / Business Unit</label>
                  <input
                    type="text"
                    value={form.legalEntity}
                    onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Record ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.recordId}
                    onChange={(e) => setForm({ ...form, recordId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Issuing Jurisdiction</label>
                  <select
                    value={form.issuingJurisdiction}
                    onChange={(e) => setForm({ ...form, issuingJurisdiction: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {JURISDICTIONS.map((j) => (
                      <option key={j} value={j}>
                        {j}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Gazette Publication Type</label>
                  <select
                    value={form.publicationType}
                    onChange={(e) => setForm({ ...form, publicationType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {PUBLICATION_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Notification / Gazette Title<RequiredMark /></label>
                <input
                  type="text"
                  value={form.notificationTitle}
                  onChange={(e) => setForm({ ...form, notificationTitle: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Publication Date</label>
                  <input
                    type="date"
                    value={form.publicationDate}
                    onChange={(e) => setForm({ ...form, publicationDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Effective Date</label>
                  <input
                    type="date"
                    value={form.effectiveDate}
                    onChange={(e) => setForm({ ...form, effectiveDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Ministry / Department / Issuing Authority</label>
                  <input
                    type="text"
                    value={form.issuingAuthority}
                    onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Relevant Division / Directorate</label>
                  <input
                    type="text"
                    value={form.divisionDirectorate}
                    onChange={(e) => setForm({ ...form, divisionDirectorate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Gazette Number / Issue</label>
                  <input
                    type="text"
                    value={form.gazetteNumber}
                    onChange={(e) => setForm({ ...form, gazetteNumber: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Notification / G.O. Number<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.notificationNumber}
                    onChange={(e) => setForm({ ...form, notificationNumber: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono font-bold text-foreground focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Part / Section / Page Reference</label>
                <input
                  type="text"
                  value={form.sectionPageRef}
                  onChange={(e) => setForm({ ...form, sectionPageRef: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <ExternalLink className="h-4 w-4 text-primary" />
                2. Official Source & Verification
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Official Publication URL</label>
                  <input
                    type="text"
                    value={form.officialPublicationUrl}
                    onChange={(e) => setForm({ ...form, officialPublicationUrl: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Source / Document Reference</label>
                  <input
                    type="text"
                    value={form.sourceDocumentRef}
                    onChange={(e) => setForm({ ...form, sourceDocumentRef: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Verification Status</label>
                <select
                  value={form.verificationStatus}
                  onChange={(e) => setForm({ ...form, verificationStatus: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="Pending Verification">Pending Verification</option>
                  <option value="Authenticated from Official Gazette">Authenticated from Official Gazette</option>
                  <option value="Superseded / Repealed">Superseded / Repealed</option>
                  <option value="Draft / Consultation Only">Draft / Consultation Only</option>
                </select>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Scale className="h-4 w-4 text-primary" />
                3. Topic Classification & Impact Assessment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Primary Topic</label>
                  <select
                    value={form.primaryTopic}
                    onChange={(e) => setForm({ ...form, primaryTopic: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {PRIMARY_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Applicability to Magnertia</label>
                  <select
                    value={form.applicability}
                    onChange={(e) => setForm({ ...form, applicability: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Under Assessment">Under Assessment</option>
                    <option value="Mandatory Compliance Required">Mandatory Compliance Required</option>
                    <option value="Advisory / Good Practice">Advisory / Good Practice</option>
                    <option value="Opportunity / Scheme Benefit">Opportunity / Scheme Benefit</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Plain-Language Summary</label>
                <textarea
                  rows={2}
                  value={form.plainLanguageSummary}
                  onChange={(e) => setForm({ ...form, plainLanguageSummary: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Applicability Rationale</label>
                  <textarea
                    rows={2}
                    value={form.applicabilityRationale}
                    onChange={(e) => setForm({ ...form, applicabilityRationale: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Potential Business / Compliance Impact</label>
                  <textarea
                    rows={2}
                    value={form.businessImpact}
                    onChange={(e) => setForm({ ...form, businessImpact: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 4 & 5 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                4. Compliance Action, Deadlines & Governance
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Mandatory Action Assessment</label>
                  <select
                    value={form.mandatoryAction}
                    onChange={(e) => setForm({ ...form, mandatoryAction: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Under Review">Under Review</option>
                    <option value="Engineering / Spec Revision Required">Engineering / Spec Revision Required</option>
                    <option value="Operational Change Needed">Operational Change Needed</option>
                    <option value="Filing / Statutory Return Required">Filing / Statutory Return Required</option>
                    <option value="No Action Required">No Action Required</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Due Date</label>
                  <input
                    type="date"
                    value={form.internalDueDate}
                    onChange={(e) => setForm({ ...form, internalDueDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Risk Rating</label>
                  <select
                    value={form.riskRating}
                    onChange={(e) => setForm({ ...form, riskRating: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Assigned Compliance Owner</label>
                <input
                  type="text"
                  value={form.complianceOwner}
                  onChange={(e) => setForm({ ...form, complianceOwner: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Required Action / Deliverable</label>
                <textarea
                  rows={2}
                  value={form.requiredAction}
                  onChange={(e) => setForm({ ...form, requiredAction: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Related Notification / Amendment</label>
                  <input
                    type="text"
                    value={form.amendmentReference}
                    onChange={(e) => setForm({ ...form, amendmentReference: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Implementation Evidence References</label>
                  <input
                    type="text"
                    value={form.implementationEvidence}
                    onChange={(e) => setForm({ ...form, implementationEvidence: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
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
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Review Date</label>
                  <input
                    type="date"
                    value={form.reviewDate}
                    onChange={(e) => setForm({ ...form, reviewDate: e.target.value })}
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
                  6. Gazette Processing Checklist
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

            {/* Live Notification Summary */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                7. Live Notification Summary & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Record ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.recordId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Authority Level:</span>
                  <span className="text-foreground">{form.issuingJurisdiction.split("(")[0]}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Notification:</span>
                  <span className="text-foreground font-mono font-semibold truncate max-w-[180px]">{form.notificationNumber}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Pub / Effective:</span>
                  <span className="text-foreground">{form.publicationDate} / {form.effectiveDate}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Verification:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold truncate max-w-[170px]">{form.verificationStatus}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Applicability:</span>
                  <span className="text-foreground font-semibold">{form.applicability}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Action Owner:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.complianceOwner}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Internal Due Date:</span>
                  <span className="text-primary font-bold">{form.internalDueDate || "Not set"}</span>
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
                Gazette Monitoring Flow
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">1. Capture:</strong> Record Gazette and G.O. numbers verbatim.</li>
                <li><strong className="text-foreground">2. Verify:</strong> Confirm from Tamil Nadu stationery & printing press.</li>
                <li><strong className="text-foreground">3. Assess:</strong> Identify impacts on EVSE hardware & site energisation.</li>
                <li><strong className="text-foreground">4. Deploy:</strong> Execute internal design revisions before effective date.</li>
                <li><strong className="text-foreground">5. Archive:</strong> Preserve filing receipts and inspection approvals.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Government Orders (G.O.) Management Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Gazette Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Newspaper className="h-4 w-4 text-primary" />
                Active Gazette Notification Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Central & State government statutory publications, regulatory changes and compliance milestones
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
                  <th className="py-2.5 px-3">Record ID</th>
                  <th className="py-2.5 px-3">Publication & G.O. No.</th>
                  <th className="py-2.5 px-3">Notification Title</th>
                  <th className="py-2.5 px-3">Topic & Authority</th>
                  <th className="py-2.5 px-3">Effective Date</th>
                  <th className="py-2.5 px-3">Applicability</th>
                  <th className="py-2.5 px-3">Action Owner</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.recordId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.recordId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-mono text-foreground font-bold">{item.notificationNumber}</div>
                      <div className="text-[10px] text-muted-foreground">{item.gazetteNumber}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-foreground truncate max-w-[240px]">{item.notificationTitle}</div>
                      <div className="text-[10px] text-muted-foreground">{item.publicationType.split("(")[0]}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium">{item.primaryTopic.split("/")[0]}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[180px]">{item.issuingAuthority}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">{item.effectiveDate}</div>
                      <div className="text-[10px] text-muted-foreground">Due: {item.internalDueDate}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-secondary text-secondary-foreground">
                        {item.applicability}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-foreground truncate max-w-[140px]">
                      {item.complianceOwner}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.recordId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove notification"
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
