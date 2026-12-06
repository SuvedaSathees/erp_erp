import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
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
  Building,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/councils")({
  head: () => ({
    meta: [
      { title: "Government Councils Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of state government councils, statutory councils, advisory bodies, consultation schedules, action items, and representations.",
      },
    ],
  }),
  component: CouncilsPage,
});

const COUNCIL_CATEGORIES = [
  "EV Charging Infrastructure",
  "Energy / Electricity",
  "Industrial Development",
  "MSME / Startups",
  "Manufacturing",
  "Transport / Mobility",
  "Infrastructure / Urban Development",
  "Research & Innovation",
  "Environment / Sustainability",
  "Public Procurement",
  "Skill Development",
  "Investment Promotion",
  "Consumer Affairs",
  "Labour / Employment",
  "Digital Governance",
  "Other",
];

const EVIDENCE_ITEMS = [
  "Official council directory / contact source",
  "Council constitution / enabling order / mandate document",
  "Official meeting notice / consultation invitation",
  "Company profile and authorisation documents, if required",
  "Technical / policy note and supporting evidence",
  "Representation / submission copy",
  "Meeting minutes / correspondence / action log",
  "Final response / recommendation / closure evidence",
];

const VALIDATION_ITEMS = [
  "Official council identity confirmed",
  "Legal status and mandate checked",
  "Administrative relationship documented where applicable",
  "Jurisdiction and subject relevance reviewed",
  "Official contact details verified",
  "Membership / participation eligibility checked, if applicable",
  "Meeting and action deadlines recorded",
  "Supporting documents and company authorisation reviewed",
  "Internal owner and follow-up assigned",
  "Outcomes and commitments supported by records",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in Progress",
  "Mandate / Relevance Review",
  "Stakeholder Mapping",
  "Meeting Requested",
  "Meeting Scheduled",
  "Representation in Preparation",
  "Submitted / Shared",
  "Awaiting Response",
  "Action Required",
  "Follow-up Due",
  "Closed",
];

