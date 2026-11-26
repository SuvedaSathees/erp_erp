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
  Leaf,
  Wind,
  Droplets,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/environmental-clearance")({
  head: () => ({
    meta: [
      { title: "Environmental Approval Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track environmental approval applicability, Environmental Clearance (EC), TNPCB consents, waste authorisations, monitoring, and compliance obligations.",
      },
    ],
  }),
  component: EnvironmentalClearancePage,
});

const AIR_EMISSION_OPTIONS = [
  "DG set / backup generator",
  "Boiler / furnace / process heater",
  "Soldering / fume extraction",
  "Surface treatment / coating / painting",
  "Dust-generating machining or fabrication",
  "Process wastewater discharge",
  "Domestic sewage",
  "No significant process source identified — assessment pending",
];

const WASTE_CATEGORIES_OPTIONS = [
  "Electronic waste / PCB assemblies",
  "Waste batteries / battery test materials",
  "Used oil / lubricants",
  "Contaminated wipes, solvents, or chemical containers",
  "Metal scrap / copper / ferrite / packaging scrap",
  "Plastic packaging waste",
  "General solid waste",
  "ETP / STP sludge",
  "Other regulated waste stream",
  "No waste stream assessed yet",
];

const OPERATIONAL_RISKS_OPTIONS = [
  "Chemical storage / handling",
  "Flammable materials",
  "Battery charging or battery testing",
  "High-power electrical testing",
  "Noise from machinery",
  "Refrigerant / cooling system servicing",
  "None assessed yet",
];

const SUPPORTING_DOCUMENTS = [
  "Company incorporation and applicant identity documents",
  "Land ownership / lease / allotment and survey records",
  "Site location map and site layout",
  "Project report and investment details",
  "Manufacturing process flow and capacity statement",
  "Machinery list and utility requirement statement",
  "Water balance and wastewater details",
  "Air emission sources and proposed controls",
  "Solid waste / hazardous waste inventory",
  "Waste storage, handling, recycling and disposal arrangements",
  "Environmental screening / applicability assessment",
  "Environmental Impact Assessment / EMP, if required",
  "TNPCB CTE / CTO applications or existing consents, if applicable",
  "Monitoring / laboratory reports, if applicable",
  "Application acknowledgement and fee receipt",
  "Existing approval conditions and previous compliance reports, if applicable",
];

const INTERNAL_COMPLIANCE_CHECKLIST = [
  "Project and site-specific EC applicability reviewed",
  "Relevant TNPCB consent requirements assessed",
  "Land use and environmentally sensitive location risks checked",
  "Process emissions and wastewater sources inventoried",
  "Waste streams and applicable authorisations assessed",
  "Water source and abstraction permissions reviewed where relevant",
  "Environmental controls and waste handling plan prepared",
  "Required approvals obtained before the activities they regulate",
  "Consent / EC conditions assigned to responsible owners",
  "Monitoring and reporting calendar established where required",
  "Renewal and amendment dates diarised",
  "Inspection findings and corrective actions tracked to closure",
];

const APPLICATION_STATUS_OPTIONS = [
  "Draft",
  "Under Technical Scrutiny",
  "Joint Site Inspection Completed",
  "CTE Issued / Consent Granted",
  "CTO Granted",
  "Renewal Applied",
  "Query Pending",
  "Revoked / Refused",
];

