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
  FileCheck,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/single-window-clearance")({
  head: () => ({
    meta: [
      { title: "Single Window Clearance Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track statutory approvals, registrations, licences, NOCs, interdepartmental queries, and clearance renewals through the state single-window system.",
      },
    ],
  }),
  component: SingleWindowClearancePage,
});

const SUPPORTING_DOCUMENTS = [
  "Company incorporation certificate and PAN",
  "Authorised signatory / board authorisation, if required",
  "Land ownership / lease / allotment documents",
  "Building plan and site layout",
  "Project report and process flow",
  "Machinery / equipment list and technical specifications",
  "Electrical load and utility requirement documents",
  "Fire safety plans and equipment details, if applicable",
  "Environmental / pollution-control documents, if applicable",
  "Water / wastewater / waste management details, if applicable",
  "Fee receipt and application acknowledgement",
  "Inspection reports / final approval / licence, when issued",
];

const INTERNAL_COMPLIANCE_CHECKLIST = [
  "Competent authority and approval applicability confirmed",
  "Latest official forms, fees, and requirements checked",
  "Site ownership / land use verified",
  "Project specifications and process details reviewed",
  "Mandatory supporting documents assembled",
  "Submission and payment acknowledgement filed",
  "Inspection and clarification deadlines tracked",
  "Approval conditions communicated to project team",
  "Validity, renewal and post-approval obligations recorded",
  "Final approval verified and safely archived",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Not Started",
  "Draft in Preparation",
  "Submitted",
  "Acknowledged",
  "Department Query Raised",
  "Query Responded",
  "Site Inspection Scheduled",
  "Inspection Completed",
  "Under Scrutiny / Review",
  "Approved / Clearance Issued",
  "Rejected / Resubmission Required",
  "Withdrawn",
];

