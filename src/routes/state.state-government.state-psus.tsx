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
  AlertCircle,
  FileCheck2,
  Tag,
  DollarSign,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/state-psus")({
  head: () => ({
    meta: [
      { title: "State PSU Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a structured register of State Government Public Sector Undertakings (PSUs), state-owned companies, utilities, transport undertakings, procurement, and vendor tracking.",
      },
    ],
  }),
  component: StatePsusPage,
});

const SECTOR_OPTIONS = [
  "EV Charging Infrastructure",
  "Electricity Generation / Distribution",
  "Renewable Energy",
  "Transport / Mobility",
  "Highways / Infrastructure",
  "Industrial Development",
  "Manufacturing",
  "Water / Utilities",
  "Housing / Urban Development",
  "Ports / Logistics",
  "Tourism / Hospitality",
  "Agriculture / Food Processing",
  "Mining / Minerals",
  "Public Procurement",
  "Digital Infrastructure",
  "Other",
];

const SUPPORTING_DOCUMENTS = [
  "Official PSU directory / ownership evidence",
  "Company incorporation and statutory registration documents",
  "MSME / Udyam / startup certificates, if applicable",
  "Vendor registration requirements and application",
  "Technical specifications / datasheets / compliance matrix",
  "Financial statements / turnover / solvency evidence, if required",
  "Tender / proposal / submission acknowledgement",
  "Official evaluation / award / contract / closure evidence",
];

const VALIDATION_CHECKLIST = [
  "Official PSU identity and legal name verified",
  "Ownership and government relationship verified",
  "Administrative department confirmed where applicable",
  "Business mandate and sector relevance reviewed",
  "Official contact details verified",
  "Vendor eligibility and registration requirements reviewed",
  "Tender criteria and deadlines checked",
  "Technical and financial documents prepared",
  "Internal owner and follow-up assigned",
  "Procurement outcome supported by official evidence",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in Progress",
  "Opportunity Assessment",
  "Vendor Registration in Progress",
  "Tender / Proposal Preparation",
  "Submitted",
  "Acknowledged",
  "Technical / Commercial Evaluation",
  "Clarification Required",
  "Negotiation / Discussion",
  "Awarded / Approved",
  "Implementation in Progress",
  "On Hold",
  "Unsuccessful / Not Selected",
  "Closed",
];