function EnvironmentalClearancePage() {
  // 1. Company & Project Identification
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [siteAddress, setSiteAddress] = useState("Namakkal, Tamil Nadu");
  const [surveyNumber, setSurveyNumber] = useState("");
  const [siteClassification, setSiteClassification] = useState(
    "Industrial estate / industrial land"
  );
  const [projectDescription, setProjectDescription] = useState(
    "EV charging equipment manufacturing and R&D facility"
  );
  const [processOperations, setProcessOperations] = useState(
    "Coil winding, SMD PCB assembly, potting, robotic mechanical integration, high voltage power testing"
  );
  const [projectStage, setProjectStage] = useState("Planning / site selection");
  const [proposedInvestment, setProposedInvestment] = useState("");
  const [plotBuiltUpArea, setPlotBuiltUpArea] = useState("");
  const [productionCapacity, setProductionCapacity] = useState("");
  const [estimatedWorkforce, setEstimatedWorkforce] = useState("");

  // 2. Environmental Clearance & Consent Applicability
  const [ecApplicability, setEcApplicability] = useState("Applicability assessment pending");
  const [cteStatus, setCteStatus] = useState("Applicability assessment pending");
  const [ctoStatus, setCtoStatus] = useState("Not started");
  const [competentAuthority, setCompetentAuthority] = useState(
    "Tamil Nadu Pollution Control Board (TNPCB)"
  );
  const [envConsultant, setEnvConsultant] = useState("");

  // 3. Water Use, Wastewater & Emissions
  const [waterRequirement, setWaterRequirement] = useState("15,000 Litres/Day");
  const [waterSource, setWaterSource] = useState("To be assessed");
  const [wastewaterTreatment, setWastewaterTreatment] = useState(
    "Domestic sewage ~8 KLD to packaged STP; closed-loop water cooling for test rigs, zero process effluent."
  );
  const [selectedAirEmissions, setSelectedAirEmissions] = useState<string[]>([
    "DG set / backup generator",
    "Soldering / fume extraction",
    "Domestic sewage",
  ]);

  // 4. Waste Streams & Authorisations
  const [selectedWastes, setSelectedWastes] = useState<string[]>([
    "Electronic waste / PCB assemblies",
    "Metal scrap / copper / ferrite / packaging scrap",
    "General solid waste",
  ]);
  const [selectedRisks, setSelectedRisks] = useState<string[]>([
    "High-power electrical testing",
    "Battery charging or battery testing",
  ]);

  // 5. Application & Approval Tracking
  const [applicationRef, setApplicationRef] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [applicationStatus, setApplicationStatus] = useState("Draft");
  const [consentRefNumber, setConsentRefNumber] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [validityDate, setValidityDate] = useState("");
  const [officialFee, setOfficialFee] = useState("");
  const [monitoringProgram, setMonitoringProgram] = useState("Not established");
  const [internalResponsible, setInternalResponsible] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [remarksConditions, setRemarksConditions] = useState("");

  // Activity History
  const [activityHistory, setActivityHistory] = useState<
    { id: string; date: string; user: string; note: string }[]
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");
  const [showAddActivity, setShowAddActivity] = useState(false);

  // Checklists
  const [docChecklist, setDocChecklist] = useState<Record<number, boolean>>({});
  const [compChecklist, setCompChecklist] = useState<Record<number, boolean>>({});

  const toggleAir = (item: string) => {
    setSelectedAirEmissions((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleWaste = (item: string) => {
    setSelectedWastes((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleRisk = (item: string) => {
    setSelectedRisks((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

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
    setCompanyEntity("Magnertia Private Limited");
    setStateName("Tamil Nadu");
    setDistrict("Namakkal");
    setSiteAddress("Namakkal, Tamil Nadu");
    setSurveyNumber("");
    setSiteClassification("Industrial estate / industrial land");
    setProjectDescription("EV charging equipment manufacturing and R&D facility");
    setProcessOperations(
      "Coil winding, SMD PCB assembly, potting, robotic mechanical integration, high voltage power testing"
    );
    setProjectStage("Planning / site selection");
    setProposedInvestment("");
    setPlotBuiltUpArea("");
    setProductionCapacity("");
    setEstimatedWorkforce("");
    setEcApplicability("Applicability assessment pending");
    setCteStatus("Applicability assessment pending");
    setCtoStatus("Not started");
    setCompetentAuthority("Tamil Nadu Pollution Control Board (TNPCB)");
    setEnvConsultant("");
    setWaterRequirement("15,00,0 Litres/Day");
    setWaterSource("To be assessed");
    setWastewaterTreatment(
      "Domestic sewage ~8 KLD to packaged STP; closed-loop water cooling for test rigs, zero process effluent."
    );
    setSelectedAirEmissions([
      "DG set / backup generator",
      "Soldering / fume extraction",
      "Domestic sewage",
    ]);
    setSelectedWastes([
      "Electronic waste / PCB assemblies",
      "Metal scrap / copper / ferrite / packaging scrap",
      "General solid waste",
    ]);
    setSelectedRisks([
      "High-power electrical testing",
      "Battery charging or battery testing",
    ]);
    setApplicationRef("");
    setSubmissionDate("");
    setApplicationStatus("Draft");
    setConsentRefNumber("");
    setIssueDate("");
    setValidityDate("");
    setOfficialFee("");
    setMonitoringProgram("Not established");
    setInternalResponsible("");
    setFollowupDate("");
    setRemarksConditions("");
    setActivityHistory([]);
    setDocChecklist({});
    setCompChecklist({});
    toast.info("Form reset to default values");
  };

  const handleCopyJSON = () => {
    const data = {
      recordId: "TN-ENV-2026-0037",
      companyEntity,
      stateName,
      district,
      siteAddress,
      surveyNumber,
      siteClassification,
      projectDescription,
      processOperations,
      projectStage,
      proposedInvestment,
      plotBuiltUpArea,
      productionCapacity,
      estimatedWorkforce,
      ecApplicability,
      cteStatus,
      ctoStatus,
      competentAuthority,
      envConsultant,
      waterRequirement,
      waterSource,
      wastewaterTreatment,
      selectedAirEmissions,
      selectedWastes,
      selectedRisks,
      applicationRef,
      submissionDate,
      applicationStatus,
      consentRefNumber,
      issueDate,
      validityDate,
      officialFee,
      monitoringProgram,
      internalResponsible,
      followupDate,
      remarksConditions,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      complianceChecklistProgress: `${compCheckedCount}/${INTERNAL_COMPLIANCE_CHECKLIST.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Environmental Approval record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(`Previewing Environmental Record: ${projectDescription} (${applicationStatus})`);
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Environmental Clearance"
      description="Environmental Clearance · TNPCB Consent to Establish (CTE) & Operate (CTO)"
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
            <span>Environment & Pollution Control</span>
            <span>&rarr;</span>
            <span className="font-semibold text-foreground">Environmental Clearance</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Leaf className="h-3 w-3" />
              Environmental Compliance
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
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Leaf className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Environmental Approval Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Applicability &middot; Consents &middot; Waste &middot; Monitoring &middot; Compliance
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
                  EC Applicability
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {ecApplicability.substring(0, 22)}...
                </div>
                <span className="text-[10px] text-muted-foreground">{cteStatus}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            Use this form to record each applicable approval separately. An internal assessment or a completed checklist is not a regulatory determination or permission to commence construction or operations.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Company & Project Identification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Company & Project Identification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record applicant identity, site zoning, manufacturing processes, and capex scale.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Company / Applicant <span className="text-destructive">*</span>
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
                    Survey / Plot Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. S.F. No. 142/3"
                    value={surveyNumber}
                    onChange={(e) => setSurveyNumber(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Site Classification
                  </label>
                  <select
                    value={siteClassification}
                    onChange={(e) => setSiteClassification(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Industrial estate / industrial land">
                      Industrial estate / industrial land
                    </option>
                    <option value="Notified Industrial Area (SIPCOT)">
                      Notified Industrial Area (SIPCOT)
                    </option>
                    <option value="Approved Industrial Park">Approved Industrial Park</option>
                    <option value="Standalone Private Industrial Land">
                      Standalone Private Industrial Land
                    </option>
                    <option value="Mixed-use Zone">Mixed-use Zone</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Project Stage
                  </label>
                  <select
                    value={projectStage}
                    onChange={(e) => setProjectStage(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Planning / site selection">Planning / site selection</option>
                    <option value="Detailed Engineering / DPR">Detailed Engineering / DPR</option>
                    <option value="Land Acquired / Pre-construction">
                      Land Acquired / Pre-construction
                    </option>
                    <option value="Construction in Progress">Construction in Progress</option>
                    <option value="Pre-commissioning / Trial Runs">
                      Pre-commissioning / Trial Runs
                    </option>
                    <option value="Commercial Operation">Commercial Operation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Project Investment (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 25,00,00,000"
                      value={proposedInvestment}
                      onChange={(e) => setProposedInvestment(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Plot / Built-up Area
                  </label>
                  <input
                    type="text"
                    placeholder="Plot: 5 Acres / Built-up: 45,000 sq ft"
                    value={plotBuiltUpArea}
                    onChange={(e) => setPlotBuiltUpArea(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Production Capacity
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 5,000 EVSE units per annum"
                    value={productionCapacity}
                    onChange={(e) => setProductionCapacity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Workforce
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 150 Personnel"
                    value={estimatedWorkforce}
                    onChange={(e) => setEstimatedWorkforce(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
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
                    Manufacturing Process & Operations
                  </label>
                  <textarea
                    rows={2}
                    value={processOperations}
                    onChange={(e) => setProcessOperations(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 2. Environmental Clearance & Consent Applicability */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Environmental Clearance & Consent Applicability
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select statutory status based on documented assessment or TNPCB confirmation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Environmental Clearance (EC)
                  </label>
                  <select
                    value={ecApplicability}
                    onChange={(e) => setEcApplicability(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Applicability assessment pending">
                      Applicability assessment pending
                    </option>
                    <option value="Not Applicable (Non-EIA Project Category)">
                      Not Applicable (Non-EIA Project Category)
                    </option>
                    <option value="Category B2 (State Level SEIAA Review)">
                      Category B2 (State Level SEIAA Review)
                    </option>
                    <option value="Category B1 (EIA & Public Hearing)">
                      Category B1 (EIA & Public Hearing)
                    </option>
                    <option value="Category A (MoEFCC Central Review)">
                      Category A (MoEFCC Central Review)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Consent to Establish (CTE)
                  </label>
                  <select
                    value={cteStatus}
                    onChange={(e) => setCteStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Applicability assessment pending">
                      Applicability assessment pending
                    </option>
                    <option value="Mandatory CTE Required from TNPCB">
                      Mandatory CTE Required from TNPCB
                    </option>
                    <option value="CTE Application Submitted">CTE Application Submitted</option>
                    <option value="CTE Order Issued">CTE Order Issued</option>
                    <option value="Exempted (White Category)">Exempted (White Category)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Consent to Operate (CTO)
                  </label>
                  <select
                    value={ctoStatus}
                    onChange={(e) => setCtoStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Not started">Not started</option>
                    <option value="Pre-commissioning Application Planned">
                      Pre-commissioning Application Planned
                    </option>
                    <option value="CTO Application Filed">CTO Application Filed</option>
                    <option value="CTO Granted & Active">CTO Granted & Active</option>
                    <option value="Renewal Due">Renewal Due</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Competent Environmental Authority
                  </label>
                  <input
                    type="text"
                    value={competentAuthority}
                    onChange={(e) => setCompetentAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Environmental Consultant / Responsible Specialist
                  </label>
                  <input
                    type="text"
                    placeholder="Name of NABET/QCI Accredited Consultant"
                    value={envConsultant}
                    onChange={(e) => setEnvConsultant(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
                Separate records may be needed for:
                <ul className="list-disc pl-4 mt-1 space-y-0.5">
                  <li>Environmental Clearance under applicable EIA requirements, where triggered.</li>
                  <li>TNPCB Consent to Establish and Consent to Operate, where applicable.</li>
                  <li>Hazardous waste, e-waste, batteries, plastic packaging, or other waste authorisations.</li>
                  <li>Groundwater, tree felling, forest, or other site-specific permissions, if triggered.</li>
                </ul>
              </div>
            </div>

            {/* 3. Water Use, Wastewater & Emissions */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Water Use, Wastewater & Emissions
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Detail freshwater abstraction, sewage treatment plant (STP), and air emission points.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Water Requirement
                  </label>
                  <div className="relative mt-1">
                    <Droplets className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      value={waterRequirement}
                      onChange={(e) => setWaterRequirement(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Water Source
                  </label>
                  <select
                    value={waterSource}
                    onChange={(e) => setWaterSource(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Industrial Estate / SIPCOT Piped Supply">
                      Industrial Estate / SIPCOT Piped Supply
                    </option>
                    <option value="Borewell (Groundwater Authority NOC Required)">
                      Borewell (Groundwater Authority NOC Required)
                    </option>
                    <option value="Municipal Supply">Municipal Supply</option>
                    <option value="Private Water Tanker">Private Water Tanker</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Wastewater Generation & Treatment
                  </label>
                  <textarea
                    rows={2}
                    value={wastewaterTreatment}
                    onChange={(e) => setWastewaterTreatment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-2 block">
                  Air Emissions & Discharge Sources (Select all relevant)
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {AIR_EMISSION_OPTIONS.map((opt) => {
                    const isChecked = selectedAirEmissions.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={cn(
                          "flex items-center gap-2 rounded-lg border p-2 text-xs cursor-pointer transition-colors",
                          isChecked
                            ? "border-emerald-500/50 bg-emerald-500/5 text-foreground font-medium"
                            : "border-border hover:bg-muted/50 text-muted-foreground"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAir(opt)}
                          className="rounded border-input text-emerald-600 focus:ring-emerald-500"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Waste Streams & Authorisations */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Waste Streams & Authorisations
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select regulated e-waste, scrap, and operational risk factors.
                </p>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-2 block">
                  Expected Waste Categories
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {WASTE_CATEGORIES_OPTIONS.map((w) => {
                    const isChecked = selectedWastes.includes(w);
                    return (
                      <label
                        key={w}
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
                          onChange={() => toggleWaste(w)}
                          className="rounded border-input text-primary focus:ring-primary"
                        />
                        <span>{w}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2">
                <label className="text-xs font-semibold text-foreground mb-2 block">
                  Additional Operational Risks
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {OPERATIONAL_RISKS_OPTIONS.map((r) => {
                    const isChecked = selectedRisks.includes(r);
                    return (
                      <label
                        key={r}
                        className={cn(
                          "flex items-center gap-2 rounded-lg border p-2 text-xs cursor-pointer transition-colors",
                          isChecked
                            ? "border-amber-500/50 bg-amber-500/5 text-foreground font-medium"
                            : "border-border hover:bg-muted/50 text-muted-foreground"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleRisk(r)}
                          className="rounded border-input text-amber-600 focus:ring-amber-500"
                        />
                        <span>{r}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 5. Application & Approval Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    5
                  </span>
                  Application & Approval Tracking
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track OCMMS portal filings, CTE/CTO reference numbers, validity dates, and monitoring programs.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Acknowledgement Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TNPCB/OCMMS/2026/CTE-104"
                    value={applicationRef}
                    onChange={(e) => setApplicationRef(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Submission Date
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
                    Approval / Consent Ref Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TNPCB/CTE/NMK/W&A/2026/048"
                    value={consentRefNumber}
                    onChange={(e) => setConsentRefNumber(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Approval / Issue Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={issueDate}
                      onChange={(e) => setIssueDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Validity / Renewal Date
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

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Fee (₹)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 45,000"
                    value={officialFee}
                    onChange={(e) => setOfficialFee(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Monitoring Programme
                  </label>
                  <select
                    value={monitoringProgram}
                    onChange={(e) => setMonitoringProgram(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Not established">Not established</option>
                    <option value="Ambient Air & Noise Monitoring Quarterly">
                      Ambient Air & Noise Monitoring Quarterly
                    </option>
                    <option value="Stack Emission & DG Monitoring Annual">
                      Stack Emission & DG Monitoring Annual
                    </option>
                    <option value="STP Treated Water Testing Monthly">
                      STP Treated Water Testing Monthly
                    </option>
                    <option value="Comprehensive Environmental Audit">
                      Comprehensive Environmental Audit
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

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Queries / Conditions / Remarks
                  </label>
                  <input
                    type="text"
                    placeholder="Enter compliance covenants, sampling dates, inspection clarifications..."
                    value={remarksConditions}
                    onChange={(e) => setRemarksConditions(e.target.value)}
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
                      placeholder="Enter environmental officer interaction, sampling result, or inspection notes..."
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
                    Assemble and verify water balance, air emissions, EMP, and TNPCB applications.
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

            {/* 7. Internal Environmental Compliance Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      7
                    </span>
                    Internal Environmental Compliance Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ensure hazardous waste storage, STP compliance, and periodic returns are scheduled.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Compliance progress: {compCheckedCount} / {INTERNAL_COMPLIANCE_CHECKLIST.length}</span>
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
                    8
                  </span>
                  Live Record Summary & Actions
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Real-time status of environmental approvals and consents.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project Location:</span>
                  <div className="font-semibold text-foreground">
                    {siteAddress}, {district}, {stateName}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Site Type / Stage:</span>
                  <div className="font-semibold text-foreground">
                    {siteClassification} / {projectStage}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Activity:</span>
                  <div className="font-semibold text-foreground line-clamp-2">
                    {projectDescription}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Investment / Capacity:</span>
                  <div className="font-semibold text-foreground">
                    {proposedInvestment ? `₹ ${proposedInvestment}` : "Not entered"} / {productionCapacity || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Environmental Clearance:</span>
                  <div className="font-semibold text-foreground">{ecApplicability}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">CTE Status:</span>
                  <div className="font-semibold text-foreground">{cteStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">CTO Status:</span>
                  <div className="font-semibold text-foreground">{ctoStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Authority:</span>
                  <div className="font-semibold text-foreground">{competentAuthority}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {applicationRef || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Overall Status:</span>
                  <div className="font-semibold text-foreground">{applicationStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Approval Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {consentRefNumber || "Not issued / not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Issue / Validity:</span>
                  <div className="font-semibold text-foreground">
                    {issueDate || "Not entered"} / {validityDate || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Monitoring:</span>
                  <div className="font-semibold text-foreground">{monitoringProgram}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Next Follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {followupDate || "Not scheduled"}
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
                  determine legal applicability, or store records permanently. Confirm current
                  requirements and official decisions with the relevant authority or qualified
                  environmental professional.
                </p>
              </div>

              {/* Recommended Workflow */}
              <div className="rounded-lg border border-border bg-card p-3 text-[11px] text-muted-foreground space-y-1">
                <div className="font-semibold text-foreground text-xs">
                  Recommended workflow for Magnertia:
                </div>
                <ul className="list-disc pl-3.5 space-y-1">
                  <li>Finalise manufacturing process, location, capacity, and waste streams.</li>
                  <li>Obtain documented assessment of EC applicability.</li>
                  <li>Submit TNPCB CTE and waste authorisations through official portal.</li>
                </ul>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>TNPCB Consent to Establish (CTE) Form</span>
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