function SingleWindowClearancePage() {
  // 1. Single Window Portal & Project Identification
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [portalName, setPortalName] = useState("");
  const [portalUrl, setPortalUrl] = useState("");
  const [nodalAuthority, setNodalAuthority] = useState("");
  const [responsibleDept, setResponsibleDept] = useState("");
  const [projectDescription, setProjectDescription] = useState(
    "EV charging equipment manufacturing and R&D facility"
  );
  const [projectSite, setProjectSite] = useState("Namakkal / Coimbatore, Tamil Nadu");
  const [siteStatus, setSiteStatus] = useState("Site selection in progress");
  const [businessActivity, setBusinessActivity] = useState("Manufacturing and R&D");
  const [siteOwnership, setSiteOwnership] = useState("To be determined");
  const [estimatedInvestment, setEstimatedInvestment] = useState("");

  // 2. Facility & Technical Requirements
  const [builtUpArea, setBuiltUpArea] = useState("");
  const [electricalLoad, setElectricalLoad] = useState("");
  const [waterRequirement, setWaterRequirement] = useState("");
  const [envApprovalApplicability, setEnvApprovalApplicability] = useState(
    "Applicability to be assessed"
  );

  // 3. Approval / Licence Record
  const [clearanceType, setClearanceType] = useState(
    "Factory / Industrial Establishment Approval"
  );
  const [regulatoryCategory, setRegulatoryCategory] = useState(
    "Factory / Industrial Establishment"
  );
  const [issuingAuthority, setIssuingAuthority] = useState("");
  const [applicationFormName, setApplicationFormName] = useState("");
  const [applicationRef, setApplicationRef] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [slaDueDate, setSlaDueDate] = useState("");
  const [decisionDate, setDecisionDate] = useState("");
  const [validityDate, setValidityDate] = useState("");
  const [applicationFee, setApplicationFee] = useState("");
  const [priority, setPriority] = useState("High");

  // 4. Application Status & Department Coordination
  const [officialStatus, setOfficialStatus] = useState("Not Started");
  const [internalOwner, setInternalOwner] = useState("");
  const [caseOfficer, setCaseOfficer] = useState("");
  const [officerEmail, setOfficerEmail] = useState("");
  const [applicationSource, setApplicationSource] = useState("Not yet verified");
  const [queriesClarifications, setQueriesClarifications] = useState("");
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
  const [compChecklist, setCompChecklist] = useState<Record<number, boolean>>({});

  const toggleDoc = (idx: number) => {
    setDocChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleComp = (idx: number) => {
    setCompChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const docCheckedCount = Object.values(docChecklist).filter(Boolean).length;
  const compCheckedCount = Object.values(compChecklist).filter(Boolean).length;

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
    setDistrict("Namakkal");
    setPortalName("");
    setPortalUrl("");
    setNodalAuthority("");
    setResponsibleDept("");
    setProjectDescription("EV charging equipment manufacturing and R&D facility");
    setProjectSite("Namakkal / Coimbatore, Tamil Nadu");
    setSiteStatus("Site selection in progress");
    setBusinessActivity("Manufacturing and R&D");
    setSiteOwnership("To be determined");
    setEstimatedInvestment("");
    setBuiltUpArea("");
    setElectricalLoad("");
    setWaterRequirement("");
    setEnvApprovalApplicability("Applicability to be assessed");
    setClearanceType("Factory / Industrial Establishment Approval");
    setRegulatoryCategory("Factory / Industrial Establishment");
    setIssuingAuthority("");
    setApplicationFormName("");
    setApplicationRef("");
    setSubmissionDate("");
    setSlaDueDate("");
    setDecisionDate("");
    setValidityDate("");
    setApplicationFee("");
    setPriority("High");
    setOfficialStatus("Not Started");
    setInternalOwner("");
    setCaseOfficer("");
    setOfficerEmail("");
    setApplicationSource("Not yet verified");
    setQueriesClarifications("");
    setFollowupDate("");
    setInternalNotes("");
    setActivityHistory([]);
    setDocChecklist({});
    setCompChecklist({});
    toast.info("Form reset to default values");
  };

  const handleCopyJSON = () => {
    const data = {
      recordId: "TN-SWC-2026-0033",
      companyEntity,
      stateName,
      district,
      portalName,
      portalUrl,
      nodalAuthority,
      responsibleDept,
      projectDescription,
      projectSite,
      siteStatus,
      businessActivity,
      siteOwnership,
      estimatedInvestment,
      builtUpArea,
      electricalLoad,
      waterRequirement,
      envApprovalApplicability,
      clearanceType,
      regulatoryCategory,
      issuingAuthority,
      applicationFormName,
      applicationRef,
      submissionDate,
      slaDueDate,
      decisionDate,
      validityDate,
      applicationFee,
      priority,
      officialStatus,
      internalOwner,
      caseOfficer,
      officerEmail,
      applicationSource,
      queriesClarifications,
      followupDate,
      internalNotes,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      complianceChecklistProgress: `${compCheckedCount}/${INTERNAL_COMPLIANCE_CHECKLIST.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Single Window Clearance record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(`Previewing Clearance: ${clearanceType} (${officialStatus})`);
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Single Window Clearance"
      description="Single Window Clearance · Pre-establishment & pre-operation clearances"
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
            <span className="font-semibold text-foreground">Single Window Clearance</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <Building2 className="h-3 w-3" />
              Regulatory Workflow
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              <Tag className="h-3 w-3" />
              {officialStatus}
            </span>
          </div>
        </div>

        {/* Header Title & Top Metrics */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <FileCheck className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Clearance & Approval Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Application tracking &middot; Department coordination &middot; Compliance deadlines
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4 border-t border-border pt-3 md:border-t-0 md:pt-0">
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Project Location
                </span>
                <div className="text-xs font-semibold text-foreground">
                  Namakkal / Coimbatore, Tamil Nadu
                </div>
                <span className="text-[10px] text-muted-foreground">{district} District</span>
              </div>
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Next Follow-up
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {followupDate || "Not scheduled"}
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {officialStatus} &middot; {priority}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            Create one record per approval or licence. Applicability depends on the proposed site, building, manufacturing processes, installed equipment, environmental category, and local rules. This register does not itself grant any approval.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Single Window Portal & Project Identification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Single Window Portal & Project Identification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record portal credentials, nodal authority, project site, and investment scope.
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
                    District
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Single Window Portal Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Guidance Tamil Nadu Single Window Portal (Biz TN)"
                    value={portalName}
                    onChange={(e) => setPortalName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Portal / Government Website
                  </label>
                  <div className="relative mt-1">
                    <Globe className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="url"
                      placeholder="https://easybusiness.tn.gov.in"
                      value={portalUrl}
                      onChange={(e) => setPortalUrl(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Nodal Single Window Authority
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Guidance Tamil Nadu / MSME Single Window Facilitation Committee"
                    value={nodalAuthority}
                    onChange={(e) => setNodalAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Responsible Department
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Directorate of Industrial Safety and Health (DISH) / TNPCB"
                    value={responsibleDept}
                    onChange={(e) => setResponsibleDept(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Site Status
                  </label>
                  <select
                    value={siteStatus}
                    onChange={(e) => setSiteStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Site selection in progress">Site selection in progress</option>
                    <option value="Land identified / under due diligence">
                      Land identified / under due diligence
                    </option>
                    <option value="Land allotted / purchased">Land allotted / purchased</option>
                    <option value="Leased premises">Leased premises</option>
                    <option value="Operational facility">Operational facility</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Business Activity
                  </label>
                  <input
                    type="text"
                    value={businessActivity}
                    onChange={(e) => setBusinessActivity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Site Ownership / Occupancy
                  </label>
                  <select
                    value={siteOwnership}
                    onChange={(e) => setSiteOwnership(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="To be determined">To be determined</option>
                    <option value="Owned by Company">Owned by Company</option>
                    <option value="Leased / Rented">Leased / Rented</option>
                    <option value="Government Allotted Plot">Government Allotted Plot</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Project Investment (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 25,00,00,000"
                      value={estimatedInvestment}
                      onChange={(e) => setEstimatedInvestment(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project Description <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project Site / Address
                  </label>
                  <textarea
                    rows={2}
                    value={projectSite}
                    onChange={(e) => setProjectSite(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 2. Facility & Technical Requirements */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Facility & Technical Requirements
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record plant footprint, electricity demand, water consumption, and pollution category.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Built-up / Plot Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Plot: 5 Acres / Built-up: 45,000 sq ft"
                    value={builtUpArea}
                    onChange={(e) => setBuiltUpArea(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Electrical Load Requirement
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 500 kVA / 11 kV HT Connection"
                    value={electricalLoad}
                    onChange={(e) => setElectricalLoad(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Water Requirement
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 15,000 Litres/Day (Process + Domestic)"
                    value={waterRequirement}
                    onChange={(e) => setWaterRequirement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Environmental Approval Applicability
                  </label>
                  <select
                    value={envApprovalApplicability}
                    onChange={(e) => setEnvApprovalApplicability(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Applicability to be assessed">Applicability to be assessed</option>
                    <option value="White Category (Exempted)">White Category (Exempted)</option>
                    <option value="Green Category">Green Category</option>
                    <option value="Orange Category">Orange Category</option>
                    <option value="Red Category">Red Category</option>
                    <option value="Consent to Establish (CTE) Required">
                      Consent to Establish (CTE) Required
                    </option>
                  </select>
                </div>
              </div>

              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Technical Advisory:</strong> Document process details such as surface treatment, chemical use, wastewater, DG sets, boilers, pressure equipment, and waste generation where relevant. Seek an official applicability determination rather than assuming an approval is or is not required.
                </p>
              </div>
            </div>

            {/* 3. Approval / Licence Record */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Approval / Licence Record
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record clearance category, issuing statutory authority, application references, and fees.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Clearance / Approval Type <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={clearanceType}
                    onChange={(e) => setClearanceType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Factory / Industrial Establishment Approval">
                      Factory / Industrial Establishment Approval
                    </option>
                    <option value="Building Plan Approval">Building Plan Approval</option>
                    <option value="Consent to Establish (CTE) - TNPCB">
                      Consent to Establish (CTE) - TNPCB
                    </option>
                    <option value="Fire Safety NOC">Fire Safety NOC</option>
                    <option value="Electricity Service Sanction">Electricity Service Sanction</option>
                    <option value="Water Supply & Sewerage Connection">
                      Water Supply & Sewerage Connection
                    </option>
                    <option value="Registration under Shops and Establishments Act">
                      Registration under Shops and Establishments Act
                    </option>
                    <option value="Boiler / Pressure Vessel Approval">
                      Boiler / Pressure Vessel Approval
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Regulatory Category
                  </label>
                  <select
                    value={regulatoryCategory}
                    onChange={(e) => setRegulatoryCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Factory / Industrial Establishment">
                      Factory / Industrial Establishment
                    </option>
                    <option value="Land & Planning">Land & Planning</option>
                    <option value="Environmental / Pollution">Environmental / Pollution</option>
                    <option value="Fire & Life Safety">Fire & Life Safety</option>
                    <option value="Utility Infrastructure">Utility Infrastructure</option>
                    <option value="Labour & Employment">Labour & Employment</option>
                    <option value="Specialized Machinery">Specialized Machinery</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Issuing / Competent Authority
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Directorate of Industrial Safety and Health (DISH)"
                    value={issuingAuthority}
                    onChange={(e) => setIssuingAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Form Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Form 1 (Approval of Site, Plans, & Machinery Layout)"
                    value={applicationFormName}
                    onChange={(e) => setApplicationFormName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Reference Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SWP-TN-2026-FCT-019"
                    value={applicationRef}
                    onChange={(e) => setApplicationRef(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Fee (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 15,000"
                      value={applicationFee}
                      onChange={(e) => setApplicationFee(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Submission Date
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
                    Official Due Date / SLA
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={slaDueDate}
                      onChange={(e) => setSlaDueDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Decision / Issue Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={decisionDate}
                      onChange={(e) => setDecisionDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Validity / Expiry Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={validityDate}
                      onChange={(e) => setValidityDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Application Status & Department Coordination */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Application Status & Department Coordination
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track official clearance status, department queries, case officers, and activity notes.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Status
                  </label>
                  <select
                    value={officialStatus}
                    onChange={(e) => setOfficialStatus(e.target.value)}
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
                    Official Contact / Case Officer
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Joint Director / Assistant Director"
                    value={caseOfficer}
                    onChange={(e) => setCaseOfficer(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Contact Email
                  </label>
                  <input
                    type="email"
                    placeholder="officer@dish.tn.gov.in"
                    value={officerEmail}
                    onChange={(e) => setOfficerEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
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

                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Outstanding Queries / Clarifications
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Record department scrutiny queries, additional document demands, or inspection clarifications..."
                    value={queriesClarifications}
                    onChange={(e) => setQueriesClarifications(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Internal Notes
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Schedule pre-inspection site visit with civil contractor..."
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
                      placeholder="Enter activity log, inspection outcome, or department call summary..."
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

            {/* 5. Supporting Documents Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      5
                    </span>
                    Supporting Documents Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Assemble and verify required statutory annexures and engineering layouts.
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

            {/* 6. Internal Compliance Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      6
                    </span>
                    Internal Compliance Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ensure post-approval covenants, renewal tracking, and archived records.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Compliance completion: {compCheckedCount} / {INTERNAL_COMPLIANCE_CHECKLIST.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {INTERNAL_COMPLIANCE_CHECKLIST.map((comp, idx) => {
                  const isChecked = !!compChecklist[idx];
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
                        onChange={() => toggleComp(idx)}
                        className="mt-0.5 rounded border-input text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>{comp}</span>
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
                    7
                  </span>
                  Live Record Summary & Actions
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Real-time status of statutory single window clearance.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Portal / Nodal Authority:</span>
                  <div className="font-semibold text-foreground">
                    {portalName || "Not entered"} / {nodalAuthority || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">State / District:</span>
                  <div className="font-semibold text-foreground">
                    {stateName} / {district}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project:</span>
                  <div className="font-semibold text-foreground line-clamp-2">
                    {projectDescription}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Site / Status:</span>
                  <div className="font-semibold text-foreground">
                    {projectSite} / {siteStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Business Activity:</span>
                  <div className="font-semibold text-foreground">{businessActivity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Investment:</span>
                  <div className="font-semibold text-foreground">
                    {estimatedInvestment ? `₹ ${estimatedInvestment}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Clearance Type:</span>
                  <div className="font-semibold text-foreground">{clearanceType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Category / Authority:</span>
                  <div className="font-semibold text-foreground">
                    {regulatoryCategory} / {issuingAuthority || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {applicationRef || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status / Priority:</span>
                  <div className="font-semibold text-foreground">
                    {officialStatus} / {priority}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Submission / Due Date:</span>
                  <div className="font-semibold text-foreground">
                    {submissionDate || "Not entered"} / {slaDueDate || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Decision / Validity:</span>
                  <div className="font-semibold text-foreground">
                    {decisionDate || "Not entered"} / {validityDate || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Environmental Applicability:</span>
                  <div className="font-semibold text-foreground">{envApprovalApplicability}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Next Follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {followupDate || "Not scheduled"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Internal Owner:</span>
                  <div className="font-semibold text-foreground">
                    {internalOwner || "Not assigned"}
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Readiness:</span>
                  <div className="font-bold text-foreground">
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} &middot; Compliance {compCheckedCount}/{INTERNAL_COMPLIANCE_CHECKLIST.length}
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
                  <strong>Prototype disclaimer:</strong> this form does not submit applications,
                  establish legal applicability, calculate official approval timelines, or store
                  data permanently. Verify the current portal, competent authority, statutory
                  requirements, fees, and deadlines before acting. Persistent ERP storage, secure
                  document uploads, and automated reminders require authorised system integration.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Inspection & Compliance Tracker</span>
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
