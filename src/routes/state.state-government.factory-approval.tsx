import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Factory,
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

export const Route = createFileRoute("/state/state-government/factory-approval")({
  head: () => ({
    meta: [
      { title: "Factory Approval & Licence Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track factory plan approval, factory registration and licensing, machinery installation, worker safety, inspections, and statutory compliance in Tamil Nadu.",
      },
    ],
  }),
  component: FactoryApprovalPage,
});

const HAZARDS_LIST = [
  "Electrical testing",
  "Moving machinery",
  "Mechanical lifting / material handling",
  "High-frequency power electronics testing",
  "Hot surfaces / soldering",
  "Chemical use / surface treatment",
  "Fire / battery testing risks",
  "Noise / dust / fumes",
  "Pressure equipment / compressed gas",
  "Other / to be assessed",
];

const SUPPORTING_DOCUMENTS = [
  "Company incorporation and identity documents",
  "Occupier / authorised signatory authorisation",
  "Proof of ownership / lease / allotment of premises",
  "Building plan and approved drawings",
  "Factory layout showing machinery and work areas",
  "Manufacturing process flow and process description",
  "Machinery list, power ratings and installation details",
  "Workforce and shift particulars in required format",
  "Electrical installation and load details",
  "Structural stability / safety certificates, as applicable",
  "Fire safety documentation, where applicable",
  "Risk assessment and safety-control documentation",
  "Emergency exits, access and evacuation plan",
  "Pollution-control / environmental documents, where applicable",
  "Application acknowledgement and fee receipt",
  "Prior approval / licence / inspection records, if applicable",
];

const COMPLIANCE_CHECKLIST = [
  "Applicability of factory legislation assessed for this establishment",
  "Competent authority and current application process confirmed",
  "Building plan and premises compliance verified",
  "Manufacturing process and machinery particulars documented",
  "Occupier / manager responsibilities assigned as applicable",
  "Worker numbers and shift details checked against official requirements",
  "Machine guarding and electrical safety reviewed",
  "Emergency exits, fire precautions and first-aid arrangements assessed",
  "Risk assessment and required worker training planned",
  "Required pre-operation approvals obtained before regulated operations",
  "Inspection observations closed with evidence",
  "Licence validity, amendments and renewal obligations diarised",
];

