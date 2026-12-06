import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Landmark,
  Building,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Plus,
  Trash2,
  Eye,
  ShieldCheck,
  Send,
  User,
  Phone,
  Mail,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/secretariat")({
  head: () => ({
    meta: [
      { title: "Secretariat Management · State Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage interactions with state government secretariats, department coordination, official representations, petitions, meeting requests, file references, follow-ups, and action tracking.",
      },
    ],
  }),
  component: SecretariatPage,
});

const EVIDENCE_ITEMS = [
  "Representation / Petition Draft",
  "Company Profile and Incorporation Details",
  "Relevant Government Order / Notification",
  "Project Proposal / Detailed Project Report",
  "Technical Proposal / Presentation",
  "Cost Estimate / Financial Information",
  "Previous Correspondence",
  "Acknowledgement / Receipt / Minutes",
];

const VALIDATION_ITEMS = [
  "Correct state and Secretariat office identified",
  "Department jurisdiction verified",
  "Subject and requested action clearly stated",
  "Official contact details verified",
  "Representation reviewed internally",
  "Supporting documents checked",
  "Confidential information handled appropriately",
  "Submission method and receipt tracking identified",
  "Follow-up owner and date assigned",
  "Closure outcome documented when complete",
];

function SecretariatPage() {
  // Form State
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [office, setOffice] = useState("");
  const [recordType, setRecordType] = useState("Government Representation");
  const [subject, setSubject] = useState("");
  const [fileNumber, setFileNumber] = useState("");
  const [priority, setPriority] = useState<"Low" | "Normal" | "High" | "Urgent">("Normal");

  const [department, setDepartment] = useState("");
  const [owner, setOwner] = useState("");
  const [officialName, setOfficialName] = useState("");
  const [designation, setDesignation] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");

  const [purpose, setPurpose] = useState("");
  const [actionRequested, setActionRequested] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  const [submissionDate, setSubmissionDate] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [status, setStatus] = useState("Draft — not submitted");

  // Checklists
  const [evidenceChecked, setEvidenceChecked] = useState<Record<number, boolean>>({});
  const [validationChecked, setValidationChecked] = useState<Record<number, boolean>>({});

  // Follow-up Notes
  const [notesList, setNotesList] = useState<Array<{ date: string; text: string }>>([]);
  const [newNoteText, setNewNoteText] = useState("");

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
    toast.success("Follow-up note added to current preview");
  };

  const handleCopyData = () => {
    const summary = {
      recordId: "SEC-TN-AUTO",
      company,
      state,
      office,
      department,
      recordType,
      subject: subject || "Not entered",
      fileNumber: fileNumber || "Not assigned",
      priority,
      status,
      owner: owner || "Not assigned",
      submissionDate: submissionDate || "Not entered",
      followupDate: followupDate || "Not scheduled",
      evidenceCompleted: `${evidenceCount}/8`,
      validationCompleted: `${validationCount}/10`,
    };
    navigator.clipboard.writeText(JSON.stringify(summary, null, 2));
    toast.success("Secretariat Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setSubject("");
    setFileNumber("");
    setDepartment("");
    setOwner("");
    setOfficialName("");
    setDesignation("");
    setContactNumber("");
    setEmail("");
    setPurpose("");
    setActionRequested("");
    setInternalNotes("");
    setSubmissionDate("");
    setFollowupDate("");
    setStatus("Draft — not submitted");
    setPriority("Normal");
    setEvidenceChecked({});
    setValidationChecked({});
    setNotesList([]);
    toast.info("Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Secretariat"
      description="State Government Affairs · Correspondence, representations and follow-ups"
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
                Draft
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Internal — Restricted
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path: <span className="font-semibold text-foreground">Government Affairs → State Government → Secretariat</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Secretariat Record ID</div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
          </div>
        </div>

        {/* Prototype Info Callout */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-300">
          <p className="font-semibold">Prototype Notice & Governance Control:</p>
          <p className="mt-1 leading-relaxed">
            Use this register to record the subject, responsible department, official correspondence, reference numbers, required action, and follow-up history for each Secretariat matter. Secretariat structures, submission procedures, and responsible departments must be verified for the relevant state and matter.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Col 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Record Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Record Identification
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
                    <option value="Gujarat">Gujarat</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Secretariat / Government Office<RequiredMark /></label>
                  <input
                    type="text"
                    value={office}
                    onChange={(e) => setOffice(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Record Type<RequiredMark /></label>
                  <select
                    value={recordType}
                    onChange={(e) => setRecordType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Government Representation</option>
                    <option>Petition</option>
                    <option>Policy Feedback</option>
                    <option>Meeting Request</option>
                    <option>Follow-up</option>
                    <option>Formal Query</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Subject / Matter Title<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Representation on Fast-Charging Infrastructure Grid Tariffs"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Government File / Reference Number</label>
                  <input
                    type="text"
                    placeholder="e.g. SEC/IND/2026/G-1104"
                    value={fileNumber}
                    onChange={(e) => setFileNumber(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Priority</label>
                  <div className="mt-1 flex gap-2">
                    {(["Low", "Normal", "High", "Urgent"] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={cn(
                          "flex-1 rounded-lg border py-1.5 text-xs font-semibold transition-all",
                          priority === p
                            ? "border-primary bg-primary text-white shadow-sm"
                            : "border-input bg-background hover:bg-muted text-foreground",
                        )}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Department & Official Directory */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Department & Official Directory
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Department / Administrative Wing<RequiredMark /></label>
                  <input
                    type="text"
                    placeholder="e.g. Industries, Investment Promotion and Commerce"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Responsible ERP Owner<RequiredMark /></label>
                  <input
                    type="text"
                    placeholder="e.g. Head of Government Affairs"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Thiru. R. Venkatesh, IAS"
                    value={officialName}
                    onChange={(e) => setOfficialName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Principal Secretary to Government"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Contact Number</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 44 2567 0123"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    placeholder="e.g. indsec@tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-muted/50 p-2.5 text-[11px] text-muted-foreground">
                Verify department jurisdiction, officer designation and contact details before external correspondence. Do not assume that an officer has authority to approve a proposal.
              </div>
            </div>

            {/* Section 3: Representation & Government Request */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Representation & Government Request
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Purpose / Background<RequiredMark /></label>
                <textarea
                  rows={3}
                  placeholder="Outline the matter, background context, business case, and official context..."
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Requested Government Action</label>
                <textarea
                  rows={2}
                  placeholder="Specify the exact relief, order, policy clarification, or approval requested..."
                  value={actionRequested}
                  onChange={(e) => setActionRequested(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Internal Notes / Meeting Outcome / Follow-up Notes</label>
                <textarea
                  rows={2}
                  placeholder="Internal observations, strategic context, and sensitive notes..."
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
              </div>
            </div>

            {/* Section 4: Submission & Follow-up Tracker */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  Submission & Follow-up Tracker
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Submission Date</label>
                  <input
                    type="date"
                    value={submissionDate}
                    onChange={(e) => setSubmissionDate(e.target.value)}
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
                <div>
                  <label className="text-xs font-semibold text-foreground">Current Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Draft — not submitted</option>
                    <option>Under Internal Review</option>
                    <option>Ready for Submission</option>
                    <option>Submitted — awaiting acknowledgement</option>
                    <option>Acknowledged by office</option>
                    <option>Under Department Review</option>
                    <option>Action Required</option>
                    <option>Response Received</option>
                    <option>Closed</option>
                  </select>
                </div>
              </div>

              {/* Follow-up History Add Note */}
              <div className="rounded-lg border border-border/80 bg-muted/20 p-3 space-y-2">
                <label className="text-xs font-bold text-foreground">Follow-up History</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a dated note to the local preview..."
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

          {/* Right Column: Checklists & Summary (Col 3) */}
          <div className="space-y-6">
            {/* Section 5: Supporting Documents & Evidence (0 / 8) */}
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
                Tick items already available in the approved repository. This checklist does not upload or verify documents.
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

            {/* Section 7: Secretariat Record Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Secretariat Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State / Office:</span>
                  <span className="font-semibold text-foreground">{state} · {office}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{department || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Record Type:</span>
                  <span className="font-semibold text-foreground">{recordType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subject:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{subject || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reference No:</span>
                  <span className="font-mono text-foreground">{fileNumber || "Not assigned"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Priority / Status:</span>
                  <span className="font-semibold text-foreground">{priority} / {status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Record Owner:</span>
                  <span className="font-semibold text-foreground">{owner || "Not assigned"}</span>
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
