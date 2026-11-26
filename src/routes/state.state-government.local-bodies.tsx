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
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Globe,
  ShieldCheck,
  Landmark,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/local-bodies")({
  head: () => ({
    meta: [
      { title: "Local Bodies Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of urban and rural local government institutions: municipal corporations, municipalities, town panchayats, village panchayats, jurisdiction, and civic coordination.",
      },
    ],
  }),
  component: LocalBodiesPage,
});

const CIVIC_CATEGORIES = [
  "Local Administration",
  "Infrastructure & Site Coordination",
  "EV Charging Station Site",
  "Road Cutting / Road Access Enquiry",
  "Street / Public Space Coordination",
  "Building / Planning Coordination",
  "Trade / Business Licensing Enquiry",
  "Property Tax / Local Records",
  "Water Supply / Drainage Coordination",
  "Solid Waste / Sanitation",
  "Street Lighting / Electrical Coordination",
  "Public Grievances / Representations",
  "Local Development Schemes",
  "Public Procurement",
  "Rural Development / Village Infrastructure",
];

const EVIDENCE_ITEMS = [
  "Official local body directory / contact page",
  "Official website or government directory source",
  "Document confirming jurisdiction or body classification",
  "Site plan / project proposal / technical note",
  "Applicable civic rules or government notification",
  "Representation / enquiry / meeting request",
  "Previous correspondence / meeting minutes",
  "Acknowledgement / official response / action-taken note",
];

const VALIDATION_ITEMS = [
  "State, district and locality identified",
  "Official local body name and classification confirmed",
  "Jurisdiction and parent authority verified",
  "Relevant competent authority checked",
  "Official source URL recorded",
  "Public contact details verified",
  "Matter and requested action clearly stated",
  "Supporting documents reviewed",
  "Record owner and follow-up assigned",
  "Confidentiality and closure requirements reviewed",
];

