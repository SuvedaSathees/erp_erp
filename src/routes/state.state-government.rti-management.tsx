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
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/rti-management")({
  head: () => ({
    meta: [
      { title: "RTI Application Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Internal register of Right to Information (RTI) applications, public-authority correspondence, response deadlines, fee tracking, appeals, and closures under the RTI Act, 2005.",
      },
    ],
  }),
  component: RtiManagementPage,
});

const CHECKLIST_ITEMS = [
  "Relevant public authority identified",
  "Information request scoped to identifiable records",
  "Applicant and submission details checked",
  "Applicable fee / exemption verified",
  "Submission proof and official reference recorded",
  "Receipt date and applicable response deadline verified",
  "Response and supporting documents recorded",
  "Appeal requirements and deadlines reviewed where necessary",
  "Record outcome and next action documented",
];

const CORRESPONDENCE_TYPES = [
  "RTI Application",
  "First Appeal (FAA)",
  "Second Appeal (SIC / CIC)",
  "Clarification / Defect Notice",
  "Third Party Representation",
  "Authority Reply Received",
];

const SUBMISSION_MODES = [
  "Online Portal (RTI Online)",
  "Registered Post with AD",
  "Speed Post",
  "In-Person Hand Delivery with Counterfoil",
];

const RESEARCH_PURPOSES = [
  "Business / Government Scheme Research",
  "Grid Feasibility Study & Substation Data",
  "Land Title & Allotment Policy Verification",
  "Subsidy Eligibility Rationale & Guidelines",
  "Public Procurement Tender History",
  "Regulatory Rule Clarification",
];

