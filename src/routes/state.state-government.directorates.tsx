import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Layers,
  Building,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/directorates")({
  head: () => ({
    meta: [
      { title: "State Directorates Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a structured register of state government directorates, reporting wings, public office contacts, schemes, regulatory matters, representations, and follow-ups.",
      },
    ],
  }),
  component: DirectoratesPage,
});

const TOPIC_TAGS = [
  "Policy & Regulations",
  "Scheme & Grant Intelligence",
  "EV & Charging Infrastructure",
  "MSME & Manufacturing",
  "Startup & Innovation",
  "Energy & Renewable Power",
  "Electronics & Embedded Systems",
  "Industrial Land & Infrastructure",
  "Tender & Procurement",
  "Taxation & Incentives",
];

const EVIDENCE_ITEMS = [
  "Official directorate directory / organization chart",
  "Official website and source record",
  "Government order / administrative notification",
  "Directorate responsibilities / jurisdiction reference",
  "Regional or district office directory",
  "Scheme guidelines / policy documents",
  "Previous correspondence / meeting minutes",
  "Acknowledgement / official response",
];

const VALIDATION_ITEMS = [
  "Correct state and directorate identified",
  "Parent department mapped",
  "Reporting structure checked against official sources",
  "Official source URL recorded",
  "Contact details verified",
  "Jurisdiction and coverage documented",
  "Scheme or policy reference checked",
  "Record owner and next action assigned",
  "Confidential information reviewed",
  "Review date and record history documented",
];

