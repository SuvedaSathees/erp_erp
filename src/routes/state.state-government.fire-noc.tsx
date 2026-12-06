import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Flame,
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
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/fire-noc")({
  head: () => ({
    meta: [
      { title: "Fire Safety & NOC Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track Fire No Objection Certificate (NOC) applications, fire safety compliance, building particulars, fire protection systems, and inspections.",
      },
    ],
  }),
  component: FireNOCPage,
});

const HAZARDS_LIST = [
  "Electrical equipment / power electronics",
  "Battery energy storage / lithium-ion batteries",
  "Litz wire / coils / electronic components",
  "Packaging materials / cartons",
  "Paints / solvents / oils",
  "Diesel generator / fuel storage",
  "Welding / fabrication",
  "Compressed gas cylinders",
  "Office / laboratory occupancy",
  "Other process hazards",
];

const SUPPORTING_DOCUMENTS = [
  "Company incorporation / registration documents",
  "Land ownership, lease, or industrial plot allotment proof",
  "Authorisation letter / board resolution for applicant",
  "Approved building plan and site layout",
  "Building height, floor area, and occupancy particulars",
  "Site access and fire tender movement plan",
  "Firefighting system design / drawings, where required",
  "Fire water storage and pump calculations, where required",
  "Fire alarm / detection and suppression specifications, where required",
  "Electrical installation and emergency isolation details",
  "Hazardous material / battery / fuel inventory, where applicable",
  "Structural stability / building completion documentation, where required",
  "Fire safety installation and testing certificates",
  "Official application acknowledgement and fee receipt",
  "Inspection report and corrective-action closure evidence",
  "Final NOC / approval / renewal document, when issued",
];

const FIRE_READINESS_CHECKLIST = [
  "NOC applicability confirmed with the relevant authority",
  "Occupancy classification and approved plans reviewed",
  "Fire-risk assessment completed by a competent person",
  "Fire access and emergency egress reviewed",
  "Required fire protection systems installed as approved",
  "Fire pumps, hydrants, alarms and suppression systems tested where applicable",
  "Extinguishers selected, installed, and maintained appropriately",
  "Emergency lighting, exit signage and evacuation arrangements checked",
  "Electrical isolation and emergency shutdown arrangements documented",
  "Battery / fuel / chemical hazards assessed where applicable",
  "Staff emergency response and evacuation training arranged",
  "Inspection observations closed with evidence",
  "Required statutory approvals received before applicable occupancy / operation",
  "NOC validity and renewal responsibilities recorded",
];