function FactoryApprovalPage() {
  // 1. Company & Occupier Details
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [cin, setCin] = useState("");
  const [pan, setPan] = useState("");
  const [occupierSignatory, setOccupierSignatory] = useState("");
  const [designation, setDesignation] = useState("");
  const [factoryManager, setFactoryManager] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [factoryManagerContact, setFactoryManagerContact] = useState("");

  // 2. Factory Premises & Jurisdiction
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [factoryAddress, setFactoryAddress] = useState("");
  const [surveyPlotNo, setSurveyPlotNo] = useState("");
  const [premisesOwnership, setPremisesOwnership] = useState("To be confirmed");
  const [licensingAuthority, setLicensingAuthority] = useState("To be confirmed");

  // 3. Manufacturing Activity & Factory Details
  const [manufacturingActivity, setManufacturingActivity] = useState(
    "EV charging equipment manufacturing and R&D"
  );
  const [processDescription, setProcessDescription] = useState(
    "Electrical assembly, power electronics integration, coil winding, testing, and robotic mechanism assembly"
  );
  const [factoryCategory, setFactoryCategory] = useState("Manufacturing / assembly unit");
  const [landArea, setLandArea] = useState("");
  const [builtUpArea, setBuiltUpArea] = useState("");
  const [electricalLoad, setElectricalLoad] = useState("");
  const [majorMachinery, setMajorMachinery] = useState("");
  const [workforce, setWorkforce] = useState("");
  const [shifts, setShifts] = useState("1");
  const [maleWorkers, setMaleWorkers] = useState("");
  const [femaleWorkers, setFemaleWorkers] = useState("");

  // 4. Application & Licensing Details
  const [applicationType, setApplicationType] = useState("Factory plan approval");
  const [applicationNumber, setApplicationNumber] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [applicationStatus, setApplicationStatus] = useState("Draft");
  const [licenceNumber, setLicenceNumber] = useState("");
  const [licenceIssueDate, setLicenceIssueDate] = useState("");
  const [licenceExpiryDate, setLicenceExpiryDate] = useState("");
  const [officialFee, setOfficialFee] = useState("");
  const [renewalRef, setRenewalRef] = useState("");
  const [inspectionDate, setInspectionDate] = useState("");
  const [responsiblePerson, setResponsiblePerson] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [authorityObservations, setAuthorityObservations] = useState("");

  // 5. Workplace Hazards & Safety Planning
  const [selectedHazards, setSelectedHazards] = useState<Record<string, boolean>>({
    "Electrical testing": true,
    "High-frequency power electronics testing": true,
  });
  const [additionalControls, setAdditionalControls] = useState("");

  // Checklists state
  const [docChecked, setDocChecked] = useState<Record<number, boolean>>({});
  const [complianceChecked, setComplianceChecked] = useState<Record<number, boolean>>({});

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

  const toggleCompliance = (index: number) => {
    setComplianceChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const docCheckedCount = Object.values(docChecked).filter(Boolean).length;
  const complianceCheckedCount = Object.values(complianceChecked).filter(Boolean).length;

  const handleAddActivity = () => {
    if (!newActivityNote.trim()) {
      toast.error("Type a note first.");
      return;
    }
    const item = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      note: newActivityNote.trim(),
      author: responsiblePerson || "Factory Safety Officer",
    };
    setActivities([item, ...activities]);
    setNewActivityNote("");
    toast.success("Activity logged");
  };

  const handleCopyJSON = () => {
    const payload = {
      company,
      cin,
      pan,
      occupierSignatory,
      designation,
      factoryManager,
      officialEmail,
      contactNumber,
      factoryManagerContact,
      state,
      district,
      factoryAddress,
      surveyPlotNo,
      premisesOwnership,
      licensingAuthority,
      manufacturingActivity,
      processDescription,
      factoryCategory,
      landArea: landArea ? `${landArea} m²` : "",
      builtUpArea: builtUpArea ? `${builtUpArea} m²` : "",
      electricalLoad,
      majorMachinery,
      workforce,
      shifts,
      maleWorkers,
      femaleWorkers,
      applicationType,
      applicationNumber,
      submissionDate,
      applicationStatus,
      licenceNumber,
      licenceIssueDate,
      licenceExpiryDate,
      officialFee,
      renewalRef,
      inspectionDate,
      responsiblePerson,
      followupDate,
      authorityObservations,
      hazardsSelected: Object.keys(selectedHazards).filter((k) => selectedHazards[k]),
      additionalControls,
      documentsReady: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      complianceReady: `${complianceCheckedCount} / ${COMPLIANCE_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Factory Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    toast.info("Factory Approval Record Preview", {
      description: `Factory: ${company} | Activity: ${manufacturingActivity} | Status: ${applicationStatus}`,
    });
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setCin("");
    setPan("");
    setOccupierSignatory("");
    setDesignation("");
    setFactoryManager("");
    setOfficialEmail("");
    setContactNumber("");
    setFactoryManagerContact("");
    setState("Tamil Nadu");
    setDistrict("Namakkal");
    setFactoryAddress("");
    setSurveyPlotNo("");
    setPremisesOwnership("To be confirmed");
    setLicensingAuthority("To be confirmed");
    setManufacturingActivity("EV charging equipment manufacturing and R&D");
    setProcessDescription(
      "Electrical assembly, power electronics integration, coil winding, testing, and robotic mechanism assembly"
    );
    setFactoryCategory("Manufacturing / assembly unit");
    setLandArea("");
    setBuiltUpArea("");
    setElectricalLoad("");
    setMajorMachinery("");
    setWorkforce("");
    setShifts("1");
    setMaleWorkers("");
    setFemaleWorkers("");
    setApplicationType("Factory plan approval");
    setApplicationNumber("");
    setSubmissionDate("");
    setApplicationStatus("Draft");
    setLicenceNumber("");
    setLicenceIssueDate("");
    setLicenceExpiryDate("");
    setOfficialFee("");
    setRenewalRef("");
    setInspectionDate("");
    setResponsiblePerson("");
    setFollowupDate("");
    setAuthorityObservations("");
    setSelectedHazards({
      "Electrical testing": true,
      "High-frequency power electronics testing": true,
    });
    setAdditionalControls("");
    setDocChecked({});
    setComplianceChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Factory Approval Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Factory Approval & Licensing"
      description="Factory Licensing · DISH plan approval, machinery installation & Form 2 licenses"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                Industrial Compliance
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {applicationStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → State Government → Industrial Compliance → Factory Approval & Licensing
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Factory Location
            </div>
            <div className="font-mono text-xs font-bold text-primary">Namakkal, Tamil Nadu</div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Declared workforce:</span>
              <span className="font-semibold text-foreground">
                {workforce ? `${workforce} workers` : "Not entered"}
              </span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-border bg-muted/40 p-4 text-xs text-foreground">
          <p>
            Use this register to coordinate applications and evidence. It is not an official
            application form, and the entries do not establish statutory applicability or approval.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Company & Occupier Details */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Company & Occupier Details
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Company / Legal Entity *
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">CIN</label>
                  <input
                    type="text"
                    value={cin}
                    onChange={(e) => setCin(e.target.value)}
                    placeholder="U..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">PAN</label>
                  <input
                    type="text"
                    value={pan}
                    onChange={(e) => setPan(e.target.value)}
                    placeholder="AAAC..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Occupier / Authorised Signatory
                  </label>
                  <input
                    type="text"
                    value={occupierSignatory}
                    onChange={(e) => setOccupierSignatory(e.target.value)}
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
                    placeholder="Director / Occupier"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Factory Manager, if appointed
                  </label>
                  <input
                    type="text"
                    value={factoryManager}
                    onChange={(e) => setFactoryManager(e.target.value)}
                    placeholder="Name"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    value={officialEmail}
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    placeholder="factory@magnertia.com"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Contact Number</label>
                  <input
                    type="text"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Factory Manager Contact Details
                  </label>
                  <input
                    type="text"
                    value={factoryManagerContact}
                    onChange={(e) => setFactoryManagerContact(e.target.value)}
                    placeholder="Direct phone number, mobile and email of designated factory manager"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Factory Premises & Jurisdiction */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Factory Premises & Jurisdiction
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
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
                  <label className="text-xs font-semibold text-foreground">District *</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Premises Ownership / Occupancy
                  </label>
                  <select
                    value={premisesOwnership}
                    onChange={(e) => setPremisesOwnership(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be confirmed">To be confirmed</option>
                    <option value="Owned">Owned</option>
                    <option value="Leased">Leased</option>
                    <option value="SIPCOT Allotted">SIPCOT Allotted</option>
                    <option value="SIDCO Allotted">SIDCO Allotted</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Survey / Plot / Industrial Estate Number
                  </label>
                  <input
                    type="text"
                    value={surveyPlotNo}
                    onChange={(e) => setSurveyPlotNo(e.target.value)}
                    placeholder="Plot No. 18-A, SIPCOT Industrial Park"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Competent Factory / Licensing Authority
                  </label>
                  <input
                    type="text"
                    value={licensingAuthority}
                    onChange={(e) => setLicensingAuthority(e.target.value)}
                    placeholder="e.g. DISH, Government of Tamil Nadu"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Full Factory Address *
                  </label>
                  <textarea
                    rows={2}
                    value={factoryAddress}
                    onChange={(e) => setFactoryAddress(e.target.value)}
                    placeholder="Complete physical address of factory premises in Namakkal..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Manufacturing Activity & Factory Details */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Manufacturing Activity & Factory Details
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Nature of Manufacturing Activity *
                  </label>
                  <input
                    type="text"
                    value={manufacturingActivity}
                    onChange={(e) => setManufacturingActivity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Factory Category</label>
                  <select
                    value={factoryCategory}
                    onChange={(e) => setFactoryCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Manufacturing / assembly unit">
                      Manufacturing / assembly unit
                    </option>
                    <option value="R&D / Testing Facility">R&D / Testing Facility</option>
                    <option value="Combined Manufacturing & Warehouse">
                      Combined Manufacturing & Warehouse
                    </option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Land Area (m²)</label>
                  <input
                    type="text"
                    value={landArea}
                    onChange={(e) => setLandArea(e.target.value)}
                    placeholder="e.g. 5000"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Factory Built-up Area (m²)
                  </label>
                  <input
                    type="text"
                    value={builtUpArea}
                    onChange={(e) => setBuiltUpArea(e.target.value)}
                    placeholder="e.g. 2800"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Connected / Proposed Electrical Load
                  </label>
                  <input
                    type="text"
                    value={electricalLoad}
                    onChange={(e) => setElectricalLoad(e.target.value)}
                    placeholder="e.g. 100 kW / 125 kVA"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Total Workforce
                  </label>
                  <input
                    type="text"
                    value={workforce}
                    onChange={(e) => setWorkforce(e.target.value)}
                    placeholder="e.g. 45"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Number of Shifts</label>
                  <select
                    value={shifts}
                    onChange={(e) => setShifts(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="Continuous / Rotating">Continuous / Rotating</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Male Workers</label>
                  <input
                    type="text"
                    value={maleWorkers}
                    onChange={(e) => setMaleWorkers(e.target.value)}
                    placeholder="Optional / if required"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Female Workers</label>
                  <input
                    type="text"
                    value={femaleWorkers}
                    onChange={(e) => setFemaleWorkers(e.target.value)}
                    placeholder="Optional / if required"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Manufacturing Process Description
                  </label>
                  <textarea
                    rows={2}
                    value={processDescription}
                    onChange={(e) => setProcessDescription(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Major Machinery & Equipment
                  </label>
                  <textarea
                    rows={2}
                    value={majorMachinery}
                    onChange={(e) => setMajorMachinery(e.target.value)}
                    placeholder="Coil winding machines, solder reflow oven, high-voltage test load bank, robotic arm assembly..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
                Use the workforce figures and definitions requested by the applicable authority. Do not
                assume that every establishment is covered or exempt solely based on a single
                headcount; applicable legal definitions and thresholds must be verified.
              </div>
            </div>

            {/* Section 4: Application & Licensing Details */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Application & Licensing Details
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Type *
                  </label>
                  <select
                    value={applicationType}
                    onChange={(e) => setApplicationType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Factory plan approval">Factory plan approval</option>
                    <option value="Factory Registration & Grant of Licence">
                      Factory Registration & Grant of Licence
                    </option>
                    <option value="Licence Renewal">Licence Renewal</option>
                    <option value="Plan Amendment / Extension">Plan Amendment / Extension</option>
                    <option value="Name / Occupier Change">Name / Occupier Change</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Acknowledgement Number
                  </label>
                  <input
                    type="text"
                    value={applicationNumber}
                    onChange={(e) => setApplicationNumber(e.target.value)}
                    placeholder="e.g. FPA-TN-2026-041"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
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
                  <label className="text-xs font-semibold text-foreground">Application Status</label>
                  <select
                    value={applicationStatus}
                    onChange={(e) => setApplicationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Scrutiny in Progress">Scrutiny in Progress</option>
                    <option value="Inspection Scheduled">Inspection Scheduled</option>
                    <option value="Observations Cited">Observations Cited</option>
                    <option value="Plan Approved">Plan Approved</option>
                    <option value="Licence Granted">Licence Granted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Factory Licence Number
                  </label>
                  <input
                    type="text"
                    value={licenceNumber}
                    onChange={(e) => setLicenceNumber(e.target.value)}
                    placeholder="Not issued / not entered"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Licence Issue Date</label>
                  <input
                    type="date"
                    value={licenceIssueDate}
                    onChange={(e) => setLicenceIssueDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Licence Expiry / Renewal Date
                  </label>
                  <input
                    type="date"
                    value={licenceExpiryDate}
                    onChange={(e) => setLicenceExpiryDate(e.target.value)}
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
                    Renewal / Amendment Reference
                  </label>
                  <input
                    type="text"
                    value={renewalRef}
                    onChange={(e) => setRenewalRef(e.target.value)}
                    placeholder="Ref No."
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
                    Internal Responsible Person
                  </label>
                  <input
                    type="text"
                    value={responsiblePerson}
                    onChange={(e) => setResponsiblePerson(e.target.value)}
                    placeholder="Safety / Compliance Officer"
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
                    Authority Observations / Pending Actions
                  </label>
                  <textarea
                    rows={2}
                    value={authorityObservations}
                    onChange={(e) => setAuthorityObservations(e.target.value)}
                    placeholder="Record inspector queries, structural stability remarks, ventilation points..."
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
                    placeholder="Add activity note or inspection follow-up..."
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

            {/* Section 5: Workplace Hazards & Safety Planning */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    5
                  </span>
                  Workplace Hazards & Safety Planning
                </h3>
              </div>

              <div className="text-xs text-muted-foreground">
                Select relevant risks for the proposed manufacturing process. These are internal
                planning indicators, not a substitute for a formal risk assessment.
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {HAZARDS_LIST.map((hazard) => (
                  <label
                    key={hazard}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      selectedHazards[hazard]
                        ? "border-amber-500/50 bg-amber-500/10 text-foreground font-semibold"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!selectedHazards[hazard]}
                      onChange={() => toggleHazard(hazard)}
                      className="rounded border-border text-amber-600 focus:ring-amber-500"
                    />
                    <span>{hazard}</span>
                  </label>
                ))}
              </div>

              <div className="pt-2">
                <label className="text-xs font-semibold text-foreground">
                  Additional Hazards / Controls
                </label>
                <textarea
                  rows={2}
                  value={additionalControls}
                  onChange={(e) => setAdditionalControls(e.target.value)}
                  placeholder="PPE protocols, high voltage interlocks, thermal runaway isolation rooms..."
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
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

            {/* Section 7: Internal Compliance Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    7
                  </span>
                  Internal Compliance Checklist
                </h3>
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Compliance progress: {complianceCheckedCount} / {COMPLIANCE_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {COMPLIANCE_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      complianceChecked[idx]
                        ? "border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!complianceChecked[idx]}
                      onChange={() => toggleCompliance(idx)}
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
                    8
                  </span>
                  Live Factory Approval Summary & Actions
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{company}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <div className="font-semibold text-foreground">
                    {factoryAddress ? `${factoryAddress}, ${district}, ${state}` : `Not entered, ${district}, ${state}`}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Factory Activity:</span>
                  <div className="font-semibold text-foreground">{manufacturingActivity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Process:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {processDescription}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Factory Type:</span>
                  <div className="font-semibold text-foreground">{factoryCategory}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Area / Power:</span>
                  <div className="font-semibold text-foreground">
                    {builtUpArea ? `${builtUpArea} m²` : "Not entered m²"} /{" "}
                    {electricalLoad || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Workforce / Shifts:</span>
                  <div className="font-semibold text-foreground">
                    {workforce || "Not entered"} / {shifts}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Type:</span>
                  <div className="font-semibold text-foreground">{applicationType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Authority:</span>
                  <div className="font-semibold text-foreground">{licensingAuthority}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Reference:</span>
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {applicationNumber || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status:</span>
                  <div className="font-semibold text-foreground">{applicationStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Licence Number:</span>
                  <div className="font-semibold text-foreground">
                    {licenceNumber || "Not issued / not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Issue / Expiry:</span>
                  <div className="font-semibold text-foreground">
                    {licenceIssueDate || "Not entered"} / {licenceExpiryDate || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Inspection Date:</span>
                  <div className="font-semibold text-foreground">
                    {inspectionDate || "Not scheduled"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Responsible Person:</span>
                  <div className="font-semibold text-foreground">
                    {responsiblePerson || "Not assigned"}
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
                    Documents {docCheckedCount}/16 · Compliance {complianceCheckedCount}/12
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
                  <strong>Prototype disclaimer:</strong> this form does not submit to a government
                  portal or save records permanently. Confirm the current legal framework,
                  definitions, applicability thresholds, authority, documents, fees, and deadlines
                  before relying on the register. Do not commence activities requiring prior approval
                  or licensing until the necessary permissions have been obtained.
                </p>
              </div>

              {/* Recommended workflow for Magnertia */}
              <div className="rounded-lg border border-border bg-muted/30 p-3 text-[11px] space-y-1.5">
                <div className="font-bold text-foreground">Recommended workflow for Magnertia:</div>
                <ol className="list-decimal pl-4 space-y-1 text-muted-foreground">
                  <li>
                    Confirm the proposed premises, permitted industrial use, and applicable
                    factory-law requirements.
                  </li>
                  <li>
                    Finalise the factory layout, manufacturing process, machinery schedule, electrical
                    load, and workforce estimate.
                  </li>
                  <li>
                    Coordinate building plan approval and any required safety or environmental
                    clearances.
                  </li>
                  <li>
                    Submit the applicable factory plan approval and registration/licence applications
                    through the prescribed official channel.
                  </li>
                  <li>
                    Track inspections, corrective actions, licence conditions, worker-safety measures,
                    and renewal dates.
                  </li>
                </ol>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Factory Inspection & Occupational Safety Compliance Form</span>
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
