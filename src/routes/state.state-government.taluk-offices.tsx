import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  MapPin,
  Building,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Check,
  Phone,
  Mail,
  ShieldCheck,
  ExternalLink,
  Globe,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/taluk-offices")({
  head: () => ({
    meta: [
      { title: "Taluk Offices Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of taluk-level government offices, parent departments, jurisdiction, official contacts, and local land/site coordination follow-ups.",
      },
    ],
  }),
  component: TalukOfficesPage,
});

const TALUK_CATEGORIES = [
  "Taluk Administration",
  "Revenue Administration",
  "Land & Site Coordination",
  "Land Records / Survey Enquiry",
  "EV Charging Station Site",
  "Local Permissions & NOCs",
  "Property / Ownership Verification",
  "Public Grievances / Representations",
  "Infrastructure Coordination",
  "Government Schemes",
  "Industry / MSME Coordination",
  "Compliance / Inspection Coordination",
];

const EVIDENCE_ITEMS = [
  "Official taluk office directory / contact page",
  "Official district / revenue department source",
  "Document confirming jurisdiction or office responsibility",
  "Land / site details or project technical note",
  "Relevant scheme guidelines / government notification",
  "Enquiry / representation / meeting request",
  "Previous correspondence / meeting minutes",
  "Acknowledgement / official response / action-taken note",
];

const VALIDATION_ITEMS = [
  "State, district and taluk identified",
  "Official office name and type confirmed",
  "Parent department and reporting office verified",
  "Jurisdiction and responsible authority checked",
  "Official source URL recorded",
  "Public contact details verified",
  "Matter and requested action clearly stated",
  "Supporting documents reviewed",
  "Record owner and follow-up assigned",
  "Confidentiality and closure requirements reviewed",
];

