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
  FileSearch,
  Scale,
  TrendingUp,
  Search,
  FileText,
  AlertCircle,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/rti-management")({
  head: () => ({
    meta: [
      { title: "RTI Management · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register Right to Information (RTI) requests, track official public authority responses, manage statutory 30-day response deadlines, and coordinate first and second appeals for Magnertia Private Limited.",
      },
    ],
  }),
  component: RTIManagementPage,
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

const SAMPLE_RTIS = [
  {
    id: "RTI-2026-0001",
    regNo: "DPOWR/R/E/26/01492",
    subject: "Substation Allocation Criteria & Open Access HT Connectivity for Highway EV Hubs",
    authority: "Central Electricity Authority (CEA)",
    ministry: "Ministry of Power",
    cpio: "Director (Grid Interconnection & RTI CPIO)",
    filingDate: "2026-10-02",
    deadline: "2026-11-01",
    status: "Response Received & Analyzed",
    appealStatus: "No Appeal Required",
    website: "https://rtionline.gov.in",
  },
  {
    id: "RTI-2026-0002",
    regNo: "NHAI/R/2026/09214",
    subject: "Right of Way (RoW) Clearance Timelines & Concession Fees for Charging Stations",
    authority: "National Highways Authority of India (NHAI)",
    ministry: "Ministry of Road Transport and Highways (MoRTH)",
    cpio: "General Manager (Land & Legal / CPIO)",
    filingDate: "2026-10-18",
    deadline: "2026-11-17",
    status: "Under CPIO Processing",
    appealStatus: "Pending Reply",
    website: "https://rtionline.gov.in",
  },
  {
    id: "RTI-2026-0003",
    regNo: "MHI/R/E/26/00341",
    subject: "Disbursement Schedule of PM E-DRIVE Capital Subsidy Tranches for FY 2026-27",
    authority: "Ministry of Heavy Industries (MHI)",
    ministry: "Ministry of Heavy Industries",
    cpio: "Under Secretary (Auto / CPIO)",
    filingDate: "2026-08-10",
    deadline: "2026-09-09",
    status: "First Appeal Filed",
    appealStatus: "First Appeal Hearing Scheduled",
    website: "https://rtionline.gov.in",
  },
];

