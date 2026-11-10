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
  Ruler,
  HardHat,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/building-approval")({
  head: () => ({
    meta: [
      { title: "Building Permission Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track building plan approval, land-use compliance, planning permission, construction permits, fire safety coordination, and completion certificates.",
      },
    ],
  }),
  component: BuildingApprovalPage,
});

const SUPPORTING_DOCUMENTS = [
  "Land ownership / registered lease / allotment documents",
  "Latest land record, survey and plot details",
  "Land-use / zoning confirmation",
  "Site plan and location plan",
  "Architectural drawings and floor plans",
  "Building elevations, sections and area statement",
  "Setback, access road, parking and circulation plan",
  "Structural design / stability documents, as applicable",
  "Machinery layout and manufacturing process plan",
  "Fire safety layout and emergency access plan, if applicable",
  "Electrical load and utility layout",
  "Water supply, drainage and sanitation plan",
  "Environmental / pollution-control documents, if applicable",
  "Architect / engineer registration and declarations",
  "Application fee receipt and submission acknowledgement",
  "Final approved drawings, permit and completion documents",
];

const COMPLIANCE_CHECKLIST = [
  "Competent local / planning authority identified",
  "Land use and development restrictions confirmed",
  "Applicable planning and building rules checked",
  "Registered design professionals engaged where required",
  "Drawings and area calculations reviewed",
  "Structural design and safety requirements addressed",
  "Fire safety and access requirements assessed",
  "Utility and electrical room requirements coordinated",
  "Environmental and other NOC applicability assessed",
  "Construction started only after required permissions",
  "As-built deviations reviewed and approved where required",
  "Completion / occupancy requirements closed before use where applicable",
];

const APPLICATION_STATUS_OPTIONS = [
  "Draft",
  "Plan Submitted",
  "Scrutiny & Field Inspection",
  "Demand Notice for Charges",
  "Plan Sanctioned / Permit Issued",
  "Construction Underway",
  "Plinth Inspection Completed",
  "Completion Certificate Applied",
  "Occupancy Certificate Issued",
  "Revoked / Resubmission Required",
];