function StatePsusPage() {
  // 1. PSU Identification & Ownership
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [psuClassification, setPsuClassification] = useState("State Government Company");
  const [officialPsuName, setOfficialPsuName] = useState("");
  const [registeredLegalName, setRegisteredLegalName] = useState("");
  const [ownershipClassification, setOwnershipClassification] = useState("State Government-owned");
  const [jurisdiction, setJurisdiction] = useState("State");
  const [adminDepartment, setAdminDepartment] = useState("");
  const [cinNumber, setCinNumber] = useState("");
  const [businessActivity, setBusinessActivity] = useState("");
  const [mandateOperations, setMandateOperations] = useState("");

  // 2. Leadership & Official Contact Directory
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [chairperson, setChairperson] = useState("");
  const [managingDirector, setManagingDirector] = useState("");
  const [procurementContact, setProcurementContact] = useState("");
  const [contactDesignation, setContactDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officeTelephone, setOfficeTelephone] = useState("");
  const [officeAddress, setOfficeAddress] = useState("");
  const [infoSource, setInfoSource] = useState("Official PSU / government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Sector Mapping & Business Relevance
  const [selectedSectors, setSelectedSectors] = useState<string[]>([
    "EV Charging Infrastructure",
    "Electricity Generation / Distribution",
  ]);
  const [engagementPurpose, setEngagementPurpose] = useState("Project / Infrastructure Partnership");
  const [opportunityDescription, setOpportunityDescription] = useState("");

  // 4. Vendor Registration & Procurement
  const [procurementReadiness, setProcurementReadiness] = useState("Not Assessed");
  const [vendorRegistrationStatus, setVendorRegistrationStatus] = useState("Not Started");
  const [tenderReference, setTenderReference] = useState("");
  const [startDate, setStartDate] = useState("");
  const [deadlineDate, setDeadlineDate] = useState("");
  const [opportunityValue, setOpportunityValue] = useState("");

  // 5. Engagement Workflow & Follow-up
  const [priority, setPriority] = useState("High");
  const [internalOwner, setInternalOwner] = useState("");
  const [workflowStatus, setWorkflowStatus] = useState("Identified");
  const [followupDate, setFollowupDate] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  // Activity History
  const [activityHistory, setActivityHistory] = useState<
    { id: string; date: string; user: string; note: string }[]
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");
  const [showAddActivity, setShowAddActivity] = useState(false);

  // Checklists
  const [docChecklist, setDocChecklist] = useState<Record<number, boolean>>({});
  const [valChecklist, setValChecklist] = useState<Record<number, boolean>>({});

  const toggleSector = (sector: string) => {
    setSelectedSectors((prev) =>
      prev.includes(sector) ? prev.filter((s) => s !== sector) : [...prev, sector]
    );
  };

  const toggleDoc = (idx: number) => {
    setDocChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleVal = (idx: number) => {
    setValChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const docCheckedCount = Object.values(docChecklist).filter(Boolean).length;
  const valCheckedCount = Object.values(valChecklist).filter(Boolean).length;

  const handleAddActivity = () => {
    if (!newActivityNote.trim()) {
      toast.error("Please enter activity notes");
      return;
    }
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      user: internalOwner || "ERP User",
      note: newActivityNote.trim(),
    };
    setActivityHistory([newEntry, ...activityHistory]);
    setNewActivityNote("");
    setShowAddActivity(false);
    toast.success("Activity logged successfully");
  };

  const handleDeleteActivity = (id: string) => {
    setActivityHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setCompanyEntity("Magnertia Private Limited");
    setStateName("Tamil Nadu");
    setPsuClassification("State Government Company");
    setOfficialPsuName("");
    setRegisteredLegalName("");
    setOwnershipClassification("State Government-owned");
    setJurisdiction("State");
    setAdminDepartment("");
    setCinNumber("");
    setBusinessActivity("");
    setMandateOperations("");
    setOfficialWebsite("");
    setChairperson("");
    setManagingDirector("");
    setProcurementContact("");
    setContactDesignation("");
    setOfficialEmail("");
    setOfficeTelephone("");
    setOfficeAddress("");
    setInfoSource("Official PSU / government website");
    setVerificationStatus("Pending Verification");
    setSelectedSectors(["EV Charging Infrastructure", "Electricity Generation / Distribution"]);
    setEngagementPurpose("Project / Infrastructure Partnership");
    setOpportunityDescription("");
    setProcurementReadiness("Not Assessed");
    setVendorRegistrationStatus("Not Started");
    setTenderReference("");
    setStartDate("");
    setDeadlineDate("");
    setOpportunityValue("");
    setPriority("High");
    setInternalOwner("");
    setWorkflowStatus("Identified");
    setFollowupDate("");
    setInternalNotes("");
    setActivityHistory([]);
    setDocChecklist({});
    setValChecklist({});
    toast.info("Form reset to default values");
  };

  const handleCopyJSON = () => {
    const data = {
      recordId: "TN-SPSU-2026-0042",
      companyEntity,
      stateName,
      psuClassification,
      officialPsuName,
      registeredLegalName,
      ownershipClassification,
      jurisdiction,
      adminDepartment,
      cinNumber,
      businessActivity,
      mandateOperations,
      officialWebsite,
      chairperson,
      managingDirector,
      procurementContact,
      contactDesignation,
      officialEmail,
      officeTelephone,
      officeAddress,
      infoSource,
      verificationStatus,
      selectedSectors,
      engagementPurpose,
      opportunityDescription,
      procurementReadiness,
      vendorRegistrationStatus,
      tenderReference,
      startDate,
      deadlineDate,
      opportunityValue,
      priority,
      internalOwner,
      workflowStatus,
      followupDate,
      internalNotes,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      validationChecklistProgress: `${valCheckedCount}/${VALIDATION_CHECKLIST.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("State PSU record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(`Previewing State PSU: ${officialPsuName || "Untitled PSU"} (${workflowStatus})`);
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="State PSUs"
      description="Public-sector enterprise directory · Commercial supply chain · Joint venture engagement"
      tabs={<StateGovernmentTabBar />}
    >
<div className="flex-1 space-y-4 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span>Government Affairs</span>
            <span>&rarr;</span>
            <span>State Government</span>
            <span>&rarr;</span>
            <span className="font-semibold text-foreground">
              State Public Sector Undertakings (PSUs)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <Building2 className="h-3 w-3" />
              State Government
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Clock className="h-3 w-3" />
              {verificationStatus}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              <Tag className="h-3 w-3" />
              {workflowStatus}
            </span>
          </div>
        </div>

        {/* Header Title & Top Metrics */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Building className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    State PSU Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Public enterprise directory &middot; Procurement &middot; Vendor & partnership tracking
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4 border-t border-border pt-3 md:border-t-0 md:pt-0">
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Record ID
                </span>
                <div className="text-xs font-mono font-bold text-foreground">TN-SPSU-2026-0042</div>
                <span className="text-[10px] text-muted-foreground">Generated by ERP</span>
              </div>
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Next Follow-up
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {followupDate || "Not scheduled"}
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {workflowStatus} &middot; {priority}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. PSU Identification & Ownership */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  PSU Identification & Ownership
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record statutory details, government ownership classification, parent department, and corporate registration.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Company / Legal Entity <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={companyEntity}
                    onChange={(e) => setCompanyEntity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    State <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    PSU Classification <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={psuClassification}
                    onChange={(e) => setPsuClassification(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="State Government Company">State Government Company</option>
                    <option value="Statutory Corporation">Statutory Corporation</option>
                    <option value="State Board / Undertaking">State Board / Undertaking</option>
                    <option value="Joint Sector Company">Joint Sector Company</option>
                    <option value="Infrastructure Enterprise">Infrastructure Enterprise</option>
                    <option value="Transport Undertaking">Transport Undertaking</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official PSU Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu Generation and Distribution Corporation (TANGEDCO)"
                    value={officialPsuName}
                    onChange={(e) => setOfficialPsuName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Registered Legal Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu Generation and Distribution Corporation Limited"
                    value={registeredLegalName}
                    onChange={(e) => setRegisteredLegalName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Ownership Classification
                  </label>
                  <select
                    value={ownershipClassification}
                    onChange={(e) => setOwnershipClassification(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="State Government-owned">State Government-owned</option>
                    <option value="Majority State-owned (51%+)">Majority State-owned (51%+)</option>
                    <option value="Joint Venture with Central / Private">Joint Venture with Central / Private</option>
                    <option value="Wholly Owned Subsidiary">Wholly Owned Subsidiary</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Jurisdiction
                  </label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="State">State</option>
                    <option value="Regional">Regional</option>
                    <option value="Multi-State">Multi-State</option>
                    <option value="National">National</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Administrative Department
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Energy Department / Industries Department"
                    value={adminDepartment}
                    onChange={(e) => setAdminDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    CIN / Registration Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. U40109TN2009SGC073746"
                    value={cinNumber}
                    onChange={(e) => setCinNumber(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Sector / Business Activity
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Electricity Distribution, Generation, Transmission"
                    value={businessActivity}
                    onChange={(e) => setBusinessActivity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Mandate & Business Operations
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe the PSU mandate, operational scope, key infrastructure assets, and public service obligations..."
                    value={mandateOperations}
                    onChange={(e) => setMandateOperations(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 2. Leadership & Official Contact Directory */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Leadership & Official Contact Directory
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record official website, board leadership, procurement executives, and verified official contacts.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Website
                  </label>
                  <div className="relative mt-1">
                    <Globe className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="url"
                      placeholder="https://tangedco.gov.in"
                      value={officialWebsite}
                      onChange={(e) => setOfficialWebsite(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Chairperson
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Chairperson / Additional Chief Secretary"
                    value={chairperson}
                    onChange={(e) => setChairperson(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Managing Director / CEO
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Managing Director / CEO"
                    value={managingDirector}
                    onChange={(e) => setManagingDirector(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Public / Procurement Contact
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Chief Engineer / General Manager (Procurement)"
                    value={procurementContact}
                    onChange={(e) => setProcurementContact(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Designation
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Chief Engineer / Materials Management"
                    value={contactDesignation}
                    onChange={(e) => setContactDesignation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Email
                  </label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="procurement@psu.tn.gov.in"
                      value={officialEmail}
                      onChange={(e) => setOfficialEmail(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Office Telephone
                  </label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="+91 44 2852 0131"
                      value={officeTelephone}
                      onChange={(e) => setOfficeTelephone(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Information Source <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={infoSource}
                    onChange={(e) => setInfoSource(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Official PSU / government website">Official PSU / government website</option>
                    <option value="State Government Portal">State Government Portal</option>
                    <option value="ROC / MCA filing">ROC / MCA filing</option>
                    <option value="Public Notice / Gazette">Public Notice / Gazette</option>
                    <option value="Industry Directory">Industry Directory</option>
                    <option value="Direct Communication">Direct Communication</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Verification Status <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Verified">Verified</option>
                    <option value="Disputed">Disputed</option>
                    <option value="Obsolete">Obsolete</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Registered / Head Office Address
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter complete registered office or head office address with postal code..."
                    value={officeAddress}
                    onChange={(e) => setOfficeAddress(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 3. Sector Mapping & Business Relevance */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Sector Mapping & Business Relevance
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select all sectors relevant to the PSU's verified activities or a potential collaboration.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SECTOR_OPTIONS.map((sector) => {
                  const isChecked = selectedSectors.includes(sector);
                  return (
                    <label
                      key={sector}
                      className={cn(
                        "flex items-center gap-2 rounded-lg border p-2 text-xs cursor-pointer transition-colors",
                        isChecked
                          ? "border-primary/50 bg-primary/5 text-foreground font-medium"
                          : "border-border hover:bg-muted/50 text-muted-foreground"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleSector(sector)}
                        className="rounded border-input text-primary focus:ring-primary"
                      />
                      <span>{sector}</span>
                    </label>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Engagement Purpose <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={engagementPurpose}
                    onChange={(e) => setEngagementPurpose(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Project / Infrastructure Partnership">Project / Infrastructure Partnership</option>
                    <option value="Vendor Registration">Vendor Registration</option>
                    <option value="Public Tender / Procurement">Public Tender / Procurement</option>
                    <option value="Pilot Project">Pilot Project</option>
                    <option value="Technology Demonstration">Technology Demonstration</option>
                    <option value="Land / Site Allocation">Land / Site Allocation</option>
                    <option value="Policy Representation">Policy Representation</option>
                    <option value="CSR / Community Partnership">CSR / Community Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Opportunity / Requirement Description <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe potential collaboration, pilot project, vendor registration or charging infrastructure rollout..."
                    value={opportunityDescription}
                    onChange={(e) => setOpportunityDescription(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 4. Vendor Registration & Procurement */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Vendor Registration & Procurement
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track vendor empanelment status, tender references, deadlines, and opportunity valuation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Procurement Readiness
                  </label>
                  <select
                    value={procurementReadiness}
                    onChange={(e) => setProcurementReadiness(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Not Assessed">Not Assessed</option>
                    <option value="Readiness Review Complete">Readiness Review Complete</option>
                    <option value="Eligible">Eligible</option>
                    <option value="Ineligible">Ineligible</option>
                    <option value="Documentation Pending">Documentation Pending</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Vendor Registration Status
                  </label>
                  <select
                    value={vendorRegistrationStatus}
                    onChange={(e) => setVendorRegistrationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Approved / Empanelled">Approved / Empanelled</option>
                    <option value="Rejected / Renewal Due">Rejected / Renewal Due</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Tender / Vendor / Project Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TANGEDCO/SPEC/EV-04/2026"
                    value={tenderReference}
                    onChange={(e) => setTenderReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Opportunity Value
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. ₹ 5,00,00,000"
                      value={opportunityValue}
                      onChange={(e) => setOpportunityValue(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Engagement Start Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Tender / Action Deadline
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={deadlineDate}
                      onChange={(e) => setDeadlineDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Vendor Notice:</strong> Vendor registration does not guarantee tender eligibility, award, or contract. Validate each tender's eligibility, technical specifications, financial criteria, and submission deadline independently.
                </p>
              </div>
            </div>

            {/* 5. Engagement Workflow & Follow-up */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    5
                  </span>
                  Engagement Workflow & Follow-up
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Manage workflow progression, internal assignments, deadlines, and activity logs.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Owner <span className="text-destructive">*</span>
                  </label>
                  <div className="relative mt-1">
                    <UserCheck className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Name or ERP User ID"
                      value={internalOwner}
                      onChange={(e) => setInternalOwner(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Workflow Status
                  </label>
                  <select
                    value={workflowStatus}
                    onChange={(e) => setWorkflowStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {WORKFLOW_STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Next Follow-up Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={followupDate}
                      onChange={(e) => setFollowupDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Internal Notes / Next Actions
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Schedule meeting with CE (Procurement); prepare EV charger compliance matrix..."
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Activity History Section */}
              <div className="pt-2 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-foreground">
                    Activity History ({activityHistory.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAddActivity(!showAddActivity)}
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-medium"
                  >
                    <Plus className="h-3 w-3" />
                    Add Activity History
                  </button>
                </div>

                {showAddActivity && (
                  <div className="mb-3 p-3 rounded-lg border border-border bg-muted/30 space-y-2">
                    <textarea
                      rows={2}
                      placeholder="Enter activity log, meeting summary, or action item..."
                      value={newActivityNote}
                      onChange={(e) => setNewActivityNote(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddActivity(false)}
                        className="px-2.5 py-1 text-xs rounded border border-border hover:bg-muted"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleAddActivity}
                        className="px-2.5 py-1 text-xs rounded bg-primary text-primary-foreground font-semibold hover:bg-primary/90"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                )}

                {activityHistory.length === 0 ? (
                  <p className="text-xs text-muted-foreground italic">No activity recorded yet.</p>
                ) : (
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {activityHistory.map((act) => (
                      <div
                        key={act.id}
                        className="flex items-start justify-between rounded-lg border border-border/60 bg-muted/20 p-2 text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2 font-medium text-foreground">
                            <span>{act.user}</span>
                            <span className="text-[10px] text-muted-foreground">{act.date}</span>
                          </div>
                          <p className="text-muted-foreground mt-0.5">{act.note}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteActivity(act.id)}
                          className="text-muted-foreground hover:text-destructive p-1"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 6. Supporting Documents Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      6
                    </span>
                    Supporting Documents Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Mark items available in the approved company repository. This checklist does not upload files.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>Document readiness: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SUPPORTING_DOCUMENTS.map((doc, idx) => {
                  const isChecked = !!docChecklist[idx];
                  return (
                    <label
                      key={idx}
                      className={cn(
                        "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                        isChecked
                          ? "border-primary/50 bg-primary/5 text-foreground font-medium"
                          : "border-border hover:bg-muted/50 text-muted-foreground"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleDoc(idx)}
                        className="mt-0.5 rounded border-input text-primary focus:ring-primary"
                      />
                      <span>{doc}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 7. Internal Validation Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      7
                    </span>
                    Internal Validation Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ensure mandatory verifications, approvals, and legal reviews are completed before proceeding.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Validation completion: {valCheckedCount} / {VALIDATION_CHECKLIST.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {VALIDATION_CHECKLIST.map((val, idx) => {
                  const isChecked = !!valChecklist[idx];
                  return (
                    <label
                      key={idx}
                      className={cn(
                        "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                        isChecked
                          ? "border-emerald-500/50 bg-emerald-500/5 text-foreground font-medium"
                          : "border-border hover:bg-muted/50 text-muted-foreground"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleVal(idx)}
                        className="mt-0.5 rounded border-input text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>{val}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Record Summary & Actions */}
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4 sticky top-6">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    8
                  </span>
                  Live Record Summary & Actions
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Real-time synchronization of state PSU intelligence.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">PSU Name:</span>
                  <div className="font-semibold text-foreground">
                    {officialPsuName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">State / Jurisdiction:</span>
                  <div className="font-semibold text-foreground">
                    {stateName} / {jurisdiction}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Classification:</span>
                  <div className="font-semibold text-foreground">{psuClassification}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Ownership:</span>
                  <div className="font-semibold text-foreground">{ownershipClassification}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Department:</span>
                  <div className="font-semibold text-foreground">
                    {adminDepartment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">CIN / Registration:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {cinNumber || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sector:</span>
                  <div className="font-semibold text-foreground">
                    {selectedSectors.length > 0
                      ? selectedSectors.slice(0, 2).join(", ") +
                        (selectedSectors.length > 2 ? ` +${selectedSectors.length - 2} more` : "")
                      : "None selected"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-amber-600 dark:text-amber-400">
                    {verificationStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Engagement Purpose:</span>
                  <div className="font-semibold text-foreground">{engagementPurpose}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Opportunity:</span>
                  <div className="font-semibold text-foreground line-clamp-2">
                    {opportunityDescription || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Procurement / Vendor Status:</span>
                  <div className="font-semibold text-foreground">
                    {procurementReadiness} / {vendorRegistrationStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {tenderReference || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Estimated Value:</span>
                  <div className="font-semibold text-foreground">
                    {opportunityValue || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Deadline / Follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {deadlineDate || "Not entered"} / {followupDate || "Not scheduled"}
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
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Document / Validation Progress:</span>
                  <div className="font-bold text-foreground">
                    {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} &middot; {valCheckedCount}/{VALIDATION_CHECKLIST.length}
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
                  <strong>Prototype disclaimer:</strong> this form does not independently verify PSU
                  ownership, confirm live tenders, submit vendor registrations, or save records permanently.
                  Persistent storage, role-based access, document uploads, reminders, and government
                  procurement integrations require authorised ERP services.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>State Government Joint Ventures (JVs)</span>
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
