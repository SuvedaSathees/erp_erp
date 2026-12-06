import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/boards")({
  head: () => ({
    meta: [
      { title: "Government Boards Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of statutory and government boards, mandates, parent departments, official contacts, schemes, procurement, and follow-up actions.",
      },
    ],
  }),
  component: BoardsPage,
});

const BOARD_CATEGORIES = [
  "Infrastructure Development",
  "EV Charging Infrastructure",
  "Energy / Renewable Energy",
  "Industry & MSME Development",
  "Startup & Innovation Support",
  "Government Schemes & Funding",
  "Grants / Subsidies / Incentives",
  "Public Procurement / Tenders",
  "Technical Standards / Certification",
  "Research & Development",
  "Land / Industrial Estate Coordination",
  "Environmental / Sustainability Initiatives",
  "Public Utilities / Transport",
  "Policy Consultation",
  "Public Grievances / Representations",
  "Compliance / Regulatory Coordination",
];

const EVIDENCE_ITEMS = [
  "Official board directory / contact page",
  "Establishing Act / government order / constitution notification",
  "Official mandate / functions document",
  "Current scheme / grant / tender guidelines, if applicable",
  "Eligibility criteria / application requirements, if applicable",
  "Company project proposal / technical note",
  "Representation / enquiry / meeting request",
  "Previous correspondence / acknowledgement / official response",
];

const VALIDATION_ITEMS = [
  "State and relevant jurisdiction identified",
  "Official board name and type confirmed",
  "Legal constitution and active status checked",
  "Mandate and parent department verified",
  "Official source URL recorded",
  "Public contact details verified",
  "Matter and requested action clearly stated",
  "Scheme / funding eligibility checked where applicable",
  "Supporting documents, owner and follow-up reviewed",
  "Confidentiality, compliance and closure requirements reviewed",
];

const ENGAGEMENT_STATUS_OPTIONS = [
  "Identified — not yet contacted",
  "Research in Progress",
  "Internal Review",
  "Eligibility Assessment",
  "Ready for Engagement",
  "Submitted",
  "Acknowledged",
  "Response Pending",
  "Action Required",
  "Closed",
];

