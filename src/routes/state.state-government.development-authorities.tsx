import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass,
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
export const Route = createFileRoute("/state/state-government/development-authorities")({
  head: () => ({
    meta: [
      { title: "Development Authorities Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of statutory and designated development authorities, planning jurisdictions, land-use enquiries, infrastructure projects, and follow-up workflows.",
      },
    ],
  }),
  component: DevelopmentAuthoritiesPage,
});

const DEVELOPMENT_CATEGORIES = [
  "Development Planning",
  "Master Plan / Development Plan",
  "Land Use / Zoning Enquiry",
  "EV Charging Station Site",
  "Road Access / Transport Infrastructure",
  "Building / Layout Planning",
  "Land Acquisition / Allotment Enquiry",
  "Industrial / Commercial Development",
  "Regional Infrastructure Projects",
  "Environmental Planning Coordination",
  "Government Schemes",
  "Public Procurement / PPP Projects",
  "Planning Permission Enquiry",
  "Development Charges / Fees",
  "Public Grievances / Representations",
];

const EVIDENCE_ITEMS = [
  "Official authority directory / contact page",
  "Enabling Act / government order / establishment notification",
  "Official jurisdiction / boundary map",
  "Current master plan / development plan extract",
  "Proposed site plan / project technical note",
  "Applicable planning rules / development regulations",
  "Representation / enquiry / meeting request",
  "Previous correspondence / acknowledgement / official response",
];

