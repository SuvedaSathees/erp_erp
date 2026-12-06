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
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/litigation-tracking")({
  head: () => ({
    meta: [
      { title: "Litigation & Case Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track civil, commercial, arbitration, IP, and regulatory court cases, hearings, advocate briefings, interim orders, and exposure for Magnertia Private Limited.",
      },
    ],
  }),
  component: LitigationTrackingPage,
});

const CHECKLIST_ITEMS = [
  "Case number and parties verified against official records",
  "Court notices, pleadings and orders retained",
  "Advocate and internal owner assigned",
  "Next hearing and filing dates checked against official source",
  "Court directions and compliance actions recorded",
  "Financial exposure reviewed with Finance where appropriate",
  "Evidence and document versions organised",
  "Settlement and approvals documented where applicable",
  "Final judgment or award recorded",
  "Closure and post-case obligations reviewed",
];

const CASE_TYPES = [
  "Commercial Dispute",
  "Contractual Breach & Specific Performance",
  "Recovery of Dues (Summary Suit)",
  "Trademark / IP Infringement",
  "Labour / Industrial Tribunal Dispute",
  "Consumer Commission Dispute",
  "Arbitration Proceeding",
  "Section 138 NI Act (Cheque Bounce)",
  "Writ Petition (High Court)",
  "NCLT / Insolvency & Bankruptcy",
];

const CASE_STAGES = [
  "Pre-litigation / Conciliation",
  "Summons Issued / Served",
  "Written Statement / Pleadings",
  "Framing of Issues",
  "Evidence & Cross-Examination",
  "Final Arguments",
  "Reserved for Judgment / Order",
  "Interim Order Compliance",
  "Execution Proceedings",
  "Appeal Pending",
  "Disposed / Closed",
];

