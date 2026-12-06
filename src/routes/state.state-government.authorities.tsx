import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldAlert,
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
export const Route = createFileRoute("/state/state-government/authorities")({
  head: () => ({
    meta: [
      { title: "Government Authorities Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of state government authorities, statutory bodies, regulatory authorities, licensing offices, and administrative agencies.",
      },
    ],
  }),
  component: AuthoritiesPage,
});

const COMPLIANCE_CATEGORIES = [
  "Business Registration",
  "Factory / Industrial Licensing",
  "Electrical Safety",
  "EV Charging Infrastructure",
  "Power / Electricity Connection",
  "Building / Planning Permission",
  "Fire & Life Safety",
  "Environment / Pollution Control",
  "Labour / Employment Compliance",
  "MSME / Startup Schemes",
  "Public Procurement / GeM",
  "Tender / Contract Compliance",
  "Land / Property",
  "Weights & Measures",
  "Product Certification / Testing",
  "Data Protection / Cybersecurity",
  "Research & Development",
  "Other",
];

const EVIDENCE_ITEMS = [
  "Official authority directory / contact source",
  "Applicable Act / rule / government order",
  "Licence / registration application or form",
  "Company incorporation and statutory documents",
  "Technical drawings / specifications / test reports, if applicable",
  "Site / land / utility / safety documents, if applicable",
  "Application acknowledgement / payment receipt",
  "Official approval / inspection report / correspondence",
];

const VALIDATION_ITEMS = [
  "Authority's official identity confirmed",
  "Applicable jurisdiction confirmed",
  "Parent department and mandate checked",
  "Legal basis and requirement applicability reviewed",
  "Official contact details verified",
  "Eligibility and submission process reviewed",
  "Deadline and renewal obligations recorded",
  "Required documents checked",
  "Internal owner and follow-up assigned",
  "Approval status supported by official evidence, where applicable",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in Progress",
  "Eligibility / Applicability Review",
  "Documents in Preparation",
  "Ready for Submission",
  "Submitted",
  "Acknowledged",
  "Clarification Required",
  "Inspection / Assessment",
  "Approved / Granted",
  "Rejected / Returned",
  "Renewal / Follow-up Due",
  "Closed",
];