function FireNOCPage() {
  // 1. Applicant & Premises Details
  const [applicant, setApplicant] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("");
  const [siteAddress, setSiteAddress] = useState("");
  const [localBody, setLocalBody] = useState("");
  const [facilityType, setFacilityType] = useState("Industrial / Manufacturing Unit");
  const [occupancyClass, setOccupancyClass] = useState("Industrial");
  const [applicationType, setApplicationType] = useState("Provisional Fire NOC");
  const [authorisedSignatory, setAuthorisedSignatory] = useState("");
  const [designation, setDesignation] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [surveyPlotNo, setSurveyPlotNo] = useState("");

  // 2. Building & Occupancy Information
  const [plotArea, setPlotArea] = useState("");
  const [builtUpArea, setBuiltUpArea] = useState("");
  const [numberOfFloors, setNumberOfFloors] = useState("G + 1");
  const [buildingHeight, setBuildingHeight] = useState("");
  const [constructionType, setConstructionType] = useState("RCC");
  const [maxOccupants, setMaxOccupants] = useState("");
  const [nearestFireStation, setNearestFireStation] = useState("");
  const [assemblyPoint, setAssemblyPoint] = useState("");

  // 3. Hazard & Material Assessment
  const [selectedHazards, setSelectedHazards] = useState<Record<string, boolean>>({
    "Electrical equipment / power electronics": true,
  });
  const [materialsStored, setMaterialsStored] = useState("");
  const [flammableMaterialAssessment, setFlammableMaterialAssessment] = useState("To be assessed");

  // 4. Fire Protection & Life Safety Systems
  const [fireWaterStorage, setFireWaterStorage] = useState("");
  const [pumpsStatus, setPumpsStatus] = useState("To be assessed");
  const [hydrantStatus, setHydrantStatus] = useState("To be assessed");
  const [sprinklerStatus, setSprinklerStatus] = useState("To be assessed");
  const [alarmStatus, setAlarmStatus] = useState("To be assessed");
  const [extinguisherStatus, setExtinguisherStatus] = useState("To be assessed");
  const [lightingStatus, setLightingStatus] = useState("To be assessed");
  const [escapeRoutesStatus, setEscapeRoutesStatus] = useState("To be assessed");
  const [shutdownStatus, setShutdownStatus] = useState("To be assessed");

  // 5. Application, Inspection & Approval Tracking
  const [applicationRefNo, setApplicationRefNo] = useState("");
  const [applicationStatus, setApplicationStatus] = useState("Draft");
  const [submissionDate, setSubmissionDate] = useState("");
  const [inspectionDate, setInspectionDate] = useState("");
  const [inspectingOfficer, setInspectingOfficer] = useState("");
  const [deficiencies, setDeficiencies] = useState("");
  const [correctiveActions, setCorrectiveActions] = useState("");
  const [officialFee, setOfficialFee] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("Not Started");
  const [nocNumber, setNocNumber] = useState("");
  const [nocIssueDate, setNocIssueDate] = useState("");
  const [validityDate, setValidityDate] = useState("");
  const [responsiblePerson, setResponsiblePerson] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [remarks, setRemarks] = useState("");

  // Checklists state
  const [docChecked, setDocChecked] = useState<Record<number, boolean>>({});
  const [readinessChecked, setReadinessChecked] = useState<Record<number, boolean>>({});

  // Activity History state
  const [activities, setActivities] = useState<
    Array<{ id: string; date: string; note: string; author: string }>
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");

  const toggleHazard = (hazard: string) => {
    setSelectedHazards((prev) => ({ ...prev, [hazard]: !prev[hazard] }));
  };

  const toggleDoc = (index: number) => {
    setDocChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleReadiness = (index: number) => {
    setReadinessChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const docCheckedCount = Object.values(docChecked).filter(Boolean).length;
  const readinessCheckedCount = Object.values(readinessChecked).filter(Boolean).length;

  const handleAddActivity = () => {
    if (!newActivityNote.trim()) {
      toast.error("Type a note first.");
      return;
    }
    const item = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      note: newActivityNote.trim(),
      author: "Internal Safety Officer",
    };
    setActivities([item, ...activities]);
    setNewActivityNote("");
    toast.success("Activity logged");
  };

  const handleCopyJSON = () => {
    const payload = {
      applicant,
      state,
      district,
      siteAddress,
      localBody,
      facilityType,
      occupancyClass,
      applicationType,
      authorisedSignatory,
      designation,
      mobileNumber,
      officialEmail,
      surveyPlotNo,
      plotArea: plotArea ? `${plotArea} m²` : "",
      builtUpArea: builtUpArea ? `${builtUpArea} m²` : "",
      numberOfFloors,
      buildingHeight: buildingHeight ? `${buildingHeight} m` : "",
      constructionType,
      maxOccupants,
      nearestFireStation,
      assemblyPoint,
      selectedHazards: Object.keys(selectedHazards).filter((k) => selectedHazards[k]),
      materialsStored,
      flammableMaterialAssessment,
      fireWaterStorage: fireWaterStorage ? `${fireWaterStorage} KL` : "",
      systems: {
        pumps: pumpsStatus,
        hydrant: hydrantStatus,
        sprinkler: sprinklerStatus,
        alarm: alarmStatus,
        extinguishers: extinguisherStatus,
        emergencyLighting: lightingStatus,
        escapeRoutes: escapeRoutesStatus,
        electricalShutdown: shutdownStatus,
      },
      applicationRefNo,
      applicationStatus,
      submissionDate,
      inspectionDate,
      inspectingOfficer,
      deficiencies,
      correctiveActions,
      officialFee,
      paymentStatus,
      nocNumber,
      nocIssueDate,
      validityDate,
      responsiblePerson,
      followupDate,
      remarks,
      documentsCollected: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      internalReadiness: `${readinessCheckedCount} / ${FIRE_READINESS_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    openPageViewer("Preview Record");
  };

  const handleReset = () => {
    setApplicant("Magnertia Private Limited");
    setState("Tamil Nadu");
    setDistrict("Namakkal");
    setSiteAddress("");
    setLocalBody("");
    setFacilityType("Industrial / Manufacturing Unit");
    setOccupancyClass("Industrial");
    setApplicationType("Provisional Fire NOC");
    setAuthorisedSignatory("");
    setDesignation("");
    setMobileNumber("");
    setOfficialEmail("");
    setSurveyPlotNo("");
    setPlotArea("");
    setBuiltUpArea("");
    setNumberOfFloors("G + 1");
    setBuildingHeight("");
    setConstructionType("RCC");
    setMaxOccupants("");
    setNearestFireStation("");
    setAssemblyPoint("");
    setSelectedHazards({ "Electrical equipment / power electronics": true });
    setMaterialsStored("");
    setFlammableMaterialAssessment("To be assessed");
    setFireWaterStorage("");
    setPumpsStatus("To be assessed");
    setHydrantStatus("To be assessed");
    setSprinklerStatus("To be assessed");
    setAlarmStatus("To be assessed");
    setExtinguisherStatus("To be assessed");
    setLightingStatus("To be assessed");
    setEscapeRoutesStatus("To be assessed");
    setShutdownStatus("To be assessed");
    setApplicationRefNo("");
    setApplicationStatus("Draft");
    setSubmissionDate("");
    setInspectionDate("");
    setInspectingOfficer("");
    setDeficiencies("");
    setCorrectiveActions("");
    setOfficialFee("");
    setPaymentStatus("Not Started");
    setNocNumber("");
    setNocIssueDate("");
    setValidityDate("");
    setResponsiblePerson("");
    setFollowupDate("");
    setRemarks("");
    setDocChecked({});
    setReadinessChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Fire NOC Application Form reset to default values");
  };

  const activeHazardsSummary = Object.keys(selectedHazards)
    .filter((k) => selectedHazards[k])
    .join(", ");

  return (
    <AppShell
      breadcrumb="State Government"
      title="Fire & Life Safety NOC"
      description="Fire & Life Safety NOC · Hydrant systems, fire safety plans & renewals"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                Safety-critical
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {applicationStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → Statutory Approvals → Fire & Life Safety → Fire NOC
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Built-up Area
            </div>
            <div className="font-mono text-xs font-bold text-primary">
              {builtUpArea ? `${builtUpArea} m²` : "— m²"}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>NOC Reference:</span>
              <span className="font-semibold text-foreground">{nocNumber || "Not issued"}</span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 text-xs text-rose-950 dark:border-rose-900/40 dark:bg-rose-950/20 dark:text-rose-200">
          <p>
            This is an internal ERP tracking form, not an official government application. NOC
            applicability, application stages, fire systems, and inspection requirements depend on the
            building&apos;s use, dimensions, location, and applicable rules.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Applicant & Premises Details */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Applicant & Premises Details
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Company / Applicant<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={applicant}
                    onChange={(e) => setApplicant(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">State</label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">District</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Local Body / Industrial Estate
                  </label>
                  <input
                    type="text"
                    value={localBody}
                    onChange={(e) => setLocalBody(e.target.value)}
                    placeholder="e.g. SIPCOT Industrial Estate"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Building / Facility Type
                  </label>
                  <select
                    value={facilityType}
                    onChange={(e) => setFacilityType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Industrial / Manufacturing Unit">
                      Industrial / Manufacturing Unit
                    </option>
                    <option value="R&D / Testing Facility">R&D / Testing Facility</option>
                    <option value="Warehouse / Assembly">Warehouse / Assembly</option>
                    <option value="Commercial Office">Commercial Office</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Occupancy Classification (Proposed)
                  </label>
                  <select
                    value={occupancyClass}
                    onChange={(e) => setOccupancyClass(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Industrial">Industrial</option>
                    <option value="Hazardous / Storage">Hazardous / Storage</option>
                    <option value="Business">Business</option>
                    <option value="Mixed Occupancy">Mixed Occupancy</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Application Type</label>
                  <select
                    value={applicationType}
                    onChange={(e) => setApplicationType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Provisional Fire NOC">Provisional Fire NOC</option>
                    <option value="Final Fire NOC">Final Fire NOC</option>
                    <option value="Renewal of Fire NOC">Renewal of Fire NOC</option>
                    <option value="Modification / Alteration NOC">Modification / Alteration NOC</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Authorised Applicant / Signatory<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={authorisedSignatory}
                    onChange={(e) => setAuthorisedSignatory(e.target.value)}
                    placeholder="Name"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Designation</label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Factory Manager"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Mobile Number</label>
                  <input
                    type="text"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    value={officialEmail}
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    placeholder="safety@magnertia.com"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Survey Number / Plot Number
                  </label>
                  <input
                    type="text"
                    value={surveyPlotNo}
                    onChange={(e) => setSurveyPlotNo(e.target.value)}
                    placeholder="Plot 42, SF No. 120/1"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Complete Site Address<RequiredMark />
                  </label>
                  <textarea
                    rows={2}
                    value={siteAddress}
                    onChange={(e) => setSiteAddress(e.target.value)}
                    placeholder="Detailed site address in Namakkal, Tamil Nadu"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Building & Occupancy Information */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Building & Occupancy Information
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Plot Area (m²)</label>
                  <input
                    type="text"
                    value={plotArea}
                    onChange={(e) => setPlotArea(e.target.value)}
                    placeholder="e.g. 4000"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Total Built-up Area (m²)
                  </label>
                  <input
                    type="text"
                    value={builtUpArea}
                    onChange={(e) => setBuiltUpArea(e.target.value)}
                    placeholder="e.g. 2500"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Number of Floors</label>
                  <select
                    value={numberOfFloors}
                    onChange={(e) => setNumberOfFloors(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="G + 1">G + 1</option>
                    <option value="Ground Floor Only">Ground Floor Only</option>
                    <option value="G + 2">G + 2</option>
                    <option value="G + 3 or Higher">G + 3 or Higher</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Building Height (metres)
                  </label>
                  <input
                    type="text"
                    value={buildingHeight}
                    onChange={(e) => setBuildingHeight(e.target.value)}
                    placeholder="e.g. 9.5"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Primary Construction Type
                  </label>
                  <select
                    value={constructionType}
                    onChange={(e) => setConstructionType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="RCC">RCC</option>
                    <option value="Pre-Engineered Steel (PEB)">Pre-Engineered Steel (PEB)</option>
                    <option value="Load Bearing Masonry">Load Bearing Masonry</option>
                    <option value="Composite Steel-Concrete">Composite Steel-Concrete</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Maximum Expected Occupants
                  </label>
                  <input
                    type="text"
                    value={maxOccupants}
                    onChange={(e) => setMaxOccupants(e.target.value)}
                    placeholder="e.g. 85"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Nearest Fire Station / Access Notes
                  </label>
                  <input
                    type="text"
                    value={nearestFireStation}
                    onChange={(e) => setNearestFireStation(e.target.value)}
                    placeholder="e.g. Namakkal Fire Station (4.2 km) — 12m approach road"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Emergency Assembly Point
                  </label>
                  <input
                    type="text"
                    value={assemblyPoint}
                    onChange={(e) => setAssemblyPoint(e.target.value)}
                    placeholder="e.g. Open Car Park Yard"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                Use approved drawings and a competent fire-safety professional to confirm building
                classification, exit widths, travel distances, fire access, and mandatory systems. Do
                not use these form fields as design standards.
              </p>
            </div>

            {/* Section 3: Hazard & Material Assessment */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Hazard & Material Assessment
                </h3>
              </div>

              <div className="text-xs text-muted-foreground">
                Select all hazards that may be present at the proposed facility. These are screening
                prompts, not a substitute for a formal fire-risk assessment.
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {HAZARDS_LIST.map((hz) => (
                  <label
                    key={hz}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      selectedHazards[hz]
                        ? "border-amber-500/50 bg-amber-500/10 text-foreground font-semibold"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!selectedHazards[hz]}
                      onChange={() => toggleHazard(hz)}
                      className="rounded border-border text-amber-600 focus:ring-amber-500"
                    />
                    <span>{hz}</span>
                  </label>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Materials / Inventory Stored
                  </label>
                  <textarea
                    rows={2}
                    value={materialsStored}
                    onChange={(e) => setMaterialsStored(e.target.value)}
                    placeholder="e.g. Power semiconductor modules, wire reels, potting resins, packaging boxes"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Flammable / Combustible Material Assessment
                  </label>
                  <select
                    value={flammableMaterialAssessment}
                    onChange={(e) => setFlammableMaterialAssessment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Low Hazard Classification">Low Hazard Classification</option>
                    <option value="Moderate Hazard Classification">
                      Moderate Hazard Classification
                    </option>
                    <option value="High Hazard Classification">High Hazard Classification</option>
                  </select>
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 text-xs text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-200">
                <span className="font-semibold">EVSE / battery-specific consideration: </span>
                If lithium-ion batteries, battery energy storage, high-voltage testing, fuel,
                solvents, or gas cylinders are present, document the quantity, location, isolation
                arrangements, emergency response, and applicable specialist requirements. Do not
                assume standard electrical fire protection alone addresses every hazard.
              </div>
            </div>

            {/* Section 4: Fire Protection & Life Safety Systems */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Fire Protection & Life Safety Systems
                </h3>
              </div>

              <div className="text-xs text-muted-foreground">
                Record the design / installation / verification status for each system. &quot;To be
                assessed&quot; does not mean compliant.
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Fire Water Storage Capacity (KL)
                  </label>
                  <input
                    type="text"
                    value={fireWaterStorage}
                    onChange={(e) => setFireWaterStorage(e.target.value)}
                    placeholder="e.g. 100 KL"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Fire Pumps & Pump Room
                  </label>
                  <select
                    value={pumpsStatus}
                    onChange={(e) => setPumpsStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Designed">Designed</option>
                    <option value="Installed">Installed</option>
                    <option value="Tested & Operational">Tested & Operational</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Hydrant / Hose Reel System
                  </label>
                  <select
                    value={hydrantStatus}
                    onChange={(e) => setHydrantStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Designed">Designed</option>
                    <option value="Installed">Installed</option>
                    <option value="Tested & Operational">Tested & Operational</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Automatic Sprinkler / Suppression System
                  </label>
                  <select
                    value={sprinklerStatus}
                    onChange={(e) => setSprinklerStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Designed">Designed</option>
                    <option value="Installed">Installed</option>
                    <option value="Tested & Operational">Tested & Operational</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Fire Detection & Alarm System
                  </label>
                  <select
                    value={alarmStatus}
                    onChange={(e) => setAlarmStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Designed">Designed</option>
                    <option value="Installed">Installed</option>
                    <option value="Tested & Operational">Tested & Operational</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Fire Extinguishers</label>
                  <select
                    value={extinguisherStatus}
                    onChange={(e) => setExtinguisherStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Designed">Designed</option>
                    <option value="Installed">Installed</option>
                    <option value="Tested & Operational">Tested & Operational</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Emergency Lighting & Exit Signage
                  </label>
                  <select
                    value={lightingStatus}
                    onChange={(e) => setLightingStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Designed">Designed</option>
                    <option value="Installed">Installed</option>
                    <option value="Tested & Operational">Tested & Operational</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Escape Routes & Emergency Exits
                  </label>
                  <select
                    value={escapeRoutesStatus}
                    onChange={(e) => setEscapeRoutesStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Designed">Designed</option>
                    <option value="Installed">Installed</option>
                    <option value="Tested & Operational">Tested & Operational</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Electrical Isolation & Shutdown
                  </label>
                  <select
                    value={shutdownStatus}
                    onChange={(e) => setShutdownStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Designed">Designed</option>
                    <option value="Installed">Installed</option>
                    <option value="Tested & Operational">Tested & Operational</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 5: Application, Inspection & Approval Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    5
                  </span>
                  Application, Inspection & Approval Tracking
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Application / Reference Number
                  </label>
                  <input
                    type="text"
                    value={applicationRefNo}
                    onChange={(e) => setApplicationRefNo(e.target.value)}
                    placeholder="e.g. TNFRS-NOC-2026-008"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Application Status</label>
                  <select
                    value={applicationStatus}
                    onChange={(e) => setApplicationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Inspection Scheduled">Inspection Scheduled</option>
                    <option value="Inspection Completed">Inspection Completed</option>
                    <option value="Deficiency Notice Issued">Deficiency Notice Issued</option>
                    <option value="Compliance Submitted">Compliance Submitted</option>
                    <option value="NOC Approved & Issued">NOC Approved & Issued</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Submission Date</label>
                  <input
                    type="date"
                    value={submissionDate}
                    onChange={(e) => setSubmissionDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Inspection Date</label>
                  <input
                    type="date"
                    value={inspectionDate}
                    onChange={(e) => setInspectionDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Inspecting Officer / Department Contact
                  </label>
                  <input
                    type="text"
                    value={inspectingOfficer}
                    onChange={(e) => setInspectingOfficer(e.target.value)}
                    placeholder="Officer Name / Division"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Fee (₹)</label>
                  <input
                    type="text"
                    value={officialFee}
                    onChange={(e) => setOfficialFee(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Fee Payment Status
                  </label>
                  <select
                    value={paymentStatus}
                    onChange={(e) => setPaymentStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="Fee Challan Generated">Fee Challan Generated</option>
                    <option value="Paid">Paid</option>
                    <option value="Verified by Fire Dept">Verified by Fire Dept</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Fire NOC Number</label>
                  <input
                    type="text"
                    value={nocNumber}
                    onChange={(e) => setNocNumber(e.target.value)}
                    placeholder="e.g. NOC-NMK-2026-089"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">NOC Issue Date</label>
                  <input
                    type="date"
                    value={nocIssueDate}
                    onChange={(e) => setNocIssueDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Validity / Renewal Date
                  </label>
                  <input
                    type="date"
                    value={validityDate}
                    onChange={(e) => setValidityDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Responsible Person
                  </label>
                  <input
                    type="text"
                    value={responsiblePerson}
                    onChange={(e) => setResponsiblePerson(e.target.value)}
                    placeholder="Safety Officer"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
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
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Inspection Deficiencies / Observations
                  </label>
                  <textarea
                    rows={2}
                    value={deficiencies}
                    onChange={(e) => setDeficiencies(e.target.value)}
                    placeholder="Note any observations or items cited by inspecting officer..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Corrective Actions & Evidence
                  </label>
                  <textarea
                    rows={2}
                    value={correctiveActions}
                    onChange={(e) => setCorrectiveActions(e.target.value)}
                    placeholder="Record compliance evidence and remediation..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Additional Remarks
                  </label>
                  <textarea
                    rows={2}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Additional remarks..."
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
                    placeholder="Add activity note..."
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

            {/* Section 6: Supporting Documents Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Supporting Documents Checklist
                </h3>
                <div className="text-xs font-bold text-primary">
                  Documents collected: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}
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

            {/* Section 7: Internal Fire Readiness Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    7
                  </span>
                  Internal Fire Readiness Checklist
                </h3>
                <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                  Internal readiness: {readinessCheckedCount} / {FIRE_READINESS_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {FIRE_READINESS_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      readinessChecked[idx]
                        ? "border-rose-500/40 bg-rose-50/50 dark:bg-rose-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!readinessChecked[idx]}
                      onChange={() => toggleReadiness(idx)}
                      className="mt-0.5 rounded border-border text-rose-600 focus:ring-rose-500"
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
                    8
                  </span>
                  Live Record Summary & Actions
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Applicant:</span>
                  <div className="font-semibold text-foreground">{applicant}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Site:</span>
                  <div className="font-semibold text-foreground">
                    {siteAddress ? `${siteAddress}, ${district}, ${state}` : `Not entered, ${district}, ${state}`}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Facility / Occupancy:</span>
                  <div className="font-semibold text-foreground">
                    {facilityType} / {occupancyClass}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Type:</span>
                  <div className="font-semibold text-foreground">{applicationType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Plot / Built-up Area:</span>
                  <div className="font-semibold text-foreground">
                    {plotArea ? `${plotArea} m²` : "—"} / {builtUpArea ? `${builtUpArea} m²` : "— m²"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Floors / Height:</span>
                  <div className="font-semibold text-foreground">
                    {numberOfFloors} / {buildingHeight ? `${buildingHeight} m` : "Not entered m"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Occupants:</span>
                  <div className="font-semibold text-foreground">
                    {maxOccupants || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Hazard Screening:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {activeHazardsSummary || "None selected"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Fire Systems:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    Alarm: {alarmStatus}; Hydrant: {hydrantStatus}; Sprinkler: {sprinklerStatus};
                    Pumps: {pumpsStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Reference:</span>
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {applicationRefNo || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status:</span>
                  <div className="font-semibold text-foreground">{applicationStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Fee / Payment:</span>
                  <div className="font-semibold text-foreground">
                    {officialFee ? `₹ ${officialFee}` : "Not entered"} / {paymentStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Fire NOC:</span>
                  <div className="font-semibold text-foreground">
                    {nocNumber || "Not issued"}; issue date: {nocIssueDate || "—"}; validity:{" "}
                    {validityDate || "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Responsible Person:</span>
                  <div className="font-semibold text-foreground">
                    {responsiblePerson || "Not assigned"}
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Readiness:</span>
                  <div className="font-bold text-foreground">
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} · Checks{" "}
                    {readinessCheckedCount}/{FIRE_READINESS_CHECKLIST.length}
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
                  <strong>Prototype disclaimer:</strong> data remains in this interactive session
                  and is not submitted to a government authority or saved to a permanent ERP database.
                  Obtain official applicability confirmation and follow the current requirements of
                  the competent Tamil Nadu fire service / local building authority. Do not mark a
                  facility compliant or begin occupancy solely because this form is complete.
                </p>
              </div>

              {/* Recommended workflow */}
              <div className="rounded-lg border border-rose-200 bg-rose-50/50 dark:border-rose-900/30 dark:bg-rose-950/20 p-3 text-[11px] space-y-1.5">
                <div className="font-bold text-foreground">Recommended workflow:</div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>
                    <strong>Applicability:</strong> Confirm the correct authority, occupancy
                    classification, and whether a Fire NOC is required for the specific building and
                    proposed activity.
                  </li>
                  <li>
                    <strong>Design:</strong> Have qualified professionals prepare the required fire
                    and life-safety drawings and risk assessment.
                  </li>
                  <li>
                    <strong>Application:</strong> Submit the prescribed application and supporting
                    documents through the relevant official process.
                  </li>
                  <li>
                    <strong>Inspection & closure:</strong> Record observations, complete corrective
                    actions, and retain test reports and inspection evidence.
                  </li>
                  <li>
                    <strong>Approval & renewal:</strong> Enter the official NOC number, issue date,
                    conditions, validity, and renewal responsibility only after verification.
                  </li>
                </ul>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Factory Licence & Plan Approval Form</span>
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