function BoardsPage() {
  // 1. Identification state
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [boardName, setBoardName] = useState("");
  const [boardType, setBoardType] = useState("Statutory Board");
  const [legalStatus, setLegalStatus] = useState("To be verified");
  const [enablingAct, setEnablingAct] = useState("");
  const [code, setCode] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [parentDepartment, setParentDepartment] = useState("");
  const [reportingAuthority, setReportingAuthority] = useState("");
  const [mandate, setMandate] = useState("");
  const [website, setWebsite] = useState("");

  // 2. Contacts state
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official government / board website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Category Tags (default 2 mapped categories)
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Infrastructure Development",
    "EV Charging Infrastructure",
  ]);

  // 4. Government Programme & Engagement Tracking
  const [matter, setMatter] = useState("");
  const [schemeReference, setSchemeReference] = useState("");
  const [reference, setReference] = useState("");
  const [priority, setPriority] = useState<"High" | "Urgent" | "Normal" | "Low">("High");
  const [objective, setObjective] = useState("");
  const [owner, setOwner] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [status, setStatus] = useState("Identified — not yet contacted");
  const [internalNotes, setInternalNotes] = useState("");

  // Follow-up notes list
  const [notesList, setNotesList] = useState<
    Array<{ id: string; date: string; author: string; text: string }>
  >([]);
  const [newNoteText, setNewNoteText] = useState("");

  // 5 & 6 Checklists
  const [evidenceChecked, setEvidenceChecked] = useState<Record<number, boolean>>({});
  const [validationChecked, setValidationChecked] = useState<Record<number, boolean>>({});

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const evidenceCount = Object.values(evidenceChecked).filter(Boolean).length;
  const validationCount = Object.values(validationChecked).filter(Boolean).length;

  const handleAddNote = () => {
    if (!newNoteText.trim()) {
      toast.error("Type a note first.");
      return;
    }
    const today = new Date().toISOString().split("T")[0];
    const newEntry = {
      id: `note-${Date.now()}`,
      date: today,
      author: "Current User",
      text: newNoteText.trim(),
    };
    setNotesList([newEntry, ...notesList]);
    setNewNoteText("");
    toast.success("Follow-up note added to session");
  };

  const handleCopyData = () => {
    const data = {
      recordId: "Generated when connected",
      company,
      state,
      jurisdiction: jurisdiction || "To be verified",
      boardName: boardName || "Not entered",
      boardType,
      legalStatus: legalStatus || "To be verified",
      establishingAct: enablingAct || "Not entered",
      code: code || "Not entered",
      parentDepartment: parentDepartment || "Not entered",
      reportingAuthority: reportingAuthority || "Not entered",
      mandate: mandate || "Not entered",
      website: website || "Not entered",
      officialContact: contactName || "Not entered",
      email: email || "No email entered",
      telephone: telephone || "Not entered",
      address: address || "Not entered",
      source: sourceType,
      verificationStatus,
      matter,
      schemeReference: schemeReference || "Not entered",
      governmentReference: reference || "Not entered",
      priority,
      status: status.startsWith("Identified") ? "Identified" : status,
      recordOwner: owner || "Not assigned",
      nextFollowupDate: followupDate || "Not scheduled",
      objective: objective || "Not entered",
      internalNotes: internalNotes || "Not entered",
      mappedCategories: selectedTags,
      mappedCategoriesCount: selectedTags.length,
      evidenceChecklist: `${evidenceCount}/8`,
      validationChecklist: `${validationCount}/10`,
      followupHistory: notesList,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Board Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setState("Tamil Nadu");
    setBoardName("");
    setBoardType("Statutory Board");
    setLegalStatus("To be verified");
    setEnablingAct("");
    setCode("");
    setJurisdiction("To be verified");
    setParentDepartment("");
    setReportingAuthority("");
    setMandate("");
    setWebsite("");
    setContactName("");
    setDesignation("");
    setEmail("");
    setTelephone("");
    setAddress("");
    setSourceType("Official government / board website");
    setVerificationStatus("Pending Verification");
    setSelectedTags(["Infrastructure Development", "EV Charging Infrastructure"]);
    setMatter("Government board engagement and infrastructure coordination");
    setSchemeReference("");
    setReference("");
    setPriority("High");
    setObjective("");
    setOwner("");
    setFollowupDate("");
    setStatus("Identified — not yet contacted");
    setInternalNotes("");
    setEvidenceChecked({});
    setValidationChecked({});
    setNotesList([]);
    setNewNoteText("");
    toast.info("Boards Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Boards"
      description="Statutory bodies · Public-sector coordination · Scheme intelligence"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                State Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Identified
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Internal — Restricted
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → State Government → Boards
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Board Record ID
            </div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Source Verification:</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">
                {verificationStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-200">
          <p>
            Register officially constituted boards, document their verified mandates and reporting structures, and track relevant government programmes, funding enquiries, public-sector opportunities, and infrastructure-related engagement.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Board Identification & Legal Constitution */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Board Identification & Legal Constitution
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Company / Legal Entity<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    State / Union Territory<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Official Board Name<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu Electricity Board (TNEB) / Tamil Nadu Pollution Control Board"
                    value={boardName}
                    onChange={(e) => setBoardName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Board Type<RequiredMark /></label>
                  <input
                    type="text"
                    value={boardType}
                    onChange={(e) => setBoardType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Legal / Establishment Status
                  </label>
                  <input
                    type="text"
                    value={legalStatus}
                    onChange={(e) => setLegalStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Jurisdiction<RequiredMark /></label>
                  <input
                    type="text"
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official / Internal Board Code
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. BRD-TN-TNEB-01"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Establishing Act / Government Order / Notification
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Electricity (Supply) Act / Relevant State Notification"
                    value={enablingAct}
                    onChange={(e) => setEnablingAct(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parent / Administrative Department<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Energy Department, Government of Tamil Nadu"
                    value={parentDepartment}
                    onChange={(e) => setParentDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Reporting / Supervisory Authority
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Ministry / Chief Secretary / Additional Chief Secretary"
                    value={reportingAuthority}
                    onChange={(e) => setReportingAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Website / Directory URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://tangedco.org"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Board Mandate / Primary Functions
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Power distribution, grid augmentation, electrical infrastructure sanctioning, EV tariff regulation..."
                  value={mandate}
                  onChange={(e) => setMandate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
              </div>
            </div>

            {/* Section 2: Board Office & Official Contacts */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Board Office & Official Contacts
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Chairperson / Office Head / Public Contact
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Chairman & Managing Director"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Chairman, IAS / Member Technical"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    placeholder="e.g. cmd@tnebnet.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 44 2852 0131"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Registered / Administrative Office Address
                </label>
                <input
                  type="text"
                  placeholder="e.g. NPKRR Maaligai, 144, Anna Salai, Chennai 600002"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Information Source<RequiredMark /></label>
                  <select
                    value={sourceType}
                    onChange={(e) => setSourceType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Official government / board website</option>
                    <option>State Administrative Department Portal</option>
                    <option>Tamil Nadu Government Gazette</option>
                    <option>Public Enterprises / Statutory Bodies Register</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Verification Status<RequiredMark /></label>
                  <select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold text-amber-600 dark:text-amber-400"
                  >
                    <option>Pending Verification</option>
                    <option>Verified</option>
                    <option>Outdated / Under Review</option>
                  </select>
                </div>
              </div>

              <div className="rounded-lg border border-border/70 bg-muted/30 p-3 text-xs space-y-1">
                <span className="font-semibold text-foreground">Verification control:</span>
                <p className="text-muted-foreground leading-relaxed">
                  Record the source URL, access date, publication date, verifier and verification history. Verify the board&apos;s legal constitution, current mandate, parent department and active status. Confirm eligibility rules and competent authority before pursuing a scheme, grant, procurement opportunity or approval.
                </p>
              </div>
            </div>

            {/* Section 3: Board Mandate & Business Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Board Mandate & Business Mapping
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Select the internal categories relevant to Magnertia. These tags do not confirm board authority, funding eligibility, or an available programme.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {BOARD_CATEGORIES.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all",
                        isSelected
                          ? "border-primary bg-primary/10 text-primary shadow-sm"
                          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 4: Government Programme & Engagement Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Government Programme & Engagement Tracking
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Matter / Project / Programme<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={matter}
                    onChange={(e) => setMatter(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Scheme / Grant / Tender Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TN-EV-SUBSIDY-2026 / TENDER-GRID-04"
                    value={schemeReference}
                    onChange={(e) => setSchemeReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Government File / Reference Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. BRD/TNEB/2026/PROG-12"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Engagement Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-bold"
                  >
                    <option>High</option>
                    <option>Urgent</option>
                    <option>Normal</option>
                    <option>Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Relationship Owner<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Energy Affairs Manager"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Next Follow-up Date</label>
                  <input
                    type="date"
                    value={followupDate}
                    onChange={(e) => setFollowupDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Engagement Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  >
                    {ENGAGEMENT_STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Objective / Requested Action<RequiredMark />
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. HT electrical connection tariff sanctioning for public EV charging hub / subsidy scheme enrollment..."
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Internal Notes / Next Actions
                </label>
                <input
                  type="text"
                  placeholder="Enter immediate action notes..."
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              {/* Follow-up Notes interactive list */}
              <div className="rounded-lg border border-border/80 bg-muted/20 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-foreground">Follow-up History</label>
                  <span className="text-[10px] text-muted-foreground">Session log only</span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Add a note to this current form session. Persistent history and automated reminders require ERP integration.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type follow-up note and press Add Follow-up Note..."
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddNote}
                    className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary/90 transition-colors"
                  >
                    Add Follow-up Note
                  </button>
                </div>

                {notesList.length > 0 && (
                  <div className="space-y-2 mt-2">
                    {notesList.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-lg border border-border bg-card p-2.5 text-xs space-y-1"
                      >
                        <div className="flex justify-between font-semibold text-foreground">
                          <span>{item.author}</span>
                          <span className="text-muted-foreground font-normal">{item.date}</span>
                        </div>
                        <p className="text-muted-foreground">{item.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Checklists & Summary (Column 3) */}
          <div className="space-y-6">
            {/* Section 5: Supporting Evidence (0 / 8) */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  5. Supporting Evidence
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {evidenceCount} / 8
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Mark documents available in the approved repository. This checklist does not upload or verify files.
              </p>
              <div className="space-y-2 pt-1">
                {EVIDENCE_ITEMS.map((item, idx) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={!!evidenceChecked[idx]}
                      onChange={(e) =>
                        setEvidenceChecked({ ...evidenceChecked, [idx]: e.target.checked })
                      }
                      className="mt-0.5 rounded border-border"
                    />
                    <span className="text-xs text-foreground leading-snug">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 6: Validation & Internal Review (0 / 10) */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  6. Validation Checklist
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {validationCount} / 10
                </span>
              </div>
              <div className="space-y-2 pt-1">
                {VALIDATION_ITEMS.map((item, idx) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={!!validationChecked[idx]}
                      onChange={(e) =>
                        setValidationChecked({ ...validationChecked, [idx]: e.target.checked })
                      }
                      className="mt-0.5 rounded border-border"
                    />
                    <span className="text-xs text-foreground leading-snug">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 7: Board Record Summary */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Board Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {company}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State / Jurisdiction:</span>
                  <span className="font-semibold text-foreground truncate max-w-[170px]">
                    {state} / {jurisdiction || "To be verified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Board Name:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {boardName || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Board Type / Legal Status:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {boardType} / {legalStatus}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Parent Department:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {parentDepartment || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reporting Authority:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {reportingAuthority || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Official Contact:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {contactName || "Not entered"} · {email || "No email entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Verification:</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400">
                    {verificationStatus}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Matter / Programme:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {matter}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Scheme / Grant / Tender:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {schemeReference || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Priority / Status:</span>
                  <span className="font-semibold text-foreground">
                    {priority} / {status.startsWith("Identified") ? "Identified" : status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Record Owner:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {owner || "Not assigned"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Next Follow-up:</span>
                  <span className="font-semibold text-foreground">
                    {followupDate || "Not scheduled"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mapped Categories:</span>
                  <span className="font-bold text-primary">{selectedTags.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Review / Evidence:</span>
                  <span className="font-mono text-foreground">
                    {validationCount}/10 · {evidenceCount}/8
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-primary/20 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleCopyData}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-xs font-bold text-white shadow-sm hover:bg-primary/90 transition-colors"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Record Data
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openPageViewer("Preview Record")
                    }
                    className="flex-1 rounded-lg border border-input bg-background py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    Preview Record
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset Form
                  </button>
                </div>
              </div>

              {/* Prototype notice & suggested next module */}
              <div className="mt-2 pt-2 border-t border-primary/10 text-[11px] text-muted-foreground leading-snug space-y-2">
                <p className="italic">
                  Prototype only: entries and follow-up notes remain in this form session. Copy Record Data exports a structured snapshot. Persistent storage, official directory synchronization, access controls, reminders, and external government communications require authorized ERP integrations.
                </p>
                <div>
                  <strong>Suggested next module:</strong>{" "}
                  <Link
                    to="/state/state-government/corporations"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    Government Affairs → State Government → State Government Corporations
                    <ArrowRight className="h-3 w-3" />
                  </Link>{" "}
                  — register government-owned corporations, parent departments, sector mandates, public procurement opportunities, and potential infrastructure partnerships.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