function LocalBodiesPage() {
  // Section 1: Local Body Identification
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [locality, setLocality] = useState("");
  const [officeName, setOfficeName] = useState("");
  const [bodyType, setBodyType] = useState("Municipality");
  const [jurisdiction, setJurisdiction] = useState("Local body limits");
  const [parentAuthority, setParentAuthority] = useState("");
  const [wardCode, setWardCode] = useState("");
  const [populationRef, setPopulationRef] = useState("");
  const [businessRelevance, setBusinessRelevance] = useState("EV charging infrastructure");
  const [website, setWebsite] = useState("");

  // Section 2: Local Body Office & Official Contacts
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("Municipal Commissioner / Executive Officer");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official local body / government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // Section 3: Civic Responsibilities & Business Mapping
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Infrastructure & Site Coordination",
    "EV Charging Station Site",
  ]);

  // Section 4: Local Matter & Engagement Tracking
  const [matter, setMatter] = useState("Local infrastructure and site coordination");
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
      author: "Civic Affairs Liaison",
      text: "Conducted preliminary road cutting and electrical feeder alignment enquiry with Municipal Engineering department.",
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
      author: "Local Affairs Coordinator",
      text: newNoteText.trim(),
    };
    setNotesList([newNote, ...notesList]);
    setNewNoteText("");
    toast.success("Follow-up note added to active session preview");
  };

  const handleCopyData = () => {
    const summary = {
      recordId: "LOC-TN-AUTO",
      company,
      state,
      district,
      locality: locality || "Not entered",
      localBodyName: officeName || "Not entered",
      bodyType,
      jurisdiction,
      parentAuthority: parentAuthority || "Not entered",
      wardOrDivisionCode: wardCode || "Not assigned",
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
    toast.success("Local Body Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setLocality("");
    setOfficeName("");
    setDistrict("Namakkal");
    setBodyType("Municipality");
    setJurisdiction("Local body limits");
    setParentAuthority("");
    setWardCode("");
    setPopulationRef("");
    setWebsite("");
    setContactName("");
    setDesignation("Municipal Commissioner / Executive Officer");
    setEmail("");
    setTelephone("");
    setAddress("");
    setSelectedTags(["Infrastructure & Site Coordination", "EV Charging Station Site"]);
    setMatter("Local infrastructure and site coordination");
    setReference("");
    setPriority("High");
    setObjective("");
    setOwner("");
    setFollowupDate("");
    setStatus("Identified — not yet contacted");
    setNotes("");
    setEvidenceChecked({});
    setValidationChecked({});
    toast.info("Local body form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Local Bodies"
      description="Local Bodies Directory · Municipal & Panchayat administration"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Government Affairs
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Identified
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Internal — Restricted
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path: <span className="font-semibold text-foreground">Government Affairs → State Government → Local Bodies</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Local Body Record ID</div>
            <div className="font-mono text-xs font-bold text-primary">Generated when connected</div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Source Verification: Pending Verification</div>
          </div>
        </div>

        {/* Guidance Callout */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-300">
          <p className="font-semibold">Local Bodies Register Guidance:</p>
          <p className="mt-1 leading-relaxed">
            Maintain local government office details, identify the relevant urban or rural jurisdiction, and coordinate site, infrastructure, civic-service, and business-related enquiries with an auditable follow-up trail.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Col 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Local Body Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Local Body Identification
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
                  <label className="text-xs font-semibold text-foreground">District *</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  >
                    <option value="Namakkal">Namakkal</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Coimbatore">Coimbatore</option>
                    <option value="Salem">Salem</option>
                    <option value="Tiruchirappalli">Tiruchirappalli</option>
                    <option value="Erode">Erode</option>
                    <option value="Madurai">Madurai</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Locality / Town / Village *</label>
                  <input
                    type="text"
                    placeholder="e.g. Namakkal Town / Paramathi / Mohanur"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Local Body Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Namakkal Municipality / Tiruchengode Municipality"
                    value={officeName}
                    onChange={(e) => setOfficeName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Local Body Type *</label>
                  <select
                    value={bodyType}
                    onChange={(e) => setBodyType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold"
                  >
                    <option>Municipality</option>
                    <option>Municipal Corporation</option>
                    <option>Town Panchayat</option>
                    <option>Village Panchayat</option>
                    <option>Cantonment Board</option>
                    <option>Industrial Township Authority</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Jurisdiction *</label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Local body limits</option>
                    <option>Municipal Ward Level</option>
                    <option>Zone / Division Area</option>
                    <option>Village Revenue Limits</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Parent / Supervisory Authority</label>
                  <input
                    type="text"
                    placeholder="e.g. Directorate of Municipal Administration (DMA)"
                    value={parentAuthority}
                    onChange={(e) => setParentAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Ward / Division / Local Code</label>
                  <input
                    type="text"
                    placeholder="e.g. WARD-14 / DIV-02"
                    value={wardCode}
                    onChange={(e) => setWardCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Population / Classification Reference</label>
                  <input
                    type="text"
                    placeholder="e.g. Special Grade Municipality (Pop ~120,000)"
                    value={populationRef}
                    onChange={(e) => setPopulationRef(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Business Relevance *</label>
                  <input
                    type="text"
                    value={businessRelevance}
                    onChange={(e) => setBusinessRelevance(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Official Website / Directory URL</label>
                <input
                  type="url"
                  placeholder="https://namakkalmunicipality.tn.gov.in"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>
            </div>

            {/* Section 2: Local Body Office & Official Contacts */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Local Body Office & Official Contacts
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Head / Public Contact</label>
                  <input
                    type="text"
                    placeholder="e.g. Commissioner / Executive Officer"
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
                    placeholder="commr.namakkal@tn.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    placeholder="+91 4286 230555"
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
                  placeholder="Municipal Office Building, Main Road, Namakkal 637 001"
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
                    <option>Official local body / government website</option>
                    <option>State Municipal Administration Portal</option>
                    <option>District Gazette Notification</option>
                    <option>Panchayat Raj Official Register</option>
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
                  Record the source URL, access date, publication date, verifier, and verification history in the production ERP. Confirm whether the matter belongs to the municipality, corporation, panchayat, planning authority, utility, or another competent authority.
                </p>
              </div>
            </div>

            {/* Section 3: Civic Responsibilities & Business Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Civic Responsibilities & Business Mapping
                </h3>
              </div>
              <p className="text-xs text-muted-foreground">
                Select the categories relevant to the local body. These are internal tracking tags and do not confirm approval powers.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {CIVIC_CATEGORIES.map((tag) => {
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

            {/* Section 4: Local Matter & Engagement Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  Local Matter & Engagement Tracking
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Matter / Project / Scheme *</label>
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
                    placeholder="e.g. NMK/MUN/2026/RC-112"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Engagement Priority</label>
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
                    placeholder="e.g. Municipal Liaison Lead"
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
                  placeholder="Road cutting permission / municipal parking bay EV charger installation / trade license enquiry..."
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
                  placeholder="Key municipal engineering council notes, site plan approvals, or local council coordination..."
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
                  Add a note to this form session. Persistent history and reminders require ERP integration.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a note to this form session..."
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
                Mark documents available in the approved repository. This checklist does not upload or validate files.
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

            {/* Section 7: Local Body Record Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                7. Local Body Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">State / District / Locality:</span>
                  <span className="font-semibold text-foreground truncate max-w-[160px]">
                    {state} / {district} / {locality || "Not entered"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Local Body:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{officeName || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type / Jurisdiction:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{bodyType} / {jurisdiction}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Parent Authority:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{parentAuthority || "Not entered"}</span>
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
                  Prototype only: entries and follow-up notes remain in this form session. Copy Record Data exports a structured snapshot. Persistent storage, official directory synchronization, access controls, reminders, and external government communications require authorized ERP integrations.
                </p>
                <div>
                  <strong>Suggested next module:</strong> Government Affairs → State Government → Ward Offices — map wards and local divisions, relevant ward-level offices, civic coordination issues, and follow-up actions for potential EV charging locations.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