function DirectoratesPage() {
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [directorateName, setDirectorateName] = useState("");
  const [parentDepartment, setParentDepartment] = useState("");
  const [officeType, setOfficeType] = useState("State Directorate");
  const [jurisdiction, setJurisdiction] = useState("State-wide");
  const [businessRelevance, setBusinessRelevance] = useState("");
  const [internalCode, setInternalCode] = useState("");
  const [website, setWebsite] = useState("");

  const [parentRecordId, setParentRecordId] = useState("");
  const [reportingSecretariat, setReportingSecretariat] = useState("");
  const [headName, setHeadName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [coverageNotes, setCoverageNotes] = useState("");
  const [infoSource, setInfoSource] = useState("Official state government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  const [selectedTags, setSelectedTags] = useState<string[]>([
    "EV & Charging Infrastructure",
    "MSME & Manufacturing",
  ]);

  const [scheme, setScheme] = useState("");
  const [reference, setReference] = useState("");
  const [priority, setPriority] = useState<"Low" | "Normal" | "High" | "Urgent">("High");
  const [objective, setObjective] = useState("");
  const [owner, setOwner] = useState("");
  const [reviewDate, setReviewDate] = useState("");
  const [status, setStatus] = useState("Identified — not yet contacted");
  const [notes, setNotes] = useState("");

  const [evidenceChecked, setEvidenceChecked] = useState<Record<number, boolean>>({});
  const [validationChecked, setValidationChecked] = useState<Record<number, boolean>>({});
  const [notesList, setNotesList] = useState<Array<{ date: string; text: string }>>([]);
  const [newNoteText, setNewNoteText] = useState("");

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
    setNotesList([{ date: today, text: newNoteText.trim() }, ...notesList]);
    setNewNoteText("");
    toast.success("Follow-up note added to preview");
  };

  const handleCopyData = () => {
    const summary = {
      recordId: "DIR-TN-AUTO",
      company,
      state,
      directorate: directorateName || "Not entered",
      parentDepartment: parentDepartment || "Not entered",
      officeType,
      jurisdiction,
      businessRelevance,
      head: headName || "Not entered",
      source: infoSource,
      verificationStatus,
      scheme: scheme || "Not entered",
      priority,
      status,
      owner: owner || "Not assigned",
      reviewDate: reviewDate || "Not scheduled",
      mappedAreas: selectedTags.length,
      evidence: `${evidenceCount}/8`,
      validation: `${validationCount}/10`,
    };
    navigator.clipboard.writeText(JSON.stringify(summary, null, 2));
    toast.success("Directorate Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setDirectorateName("");
    setParentDepartment("");
    setInternalCode("");
    setWebsite("");
    setParentRecordId("");
    setReportingSecretariat("");
    setHeadName("");
    setDesignation("");
    setEmail("");
    setTelephone("");
    setAddress("");
    setCoverageNotes("");
    setSelectedTags(["EV & Charging Infrastructure", "MSME & Manufacturing"]);
    setScheme("");
    setReference("");
    setObjective("");
    setOwner("");
    setReviewDate("");
    setStatus("Identified — not yet contacted");
    setNotes("");
    setEvidenceChecked({});
    setValidationChecked({});
    setNotesList([]);
    toast.info("Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Directorates"
      description="State Government Affairs · Directorate coordination and administrative operations"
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
              Module Path: <span className="font-semibold text-foreground">Government Affairs → State Government → Directorates</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Directorate Record ID</div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Directorate Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Directorate Identification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Company / Legal Entity<RequiredMark /></label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">State / Union Territory<RequiredMark /></label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Telangana">Telangana</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Directorate Name<RequiredMark /></label>
                  <input
                    type="text"
                    placeholder="e.g. Directorate of Industries & Commerce"
                    value={directorateName}
                    onChange={(e) => setDirectorateName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Parent Administrative Department<RequiredMark /></label>
                  <input
                    type="text"
                    placeholder="e.g. MSME Department"
                    value={parentDepartment}
                    onChange={(e) => setParentDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Type<RequiredMark /></label>
                  <select
                    value={officeType}
                    onChange={(e) => setOfficeType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>State Directorate</option>
                    <option>Technical Directorate</option>
                    <option>Specialized Wing</option>
                    <option>Statutory Directorate</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Jurisdiction<RequiredMark /></label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>State-wide</option>
                    <option>Regional</option>
                    <option>District-specific</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Code</label>
                  <input
                    type="text"
                    placeholder="e.g. DIR-IND-01"
                    value={internalCode}
                    onChange={(e) => setInternalCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Business Relevance<RequiredMark /></label>
                  <input
                    type="text"
                    value={businessRelevance}
                    onChange={(e) => setBusinessRelevance(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Directorate Website</label>
                  <input
                    type="url"
                    placeholder="https://msme.tn.gov.in"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Reporting Structure & Regional Coverage */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Reporting Structure & Regional Coverage
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Parent Department Record ID</label>
                  <input
                    type="text"
                    placeholder="e.g. DEP-TN-MSME-01"
                    value={parentRecordId}
                    onChange={(e) => setParentRecordId(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Reporting Secretariat / Office</label>
                  <input
                    type="text"
                    placeholder="e.g. Secretariat — MSME Wing"
                    value={reportingSecretariat}
                    onChange={(e) => setReportingSecretariat(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Head of Directorate / Public Office Contact</label>
                  <input
                    type="text"
                    placeholder="e.g. Thiru. M. Selvam, IAS"
                    value={headName}
                    onChange={(e) => setHeadName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Director of Industries & Commerce"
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
                    placeholder="director@indcom.tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="+91 44 2854 2345"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Head Office Address</label>
                <input
                  type="text"
                  placeholder="SIDCO Corporate Building, Guindy, Chennai 600 032"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Regional / District Coverage Notes</label>
                <input
                  type="text"
                  placeholder="38 District Industries Centres (DICs) under administrative control"
                  value={coverageNotes}
                  onChange={(e) => setCoverageNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Information Source<RequiredMark /></label>
                  <select
                    value={infoSource}
                    onChange={(e) => setInfoSource(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Official state government website</option>
                    <option>Government Gazette Notification</option>
                    <option>Department Citizen Charter</option>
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
                    <option>Outdated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: Responsibilities & Business Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Responsibilities & Business Mapping
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {TOPIC_TAGS.map((tag) => {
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

            {/* Section 4: Schemes, Policies & Directorate Engagement */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  Schemes, Policies & Directorate Engagement
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Scheme / Policy / Programme</label>
                  <input
                    type="text"
                    placeholder="e.g. Capital Subsidy for Manufacturing Units"
                    value={scheme}
                    onChange={(e) => setScheme(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Government Order / Reference</label>
                  <input
                    type="text"
                    placeholder="e.g. G.O. (Ms) No. 124 / MSME / 2024"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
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
                  <label className="text-xs font-semibold text-foreground">Internal Relationship Owner<RequiredMark /></label>
                  <input
                    type="text"
                    placeholder="e.g. General Manager - Regulatory"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Next Review / Follow-up Date</label>
                  <input
                    type="date"
                    value={reviewDate}
                    onChange={(e) => setReviewDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Business Objective / Proposed Engagement</label>
                <textarea
                  rows={2}
                  placeholder="Objective and representation details..."
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
              </div>

              {/* Follow-up Notes */}
              <div className="rounded-lg border border-border/80 bg-muted/20 p-3 space-y-2">
                <label className="text-xs font-bold text-foreground">Follow-up History</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a dated note to the current form preview..."
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddNote}
                    className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary/90"
                  >
                    Add Note
                  </button>
                </div>

                {notesList.length > 0 && (
                  <ul className="mt-2 divide-y divide-border text-xs">
                    {notesList.map((n, i) => (
                      <li key={i} className="py-1.5 flex justify-between gap-2">
                        <span className="text-foreground">{n.text}</span>
                        <span className="text-[10px] text-muted-foreground shrink-0 font-mono">{n.date}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Checklists & Summary */}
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

            {/* Section 7: Directorate Record Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Directorate Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State:</span>
                  <span className="font-semibold text-foreground">{state}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Directorate:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{directorateName || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Parent Dept:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{parentDepartment || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Office / Scope:</span>
                  <span className="font-semibold text-foreground">{officeType} / {jurisdiction}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Head / Contact:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{headName || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Verification:</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400">{verificationStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Priority / Status:</span>
                  <span className="font-semibold text-foreground">{priority} / {status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mapped Areas:</span>
                  <span className="font-bold text-primary">{selectedTags.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Review / Evidence:</span>
                  <span className="font-mono text-foreground">{validationCount}/10 · {evidenceCount}/8</span>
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
                    onClick={() => openPageViewer("Preview Record")}
                    className="flex-1 rounded-lg border border-input bg-background py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    Preview Record
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
