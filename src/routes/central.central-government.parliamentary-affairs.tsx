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
  Landmark,
  FileText,
  TrendingUp,
  Search,
  Scale,
  Award,
  Vote,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/parliamentary-affairs")({
  head: () => ({
    meta: [
      { title: "Parliamentary Affairs · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Monitor parliamentary proceedings, questions (Starred/Unstarred), bills, committee reports, ministry responses, and statutory acts relevant to Magnertia Private Limited.",
      },
    ],
  }),
  component: ParliamentaryAffairsPage,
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

const SAMPLE_PARLIAMENT = [
  {
    id: "PAR-2026-0001",
    refNo: "LS-SQ-142",
    title: "Deployment of Wireless EV Charging Corridors along National Expressways",
    type: "Starred Question",
    house: "Lok Sabha",
    ministry: "Ministry of Power / MoRTH",
    member: "Shri Rajesh Kumar, MP",
    date: "2026-08-04",
    status: "Minister Answered in House",
    priority: "High",
    impact: "High (Affirms Central Subsidy for Highway Wireless EV Hubs)",
    website: "https://sansad.in/ls",
  },
  {
    id: "PAR-2026-0002",
    refNo: "BILL-2026/89",
    title: "Electricity (Amendment) Bill 2026 — Open Access for EV Charging Entities",
    type: "Government Bill",
    house: "Rajya Sabha",
    ministry: "Ministry of Power",
    member: "Minister of Power",
    date: "2026-09-12",
    status: "Referred to Standing Committee",
    priority: "High",
    impact: "High (Guarantees Open Access Tariff Without Cross-Subsidy Surcharges)",
    website: "https://sansad.in/rs",
  },
  {
    id: "PAR-2026-0003",
    refNo: "REP-IND-44",
    title: "Standing Committee on Industry — Report on Electric Mobility Ecosystem & MSMEs",
    type: "Committee Report",
    house: "Parliamentary Standing Committee on Industry",
    ministry: "Ministry of Heavy Industries / MSME",
    member: "Standing Committee Chair",
    date: "2026-07-20",
    status: "Tabled in Both Houses",
    priority: "Medium",
    impact: "Medium (Recommends Extending PLI to Component Startups)",
    website: "https://sansad.in",
  },
];

