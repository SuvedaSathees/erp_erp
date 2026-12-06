import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Trees,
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
export const Route = createFileRoute("/state/state-government/village-panchayats")({
  head: () => ({
    meta: [
      { title: "Village Panchayats Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of rural local bodies, village jurisdiction, official contacts, rural infrastructure coordination, and follow-up workflows.",
      },
    ],
  }),
  component: VillagePanchayatsPage,
});

const VILLAGE_PANCHAYAT_CATEGORIES = [
  "Village Panchayat Administration",
  "Rural Infrastructure Coordination",
  "EV Charging Station Site",
  "Village Roads / Access Enquiry",
  "Public Land / Site Enquiry",
  "Street Lighting / Electrical Coordination",
  "Water Supply / Drainage",
  "Sanitation / Solid Waste",
  "Village Development Schemes",
  "Rural Livelihood / MSME Coordination",
  "Public Grievances / Representations",
  "Public Procurement",
  "Community Facilities",
  "Land Records / Survey Enquiry",
  "Environmental / Public Safety Coordination",
];

const EVIDENCE_ITEMS = [
  "Official village panchayat directory / contact page",
  "Official district / block directory source",
  "Document confirming village jurisdiction / panchayat identity",
  "Proposed site plan / rural infrastructure project note",
  "Relevant scheme guidelines / government notification",
  "Representation / enquiry / meeting request",
  "Previous correspondence / meeting minutes",
  "Acknowledgement / official response / action-taken note",
];

const VALIDATION_ITEMS = [
  "State, district, block and village identified",
  "Official panchayat name and identity confirmed",
  "Village jurisdiction and coverage verified",
  "Parent / supervisory relationship checked",
  "Official source URL recorded",
  "Public contact details verified",
  "Matter and requested action clearly stated",
  "Supporting documents reviewed",
  "Record owner and follow-up assigned",
  "Confidentiality and closure requirements reviewed",
];

const ENGAGEMENT_STATUS_OPTIONS = [
  "Identified — not yet contacted",
  "Research in Progress",
  "Internal Review",
  "Ready for Engagement",
  "Submitted",
  "Acknowledged",
  "Response Pending",
  "Action Required",
  "Closed",
];

