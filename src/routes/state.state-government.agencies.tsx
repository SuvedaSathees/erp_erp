import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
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
  Plus,
  Trash2,
  Globe,
  Briefcase,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/agencies")({
  head: () => ({
    meta: [
      { title: "Government Agencies Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register and manage government agencies, implementing bodies, statutory agencies, and public service authorities for Magnertia Private Limited.",
      },
    ],
  }),
  component: AgenciesPage,
});

const SECTOR_OPTIONS = [
  "EV Charging Infrastructure",
  "Energy / Electricity",
  "Industrial Development",
  "MSME / Startup Support",
  "Infrastructure Development",
  "Transport / Mobility",
  "Renewable Energy",
  "Research & Innovation",
  "Environment / Pollution Control",
  "Public Procurement / GeM",
  "Investment Promotion",
  "Skill Development",
  "Urban Development",
  "Rural Development",
  "Funding / Grant Administration",
  "Digital Governance",
  "Other",
];

const SUPPORTING_DOCUMENTS = [
  "Official agency directory / contact source",
  "Agency mandate / enabling order / notification",
  "Scheme or programme guidelines, if applicable",
  "Company incorporation and authorisation documents",
  "Project concept note / technical specification",
  "Eligibility / compliance evidence",
  "Application / tender submission and acknowledgement",
  "Official decision / approval / correspondence / closure record",
];

const VALIDATION_CHECKLIST = [
  "Official agency identity confirmed",
  "Legal status and mandate reviewed",
  "Administrative hierarchy and jurisdiction checked",
  "Official contact details verified",
  "Scheme / project relevance assessed",
  "Eligibility and submission requirements checked",
  "Deadlines and follow-up obligations recorded",
  "Supporting documents reviewed",
  "Internal owner and action plan assigned",
  "Outcome supported by official evidence, where applicable",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in Progress",
  "Eligibility / Mandate Review",
  "Opportunity Assessment",
  "Documents in Preparation",
  "Ready for Submission",
  "Submitted",
  "Acknowledged",
  "Clarification Required",
  "Assessment / Inspection",
  "Approved / Accepted",
  "Rejected / Returned",
  "Implementation / Execution",
  "Follow-up Due",
  "Closed",
];

