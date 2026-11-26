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
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/industrial-promotion-agencies")({
  head: () => ({
    meta: [
      { title: "Industrial Promotion Agency Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of industrial development corporations, investment promotion agencies, manufacturing incentives, industrial parks, land allotment, and single-window clearances.",
      },
    ],
  }),
  component: IndustrialPromotionAgenciesPage,
});

const SERVICES_OPTIONS = [
  "Investment Facilitation",
  "Industrial Land / Parks",
  "Manufacturing Incentives",
  "Single-Window Clearances",
  "MSME / Startup Support",
  "Capital Subsidy / Grants",
  "Power / Utility Facilitation",
  "Infrastructure Development",
  "Export Promotion",
  "Technology / R&D Support",
  "Skill Development",
  "Project Approvals",
  "Industrial Cluster Development",
  "Other",
];

const SUPPORTING_DOCUMENTS = [
  "Official agency directory / contact source",
  "Current industrial policy / scheme guidelines",
  "Company incorporation and statutory registration documents",
  "Company profile and product / manufacturing details",
  "Project report / DPR / financial projections",
  "Land / site / infrastructure requirement documents",
  "Application / single-window acknowledgement",
  "Official approval / allotment / incentive decision, if issued",
];

const VALIDATION_CHECKLIST = [
  "Official agency identity and mandate verified",
  "Current industrial policy identified",
  "Company and project eligibility reviewed",
  "Investment and location requirements checked",
  "Land / facility availability verified with official source",
  "Incentive conditions and exclusions reviewed",
  "Required approvals and application deadlines recorded",
  "Project report and supporting documents reviewed",
  "Internal owner and follow-up assigned",
  "Final decision supported by official written evidence",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in Progress",
  "Eligibility Assessment",
  "Investor Enquiry Preparation",
  "Application in Preparation",
  "Submitted",
  "Acknowledged",
  "Clarification Required",
  "Land / Site Assessment",
  "Under Evaluation",
  "Approved / Allotted",
  "Implementation in Progress",
  "On Hold",
  "Rejected / Not Eligible",
  "Closed",
];