function BuildingApprovalPage() {
  // 1. Applicant & Site Identification
  const [applicantEntity, setApplicantEntity] = useState("Magnertia Private Limited");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [localBodyArea, setLocalBodyArea] = useState("");
  const [approvalAuthority, setApprovalAuthority] = useState("");
  const [siteAddress, setSiteAddress] = useState("Namakkal, Tamil Nadu");
  const [surveyPlotNo, setSurveyPlotNo] = useState("");
  const [proposedProject, setProposedProject] = useState(
    "Autonomous robotic wireless EV charging equipment manufacturing and R&D facility"
  );
  const [landOwnership, setLandOwnership] = useState("Owned / leased — to be confirmed");
  const [permittedLandUse, setPermittedLandUse] = useState("Industrial — confirmation pending");

  // 2. Building Classification & Design Parameters
  const [approvalType, setApprovalType] = useState("Building Plan Approval");
  const [buildingType, setBuildingType] = useState("Industrial building");
  const [primaryUse, setPrimaryUse] = useState("Manufacturing + R&D");
  const [plotArea, setPlotArea] = useState("");
  const [builtUpArea, setBuiltUpArea] = useState("");
  const [numFloors, setNumFloors] = useState("Ground + 1");
  const [buildingHeight, setBuildingHeight] = useState("");
  const [setbackDetails, setSetbackDetails] = useState("");
  const [parkingLoading, setParkingLoading] = useState("");
  const [maxOccupancy, setMaxOccupancy] = useState("");
  const [estimatedCost, setEstimatedCost] = useState("");

  // 3. Design Professionals & Technical Documents
  const [architectName, setArchitectName] = useState("");
  const [architectRegNo, setArchitectRegNo] = useState("");
  const [civilEngineer, setCivilEngineer] = useState("");
  const [structuralEngineer, setStructuralEngineer] = useState("");

  // 4. Application, Permit & Statutory Coordination
  const [applicationRef, setApplicationRef] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [applicationStatus, setApplicationStatus] = useState("Draft");
  const [permitNumber, setPermitNumber] = useState("");
  const [permitIssueDate, setPermitIssueDate] = useState("");
  const [permitExpiryDate, setPermitExpiryDate] = useState("");
  const [applicationFee, setApplicationFee] = useState("");
  const [fireSafetyApplicability, setFireSafetyApplicability] = useState(
    "Applicability to be assessed"
  );
  const [envCoordination, setEnvCoordination] = useState("Applicability to be assessed");
  const [electricalCoordination, setElectricalCoordination] = useState("To be assessed");
  const [internalResponsible, setInternalResponsible] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [inspectionStatus, setInspectionStatus] = useState("Not Started");
  const [constructionCompletionDate, setConstructionCompletionDate] = useState("");
  const [occupancyCertNumber, setOccupancyCertNumber] = useState("");
  const [observationsRemarks, setObservationsRemarks] = useState("");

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
      user: internalResponsible || "ERP User",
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
    setApplicantEntity("Magnertia Private Limited");
    setStateName("Tamil Nadu");
    setDistrict("Namakkal");
    setLocalBodyArea("");
    setApprovalAuthority("");
    setSiteAddress("Namakkal, Tamil Nadu");
    setSurveyPlotNo("");
    setProposedProject(
      "Autonomous robotic wireless EV charging equipment manufacturing and R&D facility"
    );
    setLandOwnership("Owned / leased — to be confirmed");
    setPermittedLandUse("Industrial — confirmation pending");
    setApprovalType("Building Plan Approval");
    setBuildingType("Industrial building");
    setPrimaryUse("Manufacturing + R&D");
    setPlotArea("");
    setBuiltUpArea("");
    setNumFloors("Ground + 1");
    setBuildingHeight("");
    setSetbackDetails("");
    setParkingLoading("");
    setMaxOccupancy("");
    setEstimatedCost("");
    setArchitectName("");
    setArchitectRegNo("");
    setCivilEngineer("");
    setStructuralEngineer("");
    setApplicationRef("");
    setSubmissionDate("");
    setApplicationStatus("Draft");
    setPermitNumber("");
    setPermitIssueDate("");
    setPermitExpiryDate("");
    setApplicationFee("");
    setFireSafetyApplicability("Applicability to be assessed");
    setEnvCoordination("Applicability to be assessed");
    setElectricalCoordination("To be assessed");
    setInternalResponsible("");
    setFollowupDate("");
    setInspectionStatus("Not Started");
    setConstructionCompletionDate("");
    setOccupancyCertNumber("");
    setObservationsRemarks("");
    setActivityHistory([]);
    setDocChecklist({});
    setCompChecklist({});
    toast.info("Form reset to default values");
  };

  const handleCopyJSON = () => {
    const data = {
      recordId: "TN-BLD-2026-0035",
      applicantEntity,
      stateName,
      district,
      localBodyArea,
      approvalAuthority,
      siteAddress,
      surveyPlotNo,
      proposedProject,
      landOwnership,
      permittedLandUse,
      approvalType,
      buildingType,
      primaryUse,
      plotArea,
      builtUpArea: `${builtUpArea || "Not entered"} m²`,
      numFloors,
      buildingHeight: `${buildingHeight || "Not entered"} m`,
      setbackDetails,
      parkingLoading,
      maxOccupancy,
      estimatedCost,
      architectName,
      architectRegNo,
      civilEngineer,
      structuralEngineer,
      applicationRef,
      submissionDate,
      applicationStatus,
      permitNumber,
      permitIssueDate,
      permitExpiryDate,
      applicationFee,
      fireSafetyApplicability,
      envCoordination,
      electricalCoordination,
      internalResponsible,
      followupDate,
      inspectionStatus,
      constructionCompletionDate,
      occupancyCertNumber,
      observationsRemarks,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      complianceProgress: `${compCheckedCount}/${COMPLIANCE_CHECKLIST.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Building Approval record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(`Previewing Building Approval: ${siteAddress} (${applicationStatus})`);
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Building Approval"
      description="Building & Planning Permissions · Industrial building plan approval & DTCP NOCs"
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
            <span>Building & Planning Permissions</span>
            <span>&rarr;</span>
            <span className="font-semibold text-foreground">Building Approval</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <HardHat className="h-3 w-3" />
              Industrial Facility
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Clock className="h-3 w-3" />
              {applicationStatus}
            </span>
          </div>
        </div>

        {/* Header Title & Top Metrics */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Building Permission Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Planning &middot; Building plan &middot; Construction permit &middot; Completion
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
                  Namakkal, Tamil Nadu
                </div>
                <span className="text-[10px] text-muted-foreground">{district} District</span>
              </div>
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Built-up Area
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {builtUpArea ? `${builtUpArea} m²` : "Not entered m²"}
                </div>
                <span className="text-[10px] text-muted-foreground">{numFloors}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            Create one record per building project or application. The competent planning authority and approval route depend on the exact site, local jurisdiction, land use, building classification, and applicable rules.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Applicant & Site Identification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Applicant & Site Identification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record applicant legal entity, competent planning authority, survey numbers, and tenure.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Applicant / Legal Entity <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={applicantEntity}
                    onChange={(e) => setApplicantEntity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    State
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
                    District <span className="text-destructive">*</span>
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
                    Local Body / Planning Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Namakkal Municipality / Local Planning Authority (LPA)"
                    value={localBodyArea}
                    onChange={(e) => setLocalBodyArea(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Competent Approval Authority
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Directorate of Town and Country Planning (DTCP)"
                    value={approvalAuthority}
                    onChange={(e) => setApprovalAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Survey Number / Plot Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. S.F. No. 142/3, Plot No. B-12"
                    value={surveyPlotNo}
                    onChange={(e) => setSurveyPlotNo(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Land Ownership / Tenure
                  </label>
                  <select
                    value={landOwnership}
                    onChange={(e) => setLandOwnership(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Owned / leased — to be confirmed">
                      Owned / leased — to be confirmed
                    </option>
                    <option value="Freehold Land Owned by Company">
                      Freehold Land Owned by Company
                    </option>
                    <option value="Registered Long-term Industrial Lease (30+ Years)">
                      Registered Long-term Industrial Lease (30+ Years)
                    </option>
                    <option value="Government Allotted SIPCOT/SIDCO Plot">
                      Government Allotted SIPCOT/SIDCO Plot
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Recorded / Permitted Land Use
                  </label>
                  <select
                    value={permittedLandUse}
                    onChange={(e) => setPermittedLandUse(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Industrial — confirmation pending">
                      Industrial — confirmation pending
                    </option>
                    <option value="General Industrial Zone">General Industrial Zone</option>
                    <option value="Special & Hazardous Industrial Zone">
                      Special & Hazardous Industrial Zone
                    </option>
                    <option value="Commercial / Mixed Use">Commercial / Mixed Use</option>
                    <option value="Agricultural (Conversion / CLU Required)">
                      Agricultural (Conversion / CLU Required)
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Site Address <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={siteAddress}
                    onChange={(e) => setSiteAddress(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Project
                  </label>
                  <textarea
                    rows={2}
                    value={proposedProject}
                    onChange={(e) => setProposedProject(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 2. Building Classification & Design Parameters */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Building Classification & Design Parameters
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record dimensions, height, setback margins, parking, and construction cost.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Building Approval Type <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={approvalType}
                    onChange={(e) => setApprovalType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Building Plan Approval">Building Plan Approval</option>
                    <option value="Planning Permission">Planning Permission</option>
                    <option value="Structural Stability Clearance">
                      Structural Stability Clearance
                    </option>
                    <option value="Construction Permit Renewal">Construction Permit Renewal</option>
                    <option value="Occupancy / Completion Certificate">
                      Occupancy / Completion Certificate
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Building Type
                  </label>
                  <select
                    value={buildingType}
                    onChange={(e) => setBuildingType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Industrial building">Industrial building</option>
                    <option value="Factory with Administrative Block">
                      Factory with Administrative Block
                    </option>
                    <option value="R&D Lab & Pilot Testing Facility">
                      R&D Lab & Pilot Testing Facility
                    </option>
                    <option value="Storage & Logistics Warehouse">
                      Storage & Logistics Warehouse
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Primary Use
                  </label>
                  <select
                    value={primaryUse}
                    onChange={(e) => setPrimaryUse(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Manufacturing + R&D">Manufacturing + R&D</option>
                    <option value="Electronics Assembly">Electronics Assembly</option>
                    <option value="High Voltage Testing Lab">High Voltage Testing Lab</option>
                    <option value="Warehousing & Distribution">Warehousing & Distribution</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Number of Floors
                  </label>
                  <select
                    value={numFloors}
                    onChange={(e) => setNumFloors(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Ground Floor Only">Ground Floor Only</option>
                    <option value="Ground + 1">Ground + 1</option>
                    <option value="Ground + 2">Ground + 2</option>
                    <option value="Ground + 3">Ground + 3</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Plot Area (m²)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 20,234 (5 Acres)"
                    value={plotArea}
                    onChange={(e) => setPlotArea(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Total Proposed Built-up Area (m²)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 4,180 (45,000 sq ft)"
                    value={builtUpArea}
                    onChange={(e) => setBuiltUpArea(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Building Height (m)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 9.5"
                    value={buildingHeight}
                    onChange={(e) => setBuildingHeight(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Construction Cost (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 12,50,00,000"
                      value={estimatedCost}
                      onChange={(e) => setEstimatedCost(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Setback / Open Space Details
                  </label>
                  <input
                    type="text"
                    placeholder="Front: 6m, Rear: 4.5m, Sides: 4.5m"
                    value={setbackDetails}
                    onChange={(e) => setSetbackDetails(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parking / Loading Provision
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 25 Car bays, 50 2-wheelers, 2 Docks"
                    value={parkingLoading}
                    onChange={(e) => setParkingLoading(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Maximum Occupancy / Staff
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 150 Workers per shift"
                    value={maxOccupancy}
                    onChange={(e) => setMaxOccupancy(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 3. Design Professionals & Technical Documents */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Design Professionals & Technical Documents
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record registered architect, licensed engineer, and structural stability certifications.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Architect / Registered Building Professional
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Architect"
                    value={architectName}
                    onChange={(e) => setArchitectName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Professional Registration Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. CA/2018/98765 (Council of Architecture)"
                    value={architectRegNo}
                    onChange={(e) => setArchitectRegNo(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Civil / Licensed Engineer
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Civil Engineer & License No."
                    value={civilEngineer}
                    onChange={(e) => setCivilEngineer(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Structural Engineer
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Structural Engineer & Certification No."
                    value={structuralEngineer}
                    onChange={(e) => setStructuralEngineer(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
                For an EVSE manufacturing and R&D facility, coordinate the building layout with machinery foundations, electrical rooms, prototype testing areas, battery / energy storage activities if any, material handling, emergency exits, fire access, and safe movement of goods.
              </div>
            </div>

            {/* 4. Application, Permit & Statutory Coordination */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Application, Permit & Statutory Coordination
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track planning permits, fees, fire safety, environmental coordination, and completion certificates.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Acknowledgement Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. DTCP/BLD/2026/042"
                    value={applicationRef}
                    onChange={(e) => setApplicationRef(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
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
                    Application Status
                  </label>
                  <select
                    value={applicationStatus}
                    onChange={(e) => setApplicationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {APPLICATION_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Permit / Approval Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. BLD-PERMIT-NMK-2026-088"
                    value={permitNumber}
                    onChange={(e) => setPermitNumber(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Permit Issue Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={permitIssueDate}
                      onChange={(e) => setPermitIssueDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Permit Validity / Expiry
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={permitExpiryDate}
                      onChange={(e) => setPermitExpiryDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Application Fee (₹)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1,25,000"
                    value={applicationFee}
                    onChange={(e) => setApplicationFee(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Fire Safety / NOC Applicability
                  </label>
                  <select
                    value={fireSafetyApplicability}
                    onChange={(e) => setFireSafetyApplicability(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Applicability to be assessed">Applicability to be assessed</option>
                    <option value="Mandatory Fire Safety NOC Required">
                      Mandatory Fire Safety NOC Required
                    </option>
                    <option value="Fire Pre-scrutiny Completed">Fire Pre-scrutiny Completed</option>
                    <option value="In-built Fire Hydrant / System Plan Approved">
                      In-built Fire Hydrant / System Plan Approved
                    </option>
                    <option value="Exempted Low Risk">Exempted Low Risk</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Environmental Coordination
                  </label>
                  <select
                    value={envCoordination}
                    onChange={(e) => setEnvCoordination(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Applicability to be assessed">Applicability to be assessed</option>
                    <option value="CTE Required Prior to Construction">
                      CTE Required Prior to Construction
                    </option>
                    <option value="Green Category Concurrence">Green Category Concurrence</option>
                    <option value="ETP/STP Plan Included">ETP/STP Plan Included</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Electrical Utility Coordination
                  </label>
                  <select
                    value={electricalCoordination}
                    onChange={(e) => setElectricalCoordination(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Substation / Transformer Room Approved by CEIG">
                      Substation / Transformer Room Approved by CEIG
                    </option>
                    <option value="11kV HT Substation Space Provided">
                      11kV HT Substation Space Provided
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Responsible Person
                  </label>
                  <div className="relative mt-1">
                    <UserCheck className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Name or ERP User ID"
                      value={internalResponsible}
                      onChange={(e) => setInternalResponsible(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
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

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Completion / Inspection Status
                  </label>
                  <select
                    value={inspectionStatus}
                    onChange={(e) => setInspectionStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="Foundation Inspected">Foundation Inspected</option>
                    <option value="Superstructure In Progress">Superstructure In Progress</option>
                    <option value="Final Inspection Pending">Final Inspection Pending</option>
                    <option value="Completion Certified">Completion Certified</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Construction Completion Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={constructionCompletionDate}
                      onChange={(e) => setConstructionCompletionDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Completion / Occupancy Cert Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. OC-NMK-2026-012"
                    value={occupancyCertNumber}
                    onChange={(e) => setOccupancyCertNumber(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Observations / Conditions / Remarks
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter scrutiny observations, setbacks conditions, structural certifications notes..."
                    value={observationsRemarks}
                    onChange={(e) => setObservationsRemarks(e.target.value)}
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
                      placeholder="Enter site inspection note, planning clarification, or architect review..."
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
                    Prepare and confirm drawings, structural reports, and statutory clearances.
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

            {/* 6. Internal Building Compliance Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      6
                    </span>
                    Internal Building Compliance Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Verify statutory planning rules, structural stability, and occupancy certificates.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Compliance progress: {compCheckedCount} / {COMPLIANCE_CHECKLIST.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {COMPLIANCE_CHECKLIST.map((comp, idx) => {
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
                  Real-time status of building approval & construction permits.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Applicant:</span>
                  <div className="font-semibold text-foreground">{applicantEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Site:</span>
                  <div className="font-semibold text-foreground">
                    {siteAddress}, {district}, {stateName}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Local / Planning Authority:</span>
                  <div className="font-semibold text-foreground">
                    {localBodyArea || "Not entered"} / {approvalAuthority || "Not confirmed"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Land Use / Tenure:</span>
                  <div className="font-semibold text-foreground">
                    {permittedLandUse} / {landOwnership}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Approval Type:</span>
                  <div className="font-semibold text-foreground">{approvalType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Building Type / Purpose:</span>
                  <div className="font-semibold text-foreground">
                    {buildingType} / {primaryUse}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Plot / Built-up Area:</span>
                  <div className="font-semibold text-foreground">
                    {plotArea || "Not entered"} / {builtUpArea ? `${builtUpArea} m²` : "Not entered m²"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Floors / Height:</span>
                  <div className="font-semibold text-foreground">
                    {numFloors} / {buildingHeight ? `${buildingHeight} m` : "Not entered m"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Number:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {applicationRef || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status:</span>
                  <div className="font-semibold text-foreground">{applicationStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Permit Number / Validity:</span>
                  <div className="font-semibold text-foreground">
                    {permitNumber || "Not issued"} / {permitExpiryDate || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Fire / Environment:</span>
                  <div className="font-semibold text-foreground">
                    {fireSafetyApplicability} / {envCoordination}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Electrical Coordination:</span>
                  <div className="font-semibold text-foreground">{electricalCoordination}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Completion Status:</span>
                  <div className="font-semibold text-foreground">{inspectionStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Certificate Number:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {occupancyCertNumber || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {followupDate || "Not scheduled"}
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Readiness:</span>
                  <div className="font-bold text-foreground">
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} &middot; Compliance {compCheckedCount}/{COMPLIANCE_CHECKLIST.length}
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
                  <strong>Prototype disclaimer:</strong> this form is not an official building permit
                  application and does not submit or persist data to a government portal or ERP
                  database. Confirm the jurisdiction, current building rules, fees, required
                  professional certifications, fire and environmental applicability, and occupancy
                  requirements with the competent authority.
                </p>
              </div>

              {/* Recommended Workflow */}
              <div className="rounded-lg border border-border bg-card p-3 text-[11px] text-muted-foreground space-y-1">
                <div className="font-semibold text-foreground text-xs">
                  Recommended workflow for Magnertia:
                </div>
                <ul className="list-disc pl-3.5 space-y-1">
                  <li>Confirm land title and permitted industrial manufacturing and R&D.</li>
                  <li>Engage registered architect and structural engineers for compliant drawings.</li>
                  <li>Track inspections, deviations, and occupancy certification before operations.</li>
                </ul>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Fire Safety NOC & Inspection Form</span>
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
