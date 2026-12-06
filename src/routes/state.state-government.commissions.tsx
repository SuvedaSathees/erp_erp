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
export const Route = createFileRoute("/state/state-government/commissions")({
  head: () => ({
    meta: [
      { title: "Government Commissions Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of state government commissions, statutory bodies, inquiry panels, representations, and hearings.",
      },
    ],
  }),
  component: CommissionsPage,
});

const SECTOR_OPTIONS = [
  "EV Charging Infrastructure",
  "Energy / Electricity",
  "Industrial Development",
  "MSME / Startups",
  "Consumer Affairs",
  "Human Rights / Social Justice",
  "Women / Child Welfare",
  "Labour / Employment",
  "Environment",
  "Transport / Road Safety",
  "Public Grievance",
  "Competition / Market Regulation",
  "Public Procurement",
  "Infrastructure / Urban Development",
  "Other",
];

const SUPPORTING_DOCUMENTS = [
  "Official commission directory / contact source",
  "Enabling Act / rules / government notification",
  "Representation / petition / application copy",
  "Company incorporation and authorisation documents, if required",
  "Technical / policy evidence and supporting annexures",
  "Submission acknowledgement / case reference",
  "Hearing notice / official correspondence",
  "Final order / recommendation / response and closure evidence",
];

const VALIDATION_CHECKLIST = [
  "Official commission identity confirmed",
  "Commission's legal status and mandate checked",
  "Jurisdiction and subject-matter competence reviewed",
  "Applicable law / notification recorded",
  "Official contact details verified",
  "Representation route and eligibility checked",
  "Submission / hearing / response deadlines recorded",
  "Supporting evidence and authorisation reviewed",
  "Internal owner and follow-up assigned",
  "Final outcome supported by official records, where applicable",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in Progress",
  "Eligibility / Jurisdiction Review",
  "Drafting Representation",
  "Ready for Submission",
  "Submitted",
  "Acknowledged",
  "Hearing / Consultation Scheduled",
  "Awaiting Response",
  "Additional Information Required",
  "Order / Recommendation Received",
  "Action Required",
  "Closed",
];

