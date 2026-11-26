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
  AlertTriangle,
  Scale,
  TrendingUp,
  Search,
  FileText,
  DollarSign,
  UserCheck,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/legal-notices")({
  head: () => ({
    meta: [
      { title: "Legal Notices · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, review, assign, respond to and close legal notices sent to or received by Magnertia Private Limited, including regulatory show-cause notices, commercial disputes, and statutory compliance demands.",
      },
    ],
  }),
  component: LegalNoticesPage,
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

const SAMPLE_NOTICES = [
  {
    id: "NOT-2026-0001",
    refNo: "CEA/SAFETY/NOTICE/2026/842",
    subject: "Statutory Inspection Notice on High-Frequency Shielding of Wireless Charging Bench",
    direction: "Notice Received",
    type: "Government / Regulatory Notice",
    sender: "Central Electricity Authority (Chief Electrical Inspectorate)",
    recipient: "Magnertia Private Limited (Namakkal Plant)",
    serviceDate: "2026-10-12",
    deadline: "2026-11-10",
    exposure: "₹0 (Compliance Verification)",
    status: "Reply Dispatched",
    priority: "High",
  },
  {
    id: "NOT-2026-0002",
    refNo: "MAG/LEGAL/DEMAND/2026/19",
    subject: "Legal Notice of Demand for Outstanding Payment on GeM Milestone Delivery",
    direction: "Notice Issued",
    type: "Commercial Dispute / Demand Notice",
    sender: "Magnertia Private Limited (Legal Dept)",
    recipient: "State Smart City Municipal Concessionaire",
    serviceDate: "2026-10-05",
    deadline: "2026-10-25",
    exposure: "₹1.85 Cr Outstanding Receivable",
    status: "Negotiation / Resolved",
    priority: "High",
  },
  {
    id: "NOT-2026-0003",
    refNo: "GST/DRC-01A/2026/9021",
    subject: "Intimation under Section 73(5) on Inverted Duty Structure Input Tax Credit",
    direction: "Notice Received",
    type: "Taxation / Statutory Notice",
    sender: "Central Board of Indirect Taxes and Customs (CBIC / GST Range IV)",
    recipient: "Magnertia Private Limited",
    serviceDate: "2026-09-20",
    deadline: "2026-10-20",
    exposure: "₹14.20 Lakhs",
    status: "Closed / Clarification Accepted",
    priority: "Medium",
  },
];

