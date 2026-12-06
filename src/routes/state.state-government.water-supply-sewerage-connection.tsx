import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Droplets,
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
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/water-supply-sewerage-connection")({
  head: () => ({
    meta: [
      { title: "Water Service Connection Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage water supply applications, industrial water demand, sewerage connections, wastewater handling, and utility commissioning.",
      },
    ],
  }),
  component: WaterSupplyConnectionPage,
});

const SUPPORTING_DOCUMENTS = [
  "Company incorporation certificate and PAN",
  "Authorised signatory / board authorisation",
  "Premises ownership, lease, or allotment proof",
  "Building approval / site address documents, where required",
  "Water demand statement with intended use",
  "Site plan showing proposed connection and pipeline route",
  "Internal plumbing / storage tank layout",
  "Water balance and process consumption details",
  "Sewerage connection and wastewater particulars",
  "STP / ETP design or estate treatment arrangements, if applicable",
  "Groundwater permission documents, if applicable",
  "Application acknowledgement and official fee receipt",
  "Utility estimate / demand notice",
  "Connection approval, meter details, and commissioning record",
];

const WATER_READINESS_CHECKLIST = [
  "Water demand estimated by use category",
  "Supply source and utility jurisdiction confirmed",
  "Sanctioned quantity and connection conditions verified",
  "Storage capacity and pump requirements assessed",
  "Separate drinking, domestic, and process-water requirements reviewed",
  "Sewerage availability and connection conditions assessed",
  "Wastewater generation and treatment route documented",
  "Groundwater permission applicability reviewed where relevant",
  "Required connection and wastewater permissions obtained",
  "Water meter and internal plumbing tested",
  "Water consumption and wastewater records established where required",
  "Connection documents and maintenance responsibilities filed",
];