function VillagePanchayatsPage() {
  // 1. Identification state
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("");
  const [block, setBlock] = useState("");
  const [village, setVillage] = useState("");
  const [panchayatName, setPanchayatName] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [code, setCode] = useState("");
  const [habitations, setHabitations] = useState("");
  const [parentAuthority, setParentAuthority] = useState("");
  const [website, setWebsite] = useState("");
  const [businessRelevance, setBusinessRelevance] = useState("");

  // 2. Contacts state
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official district / panchayat government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Category Tags (default 2 mapped categories)
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Village Panchayat Administration",
    "EV Charging Station Site",
  ]);

  // 4. Rural Project / Representation & Follow-up
  const [matter, setMatter] = useState("");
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
      district: district || "Not entered",
      block: block || "Not entered",
      village: village || "Not entered",
      villagePanchayat: panchayatName || "Not entered",
      jurisdiction: jurisdiction || "Village panchayat limits",
      parentAuthority: parentAuthority || "Not entered",
      officialPanchayatCode: code || "Not entered",
      habitationsCovered: habitations || "Not entered",
      officialContact: contactName || "Not entered",
      email: email || "No email entered",
      telephone: telephone || "Not entered",
      address: address || "Not entered",
      source: sourceType,
      verificationStatus,
      matter,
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
    toast.success("Village Panchayat Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setState("Tamil Nadu");
    setDistrict("Namakkal");
    setBlock("");
    setVillage("");
    setPanchayatName("");
    setJurisdiction("Village panchayat limits");
    setCode("");
    setHabitations("");
    setParentAuthority("");
    setWebsite("");
    setBusinessRelevance("EV charging infrastructure");
    setContactName("");
    setDesignation("");
    setEmail("");
    setTelephone("");
    setAddress("");
    setSourceType("Official district / panchayat government website");
    setVerificationStatus("Pending Verification");
    setSelectedTags(["Village Panchayat Administration", "EV Charging Station Site"]);
    setMatter("Rural infrastructure and potential site coordination");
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
    toast.info("Village Panchayats Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Village Panchayats"
      description="Rural local government · Village jurisdiction · Infrastructure engagement"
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
                Government Affairs → State Government → Village Panchayats
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Village Panchayat Record ID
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
            Maintain a structured rural local-body directory, map village and block relationships, and track potential EV charging locations, rural infrastructure enquiries, government correspondence, and follow-up actions.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Village Panchayat Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Village Panchayat Identification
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
                <div>
                  <label className="text-xs font-semibold text-foreground">District<RequiredMark /></label>
                  <input
                    type="text"
                    placeholder="Enter district (e.g. Namakkal)"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Panchayat Union / Block<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="Enter block (e.g. Paramathi Block)"
                    value={block}
                    onChange={(e) => setBlock(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Village / Locality<RequiredMark /></label>
                  <input
                    type="text"
                    placeholder="Enter village / locality"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Village Panchayat Name<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Koodacheri Village Panchayat"
                    value={panchayatName}
                    onChange={(e) => setPanchayatName(e.target.value)}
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
                    Official / Internal Panchayat Code
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. VP-TN-NK-0412"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Other Revenue Villages / Habitations Covered
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Koodacheri Pudur, Anna Nagar hamlet"
                    value={habitations}
                    onChange={(e) => setHabitations(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parent / Supervisory Authority
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Block Development Office (BDO) / District Collectorate"
                    value={parentAuthority}
                    onChange={(e) => setParentAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Website / Directory URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://namakkal.nic.in/panchayats"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Business Relevance<RequiredMark /></label>
                <input
                  type="text"
                  value={businessRelevance}
                  onChange={(e) => setBusinessRelevance(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>
            </div>

            {/* Section 2: Panchayat Office & Official Contacts */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Panchayat Office & Official Contacts
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Office Head / Public Contact
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Panchayat President / Village Secretary"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Panchayat President / Panchayat Secretary"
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
                    placeholder="e.g. vp.koodacheri@tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 4286 288 014"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Panchayat Office Address
                </label>
                <input
                  type="text"
                  placeholder="e.g. Village Panchayat Office Building, Main Road, Koodacheri, Paramathi Block, Namakkal 637206"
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
                    <option>Official district / panchayat government website</option>
                    <option>Rural Development & Panchayat Raj Dept Portal</option>
                    <option>Block Development Office Public Register</option>
                    <option>District Collectorate Rural Directory</option>
                    <option>Tamil Nadu Government Gazette</option>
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
                  Record the source URL, access date, publication date, verifier, and verification history in the production ERP. Confirm the exact village jurisdiction and competent authority for the matter. Land ownership, road access, electricity connections, planning, and statutory permissions may require separate agencies.
                </p>
              </div>
            </div>

            {/* Section 3: Rural Responsibilities & Business Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Rural Responsibilities & Business Mapping
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Select categories relevant to this panchayat. These internal tags do not establish statutory powers or approval authority.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {VILLAGE_PANCHAYAT_CATEGORIES.map((tag) => {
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

            {/* Section 4: Rural Project / Representation & Follow-up */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Rural Project / Representation & Follow-up
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Matter / Project / Scheme<RequiredMark />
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
                    Government File / Reference Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. VP/KDCR/2026/SITE-01"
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
                  <label className="text-xs font-semibold text-foreground">
                    Internal Relationship Owner<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Rural Affairs Lead"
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

              <div className="grid gap-4 sm:grid-cols-2">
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
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Objective / Requested Action<RequiredMark />
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Village panchayat NOC for roadside electric charging installation / local access coordination..."
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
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

            {/* Section 7: Village Panchayat Record Summary */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Village Panchayat Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {company}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State / District:</span>
                  <span className="font-semibold text-foreground truncate max-w-[170px]">
                    {state} / {district}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Block / Village:</span>
                  <span className="font-semibold text-foreground truncate max-w-[170px]">
                    {block || "Not entered"} / {village || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Village Panchayat:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {panchayatName || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Jurisdiction:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {jurisdiction || "Village panchayat limits"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Parent Authority:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {parentAuthority || "Not entered"}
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
                  <span className="text-muted-foreground">Matter / Project:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {matter}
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
                    to="/state/state-government/local-bodies"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    Government Affairs → State Government → Local Bodies
                    <ArrowRight className="h-3 w-3" />
                  </Link>{" "}
                  — maintain block-level local government records, parent–village panchayat relationships, rural development schemes, infrastructure coordination, and follow-up activities.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