export function LegalNoticesPage() {
  const [selectedNotice, setSelectedNotice] = useState(SAMPLE_NOTICES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [noticeId, setNoticeId] = useState("NOT-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [direction, setDirection] = useState("Notice Received");
  const [subject, setSubject] = useState(SAMPLE_NOTICES[0].subject);
  const [noticeType, setNoticeType] = useState("Government / Regulatory Notice");
  const [refNumber, setRefNumber] = useState(SAMPLE_NOTICES[0].refNo);
  const [sender, setSender] = useState(SAMPLE_NOTICES[0].sender);
  const [recipient, setRecipient] = useState(SAMPLE_NOTICES[0].recipient);
  const [modeOfService, setModeOfService] = useState("Speed Post & Official Email");
  const [serviceDate, setServiceDate] = useState(SAMPLE_NOTICES[0].serviceDate);
  const [deadline, setDeadline] = useState(SAMPLE_NOTICES[0].deadline);
  const [priority, setPriority] = useState("High");
  const [status, setStatus] = useState("Reply Dispatched");
  const [financialExposure, setFinancialExposure] = useState("0");
  const [assignedCounsel, setAssignedCounsel] = useState("External Counsel: Adv. R. Subramanian (High Court of Madras)");
  const [internalOwner, setInternalOwner] = useState("VP — Legal, Governance & Risk");
  const [allegationsSummary, setAllegationsSummary] = useState(
    "CEA Chief Electrical Inspectorate requested comprehensive electromagnetic field (EMF) human exposure test reports for our 22kW magnetic resonant wireless charger under CEA Safety Regulations Rule 43."
  );
  const [legalStrategy, setLegalStrategy] = useState(
    "Full technical response dispatched enclosing ICNIRP 2020 compliance certificates issued by ARAI and IIT Madras, confirming magnetic flux leakage is 60% below permissible public exposure thresholds."
  );

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    originalNoticeScanned: true,
    proofOfServiceRecorded: true,
    limitationPeriodCalculated: true,
    seniorManagementBriefed: true,
    externalCounselAppointed: true,
    draftReplyVetted: true,
    replyDispatchedProofSaved: true,
    litigationRegisterLinked: false,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_NOTICES[0]) => {
    setSelectedNotice(item);
    setNoticeId(item.id);
    setRefNumber(item.refNo);
    setSubject(item.subject);
    setDirection(item.direction);
    setNoticeType(item.type);
    setSender(item.sender);
    setRecipient(item.recipient);
    setServiceDate(item.serviceDate);
    setDeadline(item.deadline);
    setFinancialExposure(item.exposure);
    setStatus(item.status);
    setPriority(item.priority);
    toast.info("Loaded Notice: " + item.refNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Legal Notices",
      noticeId,
      companyName,
      direction,
      subject,
      noticeType,
      refNumber,
      sender,
      recipient,
      modeOfService,
      serviceDate,
      deadline,
      priority,
      status,
      financialExposure,
      assignedCounsel,
      internalOwner,
      allegationsSummary,
      legalStrategy,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Legal notice record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save legal notice record");
  };

  const filteredNotices = SAMPLE_NOTICES.filter(
    (n) =>
      n.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.refNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Legal Notices"
      description="Register, review, assign, respond to and close legal notices sent to or received by Magnertia Private Limited, including regulatory show-cause notices, commercial disputes, and statutory compliance demands."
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
                Legal Notices Management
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
                Government Affairs &rarr; Central Government &rarr; Legal Notices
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
              Copy Notice Record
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
              <span>Active Notices Register</span>
              <Scale className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">5 Notices</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">3 Received · 2 Issued</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Critical Deadlines &lt; 7 Days</span>
              <Clock className="h-4 w-4 text-rose-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">0 Overdue</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">All Responses On Track</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Commercial Dispute Claims</span>
              <DollarSign className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹1.85 Cr</div>
            <div className="mt-1 text-xs text-muted-foreground">GeM Receivable Recovery Notices</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Resolution Rate</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100% Closed</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">No Escalation to High Court</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Notice Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Legal Notice Identification & Service Details
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{noticeId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Notice Direction</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Notice Received">Notice Received</option>
                  <option value="Notice Issued">Notice Issued</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Notice Type</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={noticeType}
                  onChange={(e) => setNoticeType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Government / Regulatory Notice">Government / Regulatory Notice</option>
                  <option value="Commercial Dispute / Demand Notice">Commercial Dispute / Demand Notice</option>
                  <option value="Taxation / Statutory Notice">Taxation / Statutory Notice</option>
                  <option value="Intellectual Property Infringement">Intellectual Property Infringement</option>
                  <option value="Labour & Employment Notice">Labour & Employment Notice</option>
                  <option value="Environmental SPCB Show Cause">Environmental SPCB Show Cause</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Notice / Reference Number</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={refNumber}
                  onChange={(e) => setRefNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Notice Priority</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Urgent">Urgent (&lt; 7 Days)</option>
                  <option value="High">High (&lt; 15 Days)</option>
                  <option value="Medium">Medium (&lt; 30 Days)</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Notice Subject / Title</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-foreground"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Issued By / From</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Addressed To / Recipient</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Service Date / Date of Receipt</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={serviceDate}
                  onChange={(e) => setServiceDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Statutory Response Deadline</label>
                  <MAICWBadge code="M" />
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
                  <label className="text-xs font-semibold text-foreground">Current Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Notice Received">Notice Received</option>
                  <option value="Under Legal Review">Under Legal Review</option>
                  <option value="Reply Drafted">Reply Drafted</option>
                  <option value="Reply Dispatched">Reply Dispatched</option>
                  <option value="Negotiation / Resolved">Negotiation / Resolved</option>
                  <option value="Closed / Clarification Accepted">Closed / Clarification Accepted</option>
                  <option value="Escalated to Litigation">Escalated to Litigation</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Allegations & Legal Defense */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Allegations / Claims & Defense Strategy
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Summary of Allegations, Demands & Grounds
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={allegationsSummary}
                  onChange={(e) => setAllegationsSummary(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Company Legal Strategy & Factual Defense
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={legalStrategy}
                  onChange={(e) => setLegalStrategy(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Assigned Legal Counsel</label>
                  <input
                    type="text"
                    value={assignedCounsel}
                    onChange={(e) => setAssignedCounsel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Owner / Department</label>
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
                Legal Notice Protocol & Evidentiary Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "originalNoticeScanned", label: "Original Notice Scanned & Stamped" },
                { key: "proofOfServiceRecorded", label: "Postal / Courier Delivery Receipt Verified" },
                { key: "limitationPeriodCalculated", label: "Statutory Limitation Period Calculated" },
                { key: "seniorManagementBriefed", label: "CEO / Board Audit Committee Briefed" },
                { key: "externalCounselAppointed", label: "Vakalatnama / Counsel Engagement Memo" },
                { key: "draftReplyVetted", label: "Factual & Evidentiary Annexures Vetted" },
                { key: "replyDispatchedProofSaved", label: "Speed Post Tracking & Email Proof Saved" },
                { key: "litigationRegisterLinked", label: "Court Case Register Linked (if applicable)" },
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

        {/* Notices Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Centralized Legal Notices Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Central register of regulatory demands, show-cause notices, commercial dispute claims, and compliance closures
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search legal notices..."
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
                  <th className="py-2.5 px-3">Notice ID</th>
                  <th className="py-2.5 px-3">Ref & Subject</th>
                  <th className="py-2.5 px-3">Type / Direction</th>
                  <th className="py-2.5 px-3">Sender / Authority</th>
                  <th className="py-2.5 px-3">Deadline</th>
                  <th className="py-2.5 px-3">Financial Exposure</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredNotices.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedNotice.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.refNo}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.subject}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div>{item.type}</div>
                      <div className="text-[11px] text-muted-foreground">{item.direction}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.sender}</td>
                    <td className="py-2.5 px-3 font-mono text-rose-600 font-semibold">{item.deadline}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-amber-600">{item.exposure}</td>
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
            Legal Notices ERP Cross-Module Workflows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Litigation Tracking", desc: "Escalation to Court Proceeding" },
              { module: "Compliance Monitoring", desc: "Statutory Violation Review" },
              { module: "Contracts & Procurement", desc: "GeM Vendor Contract Disputes" },
              { module: "Tax & Finance", desc: "GST & Direct Tax Notices" },
              { module: "Human Resources", desc: "Labour & Factory Inspector Demands" },
              { module: "Executive Board", desc: "Contingent Liability Disclosures" },
              { module: "Document Vault", desc: "Certified Legal Proofs" },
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