const VALIDATION_ITEMS = [
  "State and relevant district / region identified",
  "Official authority name and legal status confirmed",
  "Enabling Act / notification checked where applicable",
  "Jurisdiction and boundaries verified",
  "Current plan and relevant regulations identified",
  "Official source URL and contact details verified",
  "Matter and requested action clearly stated",
  "Supporting documents reviewed",
  "Record owner and follow-up assigned",
  "Competent authority, confidentiality and closure reviewed",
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

function DevelopmentAuthoritiesPage() {
  // 1. Identification state
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [authorityName, setAuthorityName] = useState("");
  const [authorityType, setAuthorityType] = useState("Development Authority");
  const [legalStatus, setLegalStatus] = useState("To be verified");
  const [enablingAct, setEnablingAct] = useState("");
  const [code, setCode] = useState("");
  const [jurisdictionType, setJurisdictionType] = useState("To be verified");
  const [parentDepartment, setParentDepartment] = useState("");
  const [masterPlan, setMasterPlan] = useState("");
  const [website, setWebsite] = useState("");
  const [businessRelevance, setBusinessRelevance] = useState("");

  // 2. Contacts state
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official government / authority website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Category Tags (default 2 mapped categories)
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Development Planning",
    "EV Charging Station Site",
  ]);

  // 4. Development Matter & Engagement Tracking
  const [matter, setMatter] = useState("");
  const [reference, setReference] = useState("");
  const [priority, setPriority] = useState<"High" | "Urgent" | "Normal" | "Low">("High");
  const [location, setLocation] = useState("");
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
      city: city || "Not entered",
      authority: authorityName || "Not entered",
      authorityType,
      legalStatus: legalStatus || "To be verified",
      enablingAct: enablingAct || "Not entered",
      code: code || "Not entered",
      jurisdiction: jurisdictionType || "To be verified",
      parentAuthority: parentDepartment || "Not entered",
      developmentPlan: masterPlan || "Not entered",
      officialContact: contactName || "Not entered",
      email: email || "No email entered",
      telephone: telephone || "Not entered",
      address: address || "Not entered",
      source: sourceType,
      verificationStatus,
      matter,
      governmentReference: reference || "Not entered",
      priority,
      proposedLocation: location || "Not entered",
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
    toast.success("Development Authority Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setState("Tamil Nadu");
    setDistrict("Namakkal");
    setCity("");
    setAuthorityName("");
    setAuthorityType("Development Authority");
    setLegalStatus("To be verified");
    setEnablingAct("");
    setCode("");
    setJurisdictionType("To be verified");
    setParentDepartment("");
    setMasterPlan("");
    setWebsite("");
    setBusinessRelevance("EV charging infrastructure");
    setContactName("");
    setDesignation("");
    setEmail("");
    setTelephone("");
    setAddress("");
    setSourceType("Official government / authority website");
    setVerificationStatus("Pending Verification");
    setSelectedTags(["Development Planning", "EV Charging Station Site"]);
    setMatter("Development planning and EV charging site coordination");
    setReference("");
    setPriority("High");
    setLocation("");
    setObjective("");
    setOwner("");
    setFollowupDate("");
    setStatus("Identified — not yet contacted");
    setInternalNotes("");
    setEvidenceChecked({});
    setValidationChecked({});
    setNotesList([]);
    setNewNoteText("");
    toast.info("Development Authorities Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Development Authorities"
      description="Development planning · Land-use coordination · Infrastructure engagement"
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
                Government Affairs → State Government → Development Authorities
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Authority Record ID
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
            Register development and planning authorities, document their verified jurisdiction and legal basis, and track matters relating to potential EV charging locations, development plans, land use, infrastructure projects, and official correspondence.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Development Authority Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Development Authority Identification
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
                  <label className="text-xs font-semibold text-foreground">
                    District / Region<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="Enter district / region"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    City / Planning Area
                  </label>
                  <input
                    type="text"
                    placeholder="Enter city / planning area"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Development Authority Name<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Chennai Metropolitan Development Authority (CMDA)"
                    value={authorityName}
                    onChange={(e) => setAuthorityName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Authority Type<RequiredMark /></label>
                  <input
                    type="text"
                    value={authorityType}
                    onChange={(e) => setAuthorityType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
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
                  <label className="text-xs font-semibold text-foreground">
                    Jurisdiction Type<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={jurisdictionType}
                    onChange={(e) => setJurisdictionType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Enabling Act / Government Order / Notification
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu Town and Country Planning Act, 1971"
                    value={enablingAct}
                    onChange={(e) => setEnablingAct(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official / Internal Authority Code
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. DA-TN-CMDA-01"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parent / Supervisory Department
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Housing and Urban Development Department"
                    value={parentDepartment}
                    onChange={(e) => setParentDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Applicable Master Plan / Development Plan
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Second Master Plan for Chennai Metropolitan Area 2026"
                    value={masterPlan}
                    onChange={(e) => setMasterPlan(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Website / Directory URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://cmdachennai.gov.in"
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

            {/* Section 2: Authority Office & Official Contacts */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Authority Office & Official Contacts
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Head / Public Office Contact
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Member Secretary / Chief Executive Officer"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Member Secretary, IAS"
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
                    placeholder="e.g. ms-cmda@tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 44 2841 4855"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Official Office Address
                </label>
                <input
                  type="text"
                  placeholder="e.g. Thalamuthu Natarajan Building, No. 1, Gandhi Irwin Road, Egmore, Chennai 600008"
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
                    <option>Official government / authority website</option>
                    <option>Housing and Urban Development Department Portal</option>
                    <option>Tamil Nadu Government Gazette</option>
                    <option>Master Plan Notification Directory</option>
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
                  Record source URL, access date, publication date, verifier, and verification history. Check the enabling legal instrument, notified boundaries, current development plan, and delegated powers. Confirm which agency is competent for the specific site or approval.
                </p>
              </div>
            </div>

            {/* Section 3: Development Responsibilities & Business Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Development Responsibilities & Business Mapping
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Select internal categories relevant to this authority. These tags do not establish statutory powers or guarantee approval eligibility.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {DEVELOPMENT_CATEGORIES.map((tag) => {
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

            {/* Section 4: Development Matter & Engagement Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Development Matter & Engagement Tracking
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
                    placeholder="e.g. CMDA/DEV/2026/EV-HUB-01"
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
                    Proposed Site / Project Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Outer Ring Road Intermodal EV Park"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Relationship Owner<RequiredMark />
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Planning & Infrastructure Lead"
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
                  placeholder="e.g. Planning clearance for public EV fast charging facility / land-use classification confirmation..."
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

            {/* Section 7: Development Authority Record Summary */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Development Authority Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {company}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State / District / City:</span>
                  <span className="font-semibold text-foreground truncate max-w-[170px]">
                    {state} / {district} / {city || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Authority:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {authorityName || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type / Legal Status:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {authorityType} / {legalStatus}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Jurisdiction:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {jurisdictionType}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Parent Authority:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {parentDepartment || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Development Plan:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">
                    {masterPlan || "Not entered"}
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
                    to="/state/state-government/building-approval"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    Government Affairs → State Government → Building Approval
                    <ArrowRight className="h-3 w-3" />
                  </Link>{" "}
                  — maintain planning office directories, notified planning areas, master plan references, land-use enquiries, and development application coordination.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