function AuthoritiesPage() {
  // 1. Authority Identification state
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [authorityType, setAuthorityType] = useState("Regulatory Authority");
  const [authorityName, setAuthorityName] = useState("");
  const [department, setDepartment] = useState("");
  const [parentAuthority, setParentAuthority] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [districtArea, setDistrictArea] = useState("");
  const [mandate, setMandate] = useState("");
  const [applicableAct, setApplicableAct] = useState("");

  // 2. Official Contact & Source Verification
  const [website, setWebsite] = useState("");
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Compliance & Business Relevance
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Electrical Safety",
    "EV Charging Infrastructure",
  ]);
  const [purpose, setPurpose] = useState("");
  const [requirement, setRequirement] = useState("");

  // 4. Application & Follow-up Tracking
  const [reference, setReference] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [deadlineDate, setDeadlineDate] = useState("");
  const [priority, setPriority] = useState<"High" | "Urgent" | "Normal" | "Low">("High");
  const [owner, setOwner] = useState("");
  const [status, setStatus] = useState("Identified");
  const [followupDate, setFollowupDate] = useState("");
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
    toast.success("Follow-up entry added to session");
  };

  const handleCopyData = () => {
    const data = {
      recordId: "Generated when connected",
      company,
      state,
      authorityName: authorityName || "Not entered",
      authorityType,
      jurisdiction,
      department: department || "Not entered",
      parentAuthority: parentAuthority || "Not entered",
      districtArea: districtArea || "Not entered",
      statutoryMandate: mandate || "Not entered",
      legalBasis: applicableAct || "Not entered",
      website: website || "Not entered",
      officialContact: contactName || "Not entered",
      email: email || "No email entered",
      telephone: telephone || "Not entered",
      address: address || "Not entered",
      source: sourceType,
      verificationStatus,
      purpose,
      requirement: requirement || "Not entered",
      fileReference: reference || "Not assigned",
      submissionDate: submissionDate || "Not recorded",
      regulatoryDeadline: deadlineDate || "No deadline entered",
      priority,
      status,
      internalOwner: owner || "Not assigned",
      nextFollowupDate: followupDate || "Not scheduled",
      internalNotes: internalNotes || "Not entered",
      categories: selectedTags,
      categoriesCount: selectedTags.length,
      evidenceChecklist: `${evidenceCount}/8`,
      validationChecklist: `${validationCount}/10`,
      followupHistory: notesList,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Authority Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setState("Tamil Nadu");
    setAuthorityType("Regulatory Authority");
    setAuthorityName("");
    setDepartment("");
    setParentAuthority("");
    setJurisdiction("State");
    setDistrictArea("");
    setMandate("");
    setApplicableAct("");
    setWebsite("");
    setContactName("");
    setDesignation("");
    setEmail("");
    setTelephone("");
    setAddress("");
    setSourceType("Official government website");
    setVerificationStatus("Pending Verification");
    setSelectedTags(["Electrical Safety", "EV Charging Infrastructure"]);
    setPurpose("Licensing / Regulatory Compliance");
    setRequirement("");
    setReference("");
    setSubmissionDate("");
    setDeadlineDate("");
    setPriority("High");
    setOwner("");
    setStatus("Identified");
    setFollowupDate("");
    setInternalNotes("");
    setEvidenceChecked({});
    setValidationChecked({});
    setNotesList([]);
    setNewNoteText("");
    toast.info("Authorities Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Authorities"
      description="Authority directory · Regulatory obligations · Application tracking"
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
                Government Affairs → State Government → Authorities
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Record ID
            </div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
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
            Use this register to identify the authority responsible for a particular permission, regulatory requirement, inspection, approval, scheme, or government transaction. Confirm the actual jurisdiction and legal requirement before filing or making representations.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Authority Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Authority Identification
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
                  <label className="text-xs font-semibold text-foreground">Authority Type<RequiredMark /></label>
                  <input
                    type="text"
                    value={authorityType}
                    onChange={(e) => setAuthorityType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Authority Name<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Electrical Inspectorate / State Pollution Control Board"
                    value={authorityName}
                    onChange={(e) => setAuthorityName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Administrative Department<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Energy Department, Government of Tamil Nadu"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parent Authority / Reporting Body
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Chief Electrical Inspector to Government"
                    value={parentAuthority}
                    onChange={(e) => setParentAuthority(e.target.value)}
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
                  <label className="text-xs font-semibold text-foreground">District / Area</label>
                  <input
                    type="text"
                    placeholder="e.g. State-wide / District-level jurisdiction"
                    value={districtArea}
                    onChange={(e) => setDistrictArea(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Statutory Mandate / Responsibilities
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Inspection of electrical installations, approval of substations & fast chargers, electrical safety licensing..."
                    value={mandate}
                    onChange={(e) => setMandate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Applicable Act / Rule / Government Order
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Central Electricity Authority Regulations, 2023 / Tamil Nadu Electrical Licensing Rules"
                    value={applicableAct}
                    onChange={(e) => setApplicableAct(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Official Contact & Source Verification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Official Contact & Source Verification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Website</label>
                  <input
                    type="url"
                    placeholder="https://tnei.tn.gov.in"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Public Office Contact
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Chief Electrical Inspector"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Chief Electrical Inspector to Government"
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
                    placeholder="e.g. ceig@tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 44 2250 0488"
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
                  placeholder="e.g. Thiru.Vi.Ka Industrial Estate, Guindy, Chennai 600032"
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
                    <option>Official Gazette / Notification</option>
                    <option>Statutory Commission Directory</option>
                    <option>Department Public Information Officer</option>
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
                <span className="font-semibold text-foreground">Source control:</span>
                <p className="text-muted-foreground leading-relaxed">
                  Store the source URL, date checked, document reference, verifier, and verification notes in the approved document repository. Do not treat an unverified contact, website, or legal reference as authoritative.
                </p>
              </div>
            </div>

            {/* Section 3: Compliance & Business Relevance */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Compliance & Business Relevance
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Select all categories applicable to the authority and the company&apos;s intended activity.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {COMPLIANCE_CATEGORIES.map((tag) => {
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
                    Purpose of Engagement<RequiredMark />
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
                    Specific Requirement / Approval<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Electrical Safety Certificate for 60kW DC Fast Charger Installation"
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Application & Follow-up Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Application & Follow-up Tracking
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / File / Reference Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. CEIG/TN/APP/2026/041"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Submission Date
                  </label>
                  <input
                    type="date"
                    value={submissionDate}
                    onChange={(e) => setSubmissionDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Regulatory Deadline / Due Date
                  </label>
                  <input
                    type="date"
                    value={deadlineDate}
                    onChange={(e) => setDeadlineDate(e.target.value)}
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
                    <option>High</option>
                    <option>Urgent</option>
                    <option>Normal</option>
                    <option>Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Owner<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Compliance Lead"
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
                  Internal Notes / Next Actions
                </label>
                <input
                  type="text"
                  placeholder="Enter next compliance actions or inspection requirements..."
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
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type follow-up note and press Add Follow-up Entry..."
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
                    Add Follow-up Entry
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
                Mark items that are available in the company&apos;s approved records. No files are uploaded by this checklist.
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

            {/* Section 7: Record Summary & Actions */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Record Summary & Actions
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {company}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State:</span>
                  <span className="font-semibold text-foreground">{state}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Authority:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {authorityName || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type / Jurisdiction:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {authorityType} / {jurisdiction}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {department || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Legal basis:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {applicableAct || "Not entered"}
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
                  <span className="text-muted-foreground">Requirement:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {requirement || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">File Reference:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {reference || "Not assigned"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deadline / Follow-up:</span>
                  <span className="font-semibold text-foreground truncate max-w-[160px]">
                    {deadlineDate ? deadlineDate : "No deadline entered"} /{" "}
                    {followupDate || "Not scheduled"}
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
                  <span className="text-muted-foreground">Documents / Validation:</span>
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
                  Prototype disclaimer: this form does not independently verify authority details, determine legal applicability, submit applications, store records permanently, or send reminders. Persistent storage, role-based access, document management, notifications, and external portal integrations require authorized ERP services.
                </p>
                <div>
                  <strong>Suggested next module:</strong>{" "}
                  <Link
                    to="/state/state-government/license-permit-management"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    Government Affairs → State Government → License & Permit Management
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