function WaterSupplyConnectionPage() {
  // 1. Applicant & Service Location
  const [applicant, setApplicant] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("");
  const [premisesAddress, setPremisesAddress] = useState("");
  const [localBody, setLocalBody] = useState("");
  const [waterAuthority, setWaterAuthority] = useState("");
  const [premisesType, setPremisesType] = useState("Industrial premises");
  const [connectionType, setConnectionType] = useState("New water connection");
  const [authorisedSignatory, setAuthorisedSignatory] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");

  // 2. Water Demand & Supply Requirements
  const [primarySource, setPrimarySource] = useState("Public / industrial estate supply");
  const [intendedUse, setIntendedUse] = useState("Manufacturing + domestic + laboratory");
  const [dailyDemand, setDailyDemand] = useState("");
  const [peakDemand, setPeakDemand] = useState("");
  const [storageCapacity, setStorageCapacity] = useState("");
  const [supplyPressure, setSupplyPressure] = useState("To be confirmed");
  const [processWaterReq, setProcessWaterReq] = useState("");

  // 3. Sewerage, Wastewater & Reuse
  const [sewerageStatus, setSewerageStatus] = useState("Connection applicability to be assessed");
  const [wastewaterRoute, setWastewaterRoute] = useState("");
  const [treatmentSystem, setTreatmentSystem] = useState("To be assessed");
  const [waterReuse, setWaterReuse] = useState("Under assessment");
  const [groundwaterStatus, setGroundwaterStatus] = useState("Not proposed / to be confirmed");

  // 4. Application & Utility Processing
  const [applicationNumber, setApplicationNumber] = useState("");
  const [applicationDate, setApplicationDate] = useState("");
  const [applicationStatus, setApplicationStatus] = useState("Draft");
  const [existingConsumerNo, setExistingConsumerNo] = useState("");
  const [sanctionedQuantity, setSanctionedQuantity] = useState("");
  const [waterMeterNo, setWaterMeterNo] = useState("");
  const [connectionCost, setConnectionCost] = useState("");
  const [initialDeposit, setInitialDeposit] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("Not Started");
  const [inspectionDate, setInspectionDate] = useState("");
  const [connectionDate, setConnectionDate] = useState("");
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
      author: "Internal Officer",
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
      premisesAddress,
      localBody,
      waterAuthority,
      premisesType,
      connectionType,
      authorisedSignatory,
      mobileNumber,
      officialEmail,
      primarySource,
      intendedUse,
      dailyDemand: dailyDemand ? `${dailyDemand} KLD` : "",
      peakDemand: peakDemand ? `${peakDemand} KLD` : "",
      storageCapacity: storageCapacity ? `${storageCapacity} KL` : "",
      supplyPressure,
      processWaterReq,
      sewerageStatus,
      wastewaterRoute,
      treatmentSystem,
      waterReuse,
      groundwaterStatus,
      applicationNumber,
      applicationDate,
      applicationStatus,
      existingConsumerNo,
      sanctionedQuantity: sanctionedQuantity ? `${sanctionedQuantity} KLD` : "",
      waterMeterNo,
      connectionCost,
      initialDeposit,
      paymentStatus,
      inspectionDate,
      connectionDate,
      responsiblePerson,
      followupDate,
      remarks,
      documentsReady: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      readinessChecks: `${readinessCheckedCount} / ${WATER_READINESS_CHECKLIST.length}`,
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
    setPremisesAddress("");
    setLocalBody("");
    setWaterAuthority("");
    setPremisesType("Industrial premises");
    setConnectionType("New water connection");
    setAuthorisedSignatory("");
    setMobileNumber("");
    setOfficialEmail("");
    setPrimarySource("Public / industrial estate supply");
    setIntendedUse("Manufacturing + domestic + laboratory");
    setDailyDemand("");
    setPeakDemand("");
    setStorageCapacity("");
    setSupplyPressure("To be confirmed");
    setProcessWaterReq("");
    setSewerageStatus("Connection applicability to be assessed");
    setWastewaterRoute("");
    setTreatmentSystem("To be assessed");
    setWaterReuse("Under assessment");
    setGroundwaterStatus("Not proposed / to be confirmed");
    setApplicationNumber("");
    setApplicationDate("");
    setApplicationStatus("Draft");
    setExistingConsumerNo("");
    setSanctionedQuantity("");
    setWaterMeterNo("");
    setConnectionCost("");
    setInitialDeposit("");
    setPaymentStatus("Not Started");
    setInspectionDate("");
    setConnectionDate("");
    setResponsiblePerson("");
    setFollowupDate("");
    setRemarks("");
    setDocChecked({});
    setReadinessChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Water Connection Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Water Supply & Sewerage Connection"
      description="Water demand · Supply source · Sewerage · Treatment · Commissioning"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-cyan-100 px-2 py-0.5 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
                Utilities
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {applicationStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → Utilities & Infrastructure → Water Supply & Sewerage Connection
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Daily Water Demand
            </div>
            <div className="font-mono text-xs font-bold text-primary">
              {dailyDemand ? `${dailyDemand} KLD` : "— KLD"}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Connection status:</span>
              <span className="font-semibold text-foreground">{applicationStatus}</span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-cyan-200 bg-cyan-50/50 p-4 text-xs text-cyan-950 dark:border-cyan-900/40 dark:bg-cyan-950/20 dark:text-cyan-200">
          <p>
            KLD means kilolitres per day. Record the estimated requirement separately from the
            utility-sanctioned quantity. Industrial supply, sewerage, and groundwater permissions may
            involve different authorities.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Applicant & Service Location */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Applicant & Service Location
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
                  <label className="text-xs font-semibold text-foreground">District<RequiredMark /></label>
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
                    placeholder="e.g. SIPCOT / Municipality"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Water Supply / Sewerage Authority
                  </label>
                  <input
                    type="text"
                    value={waterAuthority}
                    onChange={(e) => setWaterAuthority(e.target.value)}
                    placeholder="e.g. TWAD Board / Local Body"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Premises Type</label>
                  <select
                    value={premisesType}
                    onChange={(e) => setPremisesType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Industrial premises">Industrial premises</option>
                    <option value="Commercial premises">Commercial premises</option>
                    <option value="R&D Facility">R&D Facility</option>
                    <option value="Mixed Use">Mixed Use</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Connection Type</label>
                  <select
                    value={connectionType}
                    onChange={(e) => setConnectionType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="New water connection">New water connection</option>
                    <option value="Connection Augmentation">Connection Augmentation</option>
                    <option value="Sewerage Only">Sewerage Only</option>
                    <option value="Water + Sewerage">Water + Sewerage</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Applicant / Authorised Signatory
                  </label>
                  <input
                    type="text"
                    value={authorisedSignatory}
                    onChange={(e) => setAuthorisedSignatory(e.target.value)}
                    placeholder="Name & Designation"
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
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    value={officialEmail}
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    placeholder="admin@magnertia.com"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Full Premises Address<RequiredMark />
                  </label>
                  <textarea
                    rows={2}
                    value={premisesAddress}
                    onChange={(e) => setPremisesAddress(e.target.value)}
                    placeholder="Plot / Survey No, Industrial Area, Namakkal, Tamil Nadu"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Water Demand & Supply Requirements */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Water Demand & Supply Requirements
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Primary Water Source</label>
                  <select
                    value={primarySource}
                    onChange={(e) => setPrimarySource(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Public / industrial estate supply">
                      Public / industrial estate supply
                    </option>
                    <option value="Borewell / Groundwater">Borewell / Groundwater</option>
                    <option value="Private Tanker Supply">Private Tanker Supply</option>
                    <option value="Combined Source">Combined Source</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">Intended Water Use</label>
                  <select
                    value={intendedUse}
                    onChange={(e) => setIntendedUse(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Manufacturing + domestic + laboratory">
                      Manufacturing + domestic + laboratory
                    </option>
                    <option value="Domestic & Sanitation Only">
                      Domestic & Sanitation Only
                    </option>
                    <option value="Process & Cooling Only">Process & Cooling Only</option>
                    <option value="Full Facility Composite">Full Facility Composite</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Daily Demand (KLD)
                  </label>
                  <input
                    type="text"
                    value={dailyDemand}
                    onChange={(e) => setDailyDemand(e.target.value)}
                    placeholder="e.g. 15"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Peak Daily Demand (KLD)
                  </label>
                  <input
                    type="text"
                    value={peakDemand}
                    onChange={(e) => setPeakDemand(e.target.value)}
                    placeholder="e.g. 25"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Storage Capacity (KL)
                  </label>
                  <input
                    type="text"
                    value={storageCapacity}
                    onChange={(e) => setStorageCapacity(e.target.value)}
                    placeholder="e.g. 50"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Required Supply Pressure
                  </label>
                  <select
                    value={supplyPressure}
                    onChange={(e) => setSupplyPressure(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be confirmed">To be confirmed</option>
                    <option value="1.5 - 2.0 bar">1.5 - 2.0 bar</option>
                    <option value="2.0 - 3.5 bar">2.0 - 3.5 bar</option>
                    <option value="Gravity Feed via OHT">Gravity Feed via OHT</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Process Water Requirement
                  </label>
                  <input
                    type="text"
                    value={processWaterReq}
                    onChange={(e) => setProcessWaterReq(e.target.value)}
                    placeholder="e.g. PCB washing, cooling circuit replenishment"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-cyan-200 bg-cyan-50/50 p-3 text-xs text-cyan-950 dark:border-cyan-900/40 dark:bg-cyan-950/20 dark:text-cyan-200">
                <span className="font-semibold">Planning guidance for Magnertia: </span>
                Separate domestic consumption from process, cooling, laboratory, and sanitation
                demand. Electronics assembly and electrical testing may use relatively little process
                water, but actual demand depends on cleaning, cooling, staff numbers, and any special
                manufacturing operations.
              </div>
            </div>

            {/* Section 3: Sewerage, Wastewater & Reuse */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Sewerage, Wastewater & Reuse
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Sewerage Connection Status / Requirement
                  </label>
                  <select
                    value={sewerageStatus}
                    onChange={(e) => setSewerageStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Connection applicability to be assessed">
                      Connection applicability to be assessed
                    </option>
                    <option value="Direct Connection Required">Direct Connection Required</option>
                    <option value="Septic Tank & Soak Pit">Septic Tank & Soak Pit</option>
                    <option value="Dedicated STP/ETP Required">Dedicated STP/ETP Required</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Treatment System</label>
                  <select
                    value={treatmentSystem}
                    onChange={(e) => setTreatmentSystem(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Common Effluent Treatment Plant (CETP)">
                      Common Effluent Treatment Plant (CETP)
                    </option>
                    <option value="Package STP (Sewage)">Package STP (Sewage)</option>
                    <option value="Zero Liquid Discharge (ZLD)">Zero Liquid Discharge (ZLD)</option>
                    <option value="Neutralization & Soak Pit">Neutralization & Soak Pit</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Treated Water Reuse
                  </label>
                  <select
                    value={waterReuse}
                    onChange={(e) => setWaterReuse(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Under assessment">Under assessment</option>
                    <option value="Landscaping & Flushing">Landscaping & Flushing</option>
                    <option value="Cooling Tower Makeup">Cooling Tower Makeup</option>
                    <option value="No Reuse Proposed">No Reuse Proposed</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Groundwater / Borewell Permission Status
                  </label>
                  <select
                    value={groundwaterStatus}
                    onChange={(e) => setGroundwaterStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Not proposed / to be confirmed">
                      Not proposed / to be confirmed
                    </option>
                    <option value="Permission Applied">Permission Applied</option>
                    <option value="Permission Granted">Permission Granted</option>
                    <option value="Exempt Category">Exempt Category</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Wastewater Generation & Disposal Route
                  </label>
                  <textarea
                    rows={2}
                    value={wastewaterRoute}
                    onChange={(e) => setWastewaterRoute(e.target.value)}
                    placeholder="Describe wastewater generation characteristics and disposal route..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 text-xs text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-200">
                Do not assume that a water connection grants groundwater extraction rights or permission
                to discharge industrial wastewater. Verify applicable permissions with the relevant
                authorities.
              </div>
            </div>

            {/* Section 4: Application & Utility Processing */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Application & Utility Processing
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Acknowledgement Number
                  </label>
                  <input
                    type="text"
                    value={applicationNumber}
                    onChange={(e) => setApplicationNumber(e.target.value)}
                    placeholder="e.g. WTR-NMKL-2026-0012"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Application Date</label>
                  <input
                    type="date"
                    value={applicationDate}
                    onChange={(e) => setApplicationDate(e.target.value)}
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
                    <option value="Site Inspection Scheduled">Site Inspection Scheduled</option>
                    <option value="Demand Notice Issued">Demand Notice Issued</option>
                    <option value="Connection Charges Paid">Connection Charges Paid</option>
                    <option value="Line Laid">Line Laid</option>
                    <option value="Metered & Commissioned">Metered & Commissioned</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Existing Consumer / Service Number
                  </label>
                  <input
                    type="text"
                    value={existingConsumerNo}
                    onChange={(e) => setExistingConsumerNo(e.target.value)}
                    placeholder="If existing"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Sanctioned Daily Quantity (KLD)
                  </label>
                  <input
                    type="text"
                    value={sanctionedQuantity}
                    onChange={(e) => setSanctionedQuantity(e.target.value)}
                    placeholder="Pending KLD"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Water Meter Number</label>
                  <input
                    type="text"
                    value={waterMeterNo}
                    onChange={(e) => setWaterMeterNo(e.target.value)}
                    placeholder="Not assigned"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Estimate / Connection Cost (₹)
                  </label>
                  <input
                    type="text"
                    value={connectionCost}
                    onChange={(e) => setConnectionCost(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Deposit / Initial Payment (₹)
                  </label>
                  <input
                    type="text"
                    value={initialDeposit}
                    onChange={(e) => setInitialDeposit(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Payment Status</label>
                  <select
                    value={paymentStatus}
                    onChange={(e) => setPaymentStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Partially Paid">Partially Paid</option>
                    <option value="Paid in Full">Paid in Full</option>
                  </select>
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
                    Expected / Actual Connection Date
                  </label>
                  <input
                    type="date"
                    value={connectionDate}
                    onChange={(e) => setConnectionDate(e.target.value)}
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
                    placeholder="Internal Owner"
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
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Outstanding Issues / Remarks
                  </label>
                  <textarea
                    rows={2}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Enter outstanding issues or remarks..."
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

            {/* Section 6: Internal Water & Wastewater Readiness Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Internal Water & Wastewater Readiness Checklist
                </h3>
                <div className="text-xs font-bold text-cyan-700 dark:text-cyan-400">
                  Readiness progress: {readinessCheckedCount} / {WATER_READINESS_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {WATER_READINESS_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      readinessChecked[idx]
                        ? "border-cyan-500/40 bg-cyan-50/50 dark:bg-cyan-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!readinessChecked[idx]}
                      onChange={() => toggleReadiness(idx)}
                      className="mt-0.5 rounded border-border text-cyan-600 focus:ring-cyan-500"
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
                  <span className="text-muted-foreground">Applicant:</span>
                  <div className="font-semibold text-foreground">{applicant}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <div className="font-semibold text-foreground">
                    {premisesAddress ? `${premisesAddress}, ${district}, ${state}` : `Not entered, ${district}, ${state}`}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Local Body / Authority:</span>
                  <div className="font-semibold text-foreground">
                    {localBody || "Not entered"} / {waterAuthority || "To be confirmed"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Connection Type:</span>
                  <div className="font-semibold text-foreground">{connectionType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Supply Source:</span>
                  <div className="font-semibold text-foreground">{primarySource}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Water Use:</span>
                  <div className="font-semibold text-foreground">{intendedUse}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Daily / Peak Demand:</span>
                  <div className="font-semibold text-foreground">
                    {dailyDemand ? `${dailyDemand} KLD` : "Not entered"} /{" "}
                    {peakDemand ? `${peakDemand} KLD` : "Not entered KLD"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sanctioned Quantity:</span>
                  <div className="font-semibold text-foreground">
                    {sanctionedQuantity ? `${sanctionedQuantity} KLD` : "Pending KLD"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sewerage / Treatment:</span>
                  <div className="font-semibold text-foreground">
                    {sewerageStatus} / {treatmentSystem}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Groundwater Status:</span>
                  <div className="font-semibold text-foreground">{groundwaterStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Reference:</span>
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {applicationNumber || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status / Payment:</span>
                  <div className="font-semibold text-foreground">
                    {applicationStatus} / {paymentStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Service Number / Meter:</span>
                  <div className="font-semibold text-foreground">
                    {existingConsumerNo || "Not assigned"} / {waterMeterNo || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Estimate / Deposit:</span>
                  <div className="font-semibold text-foreground">
                    {connectionCost ? `₹ ${connectionCost}` : "Not entered"} /{" "}
                    {initialDeposit ? `₹ ${initialDeposit}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Connection Date:</span>
                  <div className="font-semibold text-foreground">
                    {connectionDate || "Not scheduled"}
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
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} · Checks{" "}
                    {readinessCheckedCount}/{WATER_READINESS_CHECKLIST.length}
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
                  <strong>Prototype disclaimer:</strong> this form does not submit applications or
                  store data permanently. Confirm the responsible utility, availability, permitted
                  water quantity, charges, groundwater requirements, and wastewater rules with the
                  relevant authority. Do not treat the entered status as official permission.
                </p>
              </div>

              {/* Recommended workflow for Magnertia */}
              <div className="rounded-lg border border-cyan-200 bg-cyan-50/50 dark:border-cyan-900/30 dark:bg-cyan-950/20 p-3 text-[11px] space-y-1.5">
                <div className="font-bold text-foreground">Recommended workflow for Magnertia:</div>
                <ol className="list-decimal pl-4 space-y-1 text-muted-foreground">
                  <li>
                    Calculate water demand by activity: domestic, sanitation, laboratory, cleaning,
                    cooling, and any process use.
                  </li>
                  <li>
                    Confirm whether the local body or industrial estate supplies water and sewerage to
                    the selected premises.
                  </li>
                  <li>
                    Submit the relevant application with the site plan, ownership documents, and demand
                    statement.
                  </li>
                  <li>
                    Assess wastewater treatment, discharge, reuse, and any groundwater permissions
                    separately.
                  </li>
                  <li>
                    Record the sanctioned quantity, meter details, recurring charges, consumption logs,
                    and connection conditions.
                  </li>
                </ol>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Sewerage Connection & Wastewater Treatment Approval Form</span>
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