export function LitigationTrackingPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    caseId: "LIT-2026-0001",
    caseType: "Commercial Dispute",
    caseTitle: "Apex Fleet Logistics Private Limited vs. Magnertia Private Limited",
    companyRole: "Defendant / Respondent",
    courtForum: "Commercial Court at Salem / Madras High Court",
    jurisdiction: "Salem District, Tamil Nadu",
    officialCaseNumber: "CS (Comm) No. 42 of 2026",
    filingDate: "2026-10-15",
    summonsReceivedDate: "2026-10-28",
    caseSummary:
      "Suit filed seeking recovery of alleged liquidated damages and loss of fleet operating hours due to charging hub energisation timeline adjustments.",
    // Section 2
    nextHearingDate: "2026-11-28",
    caseStage: "Written Statement / Pleadings",
    hearingPurpose: "Filing of Written Statement and Application under Section 8 (Arbitration Clause)",
    judgeBench: "Hon'ble Presiding Judge, Commercial Court, Salem",
    hearingNotes:
      "At previous hearing, time granted till 28-Nov-2026 for filing response. Senior Counsel settled draft Section 8 application citing mandatory arbitration clause in Master Contract.",
    ordersAwards: "Interim status quo granted on encashment of performance bank guarantee till next hearing.",
    nextAction: "File Section 8 Application & Rejoinder on Affidavit",
    nextActionDueDate: "2026-11-24",
    // Section 3
    companyAdvocate: "Lex Chambers & Associates (Lead: Adv. S. Varadarajan)",
    opposingCounsel: "M/s Apex Legal Advocates & Solicitors",
    opposingParty: "Apex Fleet Logistics Private Limited",
    internalCaseOwner: "General Counsel & VP Corporate Affairs",
    responsibleDept: "Legal & Compliance",
    // Section 4
    claimDisputeAmount: "2450000",
    currency: "INR — Indian Rupee",
    estimatedExposure: "650000",
    accountingProvision: "Contingent Liability Note in Q3 FY26 Balance Sheet",
    priority: "High",
    riskLevel: "Medium",
    // Section 5
    pleadingsStatus: "Written Statement drafted; Senior Counsel settling draft",
    evidenceReferences: "DMS-LIT-2026-001-PLEADINGS.pdf, CONTRACT-ARBITRATION-CLAUSE-18.pdf",
    // Section 6
    settlementStatus: "Mediation Proposed",
    settlementNotes:
      "Opposing party open to amicable conciliation provided hardware firmware upgrade is deployed without additional licensing fees.",
    finalOutcome: "",
    closureDate: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      caseId: "LIT-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Litigation case details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.caseId.trim() || !form.caseTitle.trim() || !form.officialCaseNumber.trim()) {
      toast.error("Please enter Case ID, Title, and Official Case Number.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Case ${form.caseId} added to active register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active litigation register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Litigation Tracking"
      description="Government Litigation · High court, tribunal, civil cases & hearing status"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>Legal & Compliance</span>
              <span>/</span>
              <span>Litigation Management</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 60</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Gavel className="h-6 w-6 text-primary" />
              Litigation Tracking Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Track court proceedings, hearing calendars, pleadings, advocate briefs, interim orders, financial provisions, and judicial outcomes for Magnertia Private Limited.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Stage: {form.caseStage.split("/")[0]}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.companyRole}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Legal Privileged Banner */}
        <div className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-4 text-xs text-sky-900 dark:text-sky-200 flex items-start gap-3">
          <Scale className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400 mt-0.5" />
          <div>
            <span className="font-semibold">Advocate-Client Privileged Work-Product:</span> This case tracking record maintains confidential litigation summaries, defense strategies, exposure estimates and hearing notes. Entries do not replace formal court e-filings or certified judicial orders.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Case Registration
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
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Case ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.caseId}
                    onChange={(e) => setForm({ ...form, caseId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Case Type</label>
                  <select
                    value={form.caseType}
                    onChange={(e) => setForm({ ...form, caseType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CASE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company's Role</label>
                  <select
                    value={form.companyRole}
                    onChange={(e) => setForm({ ...form, companyRole: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Defendant / Respondent">Defendant / Respondent</option>
                    <option value="Plaintiff / Petitioner">Plaintiff / Petitioner</option>
                    <option value="Intervenor / Third Party">Intervenor / Third Party</option>
                    <option value="Appellant">Appellant</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Case Title / Parties<RequiredMark /></label>
                <input
                  type="text"
                  value={form.caseTitle}
                  onChange={(e) => setForm({ ...form, caseTitle: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Court / Tribunal / Arbitration Forum</label>
                  <input
                    type="text"
                    value={form.courtForum}
                    onChange={(e) => setForm({ ...form, courtForum: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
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
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Official Case Number<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.officialCaseNumber}
                    onChange={(e) => setForm({ ...form, officialCaseNumber: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono font-bold text-foreground focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Filing / Summons Date</label>
                  <input
                    type="date"
                    value={form.filingDate}
                    onChange={(e) => setForm({ ...form, filingDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Case Summary</label>
                <textarea
                  rows={3}
                  value={form.caseSummary}
                  onChange={(e) => setForm({ ...form, caseSummary: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Calendar className="h-4 w-4 text-primary" />
                2. Court Schedule & Hearing Management
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Next Hearing Date<RequiredMark /></label>
                  <input
                    type="date"
                    value={form.nextHearingDate}
                    onChange={(e) => setForm({ ...form, nextHearingDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Current Case Stage</label>
                  <select
                    value={form.caseStage}
                    onChange={(e) => setForm({ ...form, caseStage: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CASE_STAGES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Judge / Bench / Arbitrator</label>
                  <input
                    type="text"
                    value={form.judgeBench}
                    onChange={(e) => setForm({ ...form, judgeBench: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Hearing Purpose / Expected Action</label>
                <input
                  type="text"
                  value={form.hearingPurpose}
                  onChange={(e) => setForm({ ...form, hearingPurpose: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Hearing Notes / Latest Proceedings</label>
                <textarea
                  rows={3}
                  value={form.hearingNotes}
                  onChange={(e) => setForm({ ...form, hearingNotes: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Orders / Judgments / Awards</label>
                  <textarea
                    rows={2}
                    value={form.ordersAwards}
                    onChange={(e) => setForm({ ...form, ordersAwards: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Next Action & Due Date</label>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={form.nextAction}
                      onChange={(e) => setForm({ ...form, nextAction: e.target.value })}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                      placeholder="e.g. File Written Statement"
                    />
                    <input
                      type="date"
                      value={form.nextActionDueDate}
                      onChange={(e) => setForm({ ...form, nextActionDueDate: e.target.value })}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-primary font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3 & 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Briefcase className="h-4 w-4 text-primary" />
                3. Advocate, Exposure & Risk Assessment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company Advocate / Law Firm</label>
                  <input
                    type="text"
                    value={form.companyAdvocate}
                    onChange={(e) => setForm({ ...form, companyAdvocate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Opposing Counsel</label>
                  <input
                    type="text"
                    value={form.opposingCounsel}
                    onChange={(e) => setForm({ ...form, opposingCounsel: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Opposing Party</label>
                  <input
                    type="text"
                    value={form.opposingParty}
                    onChange={(e) => setForm({ ...form, opposingParty: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Case Owner</label>
                  <input
                    type="text"
                    value={form.internalCaseOwner}
                    onChange={(e) => setForm({ ...form, internalCaseOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Claim / Dispute Amount (₹)</label>
                  <input
                    type="number"
                    value={form.claimDisputeAmount}
                    onChange={(e) => setForm({ ...form, claimDisputeAmount: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-foreground focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Estimated Financial Exposure (₹)</label>
                  <input
                    type="number"
                    value={form.estimatedExposure}
                    onChange={(e) => setForm({ ...form, estimatedExposure: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-red-600 dark:text-red-400 focus:ring-1 focus:ring-primary focus:outline-none"
                  />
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
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Accounting Provision / Finance Reference</label>
                <input
                  type="text"
                  value={form.accountingProvision}
                  onChange={(e) => setForm({ ...form, accountingProvision: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Section 5 & 6 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                5. Pleadings, Evidence & Settlement
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Pleadings / Filing Status</label>
                  <input
                    type="text"
                    value={form.pleadingsStatus}
                    onChange={(e) => setForm({ ...form, pleadingsStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Document Register / Evidence References</label>
                  <input
                    type="text"
                    value={form.evidenceReferences}
                    onChange={(e) => setForm({ ...form, evidenceReferences: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Settlement Status</label>
                  <select
                    value={form.settlementStatus}
                    onChange={(e) => setForm({ ...form, settlementStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Not Under Discussion">Not Under Discussion</option>
                    <option value="Mediation Proposed">Mediation Proposed</option>
                    <option value="Consent Terms Drafted">Consent Terms Drafted</option>
                    <option value="Settled Out of Court">Settled Out of Court</option>
                    <option value="Decreed by Court">Decreed by Court</option>
                    <option value="Dismissed">Dismissed</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Final Outcome / Judgment</label>
                  <input
                    type="text"
                    value={form.finalOutcome}
                    onChange={(e) => setForm({ ...form, finalOutcome: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="e.g. Suit referred to Sole Arbitrator"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Settlement Notes / Approval Reference</label>
                <textarea
                  rows={2}
                  value={form.settlementNotes}
                  onChange={(e) => setForm({ ...form, settlementNotes: e.target.value })}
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
                  7. Litigation Control Checklist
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

            {/* Live Case Summary & Actions */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                8. Live Case Summary & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Internal Case ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.caseId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Case Title:</span>
                  <span className="text-foreground truncate max-w-[180px] font-semibold">{form.caseTitle}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Forum / Case No:</span>
                  <span className="text-foreground truncate max-w-[180px] font-mono">{form.officialCaseNumber}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Role / Case Type:</span>
                  <span className="text-foreground">{form.companyRole} · {form.caseType}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Next Hearing:</span>
                  <span className="text-primary font-bold">{form.nextHearingDate || "Not scheduled"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Next Action Due:</span>
                  <span className="text-foreground">{form.nextActionDueDate || "Not set"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Claim / Exposure:</span>
                  <span className="text-foreground font-bold">₹{Number(form.claimDisputeAmount).toLocaleString("en-IN")} / ₹{Number(form.estimatedExposure).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Advocate / Owner:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.companyAdvocate}</span>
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
                Litigation Management Flow
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">1. Register:</strong> Record official court number & party names.</li>
                <li><strong className="text-foreground">2. Assign:</strong> Brief litigation counsel & internal manager.</li>
                <li><strong className="text-foreground">3. Monitor:</strong> Track every hearing, order & filing timeline.</li>
                <li><strong className="text-foreground">4. Provision:</strong> Review financial exposure with Finance.</li>
                <li><strong className="text-foreground">5. Execute:</strong> Enforce arbitral awards or decree compliance.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Advocate & Law Firm Management Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Litigation Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Gavel className="h-4 w-4 text-primary" />
                Active Litigation Case Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Session court matters, hearing calendars, financial exposure and judicial orders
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
                  <th className="py-2.5 px-3">Case ID</th>
                  <th className="py-2.5 px-3">Case Title & Parties</th>
                  <th className="py-2.5 px-3">Court & Official Number</th>
                  <th className="py-2.5 px-3">Role / Stage</th>
                  <th className="py-2.5 px-3">Claim / Exposure</th>
                  <th className="py-2.5 px-3">Next Hearing</th>
                  <th className="py-2.5 px-3">Advocate</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.caseId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.caseId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground truncate max-w-[200px]">{item.caseTitle}</div>
                      <div className="text-[10px] text-muted-foreground">{item.caseType}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-mono text-foreground font-bold">{item.officialCaseNumber}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[180px]">{item.courtForum}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium">{item.companyRole}</div>
                      <div className="text-[10px] text-primary font-semibold">{item.caseStage.split("/")[0]}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground">₹{Number(item.claimDisputeAmount).toLocaleString("en-IN")}</div>
                      <div className="text-[10px] text-red-500">Exp: ₹{Number(item.estimatedExposure).toLocaleString("en-IN")}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">{item.nextHearingDate || "Not set"}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[140px]">{item.hearingPurpose}</div>
                    </td>
                    <td className="py-2.5 px-3 text-foreground truncate max-w-[140px]">
                      {item.companyAdvocate}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.caseId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove case"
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