export function ParliamentaryAffairsPage() {
  const [selectedRecord, setSelectedRecord] = useState(SAMPLE_PARLIAMENT[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [recordId, setRecordId] = useState("PAR-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [recordType, setRecordType] = useState("Starred Question");
  const [title, setTitle] = useState(SAMPLE_PARLIAMENT[0].title);
  const [house, setHouse] = useState("Lok Sabha");
  const [session, setSession] = useState("Monsoon Session 2026");
  const [refNumber, setRefNumber] = useState(SAMPLE_PARLIAMENT[0].refNo);
  const [ministryDept, setMinistryDept] = useState(SAMPLE_PARLIAMENT[0].ministry);
  const [memberName, setMemberName] = useState(SAMPLE_PARLIAMENT[0].member);
  const [proceedingDate, setProceedingDate] = useState(SAMPLE_PARLIAMENT[0].date);
  const [category, setCategory] = useState("EV / Clean Mobility & Energy");
  const [status, setStatus] = useState("Minister Answered in House");
  const [priority, setPriority] = useState("High");
  const [officialUrl, setOfficialUrl] = useState(SAMPLE_PARLIAMENT[0].website);
  const [proceedingSummary, setProceedingSummary] = useState(
    "Minister of Power confirmed on the floor of the Lok Sabha that NHAI and CESL have allocated 1,200 km of expressway corridors for dynamic and stationary wireless charging pilot trials under PM E-DRIVE."
  );
  const [businessImpact, setBusinessImpact] = useState(
    "Direct validation of Magnertia's core business model. Provides statutory backing for our upcoming bids for Salem-Coimbatore-Bengaluru green highway charging concessions."
  );

  // Monitoring Checklist
  const [checklist, setChecklist] = useState({
    hansardTranscriptVerified: true,
    officialMinistryReplyArchived: true,
    standingCommitteeSubmissionsTracked: true,
    amendmentClausesMapped: true,
    impactNoteCirculatedToBoard: true,
    policyInterventionRecommended: false,
    statutoryGazetteNotificationTracked: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_PARLIAMENT[0]) => {
    setSelectedRecord(item);
    setRecordId(item.id);
    setTitle(item.title);
    setRecordType(item.type);
    setHouse(item.house);
    setRefNumber(item.refNo);
    setMinistryDept(item.ministry);
    setMemberName(item.member);
    setProceedingDate(item.date);
    setStatus(item.status);
    setPriority(item.priority);
    setOfficialUrl(item.website);
    toast.info("Loaded Parliamentary Record: " + item.refNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Parliamentary Affairs",
      recordId,
      companyName,
      recordType,
      title,
      house,
      session,
      refNumber,
      ministryDept,
      memberName,
      proceedingDate,
      category,
      status,
      priority,
      officialUrl,
      proceedingSummary,
      businessImpact,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Parliamentary record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save parliamentary record");
  };

  const filteredRecords = SAMPLE_PARLIAMENT.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.ministry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.refNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Parliamentary Affairs"
      description="Monitor parliamentary proceedings, questions (Starred/Unstarred), bills, committee reports, ministry responses, and statutory acts relevant to Magnertia Private Limited."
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
                Parliamentary Affairs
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
                Government Affairs &rarr; Central Government &rarr; Parliamentary Affairs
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
              Copy Parliamentary Draft
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Save Record
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Monitored Proceedings</span>
              <Landmark className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">28 Records</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Questions, Bills & Reports</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Official Hansard Replies</span>
              <FileText className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">14 Replies</div>
            <div className="mt-1 text-xs text-muted-foreground">Certified Lok Sabha Records</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Pending Legislative Bills</span>
              <Vote className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">3 Bills</div>
            <div className="mt-1 text-xs text-amber-600 dark:text-amber-400">Electricity Act Amendment Active</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Legislative Alignment</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100% Proactive</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Ahead of Regulatory Mandates</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Record Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Parliamentary Record & Proceeding Identification
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{recordId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Record Type</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={recordType}
                  onChange={(e) => setRecordType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Starred Question">Starred Question (Oral Q&A)</option>
                  <option value="Unstarred Question">Unstarred Question (Written Answer)</option>
                  <option value="Government Bill">Government Bill</option>
                  <option value="Private Member Bill">Private Member Bill</option>
                  <option value="Committee Report">Parliamentary Committee Report</option>
                  <option value="Calling Attention Motion">Calling Attention Motion</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Parliamentary House</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={house}
                  onChange={(e) => setHouse(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Lok Sabha">Lok Sabha</option>
                  <option value="Rajya Sabha">Rajya Sabha</option>
                  <option value="Joint Parliamentary Committee">Joint Parliamentary Committee</option>
                  <option value="Standing Committee on Energy">Standing Committee on Energy</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Session / Period</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={session}
                  onChange={(e) => setSession(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Question / Bill / Report No.</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={refNumber}
                  onChange={(e) => setRefNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Title / Subject</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-foreground"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Ministry / Department</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={ministryDept}
                  onChange={(e) => setMinistryDept(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Member / Sponsor Name</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Proceeding Date</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={proceedingDate}
                  onChange={(e) => setProceedingDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Proceeding Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Identified">Identified</option>
                  <option value="Question Admitted">Question Admitted</option>
                  <option value="Minister Answered in House">Minister Answered in House</option>
                  <option value="Referred to Standing Committee">Referred to Standing Committee</option>
                  <option value="Passed by Lok Sabha">Passed by Lok Sabha</option>
                  <option value="Enacted / Assented">Enacted / Assented</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Sansad Portal URL</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="url"
                  value={officialUrl}
                  onChange={(e) => setOfficialUrl(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Summary & Business Impact */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Proceeding Summary & Strategic Business Impact
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Ministerial Answer & Official Proceeding Summary
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={proceedingSummary}
                  onChange={(e) => setProceedingSummary(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Business Impact on Magnertia's EV Infrastructure
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={businessImpact}
                  onChange={(e) => setBusinessImpact(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Monitoring Checklist */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Parliamentary Intelligence & Monitoring Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Monitored
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "hansardTranscriptVerified", label: "Official Hansard Debate Transcript Verified" },
                { key: "officialMinistryReplyArchived", label: "Official Written Answer PDF Archived" },
                { key: "standingCommitteeSubmissionsTracked", label: "Standing Committee Evidence Recorded" },
                { key: "amendmentClausesMapped", label: "Bill Amendment Clauses Mapped to Operations" },
                { key: "impactNoteCirculatedToBoard", label: "Strategic Executive Brief Circulated" },
                { key: "policyInterventionRecommended", label: "Stakeholder Representation Formulated" },
                { key: "statutoryGazetteNotificationTracked", label: "Subsequent Gazette Notification Linked" },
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

        {/* Parliamentary Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Parliamentary Affairs Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized registry of parliamentary questions, legislative bills, committee reports, and policy developments
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search parliamentary Q&A, bills..."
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
                  <th className="py-2.5 px-3">Record ID</th>
                  <th className="py-2.5 px-3">Ref & Subject</th>
                  <th className="py-2.5 px-3">Type / House</th>
                  <th className="py-2.5 px-3">Ministry</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Sansad Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRecords.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedRecord.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.title}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.refNo} — {item.member}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div>{item.type}</div>
                      <div className="text-[11px] text-muted-foreground">{item.house}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.ministry}</td>
                    <td className="py-2.5 px-3 font-mono">{item.date}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-primary hover:underline"
                      >
                        Sansad <ExternalLink className="h-3 w-3" />
                      </a>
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
            Connected ERP Regulatory Workflows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Policy Monitoring", desc: "Policy Trend Analysis" },
              { module: "Public Consultation", desc: "Draft Law Feedback" },
              { module: "Gazette Notifications", desc: "Enacted Statutory Acts" },
              { module: "Legal & Compliance", desc: "Statutory Law Assessment" },
              { module: "Executive Leadership", desc: "Strategic Policy Dossier" },
              { module: "Government Relations", desc: "Ministerial Engagement" },
              { module: "Investor Relations", desc: "Regulatory Tailwinds" },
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

