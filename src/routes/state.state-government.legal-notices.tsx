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
  Gavel,
  Briefcase,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/legal-notices")({
  head: () => ({
    meta: [
      { title: "Legal Notice Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Central register of legal notices received or issued, response deadline tracking, advocate review, evidence collation, escalation, and dispute closure.",
      },
    ],
  }),
  component: LegalNoticesPage,
});

const CHECKLIST_ITEMS = [
  "Notice copy preserved with receipt/service evidence",
  "Sender, recipient and external reference verified",
  "Response deadline checked against the actual notice and applicable law",
  "Risk and business impact assessed",
  "Relevant contract, invoice and correspondence collected",
  "Responsible owner and legal reviewer assigned",
  "Response strategy and approval authority identified",
  "Response sent or next action documented",
  "Settlement / proceedings status recorded",
  "Closure approved and records retained",
];

const NOTICE_CATEGORIES = [
  "Contractual Dispute",
  "Payment Default / Recovery",
  "Vendor Disagreement",
  "Customer Complaint / Warranty Claim",
  "Intellectual Property / Trademark Infringement",
  "Employment / Labour Dispute",
  "Regulatory / Statutory Notice",
  "Municipal / Local Body Notice",
  "Defamation / Cease & Desist",
];

const SERVICE_METHODS = [
  "Email",
  "Registered Post with AD (RPAD)",
  "Speed Post",
  "Courier Service",
  "Hand Delivery with Endorsement",
  "Court Bailiff / Process Server",
];