function AgenciesPage() {
  // 1. Agency Identification
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [agencyType, setAgencyType] = useState("Implementing Agency");
  const [agencyName, setAgencyName] = useState("");
  const [administrativeDepartment, setAdministrativeDepartment] = useState("");
  const [parentAuthority, setParentAuthority] = useState("");
  const [jurisdiction, setJurisdiction] = useState("State");
  const [geographicCoverage, setGeographicCoverage] = useState("");
  const [mandate, setMandate] = useState("");
  const [enablingAct, setEnablingAct] = useState("");

  // 2. Official Contacts & Source Verification
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [agencyHead, setAgencyHead] = useState("");
  const [publicOfficeContact, setPublicOfficeContact] = useState("");
  const [officialDesignation, setOfficialDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officeTelephone, setOfficeTelephone] = useState("");
  const [officeAddress, setOfficeAddress] = useState("");
  const [informationSource, setInformationSource] = useState("Official government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Sector Mapping & Engagement Purpose
  const [selectedSectors, setSelectedSectors] = useState<Record<string, boolean>>({
    "EV Charging Infrastructure": true,
    "Energy / Electricity": true,
  });
  const [engagementPurpose, setEngagementPurpose] = useState(
    "Project / Infrastructure Coordination"
  );
  const [schemeProgrammeName, setSchemeProgrammeName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  // 4. Project & Engagement Tracking
  const [projectReference, setProjectReference] = useState("");
  const [initiationDate, setInitiationDate] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [internalOwner, setInternalOwner] = useState("");
  const [workflowStatus, setWorkflowStatus] = useState("Identified");
  const [followupDate, setFollowupDate] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  // Checklists state
  const [docChecked, setDocChecked] = useState<Record<number, boolean>>({});
  const [valChecked, setValChecked] = useState<Record<number, boolean>>({});

  // Activity History state
  const [activities, setActivities] = useState<
    Array<{ id: string; date: string; note: string; author: string }>
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");

  const toggleSector = (sector: string) => {
    setSelectedSectors((prev) => ({ ...prev, [sector]: !prev[sector] }));
  };

  const toggleDoc = (index: number) => {
    setDocChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleVal = (index: number) => {
    setValChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const docCheckedCount = Object.values(docChecked).filter(Boolean).length;
  const valCheckedCount = Object.values(valChecked).filter(Boolean).length;

  const sectorsSummary = Object.keys(selectedSectors)
    .filter((k) => selectedSectors[k])
    .join(", ");

  const handleAddActivity = () => {
    if (!newActivityNote.trim()) {
      toast.error("Type a note first.");
      return;
    }
    const item = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      note: newActivityNote.trim(),
      author: internalOwner || "Internal Officer",
    };
    setActivities([item, ...activities]);
    setNewActivityNote("");
    toast.success("Activity logged");
  };

  const handleCopyJSON = () => {
    const payload = {
      company,
      state,
      agencyType,
      agencyName,
      administrativeDepartment,
      parentAuthority,
      jurisdiction,
      geographicCoverage,
      mandate,
      enablingAct,
      officialWebsite,
      agencyHead,
      publicOfficeContact,
      officialDesignation,
      officialEmail,
      officeTelephone,
      officeAddress,
      informationSource,
      verificationStatus,
      selectedSectors: Object.keys(selectedSectors).filter((k) => selectedSectors[k]),
      engagementPurpose,
      schemeProgrammeName,
      projectDescription,
      projectReference,
      initiationDate,
      targetDate,
      priority,
      internalOwner,
      workflowStatus,
      followupDate,
      internalNotes,
      documentReadiness: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      validationCompletion: `${valCheckedCount} / ${VALIDATION_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Agency Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    openPageViewer("Preview Record");
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setState("Tamil Nadu");
    setAgencyType("Implementing Agency");
    setAgencyName("");
    setAdministrativeDepartment("");
    setParentAuthority("");
    setJurisdiction("State");
    setGeographicCoverage("");
    setMandate("");
    setEnablingAct("");
    setOfficialWebsite("");
    setAgencyHead("");
    setPublicOfficeContact("");
    setOfficialDesignation("");
    setOfficialEmail("");
    setOfficeTelephone("");
    setOfficeAddress("");
    setInformationSource("Official government website");
    setVerificationStatus("Pending Verification");
    setSelectedSectors({
      "EV Charging Infrastructure": true,
      "Energy / Electricity": true,
    });
    setEngagementPurpose("Project / Infrastructure Coordination");
    setSchemeProgrammeName("");
    setProjectDescription("");
    setProjectReference("");
    setInitiationDate("");
    setTargetDate("");
    setPriority("Normal");
    setInternalOwner("");
    setWorkflowStatus("Identified");
    setFollowupDate("");
    setInternalNotes("");
    setDocChecked({});
    setValChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Agencies Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Agencies"
      description="Agency directory · Scheme mapping · Project coordination"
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
                {verificationStatus}
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {workflowStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → State Government → Agencies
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
            Use this register to identify the appropriate agency for infrastructure projects,
            government schemes, grants, procurement, technical coordination, and public-sector
            engagement. Verify the agency&apos;s legal status, mandate, scheme eligibility, and
            delegated powers before acting.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Agency Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Agency Identification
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
                  <label className="text-xs font-semibold text-foreground">Agency Type<RequiredMark /></label>
                  <select
                    value={agencyType}
                    onChange={(e) => setAgencyType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Implementing Agency">Implementing Agency</option>
                    <option value="Statutory Agency">Statutory Agency</option>
                    <option value="Development Agency">Development Agency</option>
                    <option value="Infrastructure Agency">Infrastructure Agency</option>
                    <option value="Nodal Agency">Nodal Agency</option>
                    <option value="Regulatory Agency">Regulatory Agency</option>
                    <option value="Special Purpose Vehicle (SPV)">
                      Special Purpose Vehicle (SPV)
                    </option>
                    <option value="Public Service Agency">Public Service Agency</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Official Agency Name<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                    placeholder="e.g. Tamil Nadu Energy Development Agency (TEDA)"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Administrative Department
                  </label>
                  <input
                    type="text"
                    value={administrativeDepartment}
                    onChange={(e) => setAdministrativeDepartment(e.target.value)}
                    placeholder="e.g. Energy Department"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parent / Supervising Authority
                  </label>
                  <input
                    type="text"
                    value={parentAuthority}
                    onChange={(e) => setParentAuthority(e.target.value)}
                    placeholder="e.g. Ministry of Power / Chief Secretary"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Jurisdiction<RequiredMark /></label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="State">State</option>
                    <option value="Regional">Regional</option>
                    <option value="District">District</option>
                    <option value="Multi-District">Multi-District</option>
                    <option value="National / Interstate">National / Interstate</option>
                    <option value="Specific Industrial Zone / Corridor">
                      Specific Industrial Zone / Corridor
                    </option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Geographic Coverage
                  </label>
                  <input
                    type="text"
                    value={geographicCoverage}
                    onChange={(e) => setGeographicCoverage(e.target.value)}
                    placeholder="e.g. Statewide / Western Industrial Corridor"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Mandate & Responsibilities
                  </label>
                  <textarea
                    rows={2}
                    value={mandate}
                    onChange={(e) => setMandate(e.target.value)}
                    placeholder="Official mandate, statutory powers, nodal duties, and service delivery scope..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Enabling Act / Government Order / Notification
                  </label>
                  <input
                    type="text"
                    value={enablingAct}
                    onChange={(e) => setEnablingAct(e.target.value)}
                    placeholder="e.g. G.O. (Ms) No. 78, Energy Dept dated 14.07.1993"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Official Contacts & Source Verification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Official Contacts & Source Verification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">Official Website</label>
                  <input
                    type="text"
                    value={officialWebsite}
                    onChange={(e) => setOfficialWebsite(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Agency Head</label>
                  <input
                    type="text"
                    value={agencyHead}
                    onChange={(e) => setAgencyHead(e.target.value)}
                    placeholder="Name (IAS / Director)"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Public Office Contact
                  </label>
                  <input
                    type="text"
                    value={publicOfficeContact}
                    onChange={(e) => setPublicOfficeContact(e.target.value)}
                    placeholder="PRO / Liaison Officer"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Designation
                  </label>
                  <input
                    type="text"
                    value={officialDesignation}
                    onChange={(e) => setOfficialDesignation(e.target.value)}
                    placeholder="e.g. Managing Director & CEO"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    value={officialEmail}
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    placeholder="contact@agency.tn.gov.in"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    value={officeTelephone}
                    onChange={(e) => setOfficeTelephone(e.target.value)}
                    placeholder="044-28290000"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Information Source<RequiredMark />
                  </label>
                  <select
                    value={informationSource}
                    onChange={(e) => setInformationSource(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Official government website">
                      Official government website
                    </option>
                    <option value="Government Gazette / Order">Government Gazette / Order</option>
                    <option value="Annual Report">Annual Report</option>
                    <option value="Official Directory">Official Directory</option>
                    <option value="Direct Official Correspondence">
                      Direct Official Correspondence
                    </option>
                    <option value="Right to Information (RTI)">Right to Information (RTI)</option>
                    <option value="Other Verified Public Source">
                      Other Verified Public Source
                    </option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Verification Status<RequiredMark />
                  </label>
                  <select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Verified — Active">Verified — Active</option>
                    <option value="Unverified / Outdated">Unverified / Outdated</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Inactive / Restructured">Inactive / Restructured</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">Office Address</label>
                  <textarea
                    rows={2}
                    value={officeAddress}
                    onChange={(e) => setOfficeAddress(e.target.value)}
                    placeholder="Headquarters address, division office, pincode..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Sector Mapping & Engagement Purpose */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Sector Mapping & Engagement Purpose
                </h3>
              </div>

              <div className="text-xs text-muted-foreground">
                Select all business and government activity areas relevant to the agency.
              </div>

              <div className="grid gap-2 sm:grid-cols-3">
                {SECTOR_OPTIONS.map((sector) => (
                  <label
                    key={sector}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border p-2 text-xs cursor-pointer transition-colors",
                      selectedSectors[sector]
                        ? "border-primary/40 bg-primary/5 text-foreground font-semibold"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!selectedSectors[sector]}
                      onChange={() => toggleSector(sector)}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                    <span>{sector}</span>
                  </label>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Engagement Purpose<RequiredMark />
                  </label>
                  <select
                    value={engagementPurpose}
                    onChange={(e) => setEngagementPurpose(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Project / Infrastructure Coordination">
                      Project / Infrastructure Coordination
                    </option>
                    <option value="Grant / Subsidy Application">
                      Grant / Subsidy Application
                    </option>
                    <option value="Regulatory Compliance / Licensing">
                      Regulatory Compliance / Licensing
                    </option>
                    <option value="Public Procurement / Tender Participation">
                      Public Procurement / Tender Participation
                    </option>
                    <option value="Policy Consultation / Representation">
                      Policy Consultation / Representation
                    </option>
                    <option value="Research / Innovation Partnership">
                      Research / Innovation Partnership
                    </option>
                    <option value="General Administrative Liaison">
                      General Administrative Liaison
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Scheme / Programme Name
                  </label>
                  <input
                    type="text"
                    value={schemeProgrammeName}
                    onChange={(e) => setSchemeProgrammeName(e.target.value)}
                    placeholder="e.g. State EV Infrastructure Support Scheme"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project / Opportunity Description<RequiredMark />
                  </label>
                  <textarea
                    rows={2}
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Describe proposed engagement, technical coordination, EV pilot deployment, or tender..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Project & Engagement Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Project & Engagement Tracking
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Tender / Project Reference
                  </label>
                  <input
                    type="text"
                    value={projectReference}
                    onChange={(e) => setProjectReference(e.target.value)}
                    placeholder="e.g. AGY-PRJ-2026-003"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Initiation / Submission Date
                  </label>
                  <input
                    type="date"
                    value={initiationDate}
                    onChange={(e) => setInitiationDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Deadline / Target Date
                  </label>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Owner<RequiredMark /></label>
                  <input
                    type="text"
                    value={internalOwner}
                    onChange={(e) => setInternalOwner(e.target.value)}
                    placeholder="Lead / Officer"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Workflow Status</label>
                  <select
                    value={workflowStatus}
                    onChange={(e) => setWorkflowStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    {WORKFLOW_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Next Follow-up Date
                  </label>
                  <input
                    type="date"
                    value={followupDate}
                    onChange={(e) => setFollowupDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Internal Notes / Next Actions
                  </label>
                  <textarea
                    rows={2}
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    placeholder="Next steps, action items, meeting records..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Activity History */}
              <div className="pt-4 border-t border-border space-y-3">
                <h4 className="text-xs font-bold text-foreground">Activity History</h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newActivityNote}
                    onChange={(e) => setNewActivityNote(e.target.value)}
                    placeholder="Add activity note or meeting follow-up..."
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddActivity}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Activity
                  </button>
                </div>
                {activities.length > 0 && (
                  <div className="space-y-2 mt-2">
                    {activities.map((act) => (
                      <div
                        key={act.id}
                        className="flex items-start justify-between rounded-lg border border-border bg-muted/40 p-2 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-foreground">{act.note}</div>
                          <div className="text-[10px] text-muted-foreground">
                            {act.date} · {act.author}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActivities(activities.filter((a) => a.id !== act.id))}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Section 5: Supporting Documents Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    5
                  </span>
                  Supporting Documents Checklist
                </h3>
                <div className="text-xs font-bold text-primary">
                  Document readiness: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {SUPPORTING_DOCUMENTS.map((doc, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      docChecked[idx]
                        ? "border-primary/40 bg-primary/5 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!docChecked[idx]}
                      onChange={() => toggleDoc(idx)}
                      className="mt-0.5 rounded border-border text-primary focus:ring-primary"
                    />
                    <span>{doc}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 6: Internal Validation Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Internal Validation Checklist
                </h3>
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Validation completion: {valCheckedCount} / {VALIDATION_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {VALIDATION_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      valChecked[idx]
                        ? "border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!valChecked[idx]}
                      onChange={() => toggleVal(idx)}
                      className="mt-0.5 rounded border-border text-emerald-600 focus:ring-emerald-500"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Summary Card & Actions (Column 3) */}
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    7
                  </span>
                  Live Record Summary & Actions
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{company}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Agency:</span>
                  <div className="font-semibold text-foreground">
                    {agencyName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">State / Jurisdiction:</span>
                  <div className="font-semibold text-foreground">
                    {state} / {jurisdiction}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Type / Department:</span>
                  <div className="font-semibold text-foreground">
                    {agencyType} / {administrativeDepartment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sector / Legal Basis:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {sectorsSummary || "None selected"} / {enablingAct || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-foreground">{verificationStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Engagement Purpose:</span>
                  <div className="font-semibold text-foreground">{engagementPurpose}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Scheme / Programme:</span>
                  <div className="font-semibold text-foreground">
                    {schemeProgrammeName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project / Opportunity:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {projectDescription || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Reference:</span>
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {projectReference || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Initiation / Deadline:</span>
                  <div className="font-semibold text-foreground">
                    {initiationDate || "Not entered"} / {targetDate || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Priority / Status:</span>
                  <div className="font-semibold text-foreground">
                    {priority} / {workflowStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Internal Owner:</span>
                  <div className="font-semibold text-foreground">
                    {internalOwner || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Next Follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {followupDate || "Not scheduled"}
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Document / Validation Progress:</span>
                  <div className="font-bold text-foreground">
                    {docCheckedCount}/8 · {valCheckedCount}/10
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={handleCopyJSON}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy Record Data
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handlePreview}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold text-foreground hover:bg-accent"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview Record
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Form
                  </button>
                </div>
              </div>

              {/* Prototype Disclaimer */}
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-[11px] text-muted-foreground leading-relaxed">
                <p>
                  <strong>Prototype disclaimer:</strong> this form does not independently verify
                  agency details, establish legal powers, submit applications, or store records
                  permanently. Persistent storage, role-based access, document uploads,
                  notifications, and government portal integrations require authorized ERP
                  services.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Government Missions</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