function CommissionsPage() {
  // 1. Commission Identification
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [commissionType, setCommissionType] = useState("Statutory Commission");
  const [commissionName, setCommissionName] = useState("");
  const [administrativeDepartment, setAdministrativeDepartment] = useState("");
  const [parentBody, setParentBody] = useState("");
  const [jurisdiction, setJurisdiction] = useState("State");
  const [geographicCoverage, setGeographicCoverage] = useState("");
  const [mandate, setMandate] = useState("");
  const [enablingAct, setEnablingAct] = useState("");

  // 2. Leadership & Official Contact Directory
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [chairperson, setChairperson] = useState("");
  const [publicOfficeContact, setPublicOfficeContact] = useState("");
  const [officialDesignation, setOfficialDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officeTelephone, setOfficeTelephone] = useState("");
  const [officeAddress, setOfficeAddress] = useState("");
  const [informationSource, setInformationSource] = useState("Official government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Sector Relevance & Engagement Purpose
  const [selectedSectors, setSelectedSectors] = useState<Record<string, boolean>>({
    "EV Charging Infrastructure": true,
    "Energy / Electricity": true,
  });
  const [engagementPurpose, setEngagementPurpose] = useState(
    "Policy / Regulatory Representation"
  );
  const [subjectIssue, setSubjectIssue] = useState("");

  // 4. Representation, Hearing & Follow-up
  const [caseReference, setCaseReference] = useState("");
  const [hearingDate, setHearingDate] = useState("");
  const [responseDueDate, setResponseDueDate] = useState("");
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
      author: internalOwner || "Legal & Regulatory Lead",
    };
    setActivities([item, ...activities]);
    setNewActivityNote("");
    toast.success("Follow-up logged");
  };

  const handleCopyJSON = () => {
    const payload = {
      company,
      state,
      commissionType,
      commissionName,
      administrativeDepartment,
      parentBody,
      jurisdiction,
      geographicCoverage,
      mandate,
      enablingAct,
      officialWebsite,
      chairperson,
      publicOfficeContact,
      officialDesignation,
      officialEmail,
      officeTelephone,
      officeAddress,
      informationSource,
      verificationStatus,
      selectedSectors: Object.keys(selectedSectors).filter((k) => selectedSectors[k]),
      engagementPurpose,
      subjectIssue,
      caseReference,
      hearingDate,
      responseDueDate,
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
    toast.success("Commission Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    openPageViewer("Preview Record");
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setState("Tamil Nadu");
    setCommissionType("Statutory Commission");
    setCommissionName("");
    setAdministrativeDepartment("");
    setParentBody("");
    setJurisdiction("State");
    setGeographicCoverage("");
    setMandate("");
    setEnablingAct("");
    setOfficialWebsite("");
    setChairperson("");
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
    setEngagementPurpose("Policy / Regulatory Representation");
    setSubjectIssue("");
    setCaseReference("");
    setHearingDate("");
    setResponseDueDate("");
    setPriority("Normal");
    setInternalOwner("");
    setWorkflowStatus("Identified");
    setFollowupDate("");
    setInternalNotes("");
    setDocChecked({});
    setValChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Commissions Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Commissions"
      description="Commission directory · Representation tracking · Hearings & correspondence"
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
                Government Affairs → State Government → Commissions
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
            Use this form to record a commission&apos;s officially documented role and any relevant
            interaction with the company. A commission&apos;s authority, powers, and jurisdiction
            depend on its enabling law, notification, or applicable government order.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Commission Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Commission Identification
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
                  <label className="text-xs font-semibold text-foreground">Commission Type<RequiredMark /></label>
                  <select
                    value={commissionType}
                    onChange={(e) => setCommissionType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Statutory Commission">Statutory Commission</option>
                    <option value="Regulatory Commission">Regulatory Commission</option>
                    <option value="Inquiry Commission">Inquiry Commission</option>
                    <option value="Advisory Commission">Advisory Commission</option>
                    <option value="Sector-Specific Commission">Sector-Specific Commission</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Official Commission Name<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={commissionName}
                    onChange={(e) => setCommissionName(e.target.value)}
                    placeholder="e.g. Tamil Nadu Electricity Regulatory Commission (TNERC)"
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
                    Parent / Supervising Body
                  </label>
                  <input
                    type="text"
                    value={parentBody}
                    onChange={(e) => setParentBody(e.target.value)}
                    placeholder="e.g. State Legislature / Governor"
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
                    <option value="National / Interstate">National / Interstate</option>
                    <option value="Special Sectoral">Special Sectoral</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Geographic / Sector Coverage
                  </label>
                  <input
                    type="text"
                    value={geographicCoverage}
                    onChange={(e) => setGeographicCoverage(e.target.value)}
                    placeholder="State of Tamil Nadu / Grid Power"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Mandate & Functions
                  </label>
                  <textarea
                    rows={2}
                    value={mandate}
                    onChange={(e) => setMandate(e.target.value)}
                    placeholder="Describe legal authority, tariff regulation, grievance adjudication, advisory powers..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Enabling Act / Rule / Government Order
                  </label>
                  <input
                    type="text"
                    value={enablingAct}
                    onChange={(e) => setEnablingAct(e.target.value)}
                    placeholder="e.g. Electricity Act, 2003 / Tamil Nadu Act No. 24 of 1998"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Leadership & Official Contact Directory */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Leadership & Official Contact Directory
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
                  <label className="text-xs font-semibold text-foreground">
                    Chairperson / Head
                  </label>
                  <input
                    type="text"
                    value={chairperson}
                    onChange={(e) => setChairperson(e.target.value)}
                    placeholder="Name"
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
                    placeholder="Secretary / Registrar"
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
                    placeholder="e.g. Secretary to Commission"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    value={officialEmail}
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    placeholder="secy@commission.tn.gov.in"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    value={officeTelephone}
                    onChange={(e) => setOfficeTelephone(e.target.value)}
                    placeholder="044-28410000"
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
                    <option value="Court / Commission Order">Court / Commission Order</option>
                    <option value="Annual Report">Annual Report</option>
                    <option value="Direct Hearing Notice">Direct Hearing Notice</option>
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
                    <option value="Under Review">Under Review</option>
                    <option value="Term Expired / Reconstituting">
                      Term Expired / Reconstituting
                    </option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Official Office Address
                  </label>
                  <textarea
                    rows={2}
                    value={officeAddress}
                    onChange={(e) => setOfficeAddress(e.target.value)}
                    placeholder="Full address of Commission headquarters..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Sector Relevance & Engagement Purpose */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Sector Relevance & Engagement Purpose
                </h3>
              </div>

              <div className="text-xs text-muted-foreground">
                Select the topics relevant to the company&apos;s regulatory, policy, infrastructure,
                or public-interest engagement.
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
                    <option value="Policy / Regulatory Representation">
                      Policy / Regulatory Representation
                    </option>
                    <option value="Tariff Petition / Consultation">
                      Tariff Petition / Consultation
                    </option>
                    <option value="Grievance / Dispute Adjudication">
                      Grievance / Dispute Adjudication
                    </option>
                    <option value="Statutory Compliance Filing">Statutory Compliance Filing</option>
                    <option value="Public Hearing Submission">Public Hearing Submission</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Subject / Issue<RequiredMark />
                  </label>
                  <textarea
                    rows={2}
                    value={subjectIssue}
                    onChange={(e) => setSubjectIssue(e.target.value)}
                    placeholder="Describe specific regulatory issue, tariff representation, open access request, or hearing subject..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Representation, Hearing & Follow-up */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Representation, Hearing & Follow-up
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Representation / Petition / Case Reference
                  </label>
                  <input
                    type="text"
                    value={caseReference}
                    onChange={(e) => setCaseReference(e.target.value)}
                    placeholder="e.g. PET-2026-TNERC-09"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Hearing / Meeting Date
                  </label>
                  <input
                    type="date"
                    value={hearingDate}
                    onChange={(e) => setHearingDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Response / Action Due Date
                  </label>
                  <input
                    type="date"
                    value={responseDueDate}
                    onChange={(e) => setResponseDueDate(e.target.value)}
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
                    placeholder="Legal / Regulatory Lead"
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
                    placeholder="Legal strategy, hearing preparation notes, counsel briefing..."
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
                    placeholder="Add follow-up entry..."
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddActivity}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Follow-up Entry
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
                  Record Summary & Actions
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{company}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Commission:</span>
                  <div className="font-semibold text-foreground">
                    {commissionName || "Not entered"}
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
                    {commissionType} / {administrativeDepartment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Legal Basis:</span>
                  <div className="font-semibold text-foreground">
                    {enablingAct || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-foreground">{verificationStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Purpose:</span>
                  <div className="font-semibold text-foreground">{engagementPurpose}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Subject:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {subjectIssue || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Reference:</span>
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {caseReference || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Hearing / Due Date:</span>
                  <div className="font-semibold text-foreground">
                    {hearingDate || "Not scheduled"} / {responseDueDate || "Not entered"}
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
                  commission details, establish legal jurisdiction, submit representations, or store
                  records permanently. Persistent storage, access controls, document uploads,
                  reminders, and external government integrations require authorized ERP services.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Tribunals</span>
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
