import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  Briefcase,
  Gavel,
  Scale,
  TrendingUp,
  Search,
  FileText,
  DollarSign,
  AlertOctagon,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/litigation-tracking")({
  head: () => ({
    meta: [
      { title: "Litigation Tracking · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track court cases, High Court writ petitions, tribunal proceedings at APTEL/NCLT, arbitration, hearing dates, and financial exposure for Magnertia Private Limited.",
      },
    ],
  }),
  component: LitigationTrackingPage,
});

function MAICWBadge({ code }: { code: "M" | "A" | "I" | "C" | "W" }) {
  const configs = {
    M: { label: "M", bg: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900", title: "Mandatory" },
    A: { label: "A", bg: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900", title: "Auto" },
    I: { label: "I", bg: "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-900", title: "Input" },
    C: { label: "C", bg: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900", title: "Calculated" },
    W: { label: "W", bg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900", title: "Workflow" },
  };
  const c = configs[code];
  return (
    <span
      className={cn("inline-flex items-center justify-center font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border leading-none shrink-0", c.bg)}
      title={c.title}
    >
      {c.label}
    </span>
  );
}

const SAMPLE_CASES = [
  {
    id: "LIT-2026-0001",
    caseNo: "W.P. No. 24891/2026",
    parties: "Magnertia Private Limited vs. State Electricity Regulatory Commission (TNERC) & TANGEDCO",
    forum: "High Court of Judicature at Madras (Writ Jurisdiction)",
    type: "Writ Petition (Civil)",
    direction: "Case Filed by Company",
    nextHearing: "2026-11-26",
    stage: "Final Hearing / Arguments",
    exposure: "₹0 (Favorable Tariff Relief Claimed: ₹4.80 Cr)",
    priority: "High",
    status: "Active / Stay In Force",
  },
  {
    id: "LIT-2026-0002",
    caseNo: "ARB/COMM/2026/04",
    parties: "Magnertia Private Limited vs. Highway EPC Infra Consortium Ltd",
    forum: "Arbitration Tribunal (Indian Council of Arbitration, New Delhi)",
    type: "Commercial Arbitration",
    direction: "Claimant (Filed by Company)",
    nextHearing: "2026-12-14",
    stage: "Claimant Evidence & Cross Examination",
    exposure: "₹3.20 Cr Counter-claim Defended",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "LIT-2026-0003",
    caseNo: "APPEAL No. 112/2026",
    parties: "Magnertia Private Limited vs. Central Electricity Regulatory Commission (CERC)",
    forum: "Appellate Tribunal for Electricity (APTEL, New Delhi)",
    type: "Statutory Appeal",
    direction: "Appellant",
    nextHearing: "2027-01-18",
    stage: "Admission & Interim Relief",
    exposure: "₹0 (Policy Harmonization Appeal)",
    priority: "Medium",
    status: "Admitted",
  },
];

export function LitigationTrackingPage() {
  const [selectedCase, setSelectedCase] = useState(SAMPLE_CASES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [caseId, setCaseId] = useState("LIT-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [direction, setDirection] = useState("Case Filed by Company");
  const [caseType, setCaseType] = useState("Writ Petition (Civil)");
  const [stage, setStage] = useState("Final Hearing / Arguments");
  const [parties, setParties] = useState(SAMPLE_CASES[0].parties);
  const [caseNumber, setCaseNumber] = useState(SAMPLE_CASES[0].caseNo);
  const [forum, setForum] = useState(SAMPLE_CASES[0].forum);
  const [jurisdiction, setJurisdiction] = useState("India / Tamil Nadu");
  const [filingDate, setFilingDate] = useState("2026-02-14");
  const [nextHearing, setNextHearing] = useState(SAMPLE_CASES[0].nextHearing);
  const [hearingPurpose, setHearingPurpose] = useState("Final arguments on exemption of cross-subsidy surcharge");
  const [priority, setPriority] = useState("High");
  const [status, setStatus] = useState("Active / Stay In Force");
  const [financialExposure, setFinancialExposure] = useState("0");
  const [riskLevel, setRiskLevel] = useState("Low (Strong Statutory Precedents under Electricity Act Sec 43)");
  const [leadCounsel, setLeadCounsel] = useState("Senior Counsel V. Lakshmi Narayanan, High Court of Madras");
  const [internalOwner, setInternalOwner] = useState("General Counsel & Head of Legal");
  const [disputeSummary, setDisputeSummary] = useState(
    "Challenge against Discom demand levying parallel operation charges and cross-subsidy surcharge on green captive open access solar power supplied directly to highway wireless EV charging stations."
  );

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    certifiedPetitionArchived: true,
    vakalatnamaFiled: true,
    interimStayOrderSecured: true,
    dailyOrderSheetsDownloaded: true,
    counterAffidavitVetted: true,
    rejoinderFiled: true,
    counselBriefingConferenceCompleted: true,
    contingentLiabilityFootnoteRecorded: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_CASES[0]) => {
    setSelectedCase(item);
    setCaseId(item.id);
    setCaseNumber(item.caseNo);
    setParties(item.parties);
    setForum(item.forum);
    setCaseType(item.type);
    setDirection(item.direction);
    setNextHearing(item.nextHearing);
    setStage(item.stage);
    setStatus(item.status);
    setPriority(item.priority);
    toast.info("Loaded Case: " + item.caseNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Litigation Tracking",
      caseId,
      companyName,
      direction,
      caseType,
      stage,
      parties,
      caseNumber,
      forum,
      jurisdiction,
      filingDate,
      nextHearing,
      hearingPurpose,
      priority,
      status,
      financialExposure,
      riskLevel,
      leadCounsel,
      internalOwner,
      disputeSummary,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Litigation record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save litigation case record");
  };

  const filteredCases = SAMPLE_CASES.filter(
    (c) =>
      c.parties.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.caseNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.forum.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Litigation Tracking"
      description="Track court cases, High Court writ petitions, tribunal proceedings at APTEL/NCLT, arbitration, hearing dates, and financial exposure for Magnertia Private Limited."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 pb-12">
        {/* Top Header Card */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Central Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Litigation & Court Proceedings
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {status}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; Litigation Tracking
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm hover:bg-muted transition"
            >
              <Copy className="h-3.5 w-3.5 text-primary" />
              Copy Litigation Record
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Save Case
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Active Court Cases</span>
              <Gavel className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">3 Matters</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">High Court, APTEL & Arbitration</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Upcoming Hearing</span>
              <Calendar className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">26 Nov 2026</div>
            <div className="mt-1 text-xs text-muted-foreground">Madras High Court (W.P. 24891)</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Total Financial Exposure</span>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Zero Net Risk</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Interim Stay Safeguarding Cash Flow</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Interim Protection</span>
              <ShieldCheck className="h-4 w-4 text-purple-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Injunction Active</div>
            <div className="mt-1 text-xs text-muted-foreground">Discom Restrained from Coercive Steps</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Case Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Case Identification, Parties & Court Forum
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{caseId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Case Direction</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Case Filed by Company">Case Filed by Company (Petitioner/Claimant)</option>
                  <option value="Case Against Company">Case Against Company (Respondent/Defendant)</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Case Type</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={caseType}
                  onChange={(e) => setCaseType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Writ Petition (Civil)">Writ Petition (Civil)</option>
                  <option value="Commercial Arbitration">Commercial Arbitration</option>
                  <option value="Statutory Appeal">Statutory Appeal</option>
                  <option value="NCLT Company Petition">NCLT Company Petition</option>
                  <option value="Civil Suit">Civil Suit</option>
                  <option value="Taxation Appeal">Taxation Appeal</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Court / Tribunal Forum</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={forum}
                  onChange={(e) => setForum(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Case / Diary Number</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={caseNumber}
                  onChange={(e) => setCaseNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Case Title / Parties</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={parties}
                  onChange={(e) => setParties(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-foreground"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Current Case Stage</label>
                  <MAICWBadge code="W" />
                </div>
                <input
                  type="text"
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Case Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Active / Stay In Force">Active / Stay In Force</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Admitted">Admitted</option>
                  <option value="Hearing Scheduled">Hearing Scheduled</option>
                  <option value="Judgment Reserved">Judgment Reserved</option>
                  <option value="Disposed / Favorable Order">Disposed / Favorable Order</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Next Hearing Date</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="date"
                  value={nextHearing}
                  onChange={(e) => setNextHearing(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-rose-600 font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Priority / Criticality</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="High">High (Immediate Board Impact)</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Financial Exposure (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={financialExposure}
                  onChange={(e) => setFinancialExposure(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Filing Date</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={filingDate}
                  onChange={(e) => setFilingDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Dispute Summary & Legal Counsel */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Dispute Facts, Interim Injunction & Legal Counsel
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Factual Dispute Summary & Relief Claimed
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={disputeSummary}
                  onChange={(e) => setDisputeSummary(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Lead External Counsel / Law Firm</label>
                  <input
                    type="text"
                    value={leadCounsel}
                    onChange={(e) => setLeadCounsel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Legal Owner</label>
                  <input
                    type="text"
                    value={internalOwner}
                    onChange={(e) => setInternalOwner(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Court Filings & Evidentiary Due Diligence Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "certifiedPetitionArchived", label: "Certified Copy of Plaint / Petition Archived" },
                { key: "vakalatnamaFiled", label: "Advocate Vakalatnama & Memo of Appearance" },
                { key: "interimStayOrderSecured", label: "Certified Copy of Interim Stay Order" },
                { key: "dailyOrderSheetsDownloaded", label: "Daily Court Proceedings & Orders Downloaded" },
                { key: "counterAffidavitVetted", label: "Respondent Counter Affidavit Analyzed" },
                { key: "rejoinderFiled", label: "Rejoinder Affidavit Filed within Registry Time" },
                { key: "counselBriefingConferenceCompleted", label: "Pre-Hearing Senior Counsel Briefing Done" },
                { key: "contingentLiabilityFootnoteRecorded", label: "Financial Notes to Accounts Audited" },
              ].map(({ key, label }) => (
                <label
                  key={key}
                  onClick={() => toggleCheck(key as keyof typeof checklist)}
                  className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                >
                  <input
                    type="checkbox"
                    checked={checklist[key as keyof typeof checklist]}
                    onChange={() => {}}
                    className="h-3.5 w-3.5 rounded text-primary"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Litigation Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Litigation & Court Proceedings Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized registry of High Court writ petitions, commercial arbitration, and regulatory appeals
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search court cases..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-1.5 text-xs font-medium"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-muted-foreground border-b border-border font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Case ID</th>
                  <th className="py-2.5 px-3">Case No. & Parties</th>
                  <th className="py-2.5 px-3">Forum / Court</th>
                  <th className="py-2.5 px-3">Next Hearing</th>
                  <th className="py-2.5 px-3">Stage</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredCases.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedCase.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.caseNo}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.parties}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.forum}</td>
                    <td className="py-2.5 px-3 font-mono text-rose-600 font-bold">{item.nextHearing}</td>
                    <td className="py-2.5 px-3 font-medium">{item.stage}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recommended ERP Integrations Grid */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-3 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Litigation Connected ERP Modules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Legal Notices", desc: "Pre-Litigation Escalations" },
              { module: "Finance & Accounts", desc: "Contingent Liability Disclosures" },
              { module: "Tenders & GeM", desc: "Contract Arbitrations" },
              { module: "Power & Grid", desc: "TNERC/APTEL Tariff Disputes" },
              { module: "Board Governance", desc: "Statutory Audit Briefings" },
              { module: "Document Vault", desc: "Signed Court Affidavits" },
              { module: "RTI Management", desc: "Judicial Precedent Proofs" },
            ].map(({ module, desc }) => (
              <div key={module} className="rounded-lg border border-border bg-background p-2.5">
                <div className="text-primary font-bold">{module}</div>
                <div className="text-muted-foreground text-[10px] mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