function CouncilsPage() {
  // 1. Council Identification state
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [councilType, setCouncilType] = useState("Advisory Council");
  const [councilName, setCouncilName] = useState("");
  const [department, setDepartment] = useState("");
  const [parentBody, setParentBody] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [sectorFocus, setSectorFocus] = useState("EV Charging Infrastructure");
  const [mandate, setMandate] = useState("");
  const [enablingAct, setEnablingAct] = useState("");

  // 2. Secretariat & Official Contacts
  const [website, setWebsite] = useState("");
  const [councilHead, setCouncilHead] = useState("");
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Sector Relevance & Engagement
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "EV Charging Infrastructure",
  ]);
  const [purpose, setPurpose] = useState("");
  const [subject, setSubject] = useState("");

  // 4. Meetings & Action Tracking
  const [reference, setReference] = useState("");
  const [meetingDate, setMeetingDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<"Normal" | "High" | "Urgent" | "Low">("Normal");
  const [owner, setOwner] = useState("");
  const [status, setStatus] = useState("Identified");
  const [followupDate, setFollowupDate] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  // Action history list
  const [actionList, setActionList] = useState<
    Array<{ id: string; date: string; author: string; text: string }>
  >([]);
  const [newActionText, setNewActionText] = useState("");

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

  const handleAddAction = () => {
    if (!newActionText.trim()) {
      toast.error("Type a note first.");
      return;
    }
    const today = new Date().toISOString().split("T")[0];
    const newEntry = {
      id: `action-${Date.now()}`,
      date: today,
      author: "Current User",
      text: newActionText.trim(),
    };
    setActionList([newEntry, ...actionList]);
    setNewActionText("");
    toast.success("Action history entry added to session");
  };

  const handleCopyData = () => {
    const data = {
      recordId: "Generated by ERP",
      company,
      state,
      councilName: councilName || "Not entered",
      councilType,
      jurisdiction,
      department: department || "Not entered",
      parentBody: parentBody || "Not entered",
      sectorFocus: sectorFocus || "Not entered",
      legalBasis: enablingAct || "Not entered",
      mandate: mandate || "Not entered",
      website: website || "Not entered",
      chairperson: councilHead || "Not entered",
      officialContact: contactName || "Not entered",
      designation: designation || "Not entered",
      email: email || "No email entered",
      telephone: telephone || "Not entered",
      address: address || "Not entered",
      source: sourceType,
      verificationStatus,
      purpose,
      engagementSubject: subject || "Not entered",
      reference: reference || "Not assigned",
      meetingDate: meetingDate || "Not scheduled",
      dueDate: dueDate || "Not entered",
      priority,
      status,
      internalOwner: owner || "Not assigned",
      nextFollowupDate: followupDate || "Not scheduled",
      internalNotes: internalNotes || "Not entered",
      topics: selectedTags,
      topicsCount: selectedTags.length,
      evidenceChecklist: `${evidenceCount}/8`,
      validationChecklist: `${validationCount}/10`,
      actionHistory: actionList,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Council Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setState("Tamil Nadu");
    setCouncilType("Advisory Council");
    setCouncilName("");
    setDepartment("");
    setParentBody("");
    setJurisdiction("State");
    setSectorFocus("EV Charging Infrastructure");
    setMandate("");
    setEnablingAct("");
    setWebsite("");
    setCouncilHead("");
    setContactName("");
    setDesignation("");
    setEmail("");
    setTelephone("");
    setAddress("");
    setSourceType("Official government website");
    setVerificationStatus("Pending Verification");
    setSelectedTags(["EV Charging Infrastructure"]);
    setPurpose("Industry Consultation");
    setSubject("");
    setReference("");
    setMeetingDate("");
    setDueDate("");
    setPriority("Normal");
    setOwner("");
    setStatus("Identified");
    setFollowupDate("");
    setInternalNotes("");
    setEvidenceChecked({});
    setValidationChecked({});
    setActionList([]);
    setNewActionText("");
    toast.info("Councils Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Councils"
      description="Council directory · Stakeholder engagement · Meetings & action tracking"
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
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                Pending Verification
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Identified
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → State Government → Councils
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Record ID
            </div>
            <div className="font-mono text-xs font-bold text-primary">Generated by ERP</div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Next Follow-up:</span>
              <span className="font-semibold text-foreground">
                {followupDate || "Not scheduled"}
              </span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-200">
          <p>
            Use this form to map councils relevant to government policy, industrial development, infrastructure planning, innovation, and stakeholder consultation. Verify each council&apos;s legal status, current mandate, membership rules, and reporting relationship from official sources.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Council Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Council Identification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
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
                <div>
                  <label className="text-xs font-semibold text-foreground">Council Type<RequiredMark /></label>
                  <input
                    type="text"
                    value={councilType}
                    onChange={(e) => setCouncilType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Council Name<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. State Advisory Council on Electric Mobility / State Planning Council"
                    value={councilName}
                    onChange={(e) => setCouncilName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Administrative Department
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Industries, Investment Promotion & Commerce Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parent / Coordinating Body
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Chief Secretary Office / State Planning Commission"
                    value={parentBody}
                    onChange={(e) => setParentBody(e.target.value)}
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
                    Primary Sector / Focus
                  </label>
                  <input
                    type="text"
                    value={sectorFocus}
                    onChange={(e) => setSectorFocus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Mandate & Functions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Policy advice on statewide EV charging rollout, stakeholder consultations, infrastructure coordination..."
                    value={mandate}
                    onChange={(e) => setMandate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Enabling Act / Government Order / Constitution
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. G.O. Ms. No. 42 / Tamil Nadu Electric Vehicles Policy Advisory Order"
                    value={enablingAct}
                    onChange={(e) => setEnablingAct(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Secretariat & Official Contacts */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Secretariat & Official Contacts
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Website</label>
                  <input
                    type="url"
                    placeholder="https://tn.gov.in/councils"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Chairperson / Council Head
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Hon'ble Minister / Chief Secretary"
                    value={councilHead}
                    onChange={(e) => setCouncilHead(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Secretariat / Public Contact
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Member Secretary / Joint Director"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Member Secretary"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    placeholder="e.g. council.sec@tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 44 2567 1234"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Office Address</label>
                <input
                  type="text"
                  placeholder="e.g. Secretariat, Fort St. George, Chennai 600009"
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
                    <option>Official government website</option>
                    <option>Official Government Gazette</option>
                    <option>Administrative Department Portal</option>
                    <option>Secretariat Directory</option>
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
            </div>

            {/* Section 3: Sector Relevance & Engagement */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Sector Relevance & Engagement
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Select all topics relevant to the council&apos;s mandate and the company&apos;s intended engagement.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {COUNCIL_CATEGORIES.map((tag) => {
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

              <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-border">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Engagement Purpose<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Engagement Subject<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Policy representation on EV tariff rationalisation & charging infrastructure fast-tracking"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Meetings & Action Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Meetings & Action Tracking
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Meeting / Consultation / Submission Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. CNL/TN/CONS/2026/02"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Meeting / Consultation Date
                  </label>
                  <input
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Action / Response Due Date
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-bold"
                  >
                    <option>Normal</option>
                    <option>High</option>
                    <option>Urgent</option>
                    <option>Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Owner<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Policy & Stakeholder Lead"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Next Follow-up Date</label>
                  <input
                    type="date"
                    value={followupDate}
                    onChange={(e) => setFollowupDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Workflow Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                >
                  {WORKFLOW_STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Internal Notes / Action Items
                </label>
                <input
                  type="text"
                  placeholder="Enter notes on consultation agenda, action items or response tracking..."
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              {/* Action History interactive list */}
              <div className="rounded-lg border border-border/80 bg-muted/20 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-foreground">Action History</label>
                  <span className="text-[10px] text-muted-foreground">Session log only</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type action note and press Add Action History..."
                    value={newActionText}
                    onChange={(e) => setNewActionText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddAction()}
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddAction}
                    className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary/90 transition-colors"
                  >
                    Add Action History
                  </button>
                </div>

                {actionList.length > 0 && (
                  <div className="space-y-2 mt-2">
                    {actionList.map((item) => (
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
            {/* Section 5: Supporting Documents Checklist (0 / 8) */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  5. Supporting Documents Checklist
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {evidenceCount} / 8
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Mark documents available in approved company records. This checklist does not upload or attach files.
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

            {/* Section 6: Internal Validation Checklist (0 / 10) */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  6. Internal Validation Checklist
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

            {/* Section 7: Live Record Summary & Actions */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Live Record Summary & Actions
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {company}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Council:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {councilName || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State / Jurisdiction:</span>
                  <span className="font-semibold text-foreground">
                    {state} / {jurisdiction}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type / Department:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {councilType} / {department || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sector / Legal Basis:</span>
                  <span className="font-semibold text-foreground truncate max-w-[160px]">
                    {sectorFocus} / {enablingAct || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Verification:</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400">
                    {verificationStatus}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Purpose:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {purpose}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Engagement Subject:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {subject || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reference:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {reference || "Not assigned"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Meeting / Due Date:</span>
                  <span className="font-semibold text-foreground truncate max-w-[160px]">
                    {meetingDate ? meetingDate : "Not scheduled"} / {dueDate ? dueDate : "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Priority / Status:</span>
                  <span className="font-semibold text-foreground">
                    {priority} / {status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Internal Owner:</span>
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
                  <span className="text-muted-foreground">Document / Validation Progress:</span>
                  <span className="font-mono text-foreground">
                    {evidenceCount}/8 · {validationCount}/10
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
                  Prototype disclaimer: this form does not independently verify council details, establish legal powers, submit representations, or save records permanently. Persistent storage, role-based access, document uploads, notifications, and government portal integrations require authorized ERP services.
                </p>
                <div>
                  <strong>Suggested next module:</strong>{" "}
                  <Link
                    to="/state/state-government/committees"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    Government Affairs → State Government → Government Committees
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  .
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
