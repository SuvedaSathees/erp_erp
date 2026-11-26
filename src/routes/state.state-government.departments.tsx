import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Building,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Check,
  ShieldCheck,
  Globe,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/departments")({
  head: () => ({
    meta: [
      { title: "State Government Departments · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of state government administrative departments, parent ministry relationships, contacts, schemes, policies, and engagement follow-ups.",
      },
    ],
  }),
  component: DepartmentsPage,
});

const DEPARTMENT_TAGS = [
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
  "Official department directory / organization chart",
  "Official website and source record",
  "Government order / administrative notification",
  "Department responsibilities / jurisdiction reference",
  "Scheme guidelines / policy documents",
  "Previous correspondence",
  "Meeting minutes / action-taken record",
  "Acknowledgement / official response",
];

const VALIDATION_ITEMS = [
  "Correct state and department identified",
  "Parent ministry / portfolio mapped",
  "Reporting structure checked against official sources",
  "Official source URL recorded",
  "Contact details verified",
  "Business relevance documented",
  "Policy or scheme reference checked",
  "Record owner and next action assigned",
  "Confidential information reviewed",
  "Review date and record history documented",
];

function DepartmentsPage() {
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [parentMinistry, setParentMinistry] = useState("Industries, Investment Promotion and Commerce");
  const [departmentName, setDepartmentName] = useState("");
  const [officeType, setOfficeType] = useState("Administrative Department");
  const [jurisdiction, setJurisdiction] = useState("State-wide");
  const [businessRelevance, setBusinessRelevance] = useState("EV manufacturing and charging infrastructure");
  const [website, setWebsite] = useState("");

  const [parentRecordId, setParentRecordId] = useState("");
  const [reportingOffice, setReportingOffice] = useState("");
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official state government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Policy & Regulations",
    "EV & Charging Infrastructure",
  ]);

  const [scheme, setScheme] = useState("");
  const [reference, setReference] = useState("");
  const [priority, setPriority] = useState<"Low" | "Normal" | "High" | "Urgent">("High");
  const [objective, setObjective] = useState("");
  const [owner, setOwner] = useState("");
  const [reviewDate, setReviewDate] = useState("");
  const [status, setStatus] = useState("Identified — not yet contacted");
  const [notes, setNotes] = useState("");

  const [notesList, setNotesList] = useState<Array<{ id: string; date: string; author: string; text: string }>>([
    {
      id: "1",
      date: "2026-11-06",
      author: "State Affairs Lead",
      text: "Mapped department nodal desk for Tamil Nadu Electric Vehicle Special Incentive Pack 2026.",
    },
  ]);
  const [newNoteText, setNewNoteText] = useState("");

  const [evidenceChecked, setEvidenceChecked] = useState<Record<number, boolean>>({});
  const [validationChecked, setValidationChecked] = useState<Record<number, boolean>>({});

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleAddNote = () => {
    if (!newNoteText.trim()) {
      toast.error("Please enter a note before adding.");
      return;
    }
    const note = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      author: "Regulatory Liaison",
      text: newNoteText.trim(),
    };
    setNotesList([note, ...notesList]);
    setNewNoteText("");
    toast.success("Follow-up note added to active session");
  };

  const handleCopyData = () => {
    const summary = {
      recordId: "DEPT-TN-AUTO",
      company,
      state,
      parentMinistry,
      departmentName: departmentName || "Not entered",
      officeType,
      jurisdiction,
      businessRelevance,
      website: website || "Not entered",
      parentRecordId: parentRecordId || "Not assigned",
      reportingOffice: reportingOffice || "Not entered",
      officialContact: contactName ? `${contactName} (${designation})` : "Not entered",
      contactDetails: { email, telephone, address },
      source: sourceType,
      verification: verificationStatus,
      mappedAreas: selectedTags,
      schemeOrPolicy: scheme || "Not entered",
      referenceNumber: reference || "Not assigned",
      priority,
      status,
      owner: owner || "Not assigned",
      nextFollowUp: reviewDate || "Not scheduled",
      reviewCount: `${Object.values(validationChecked).filter(Boolean).length}/10`,
      evidenceCount: `${Object.values(evidenceChecked).filter(Boolean).length}/8`,
    };
    navigator.clipboard.writeText(JSON.stringify(summary, null, 2));
    toast.success("Department record copied to clipboard!");
  };

  const handleReset = () => {
    setDepartmentName("");
    setOfficeType("Administrative Department");
    setJurisdiction("State-wide");
    setWebsite("");
    setParentRecordId("");
    setReportingOffice("");
    setContactName("");
    setDesignation("");
    setEmail("");
    setTelephone("");
    setAddress("");
    setSelectedTags(["Policy & Regulations", "EV & Charging Infrastructure"]);
    setScheme("");
    setReference("");
    setObjective("");
    setOwner("");
    setReviewDate("");
    setStatus("Identified — not yet contacted");
    setNotes("");
    setEvidenceChecked({});
    setValidationChecked({});
    toast.info("Form reset to default values");
  };

  const evidenceCount = Object.values(evidenceChecked).filter(Boolean).length;
  const validationCount = Object.values(validationChecked).filter(Boolean).length;

  return (
    <AppShell
      breadcrumb="State Government"
      title="Departments"
      description="State Government Affairs · Department and portfolio management"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                State Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Identified
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Internal — Restricted
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path: <span className="font-semibold text-foreground">Government Affairs → State Government → Departments</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Department Record ID</div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Source Verification: Pending Verification</div>
          </div>
        </div>

        {/* Guidance Callout */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-300">
          <p className="font-semibold">Department Register Guidance:</p>
          <p className="mt-1 leading-relaxed">
            Maintain department records, parent portfolio relationships, public office contacts, relevant government programmes, and engagement activities in one structured register.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Col 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Department Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Department Identification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Company / Legal Entity *</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">State / Union Territory *</label>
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
                  <label className="text-xs font-semibold text-foreground">Parent Ministry / State Portfolio *</label>
                  <input
                    type="text"
                    value={parentMinistry}
                    onChange={(e) => setParentMinistry(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Department Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Department of Industries and Commerce"
                    value={departmentName}
                    onChange={(e) => setDepartmentName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Office / Organizational Type *</label>
                  <select
                    value={officeType}
                    onChange={(e) => setOfficeType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Administrative Department</option>
                    <option>Technical Wing</option>
                    <option>Directorate-level Department</option>
                    <option>Special Purpose Department</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Jurisdiction *</label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>State-wide</option>
                    <option>Regional</option>
                    <option>District-level</option>
                    <option>Project-specific</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Business Relevance *</label>
                  <input
                    type="text"
                    value={businessRelevance}
                    onChange={(e) => setBusinessRelevance(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Department Website</label>
                  <input
                    type="url"
                    placeholder="https://industries.tn.gov.in"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Department & Reporting Structure */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Department & Reporting Structure
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Parent Ministry Record ID</label>
                  <input
                    type="text"
                    placeholder="e.g. MIN-TN-001"
                    value={parentRecordId}
                    onChange={(e) => setParentRecordId(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Reporting Office / Secretariat</label>
                  <input
                    type="text"
                    placeholder="e.g. Industries Secretariat, Fort St. George"
                    value={reportingOffice}
                    onChange={(e) => setReportingOffice(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Head of Department / Office Contact</label>
                  <input
                    type="text"
                    placeholder="e.g. Principal Secretary / Commissioner"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Commissioner of Industries"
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
                    placeholder="commissioner.ind@tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="044-28521122"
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
                  placeholder="SIDCO Industrial Estate, Guindy, Chennai - 600032"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Information Source *</label>
                  <select
                    value={sourceType}
                    onChange={(e) => setSourceType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Official state government website</option>
                    <option>Official Gazette Notification</option>
                    <option>State Department Directory</option>
                    <option>Direct Official Communication</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Verification Status *</label>
                  <select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold text-amber-600 dark:text-amber-400"
                  >
                    <option>Pending Verification</option>
                    <option>Verified</option>
                    <option>Outdated</option>
                    <option>Re-verification Required</option>
                  </select>
                </div>
              </div>

              {/* Verification control callout */}
              <div className="rounded-lg border border-border/80 bg-muted/40 p-3 text-xs space-y-1">
                <div className="font-bold text-foreground">Verification control</div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Record source URLs, access dates, publication dates and the verifying employee in the production ERP. A status selection does not independently verify department details or reporting relationships.
                </p>
              </div>
            </div>

            {/* Section 3: Department Responsibilities & Business Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Department Responsibilities & Business Mapping
                </h3>
              </div>
              <p className="text-xs text-muted-foreground">
                Select the topics relevant to the department. These tags are internal classifications and do not establish official jurisdiction.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {DEPARTMENT_TAGS.map((tag) => {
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
                          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 4: Schemes, Policies & Department Engagement */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  Schemes, Policies & Department Engagement
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Scheme / Policy / Programme</label>
                  <input
                    type="text"
                    placeholder="e.g. TN EV Special Capital Subsidy Scheme"
                    value={scheme}
                    onChange={(e) => setScheme(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Government Order / Reference</label>
                  <input
                    type="text"
                    placeholder="e.g. G.O. (Ms) No. 42 Industries Dept"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Engagement Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  >
                    <option value="Low">Low</option>
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Relationship Owner *</label>
                  <input
                    type="text"
                    placeholder="e.g. Head of Regulatory Affairs"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Business Objective / Proposed Engagement</label>
                <textarea
                  rows={2}
                  placeholder="Detail the strategic objective or engagement with the department..."
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Next Review / Follow-up Date</label>
                  <input
                    type="date"
                    value={reviewDate}
                    onChange={(e) => setReviewDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Department Record Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  >
                    <option>Identified — not yet contacted</option>
                    <option>Research in Progress</option>
                    <option>Internal Review</option>
                    <option>Ready for Engagement</option>
                    <option>Contacted</option>
                    <option>Response Pending</option>
                    <option>Action Required</option>
                    <option>Closed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Internal Notes / Next Actions</label>
                <textarea
                  rows={2}
                  placeholder="Key observations, coordination points, or meeting outcomes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              {/* Follow-up History */}
              <div className="pt-3 border-t border-border space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Follow-up History</h4>
                  <span className="text-[11px] text-muted-foreground">{notesList.length} notes</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a dated note to this current session..."
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddNote}
                    className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary/90 transition-colors"
                  >
                    Add Follow-up Note
                  </button>
                </div>
                <div className="space-y-2">
                  {notesList.map((item) => (
                    <div key={item.id} className="rounded-lg border border-border bg-muted/20 p-2.5 text-xs space-y-1">
                      <div className="flex justify-between font-semibold text-foreground">
                        <span>{item.author}</span>
                        <span className="text-muted-foreground font-normal">{item.date}</span>
                      </div>
                      <p className="text-muted-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Checklists & Summary */}
          <div className="space-y-6">
            {/* Section 5: Supporting Evidence Checklist */}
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
                Mark documents already available in the approved repository. This checklist does not upload or verify files.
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

            {/* Section 6: Validation & Internal Review */}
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

            {/* Section 7: Department Record Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Department Record Summary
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
                  <span className="text-muted-foreground">Parent Ministry / Portfolio:</span>
                  <span className="font-semibold text-foreground truncate max-w-[160px]">{parentMinistry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{departmentName || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Office Type / Jurisdiction:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{officeType} / {jurisdiction}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Business Relevance:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{businessRelevance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Official Contact:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{contactName || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Source / Verification:</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400 truncate max-w-[160px]">{sourceType} / {verificationStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Scheme / Policy:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{scheme || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Priority / Status:</span>
                  <span className="font-semibold text-foreground">{priority} / {status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Record Owner:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{owner || "Not assigned"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Next Follow-up:</span>
                  <span className="font-semibold text-foreground">{reviewDate || "Not scheduled"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mapped Areas:</span>
                  <span className="font-bold text-primary">{selectedTags.length}</span>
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
                    onClick={() => toast.success("Preview loaded in modal register view")}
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

              <div className="mt-2 pt-2 border-t border-primary/10 text-[11px] text-muted-foreground leading-snug">
                <strong>Suggested next module:</strong> Government Affairs → State Government → Government Scheme & Grant Intelligence — manage state schemes, eligibility criteria, benefits, funding limits, application windows, official guidelines, required documents, and application progress.
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