export function LegalNoticesPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    noticeId: "LGL-2026-0001",
    noticeDirection: "Notice Received",
    noticeCategory: "Contractual Dispute",
    dateOnNotice: "2026-11-04",
    dateReceived: "2026-11-08",
    methodOfReceipt: "Email",
    noticeSubject: "Notice of Alleged Delay in EV Charger Commissioning at Salem Hub",
    noticeSummary:
      "Claimant alleges 14-day delay in 50 kW CCS2 DC fast charger energisation and demands liquidated damages of ₹4,80,000.",
    // Section 2
    senderParty: "Apex Fleet Logistics Private Limited (via Lex Corp Advocates)",
    recipientParty: "Magnertia Private Limited (Attn: Managing Director & Legal Team)",
    counterparty: "Apex Fleet Logistics Private Limited",
    externalNoticeRef: "ADV/SALEM/2026/L-882",
    jurisdiction: "Commercial Court, Salem / High Court of Judicature at Madras",
    courtAuthority: "District Commercial Court, Salem",
    relatedContract: "PO-2025-EVSE-089 / Master Fleet Charging Agreement",
    claimAmount: "480000",
    currency: "INR — Indian Rupee",
    // Section 3
    priority: "High",
    riskLevel: "Medium",
    responseDeadline: "2026-11-23",
    workflowStatus: "Received — Review Pending",
    escalationRequired: "No",
    // Section 4
    internalOwner: "General Counsel / Head of Project Operations",
    externalAdvocate: "Adv. K. Balasubramanian (Senior Associate, High Court)",
    preliminaryReview:
      "Delay was caused by distribution utility transformer energisation hold-up (Force Majeure clause 14 applicable). Counter-claim for idle site overheads viable.",
    requiredInternalActions: "1. Collate TANGEDCO power readiness certificate. 2. Verify milestone payment status.",
    evidenceReferences: "DMS-LGL-2026-001-NOTICE.pdf, TNEB-ENERGISE-CERT-88.pdf",
    // Section 5
    responseDate: "",
    responseMethod: "Email",
    responseDispatchRef: "",
    resolutionOutcome: "",
    closureDate: "",
    closureNotes: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      noticeId: "LGL-2026-0001",
      workflowStatus: "Received — Review Pending",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Legal notice details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.noticeId.trim() || !form.noticeSubject.trim() || !form.counterparty.trim()) {
      toast.error("Please enter Notice ID, Subject, and Counterparty.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Legal notice ${form.noticeId} added to active register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active legal notice register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Legal Notices"
      description="Statutory & Legal Notices · Department show-cause notices, summons & legal replies"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>Legal & Compliance</span>
              <span>/</span>
              <span>Legal Notices</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 59</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Scale className="h-6 w-6 text-primary" />
              Legal Notices Management Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Central register of legal notices received or issued, response deadline tracking, advocate opinions, documentary evidence collation, and dispute resolution.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
              {form.workflowStatus}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.noticeDirection}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
              Priority: {form.priority} · Risk: {form.riskLevel}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Legal Disclaimer Banner */}
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-xs text-red-900 dark:text-red-200 flex items-start gap-3">
          <Gavel className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
          <div>
            <span className="font-semibold">Privileged Legal Records Warning:</span> This interactive form records internal notice deadlines, advocate assignments and draft strategy. Entries are not shared with external parties and do not constitute formal legal filings. Preserve original postal receipts and consult qualified counsel for court-bound disputes.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Notice Registration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Legal Entity *</label>
                  <input
                    type="text"
                    value={form.legalEntity}
                    onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Notice ID *</label>
                  <input
                    type="text"
                    value={form.noticeId}
                    onChange={(e) => setForm({ ...form, noticeId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Notice Direction</label>
                  <select
                    value={form.noticeDirection}
                    onChange={(e) => setForm({ ...form, noticeDirection: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Notice Received">Notice Received (Incoming)</option>
                    <option value="Notice Issued">Notice Issued (Outgoing Demand)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Notice Category</label>
                  <select
                    value={form.noticeCategory}
                    onChange={(e) => setForm({ ...form, noticeCategory: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {NOTICE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Date on Notice</label>
                  <input
                    type="date"
                    value={form.dateOnNotice}
                    onChange={(e) => setForm({ ...form, dateOnNotice: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Date Received / Served</label>
                  <input
                    type="date"
                    value={form.dateReceived}
                    onChange={(e) => setForm({ ...form, dateReceived: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Method of Receipt / Service</label>
                  <select
                    value={form.methodOfReceipt}
                    onChange={(e) => setForm({ ...form, methodOfReceipt: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {SERVICE_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Notice Subject *</label>
                <input
                  type="text"
                  value={form.noticeSubject}
                  onChange={(e) => setForm({ ...form, noticeSubject: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Notice Summary / Allegations / Claims</label>
                <textarea
                  rows={3}
                  value={form.noticeSummary}
                  onChange={(e) => setForm({ ...form, noticeSummary: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Briefcase className="h-4 w-4 text-primary" />
                2. Parties & Legal References
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Sender / Issuing Party</label>
                  <input
                    type="text"
                    value={form.senderParty}
                    onChange={(e) => setForm({ ...form, senderParty: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Recipient</label>
                  <input
                    type="text"
                    value={form.recipientParty}
                    onChange={(e) => setForm({ ...form, recipientParty: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Counterparty / Claimant / Opposing Party</label>
                  <input
                    type="text"
                    value={form.counterparty}
                    onChange={(e) => setForm({ ...form, counterparty: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">External Notice / Case Reference</label>
                  <input
                    type="text"
                    value={form.externalNoticeRef}
                    onChange={(e) => setForm({ ...form, externalNoticeRef: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Jurisdiction</label>
                  <input
                    type="text"
                    value={form.jurisdiction}
                    onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Court / Tribunal / Authority</label>
                  <input
                    type="text"
                    value={form.courtAuthority}
                    onChange={(e) => setForm({ ...form, courtAuthority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Related Contract / PO / Project Reference</label>
                  <input
                    type="text"
                    value={form.relatedContract}
                    onChange={(e) => setForm({ ...form, relatedContract: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Claim Amount (₹)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-sm text-muted-foreground font-semibold">₹</span>
                    <input
                      type="number"
                      value={form.claimAmount}
                      onChange={(e) => setForm({ ...form, claimAmount: e.target.value })}
                      className="w-full bg-background border border-border rounded-lg pl-8 pr-3 py-2 text-sm font-bold text-foreground focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3 & 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Clock className="h-4 w-4 text-primary" />
                3. Risk Assessment, Deadline & Legal Review
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Risk Level</label>
                  <select
                    value={form.riskLevel}
                    onChange={(e) => setForm({ ...form, riskLevel: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Extreme / Injunction Threat">Extreme / Injunction Threat</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Response / Compliance Deadline *</label>
                  <input
                    type="date"
                    value={form.responseDeadline}
                    onChange={(e) => setForm({ ...form, responseDeadline: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Current Workflow Status</label>
                  <select
                    value={form.workflowStatus}
                    onChange={(e) => setForm({ ...form, workflowStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Received — Review Pending">Received — Review Pending</option>
                    <option value="Legal Review in Progress">Legal Review in Progress</option>
                    <option value="Drafting Reply">Drafting Reply</option>
                    <option value="Reply Sent">Reply Sent</option>
                    <option value="Settlement Discussions">Settlement Discussions</option>
                    <option value="Proceedings Instituted">Proceedings Instituted</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">Escalation Required?</label>
                  <div className="flex items-center gap-4 mt-2">
                    {["No", "Yes"].map((val) => (
                      <label key={val} className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          type="radio"
                          name="escalationLegal"
                          value={val}
                          checked={form.escalationRequired === val}
                          onChange={(e) => setForm({ ...form, escalationRequired: e.target.value })}
                          className="text-primary focus:ring-primary"
                        />
                        <span className={cn(val === "Yes" && "text-red-500 font-bold")}>{val}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Responsible Internal Owner</label>
                  <input
                    type="text"
                    value={form.internalOwner}
                    onChange={(e) => setForm({ ...form, internalOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">External Advocate / Legal Counsel</label>
                  <input
                    type="text"
                    value={form.externalAdvocate}
                    onChange={(e) => setForm({ ...form, externalAdvocate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Preliminary Legal Review / Opinion</label>
                <textarea
                  rows={3}
                  value={form.preliminaryReview}
                  onChange={(e) => setForm({ ...form, preliminaryReview: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Required Internal Actions</label>
                  <textarea
                    rows={2}
                    value={form.requiredInternalActions}
                    onChange={(e) => setForm({ ...form, requiredInternalActions: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Evidence / Document References</label>
                  <textarea
                    rows={2}
                    value={form.evidenceReferences}
                    onChange={(e) => setForm({ ...form, evidenceReferences: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                5. Response, Settlement & Closure
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Response Date</label>
                  <input
                    type="date"
                    value={form.responseDate}
                    onChange={(e) => setForm({ ...form, responseDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Response Method</label>
                  <select
                    value={form.responseMethod}
                    onChange={(e) => setForm({ ...form, responseMethod: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {SERVICE_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Response Dispatch / Filing Reference</label>
                  <input
                    type="text"
                    value={form.responseDispatchRef}
                    onChange={(e) => setForm({ ...form, responseDispatchRef: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="RPAD / Tracking #..."
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Resolution / Settlement Outcome</label>
                <textarea
                  rows={2}
                  value={form.resolutionOutcome}
                  onChange={(e) => setForm({ ...form, resolutionOutcome: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="Record outcome of negotiations, reply acceptance or amicable compromise..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Closure Date</label>
                  <input
                    type="date"
                    value={form.closureDate}
                    onChange={(e) => setForm({ ...form, closureDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Closure Notes</label>
                  <input
                    type="text"
                    value={form.closureNotes}
                    onChange={(e) => setForm({ ...form, closureNotes: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="Rationale for closing notice..."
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
                  6. Legal Notice Checklist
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

            {/* Live Register & Actions */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                7. Live Register & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Notice ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.noticeId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Direction / Category:</span>
                  <span className="text-foreground">{form.noticeDirection} / {form.noticeCategory}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Subject:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.noticeSubject}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Counterparty:</span>
                  <span className="text-foreground font-semibold truncate max-w-[180px]">{form.counterparty}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Claim Amount:</span>
                  <span className="text-foreground font-bold">₹{Number(form.claimAmount).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Deadline:</span>
                  <span className="text-primary font-bold">{form.responseDeadline || "Not set"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Risk / Priority:</span>
                  <span className="text-amber-500 font-semibold">{form.riskLevel} / {form.priority}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Owner / Counsel:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.internalOwner}</span>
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
                Recommended Legal Workflow
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">1. Preserve:</strong> Retain notice envelope, service proof and tracking.</li>
                <li><strong className="text-foreground">2. Verify:</strong> Calculate strict statutory response window.</li>
                <li><strong className="text-foreground">3. Assign:</strong> Nominate internal coordinator & briefing counsel.</li>
                <li><strong className="text-foreground">4. Document:</strong> Collate contract, PO, communications and technical logs.</li>
                <li><strong className="text-foreground">5. Conclude:</strong> Record reply dispatch or settlement terms.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Legal Case & Litigation Management Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Legal Notices Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Scale className="h-4 w-4 text-primary" />
                Active Legal Notice Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Session legal notices received, issued claims, deadlines and advocate engagements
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
                  <th className="py-2.5 px-3">Notice ID</th>
                  <th className="py-2.5 px-3">Direction & Category</th>
                  <th className="py-2.5 px-3">Counterparty / Claimant</th>
                  <th className="py-2.5 px-3">Subject / Issue</th>
                  <th className="py-2.5 px-3">Claim (₹)</th>
                  <th className="py-2.5 px-3">Deadline</th>
                  <th className="py-2.5 px-3">Workflow Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.noticeId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.noticeId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground">{item.noticeDirection}</div>
                      <div className="text-[10px] text-muted-foreground">{item.noticeCategory}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-foreground">{item.counterparty}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{item.externalNoticeRef || "—"}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium truncate max-w-[240px]">{item.noticeSubject}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-foreground">₹{Number(item.claimAmount).toLocaleString("en-IN")}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">{item.responseDeadline || "Not set"}</div>
                      <div className="text-[10px] text-amber-500 font-semibold">{item.riskLevel} risk</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-secondary text-secondary-foreground">
                        {item.workflowStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.noticeId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove notice"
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