export function RtiManagementPage() {
  const initialForm = {
    companyOwner: "Magnertia Private Limited",
    recordId: "RTI-2026-0001",
    applicationDate: "2026-11-09",
    correspondenceType: "RTI Application",
    processingStatus: "Draft",
    // Section 2
    publicAuthority: "Tamil Nadu Generation and Distribution Corporation (TANGEDCO)",
    departmentSubject: "EV Charging Infrastructure Feeder Capacity & Dedicated Tariffs",
    cpioSpio: "State Public Information Officer (SPIO), Distribution Wing, Chennai",
    officialAddressPortal: "https://rtionline.tn.gov.in / 144 Anna Salai, Chennai 600002",
    submissionMode: "Online Portal (RTI Online)",
    officialRefNumber: "TNEB/RTI/2026/0491",
    // Section 3
    applicantType: "Authorized Company Representative",
    internalOwner: "V. Ramesh (Head of Government Relations)",
    applicantName: "V. Ramesh",
    contactNumber: "+91 94440 28911",
    emailAddress: "ramesh.v@magnertia.com",
    subjectRequest: "11kV Feeder Load Allotment Data for EV Charging Hub at Namakkal Bypass",
    informationSought:
      "1. Sanctioned capacity and spare load margin of 11kV Feeder #4 at Namakkal North Substation.\n2. Average lead time for 100 kW industrial tariff transformation sanctions.\n3. Copy of TNERC approved tariff schedules for EV Charging Stations.",
    periodFrom: "2024-04-01",
    periodTo: "2026-10-31",
    researchPurpose: "Grid Feasibility Study & Substation Data",
    // Section 4
    feeAmount: "10",
    feeStatus: "Paid Online",
    paymentReference: "TXN-RTI-2026-98104",
    dateReceivedByAuthority: "2026-11-09",
    trackedDueDate: "2026-12-09",
    // Section 5
    responseType: "Pending",
    responseDate: "",
    responseSummary: "",
    documentReferences: "DMS-RTI-2026-001-ACK.pdf",
    // Section 6
    appealAction: "None",
    additionalRemarks: "Statutory 30-day response window tracked; auto-alert scheduled on Day 25.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      recordId: "RTI-2026-0001",
      processingStatus: "Submitted to Authority",
      responseType: "Pending",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("RTI record copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.recordId.trim() || !form.publicAuthority.trim() || !form.subjectRequest.trim()) {
      toast.error("Please enter Record ID, Public Authority, and Subject Request.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`RTI record ${form.recordId} added to active register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active RTI register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="RTI Management"
      description="Right to Information (RTI) · Applications, PIO communications, appeals & timelines"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>Government Relations</span>
              <span>/</span>
              <span>Right to Information (RTI) Management</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 58</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <BookOpen className="h-6 w-6 text-primary" />
              RTI Management Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Internal register of Right to Information (RTI) applications, public-authority mapping, fee payments, 30-day response monitoring, and statutory appeals under the RTI Act, 2005.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {form.processingStatus}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              Fee: ₹{form.feeAmount} ({form.feeStatus})
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* RTI Compliance Banner */}
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4 text-xs text-blue-900 dark:text-blue-200 flex items-start gap-3">
          <Scale className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400 mt-0.5" />
          <div>
            <span className="font-semibold">Statutory Context (RTI Act, 2005):</span> RTI applications are submitted to competent public authorities. Private corporations maintain internal tracking of research queries, grid allotments, and infrastructure data filed through authorized officers. This module does not automatically submit applications or determine legal eligibility.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Internal Record & Application Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company / Record Owner</label>
                  <input
                    type="text"
                    value={form.companyOwner}
                    onChange={(e) => setForm({ ...form, companyOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal RTI Record ID *</label>
                  <input
                    type="text"
                    value={form.recordId}
                    onChange={(e) => setForm({ ...form, recordId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Application Date</label>
                  <input
                    type="date"
                    value={form.applicationDate}
                    onChange={(e) => setForm({ ...form, applicationDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Application / Correspondence Type</label>
                  <select
                    value={form.correspondenceType}
                    onChange={(e) => setForm({ ...form, correspondenceType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CORRESPONDENCE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Processing Status</label>
                  <select
                    value={form.processingStatus}
                    onChange={(e) => setForm({ ...form, processingStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Submitted to Authority">Submitted to Authority</option>
                    <option value="Acknowledged">Acknowledged</option>
                    <option value="Information Received">Information Received</option>
                    <option value="First Appeal Filed">First Appeal Filed</option>
                    <option value="Second Appeal Filed">Second Appeal Filed</option>
                    <option value="Disposed / Closed">Disposed / Closed</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Building2 className="h-4 w-4 text-primary" />
                2. Public Authority & Submission Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Public Authority *</label>
                  <input
                    type="text"
                    value={form.publicAuthority}
                    onChange={(e) => setForm({ ...form, publicAuthority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Relevant Department / Subject Area</label>
                  <input
                    type="text"
                    value={form.departmentSubject}
                    onChange={(e) => setForm({ ...form, departmentSubject: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">CPIO / SPIO / PIO (if known)</label>
                  <input
                    type="text"
                    value={form.cpioSpio}
                    onChange={(e) => setForm({ ...form, cpioSpio: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Official Address / Portal</label>
                  <input
                    type="text"
                    value={form.officialAddressPortal}
                    onChange={(e) => setForm({ ...form, officialAddressPortal: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Submission Mode</label>
                  <select
                    value={form.submissionMode}
                    onChange={(e) => setForm({ ...form, submissionMode: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {SUBMISSION_MODES.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Official Acknowledgement / Reference</label>
                  <input
                    type="text"
                    value={form.officialRefNumber}
                    onChange={(e) => setForm({ ...form, officialRefNumber: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="e.g. TNEB/RTI/2026/0491"
                  />
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <FileText className="h-4 w-4 text-primary" />
                3. Applicant & Information Request
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Applicant Type</label>
                  <select
                    value={form.applicantType}
                    onChange={(e) => setForm({ ...form, applicantType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Individual">Individual</option>
                    <option value="Authorized Company Representative">Authorized Company Representative</option>
                    <option value="Corporate Research Cell">Corporate Research Cell</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Responsible Owner</label>
                  <input
                    type="text"
                    value={form.internalOwner}
                    onChange={(e) => setForm({ ...form, internalOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Applicant Name</label>
                  <input
                    type="text"
                    value={form.applicantName}
                    onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Contact Details</label>
                  <input
                    type="text"
                    value={`${form.contactNumber} | ${form.emailAddress}`}
                    onChange={(e) => {
                      const [phone, mail] = e.target.value.split("|");
                      setForm({ ...form, contactNumber: phone?.trim() || "", emailAddress: mail?.trim() || "" });
                    }}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Subject of Information Request *</label>
                <input
                  type="text"
                  value={form.subjectRequest}
                  onChange={(e) => setForm({ ...form, subjectRequest: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Information Sought / Questions</label>
                <textarea
                  rows={4}
                  value={form.informationSought}
                  onChange={(e) => setForm({ ...form, informationSought: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Information Period — From</label>
                  <input
                    type="date"
                    value={form.periodFrom}
                    onChange={(e) => setForm({ ...form, periodFrom: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Information Period — To</label>
                  <input
                    type="date"
                    value={form.periodTo}
                    onChange={(e) => setForm({ ...form, periodTo: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Research Purpose</label>
                  <select
                    value={form.researchPurpose}
                    onChange={(e) => setForm({ ...form, researchPurpose: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {RESEARCH_PURPOSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground italic">
                RTI applications should request identifiable information or records held by the relevant public authority. An applicant generally does not need to provide a reason for requesting information.
              </p>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <IndianRupee className="h-4 w-4 text-primary" />
                4. Application Fee & Acknowledgement
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Fee Amount (₹)</label>
                  <input
                    type="number"
                    value={form.feeAmount}
                    onChange={(e) => setForm({ ...form, feeAmount: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Fee Status</label>
                  <select
                    value={form.feeStatus}
                    onChange={(e) => setForm({ ...form, feeStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Not Paid">Not Paid</option>
                    <option value="Paid Online">Paid Online</option>
                    <option value="Court Fee Stamp Affixed">Court Fee Stamp Affixed</option>
                    <option value="Demand Draft / Postal Order">Demand Draft / Postal Order</option>
                    <option value="Exempted (BPL / Scheme)">Exempted (BPL / Scheme)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Payment / Exemption Reference</label>
                  <input
                    type="text"
                    value={form.paymentReference}
                    onChange={(e) => setForm({ ...form, paymentReference: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Date Received by Authority</label>
                  <input
                    type="date"
                    value={form.dateReceivedByAuthority}
                    onChange={(e) => setForm({ ...form, dateReceivedByAuthority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Tracked Response Due Date (30 Days)</label>
                  <input
                    type="date"
                    value={form.trackedDueDate}
                    onChange={(e) => setForm({ ...form, trackedDueDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground italic">
                The standard statutory response deadline under Section 7(1) is 30 days from receipt (48 hours for life or liberty). Confirm the applicable state or central rules before submission.
              </p>
            </div>

            {/* Section 5 & 6 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                5. Response, Documents & Appeals
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Response Type</label>
                  <select
                    value={form.responseType}
                    onChange={(e) => setForm({ ...form, responseType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Full Information Provided">Full Information Provided</option>
                    <option value="Partial Information Provided">Partial Information Provided</option>
                    <option value="Transferred under Section 6(3)">Transferred under Section 6(3)</option>
                    <option value="Rejected under Section 8/9">Rejected under Section 8/9</option>
                    <option value="Deemed Refusal - 30 Days Expired">Deemed Refusal - 30 Days Expired</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Response Date</label>
                  <input
                    type="date"
                    value={form.responseDate}
                    onChange={(e) => setForm({ ...form, responseDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Response Summary</label>
                <textarea
                  rows={2}
                  value={form.responseSummary}
                  onChange={(e) => setForm({ ...form, responseSummary: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="Summarize information received or reason for withholding..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Appeal / Further Action</label>
                  <select
                    value={form.appealAction}
                    onChange={(e) => setForm({ ...form, appealAction: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="None">None</option>
                    <option value="First Appeal Contemplated">First Appeal Contemplated</option>
                    <option value="First Appeal Filed to FAA">First Appeal Filed to FAA</option>
                    <option value="Second Appeal to State Information Commission">Second Appeal to State Information Commission</option>
                    <option value="Writ Petition Before High Court">Writ Petition Before High Court</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Documents / Evidence References</label>
                  <input
                    type="text"
                    value={form.documentReferences}
                    onChange={(e) => setForm({ ...form, documentReferences: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Additional Remarks</label>
                <textarea
                  rows={2}
                  value={form.additionalRemarks}
                  onChange={(e) => setForm({ ...form, additionalRemarks: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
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
                  7. RTI Processing Checklist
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

            {/* Live Record Preview */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                8. Live Record Preview & Register
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Internal ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.recordId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Public Authority:</span>
                  <span className="text-foreground truncate max-w-[180px] font-medium">{form.publicAuthority}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Subject:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.subjectRequest}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Submission / Ref:</span>
                  <span className="text-foreground">{form.submissionMode.split("(")[0]} · {form.officialRefNumber || "Pending"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Fee:</span>
                  <span className="text-foreground">₹{form.feeAmount} · {form.feeStatus}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Received / Due:</span>
                  <span className="text-foreground">{form.dateReceivedByAuthority} / {form.trackedDueDate}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Response:</span>
                  <span className="text-foreground font-semibold">{form.responseType}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Appeal:</span>
                  <span className="text-foreground">{form.appealAction}</span>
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

            {/* Suggested Next Module */}
            <div className="bg-card rounded-xl border border-border p-4 space-y-2 text-xs shadow-sm">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
                Suggested Next Module
              </h4>
              <p className="text-muted-foreground">
                <strong className="text-foreground">RTI Deadline & Appeal Calendar:</strong> Track authority-wise response deadlines, first appeal windows (30 days from non-response), second appeal actions, and pending reminders.
              </p>
            </div>
          </div>
        </div>

        {/* Active RTI Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                Active RTI Application Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Session RTI inquiries, submission receipts, statutory response tracking and appeals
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
                  <th className="py-2.5 px-3">Date / Mode</th>
                  <th className="py-2.5 px-3">Public Authority & Department</th>
                  <th className="py-2.5 px-3">Subject Request</th>
                  <th className="py-2.5 px-3">Fee & Ref</th>
                  <th className="py-2.5 px-3">Response Due</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.recordId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.recordId}
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">
                      <div>{item.applicationDate || "—"}</div>
                      <div className="text-[10px] text-muted-foreground/80">{item.submissionMode.split("(")[0]}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-foreground">{item.publicAuthority}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[220px]">{item.departmentSubject}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium truncate max-w-[240px]">{item.subjectRequest}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{item.officialRefNumber || "Awaiting Ref"}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-semibold">₹{item.feeAmount}</div>
                      <div className="text-[10px] text-muted-foreground">{item.feeStatus}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-primary">{item.trackedDueDate || "Not set"}</div>
                      <div className="text-[10px] text-muted-foreground">30-day window</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-secondary text-secondary-foreground">
                        {item.processingStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.recordId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove record"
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