function TalukOfficesPage() {
  // Section 1: Taluk Office Identification
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [taluk, setTaluk] = useState("");
  const [officeName, setOfficeName] = useState("");
  const [officeType, setOfficeType] = useState("Taluk Office");
  const [jurisdiction, setJurisdiction] = useState("Taluk");
  const [parentDepartment, setParentDepartment] = useState("Revenue Department");
  const [parentDistrictOffice, setParentDistrictOffice] = useState("");
  const [businessRelevance, setBusinessRelevance] = useState("EV charging infrastructure");
  const [internalCode, setInternalCode] = useState("");
  const [website, setWebsite] = useState("");

  // Section 2: Office Address & Official Contacts
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("Tahsildar & Taluk Executive Magistrate");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official district government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // Section 3: Taluk Responsibilities & Business Mapping
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Land & Site Coordination",
    "Local Permissions & NOCs",
  ]);

  // Section 4: Local Matter & Follow-up Tracking
  const [matter, setMatter] = useState("Local project and site coordination");
  const [reference, setReference] = useState("");
  const [priority, setPriority] = useState<"Low" | "Normal" | "High" | "Urgent">("High");
  const [objective, setObjective] = useState("");
  const [owner, setOwner] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [status, setStatus] = useState("Identified — not yet contacted");
  const [notes, setNotes] = useState("");

  // Section 5 & 6 Checklists
  const [evidenceChecked, setEvidenceChecked] = useState<Record<number, boolean>>({});
  const [validationChecked, setValidationChecked] = useState<Record<number, boolean>>({});

  // Follow-up Notes
  const [notesList, setNotesList] = useState<Array<{ id: string; date: string; author: string; text: string }>>([
    {
      id: "1",
      date: "2026-11-06",
      author: "Land Affairs Coordinator",
      text: "Conducted preliminary revenue field boundary inspection with Taluk Revenue Inspector.",
    },
  ]);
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
      toast.error("Please enter a note before adding.");
      return;
    }
    const today = new Date().toISOString().split("T")[0];
    const newNote = {
      id: Date.now().toString(),
      date: today,
      author: "Taluk Liaison Officer",
      text: newNoteText.trim(),
    };
    setNotesList([newNote, ...notesList]);
    setNewNoteText("");
    toast.success("Follow-up note added to active session preview");
  };

  const handleCopyData = () => {
    const summary = {
      recordId: "TLK-TN-AUTO",
      company,
      state,
      district,
      taluk: taluk || "Not entered",
      officeName: officeName || "Not entered",
      officeType,
      jurisdiction,
      parentDepartment,
      reportingOffice: parentDistrictOffice || "Not entered",
      officialContact: `${contactName || "Not entered"} · ${email ? email : "No email entered"}`,
      verificationStatus,
      matter,
      fileReference: reference || "Not assigned",
      priority,
      status,
      owner: owner || "Not assigned",
      nextFollowUp: followupDate || "Not scheduled",
      mappedCategories: selectedTags,
      reviewCompletion: `${validationCount}/10`,
      evidenceCompleted: `${evidenceCount}/8`,
    };
    navigator.clipboard.writeText(JSON.stringify(summary, null, 2));
    toast.success("Taluk Office Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setTaluk("");
    setOfficeName("");
    setDistrict("Namakkal");
    setParentDepartment("Revenue Department");
    setParentDistrictOffice("");
    setInternalCode("");
    setWebsite("");
    setContactName("");
    setDesignation("Tahsildar & Taluk Executive Magistrate");
    setEmail("");
    setTelephone("");
    setAddress("");
    setSelectedTags(["Land & Site Coordination", "Local Permissions & NOCs"]);
    setMatter("Local project and site coordination");
    setReference("");
    setPriority("High");
    setObjective("");
    setOwner("");
    setFollowupDate("");
    setStatus("Identified — not yet contacted");
    setNotes("");
    setEvidenceChecked({});
    setValidationChecked({});
    toast.info("Taluk office form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Taluk Offices"
      description="Sub-district directory · Local jurisdiction · Field coordination"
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
              Module Path: <span className="font-semibold text-foreground">Government Affairs → State Government → Taluk Offices</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Taluk Office Record ID</div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Source Verification: Pending Verification</div>
          </div>
        </div>

        {/* Guidance Callout */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-300">
          <p className="font-semibold">Taluk Office Register Guidance:</p>
          <p className="mt-1 leading-relaxed">
            Register taluk-level offices, map local jurisdiction and parent authorities, and track enquiries relating to land, site readiness, local coordination and government correspondence.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Col 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Taluk Office Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Taluk Office Identification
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

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">District *</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  >
                    <option value="Namakkal">Namakkal</option>
                    <option value="Salem">Salem</option>
                    <option value="Erode">Erode</option>
                    <option value="Coimbatore">Coimbatore</option>
                    <option value="Tiruchirappalli">Tiruchirappalli</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Madurai">Madurai</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Taluk / Sub-district *</label>
                  <input
                    type="text"
                    placeholder="e.g. Namakkal / Rasipuram / Paramathi Velur"
                    value={taluk}
                    onChange={(e) => setTaluk(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Office Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Taluk Office, Namakkal"
                    value={officeName}
                    onChange={(e) => setOfficeName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Type *</label>
                  <select
                    value={officeType}
                    onChange={(e) => setOfficeType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Taluk Office</option>
                    <option>Taluk Revenue Office</option>
                    <option>Sub-Taluk Office</option>
                    <option>Special Tahsildar Office</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Jurisdiction *</label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Taluk</option>
                    <option>Revenue Firka</option>
                    <option>Sub-division</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Record Code</label>
                  <input
                    type="text"
                    placeholder="e.g. TLK-NMK-01"
                    value={internalCode}
                    onChange={(e) => setInternalCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Parent Department *</label>
                  <input
                    type="text"
                    placeholder="e.g. Revenue Department / Revenue & Disaster Management"
                    value={parentDepartment}
                    onChange={(e) => setParentDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Parent District / Regional Office</label>
                  <input
                    type="text"
                    placeholder="e.g. District Collectorate, Namakkal"
                    value={parentDistrictOffice}
                    onChange={(e) => setParentDistrictOffice(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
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
                  <label className="text-xs font-semibold text-foreground">Official Website / Directory URL</label>
                  <input
                    type="url"
                    placeholder="https://namakkal.nic.in/taluks"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Office Address & Official Contacts */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Office Address & Official Contacts
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Head / Public Contact</label>
                  <input
                    type="text"
                    placeholder="e.g. Thiru. P. Saravanan"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Designation</label>
                  <input
                    type="text"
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
                    placeholder="tahsildar-nmk@tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="+91 4286 280145"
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
                  placeholder="Taluk Office Road, Namakkal 637 001"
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
                    <option>Official district government website</option>
                    <option>Revenue Administration Portal</option>
                    <option>District Gazette</option>
                    <option>Citizen Charter</option>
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
                  Record the source URL, access date, publication date, verifier and verification history in the production ERP. Confirm the responsible office for each specific matter; a taluk office may not be the competent authority for all land, planning, licensing or infrastructure permissions.
                </p>
              </div>
            </div>

            {/* Section 3: Taluk Responsibilities & Business Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Taluk Responsibilities & Business Mapping
                </h3>
              </div>
              <p className="text-xs text-muted-foreground">
                Choose internal tracking categories relevant to the office. These tags do not confer statutory authority.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {TALUK_CATEGORIES.map((tag) => {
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

            {/* Section 4: Local Matter & Follow-up Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  Local Matter & Follow-up Tracking
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Matter / Project / Enquiry *</label>
                  <input
                    type="text"
                    value={matter}
                    onChange={(e) => setMatter(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Government File / Reference Number</label>
                  <input
                    type="text"
                    placeholder="e.g. TLK/NMK/REV/2026/L-88"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-bold"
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
                    placeholder="e.g. Land Acquisition Coordinator"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Objective / Requested Action *</label>
                <textarea
                  rows={2}
                  placeholder="Revenue land patta verification / FMB sketch extraction / boundary inspection / local NOC..."
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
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
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  >
                    <option>Identified — not yet contacted</option>
                    <option>Research in Progress</option>
                    <option>Internal Review</option>
                    <option>Ready for Engagement</option>
                    <option>Submitted</option>
                    <option>Acknowledged</option>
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
                  placeholder="Key observations from field visit, survey numbers verified, or meeting notes..."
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
                <p className="text-[11px] text-muted-foreground">
                  Add an entry to this form session. Automated reminders and persistent history require ERP integration.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add an entry to this form session..."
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
                      <div key={item.id} className="rounded-lg border border-border bg-muted/20 p-2.5 text-xs space-y-1">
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
              <p className="text-[11px] text-muted-foreground">
                Mark evidence available in the approved repository. This checklist does not upload or verify documents.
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

            {/* Section 7: Taluk Office Record Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Taluk Office Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State / District / Taluk:</span>
                  <span className="font-semibold text-foreground truncate max-w-[160px]">
                    {state} / {district} / {taluk || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Office Name:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{officeName || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Office Type / Jurisdiction:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{officeType} / {jurisdiction}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Parent Department:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{parentDepartment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reporting Office:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{parentDistrictOffice || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Official Contact:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {contactName || "Not entered"} · {email ? email : "No email entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Verification:</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400">{verificationStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Matter / Project:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{matter}</span>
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
                  <span className="font-semibold text-foreground">{followupDate || "Not scheduled"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mapped Categories:</span>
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

              {/* Prototype notice & suggested next module */}
              <div className="mt-2 pt-2 border-t border-primary/10 text-[11px] text-muted-foreground leading-snug space-y-2">
                <p className="italic">
                  Prototype only: entries and follow-up notes remain in this form session. Copy Record Data exports a structured snapshot. Persistent storage, official directory synchronization, access controls, reminders and external government communications require authorized ERP integrations.
                </p>
                <div>
                  <strong>Suggested next module:</strong> Government Affairs → State Government → Village Administrative Offices (VAO) — track village-level public offices, revenue village jurisdiction, official contact details, and local land or site coordination enquiries.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
