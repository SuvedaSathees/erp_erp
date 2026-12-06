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

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/ministries")({
  head: () => ({
    meta: [
      { title: "State Ministries Directory · Magnertia ERP" },
      {
        name: "description",
        content:
          "Centralized directory of state government ministries and departments relevant to Magnertia Private Limited: portfolio mapping, official contact records, policy tracking, representations, and follow-ups.",
      },
    ],
  }),
  component: MinistriesPage,
});

const PORTFOLIO_TAGS = [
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
  "Official ministry / department directory reference",
  "Official website and source record",
  "Government order / policy notification",
  "Scheme guidelines / eligibility criteria",
  "Previous correspondence",
  "Meeting minutes / discussion record",
  "Representation / proposal draft",
  "Acknowledgement / official response",
];

const VALIDATION_ITEMS = [
  "Correct state and portfolio identified",
  "Administrative department mapped",
  "Official source URL recorded",
  "Contact details verified",
  "Business relevance documented",
  "Scheme or policy reference checked",
  "Owner and next action assigned",
  "Confidential information reviewed",
  "Engagement approvals obtained where required",
  "Review date and record history documented",
];

function MinistriesPage() {
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [portfolio, setPortfolio] = useState("");
  const [department, setDepartment] = useState("");
  const [businessRelevance, setBusinessRelevance] = useState("");
  const [website, setWebsite] = useState("");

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

  const [evidenceChecked, setEvidenceChecked] = useState<Record<number, boolean>>({});
  const [validationChecked, setValidationChecked] = useState<Record<number, boolean>>({});

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const evidenceCount = Object.values(evidenceChecked).filter(Boolean).length;
  const validationCount = Object.values(validationChecked).filter(Boolean).length;

  const handleCopyData = () => {
    const summary = {
      recordId: "MIN-TN-AUTO",
      company,
      state,
      portfolio,
      department: department || "Not entered",
      businessRelevance,
      contact: contactName || "Not entered",
      source: sourceType,
      verificationStatus,
      scheme: scheme || "Not entered",
      priority,
      status,
      owner: owner || "Not assigned",
      reviewDate: reviewDate || "Not scheduled",
      mappedAreasCount: selectedTags.length,
      evidence: `${evidenceCount}/8`,
      validation: `${validationCount}/10`,
    };
    navigator.clipboard.writeText(JSON.stringify(summary, null, 2));
    toast.success("Ministry Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setDepartment("");
    setWebsite("");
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
    toast.info("Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Ministries"
      description="State Government Affairs · Ministry and portfolio management"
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
              Module Path: <span className="font-semibold text-foreground">Government Affairs → State Government → Ministries</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Ministry Record ID</div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Ministry Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Ministry Identification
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
                  <label className="text-xs font-semibold text-foreground">Ministry / State Portfolio<RequiredMark /></label>
                  <input
                    type="text"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Administrative Department / Wing</label>
                  <input
                    type="text"
                    placeholder="e.g. Guidance Tamil Nadu / SIPCOT"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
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
                  <label className="text-xs font-semibold text-foreground">Official Department / Ministry Website</label>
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

            {/* Section 2: Department & Official Contact Directory */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Department & Official Contact Directory
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Official / Office Contact Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. K. Radhakrishnan, IAS"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Additional Chief Secretary"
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
                    placeholder="contact@industries.tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="+91 44 2567 1234"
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
                  placeholder="Fort St. George, Chennai 600 009"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Source Type<RequiredMark /></label>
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
                  <label className="text-xs font-semibold text-foreground">Verification Status<RequiredMark /></label>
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
            </div>

            {/* Section 3: Business Portfolio Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Business Portfolio Mapping
                </h3>
              </div>
              <p className="text-xs text-muted-foreground">
                Select relevant work areas for this ministry record. Selection is an internal classification, not confirmation of administrative responsibility.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {PORTFOLIO_TAGS.map((tag) => {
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

            {/* Section 4: Schemes, Policies & Engagement */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  Schemes, Policies & Engagement
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Scheme / Policy / Programme</label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu Electric Vehicle Policy 2023-26"
                    value={scheme}
                    onChange={(e) => setScheme(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Government Order / Reference</label>
                  <input
                    type="text"
                    placeholder="e.g. G.O. (Ms) No. 42 / Ind / 2023"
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
                    placeholder="e.g. VP Government Affairs"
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
                  placeholder="State the objective, incentives sought, policy consultations, or strategic collaboration..."
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Engagement Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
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
                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Notes / Next Actions</label>
                  <input
                    type="text"
                    placeholder="Next action points, meeting minutes reference..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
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

            {/* Section 7: Ministry Record Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Ministry Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State / Ministry:</span>
                  <span className="font-semibold text-foreground truncate max-w-[160px]">{state} · {portfolio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department:</span>
                  <span className="font-semibold text-foreground">{department || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Official Contact:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{contactName || "Not entered"}</span>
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