export function RTIManagementPage() {
  const [selectedRti, setSelectedRti] = useState(SAMPLE_RTIS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [rtiId, setRtiId] = useState("RTI-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [workflowType, setWorkflowType] = useState("RTI Application Filed by Company");
  const [authorityName, setAuthorityName] = useState(SAMPLE_RTIS[0].authority);
  const [ministryDept, setMinistryDept] = useState(SAMPLE_RTIS[0].ministry);
  const [cpioName, setCpioName] = useState(SAMPLE_RTIS[0].cpio);
  const [regNumber, setRegNumber] = useState(SAMPLE_RTIS[0].regNo);
  const [filingMode, setFilingMode] = useState("RTI Online Portal");
  const [filingDate, setFilingDate] = useState(SAMPLE_RTIS[0].filingDate);
  const [deadline, setDeadline] = useState(SAMPLE_RTIS[0].deadline);
  const [currentStatus, setCurrentStatus] = useState("Response Received & Analyzed");
  const [appealStatus, setAppealStatus] = useState("No Appeal Required");
  const [subjectTitle, setSubjectTitle] = useState(SAMPLE_RTIS[0].subject);
  const [questionsSummary, setQuestionsSummary] = useState(
    "1. Certified guidelines for 11kV/22kV dedicated EV substation feeders. 2. Time-bound energization norms under Electricity Rights of Consumers Rules. 3. List of state Discom exemptions on open access cross-subsidy charges."
  );
  const [responseSummary, setResponseSummary] = useState(
    "CPIO provided Gazette Order No. 441 confirming 15-day maximum time limit for EVSE energization and clarifying that no wheeling charges apply for green open access up to 1 MW."
  );
  const [officialUrl, setOfficialUrl] = useState(SAMPLE_RTIS[0].website);
  const [responsibleOwner, setResponsibleOwner] = useState("Legal & Regulatory Affairs Associate");

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    rtiFeeChallanSaved: true,
    applicationAcknowledgmentSaved: true,
    cpioTrackingActive: true,
    officialReplyLogged: true,
    legalAssessmentDone: true,
    appealDeadlineMonitored: true,
    firstAppealDraftPrepared: false,
    cicRegistryCrossChecked: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_RTIS[0]) => {
    setSelectedRti(item);
    setRtiId(item.id);
    setRegNumber(item.regNo);
    setSubjectTitle(item.subject);
    setAuthorityName(item.authority);
    setMinistryDept(item.ministry);
    setCpioName(item.cpio);
    setFilingDate(item.filingDate);
    setDeadline(item.deadline);
    setCurrentStatus(item.status);
    setAppealStatus(item.appealStatus);
    setOfficialUrl(item.website);
    toast.info("Loaded RTI Record: " + item.regNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — RTI Management",
      rtiId,
      companyName,
      workflowType,
      authorityName,
      ministryDept,
      cpioName,
      regNumber,
      filingMode,
      filingDate,
      deadline,
      currentStatus,
      appealStatus,
      subjectTitle,
      questionsSummary,
      responseSummary,
      responsibleOwner,
      checklist,
      officialUrl,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("RTI record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save rTI application record");
  };

  const filteredRtis = SAMPLE_RTIS.filter(
    (r) =>
      r.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.authority.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.regNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="RTI Management"
      description="Register Right to Information (RTI) requests, track official public authority responses, manage statutory 30-day response deadlines, and coordinate first and second appeals for Magnertia Private Limited."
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
                RTI Management
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {currentStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; RTI Management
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
              Copy RTI Record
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
              <span>Total RTIs Filed</span>
              <FileSearch className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">11 Filed</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">CEA, NHAI, MHI & Discoms</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Replies Received</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">9 Answered</div>
            <div className="mt-1 text-xs text-muted-foreground">Certified Public Records Logged</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Statutory Compliance</span>
              <Clock className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">30-Day SLA</div>
            <div className="mt-1 text-xs text-muted-foreground">Sec 7(1) RTI Act 2005 Tracking</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>First Appeals</span>
              <Scale className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">1 In Progress</div>
            <div className="mt-1 text-xs text-amber-600 dark:text-amber-400">First Appellate Authority (FAA)</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: RTI Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                RTI Record & Public Authority Identification
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{rtiId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Workflow Type</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={workflowType}
                  onChange={(e) => setWorkflowType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="RTI Application Filed by Company">RTI Application Filed by Company</option>
                  <option value="Third-Party Notice Received">Third-Party Notice Received (Sec 11)</option>
                  <option value="Internal Research Inquiry">Internal Research Inquiry</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Public Authority Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={authorityName}
                  onChange={(e) => setAuthorityName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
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
                  <label className="text-xs font-semibold text-foreground">CPIO / PIO Designation</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={cpioName}
                  onChange={(e) => setCpioName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">RTI Registration Number</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-foreground"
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

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Statutory 30-Day Deadline</label>
                  <MAICWBadge code="C" />
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-rose-600 font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Current Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={currentStatus}
                  onChange={(e) => setCurrentStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Drafting">Drafting</option>
                  <option value="Application Filed">Application Filed</option>
                  <option value="Under CPIO Processing">Under CPIO Processing</option>
                  <option value="First Appeal Filed">First Appeal Filed</option>
                  <option value="Response Received & Analyzed">Response Received & Analyzed</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Questions & Response Content */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Information Requested & Official CPIO Reply
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Subject / Core Inquiry</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={subjectTitle}
                  onChange={(e) => setSubjectTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Specific RTI Questions / Points Filed (Sec 6(1))
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={questionsSummary}
                  onChange={(e) => setQuestionsSummary(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Official CPIO Reply & Evidence Obtained
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={responseSummary}
                  onChange={(e) => setResponseSummary(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Statutory Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                RTI Statutory Process & Appeal Readiness Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "rtiFeeChallanSaved", label: "₹10 RTI Fee BharatKosh Receipt Saved" },
                { key: "applicationAcknowledgmentSaved", label: "RTI Online PDF Acknowledgment Archived" },
                { key: "cpioTrackingActive", label: "Statutory 30-Day Reminder Triggered" },
                { key: "officialReplyLogged", label: "Signed CPIO Reply Letter Uploaded" },
                { key: "legalAssessmentDone", label: "Legal Assessment of Exemptions (Sec 8/9)" },
                { key: "appealDeadlineMonitored", label: "First Appeal 30-Day Window Monitored" },
                { key: "firstAppealDraftPrepared", label: "First Appeal Memo Formulated (Sec 19(1))" },
                { key: "cicRegistryCrossChecked", label: "Central Information Commission Precedents" },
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

        {/* RTI Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Right to Information (RTI) Applications Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized registry of information requests, CPIO replies, statutory timelines, and appellate proceedings
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search RTI records..."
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
                  <th className="py-2.5 px-3">RTI ID</th>
                  <th className="py-2.5 px-3">Reg No. & Subject</th>
                  <th className="py-2.5 px-3">Authority / Ministry</th>
                  <th className="py-2.5 px-3">Filing Date</th>
                  <th className="py-2.5 px-3">Deadline</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRtis.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedRti.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.regNo}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.subject}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div>{item.authority}</div>
                      <div className="text-[11px] text-muted-foreground">{item.ministry}</div>
                    </td>
                    <td className="py-2.5 px-3 font-mono">{item.filingDate}</td>
                    <td className="py-2.5 px-3 font-mono text-rose-600 font-semibold">{item.deadline}</td>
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
                        RTI Online <ExternalLink className="h-3 w-3" />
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
            RTI Module Connected ERP Workflows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Legal & Compliance", desc: "Statutory Law Citations" },
              { module: "Government Relations", desc: "Public Authority Liaison" },
              { module: "Tenders & GeM", desc: "Competitor Bid Data Research" },
              { module: "Power & Grid", desc: "Discom Energization Norms" },
              { module: "Land & Corridors", desc: "Right-of-Way Approvals" },
              { module: "Document Vault", desc: "Certified CPIO Disclosures" },
              { module: "Appeals & Litigation", desc: "CIC Appellate Tracking" },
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