function IndustrialPromotionAgenciesPage() {
  // 1. Agency Identification
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [agencyType, setAgencyType] = useState("Industrial Promotion Agency");
  const [officialAgencyName, setOfficialAgencyName] = useState("");
  const [adminDepartment, setAdminDepartment] = useState("");
  const [parentAuthority, setParentAuthority] = useState("");
  const [jurisdiction, setJurisdiction] = useState("State");
  const [targetDistrict, setTargetDistrict] = useState("Namakkal / Coimbatore");
  const [agencyMandate, setAgencyMandate] = useState("");

  // 2. Official Contact & Verification
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [facilitationContact, setFacilitationContact] = useState("");
  const [contactDesignation, setContactDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officeTelephone, setOfficeTelephone] = useState("");
  const [officeAddress, setOfficeAddress] = useState("");
  const [infoSource, setInfoSource] = useState("Official government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Industrial Services & Incentive Mapping
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Investment Facilitation",
    "Industrial Land / Parks",
    "Manufacturing Incentives",
  ]);
  const [engagementPurpose, setEngagementPurpose] = useState(
    "Manufacturing Investment Facilitation"
  );
  const [policyScheme, setPolicyScheme] = useState("");
  const [proposedProject, setProposedProject] = useState(
    "Autonomous robotic wireless EV charging systems and EVSE manufacturing"
  );

  // 4. Site Selection & Incentive Assessment
  const [preferredLocation, setPreferredLocation] = useState("Namakkal / Coimbatore");
  const [landRequirement, setLandRequirement] = useState("To be assessed");
  const [estimatedInvestment, setEstimatedInvestment] = useState("");
  const [applicationReference, setApplicationReference] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [deadlineDate, setDeadlineDate] = useState("");
  const [incentiveNotes, setIncentiveNotes] = useState("");

  // 5. Engagement Workflow & Follow-up
  const [priority, setPriority] = useState("High");
  const [internalOwner, setInternalOwner] = useState("");
  const [workflowStatus, setWorkflowStatus] = useState("Identified");
  const [followupDate, setFollowupDate] = useState("");

  // Activity History
  const [activityHistory, setActivityHistory] = useState<
    { id: string; date: string; user: string; note: string }[]
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");
  const [showAddActivity, setShowAddActivity] = useState(false);

  // Checklists
  const [docChecklist, setDocChecklist] = useState<Record<number, boolean>>({});
  const [valChecklist, setValChecklist] = useState<Record<number, boolean>>({});

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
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
    setAgencyType("Industrial Promotion Agency");
    setOfficialAgencyName("");
    setAdminDepartment("");
    setParentAuthority("");
    setJurisdiction("State");
    setTargetDistrict("Namakkal / Coimbatore");
    setAgencyMandate("");
    setOfficialWebsite("");
    setFacilitationContact("");
    setContactDesignation("");
    setOfficialEmail("");
    setOfficeTelephone("");
    setOfficeAddress("");
    setInfoSource("Official government website");
    setVerificationStatus("Pending Verification");
    setSelectedServices([
      "Investment Facilitation",
      "Industrial Land / Parks",
      "Manufacturing Incentives",
    ]);
    setEngagementPurpose("Manufacturing Investment Facilitation");
    setPolicyScheme("");
    setProposedProject(
      "Autonomous robotic wireless EV charging systems and EVSE manufacturing"
    );
    setPreferredLocation("Namakkal / Coimbatore");
    setLandRequirement("To be assessed");
    setEstimatedInvestment("");
    setApplicationReference("");
    setSubmissionDate("");
    setDeadlineDate("");
    setIncentiveNotes("");
    setPriority("High");
    setInternalOwner("");
    setWorkflowStatus("Identified");
    setFollowupDate("");
    setActivityHistory([]);
    setDocChecklist({});
    setValChecklist({});
    toast.info("Form reset to default values");
  };

  const handleCopyJSON = () => {
    const data = {
      recordId: "TN-IPA-2026-0038",
      companyEntity,
      stateName,
      agencyType,
      officialAgencyName,
      adminDepartment,
      parentAuthority,
      jurisdiction,
      targetDistrict,
      agencyMandate,
      officialWebsite,
      facilitationContact,
      contactDesignation,
      officialEmail,
      officeTelephone,
      officeAddress,
      infoSource,
      verificationStatus,
      selectedServices,
      engagementPurpose,
      policyScheme,
      proposedProject,
      preferredLocation,
      landRequirement,
      estimatedInvestment,
      applicationReference,
      submissionDate,
      deadlineDate,
      incentiveNotes,
      priority,
      internalOwner,
      workflowStatus,
      followupDate,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      validationChecklistProgress: `${valCheckedCount}/${VALIDATION_CHECKLIST.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Industrial Promotion Agency record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(
      `Previewing Agency: ${officialAgencyName || "Untitled Agency"} (${workflowStatus})`
    );
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Industrial Promotion Agencies"
      description="Industrial promotion agencies · Land allotment · Investment facilitation"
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
              Industrial Promotion Agencies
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
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Industrial Promotion Agency Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Investment facilitation &middot; Industrial infrastructure &middot; Incentive tracking
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4 border-t border-border pt-3 md:border-t-0 md:pt-0">
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Record ID
                </span>
                <div className="text-xs font-mono font-bold text-foreground">TN-IPA-2026-0038</div>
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

          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            Record the agency's verified mandate, relevant services, application routes, eligibility criteria, and official contacts. Incentives, land availability, approval powers, and deadlines must be confirmed against current official guidelines.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Agency Identification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Agency Identification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record administrative hierarchy, government department, jurisdiction, and primary statutory functions.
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
                    State / Union Territory <span className="text-destructive">*</span>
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
                    Agency Type <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={agencyType}
                    onChange={(e) => setAgencyType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Industrial Promotion Agency">Industrial Promotion Agency</option>
                    <option value="Industrial Development Corporation">Industrial Development Corporation</option>
                    <option value="Single-Window Agency">Single-Window Agency</option>
                    <option value="Investment Promotion Agency">Investment Promotion Agency</option>
                    <option value="Infrastructure Development Board">Infrastructure Development Board</option>
                    <option value="MSME Development Agency">MSME Development Agency</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Agency Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. State Industries Promotion Corporation of Tamil Nadu (SIPCOT)"
                    value={officialAgencyName}
                    onChange={(e) => setOfficialAgencyName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Administrative Department
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Industries, Investment Promotion & Commerce Department"
                    value={adminDepartment}
                    onChange={(e) => setAdminDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parent / Supervising Authority
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Government of Tamil Nadu"
                    value={parentAuthority}
                    onChange={(e) => setParentAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Jurisdiction <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="State">State</option>
                    <option value="District">District</option>
                    <option value="Regional">Regional</option>
                    <option value="Special Economic Zone (SEZ)">Special Economic Zone (SEZ)</option>
                    <option value="Industrial Corridor">Industrial Corridor</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Target District / Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Namakkal / Coimbatore / Sriperumbudur / Hosur"
                    value={targetDistrict}
                    onChange={(e) => setTargetDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Agency Mandate & Functions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe industrial park management, land allotment powers, single window clearances, and manufacturing incentive schemes..."
                    value={agencyMandate}
                    onChange={(e) => setAgencyMandate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 2. Official Contact & Verification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Official Contact & Verification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record official investor facilitation executives, contact directory, and verification sources.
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
                      placeholder="https://sipcot.tn.gov.in"
                      value={officialWebsite}
                      onChange={(e) => setOfficialWebsite(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Public / Investor Facilitation Contact
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Managing Director / Facilitation Officer"
                    value={facilitationContact}
                    onChange={(e) => setFacilitationContact(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Designation
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. General Manager (Land Allotment & Approvals)"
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
                      placeholder="md@sipcot.in / helpdesk@guidance.tn.gov.in"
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
                      placeholder="+91 44 2855 4702"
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
                    <option value="Official government website">Official government website</option>
                    <option value="State Government Portal">State Government Portal</option>
                    <option value="Gazette Notification">Gazette Notification</option>
                    <option value="Industry Summit / Brochure">Industry Summit / Brochure</option>
                    <option value="Direct Interaction">Direct Interaction</option>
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
                    Office Address
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter complete office address of headquarters or regional facilitation centre..."
                    value={officeAddress}
                    onChange={(e) => setOfficeAddress(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 3. Industrial Services & Incentive Mapping */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Industrial Services & Incentive Mapping
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select services relevant to the agency's verified mandate.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SERVICES_OPTIONS.map((srv) => {
                  const isChecked = selectedServices.includes(srv);
                  return (
                    <label
                      key={srv}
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
                        onChange={() => toggleService(srv)}
                        className="rounded border-input text-primary focus:ring-primary"
                      />
                      <span>{srv}</span>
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
                    <option value="Manufacturing Investment Facilitation">
                      Manufacturing Investment Facilitation
                    </option>
                    <option value="Industrial Land Allotment">Industrial Land Allotment</option>
                    <option value="Subsidy / Incentive Application">Subsidy / Incentive Application</option>
                    <option value="Single-Window Clearance">Single-Window Clearance</option>
                    <option value="Infrastructure / Utility Support">Infrastructure / Utility Support</option>
                    <option value="R&D / Innovation Partnership">R&D / Innovation Partnership</option>
                    <option value="Policy Representation">Policy Representation</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Policy / Scheme / Programme
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu EV Policy / Industrial Policy 2021"
                    value={policyScheme}
                    onChange={(e) => setPolicyScheme(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Industrial Project <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe manufacturing facility, autonomous wireless EV charging technology, assembly line, laboratory, or planned facility..."
                    value={proposedProject}
                    onChange={(e) => setProposedProject(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 4. Site Selection & Incentive Assessment */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Site Selection & Incentive Assessment
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Plan industrial location, land footprint, estimated capex, and policy eligibility criteria.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Preferred Industrial Location
                  </label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. Namakkal / Coimbatore / Hosur Industrial Park"
                      value={preferredLocation}
                      onChange={(e) => setPreferredLocation(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Land / Facility Requirement
                  </label>
                  <select
                    value={landRequirement}
                    onChange={(e) => setLandRequirement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Ready-built Factory Shed (5,000–15,000 sq ft)">
                      Ready-built Factory Shed (5,000–15,000 sq ft)
                    </option>
                    <option value="Industrial Land Allotment (2–5 Acres)">
                      Industrial Land Allotment (2–5 Acres)
                    </option>
                    <option value="Industrial Land Allotment (5–10 Acres)">
                      Industrial Land Allotment (5–10 Acres)
                    </option>
                    <option value="Land in EV Cluster / Park">Land in EV Cluster / Park</option>
                    <option value="Custom Lease / Purchase">Custom Lease / Purchase</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Project Investment
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. ₹ 15,00,00,000"
                      value={estimatedInvestment}
                      onChange={(e) => setEstimatedInvestment(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Project Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SIPCOT/APP/EV-2026/089"
                    value={applicationReference}
                    onChange={(e) => setApplicationReference(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Initiation / Submission Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={submissionDate}
                      onChange={(e) => setSubmissionDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Deadline / Target Date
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

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Internal Notes on Incentive Applicability
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter notes on capital subsidy, stamp duty exemption, electricity tax exemption, or special package eligibility..."
                    value={incentiveNotes}
                    onChange={(e) => setIncentiveNotes(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Incentive Advisory:</strong> Do not treat an incentive as approved or guaranteed. Eligibility may depend on the current policy, enterprise classification, location, investment size, employment, product category, application timing, and other conditions.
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
                  Track investor facilitation status, internal assignments, deadlines, and activity logs.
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
                      placeholder="Enter activity log, investor meeting notes, or follow-up action..."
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
                    Mark items available in the approved company repository.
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
                    Verify statutory eligibility, policy constraints, and formal board review items.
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
                  Real-time synchronization of agency facilitation profile.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Agency:</span>
                  <div className="font-semibold text-foreground">
                    {officialAgencyName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">State / Jurisdiction:</span>
                  <div className="font-semibold text-foreground">
                    {stateName} / {jurisdiction}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Agency Type:</span>
                  <div className="font-semibold text-foreground">{agencyType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Department:</span>
                  <div className="font-semibold text-foreground">
                    {adminDepartment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sector:</span>
                  <div className="font-semibold text-foreground">
                    EV Charging Equipment / Manufacturing
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-amber-600 dark:text-amber-400">
                    {verificationStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Services:</span>
                  <div className="font-semibold text-foreground">
                    {selectedServices.length > 0
                      ? selectedServices.slice(0, 3).join(", ") +
                        (selectedServices.length > 3 ? ` +${selectedServices.length - 3} more` : "")
                      : "None selected"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Engagement Purpose:</span>
                  <div className="font-semibold text-foreground">{engagementPurpose}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Programme:</span>
                  <div className="font-semibold text-foreground">
                    {policyScheme || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project:</span>
                  <div className="font-semibold text-foreground line-clamp-2">
                    {proposedProject}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Location / Land Requirement:</span>
                  <div className="font-semibold text-foreground">
                    {preferredLocation} / {landRequirement}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Estimated Investment:</span>
                  <div className="font-semibold text-foreground">
                    {estimatedInvestment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {applicationReference || "Not assigned"}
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
                  <strong>Prototype disclaimer:</strong> this form does not independently verify
                  agency details, establish incentive eligibility, confirm land availability, submit
                  applications, or store records permanently. Persistent storage, role-based access,
                  document uploads, reminders, and government portal integrations require authorised
                  ERP services.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Single-Window Clearance Agencies</span>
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
