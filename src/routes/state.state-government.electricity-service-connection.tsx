import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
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

export const Route = createFileRoute("/state/state-government/electricity-service-connection")({
  head: () => ({
    meta: [
      { title: "Electricity Service Connection Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage electricity service applications, load assessments, three-phase HT/LT supply, transformer requirements, and energisation tracking.",
      },
    ],
  }),
  component: ElectricityServiceConnectionPage,
});

const SUPPORTING_DOCUMENTS = [
  "Company incorporation certificate and PAN",
  "Authorised signatory / board authorisation",
  "Premises ownership, lease, or allotment proof",
  "Address proof and site location details",
  "Building approval / approved premises documents, where required",
  "Electrical load schedule with equipment ratings",
  "Single-line diagram and electrical layout, where required",
  "Transformer / HT installation design, if applicable",
  "Wiring and earthing test reports, where required",
  "Licensed electrical contractor / engineer details",
  "DG / solar / battery backup particulars, if applicable",
  "Electrical inspector approval or statutory certificate, if applicable",
  "Application acknowledgement and official fee receipt",
  "Utility estimate, demand notice, sanctioned-load letter, and connection order",
];

const SAFETY_CHECKLIST = [
  "Load schedule validated against actual machinery and simultaneous demand",
  "Supply voltage and LT / HT route confirmed with utility",
  "Network capacity and transformer requirements assessed",
  "Electrical drawings reviewed by qualified professionals",
  "Protection, earthing, isolation, and short-circuit requirements designed",
  "Power electronics test areas reviewed for electrical safety",
  "Cable sizing, routing, and distribution-board schedule reviewed",
  "Required electrical installation testing completed",
  "Statutory inspection / approval completed where required",
  "Metering and sanctioned load verified before energisation",
  "DG / solar / storage interconnection approvals obtained where applicable",
  "Connection details, bills, and maintenance responsibilities recorded",
];

function ElectricityServiceConnectionPage() {
  // 1. Applicant & Service Location
  const [applicant, setApplicant] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [serviceAddress, setServiceAddress] = useState("");
  const [sectionOffice, setSectionOffice] = useState("");
  const [distributionUtility, setDistributionUtility] = useState(
    "TANGEDCO / successor distribution utility — confirm"
  );
  const [consumerCategory, setConsumerCategory] = useState("Industrial");
  const [connectionRequest, setConnectionRequest] = useState("New Connection");
  const [authorisedSignatory, setAuthorisedSignatory] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");

  // 2. Electrical Load & Supply Requirements
  const [connectedLoad, setConnectedLoad] = useState("100");
  const [loadUnit, setLoadUnit] = useState("kW");
  const [contractDemand, setContractDemand] = useState("");
  const [supplyPhase, setSupplyPhase] = useState("Three-phase");
  const [supplyVoltage, setSupplyVoltage] = useState("To be confirmed");
  const [dailyHours, setDailyHours] = useState("");
  const [powerFactor, setPowerFactor] = useState("");
  const [natureOfOperations, setNatureOfOperations] = useState("Manufacturing + R&D");
  const [majorEquipment, setMajorEquipment] = useState(
    "Power electronics test benches, coil winding, assembly equipment, HVAC, lighting, and laboratory loads"
  );
  const [motorLoads, setMotorLoads] = useState("");

  // 3. Transformer, Backup & Renewable Energy
  const [transformerReq, setTransformerReq] = useState("Utility requirement to be assessed");
  const [dgSet, setDgSet] = useState("Under assessment");
  const [solar, setSolar] = useState("Under assessment");
  const [criticalBackup, setCriticalBackup] = useState("UPS for critical loads");

  // 4. Application & Utility Processing
  const [applicationNumber, setApplicationNumber] = useState("");
  const [applicationDate, setApplicationDate] = useState("");
  const [applicationStatus, setApplicationStatus] = useState("Draft");
  const [existingConsumerNo, setExistingConsumerNo] = useState("");
  const [inspectionDate, setInspectionDate] = useState("");
  const [targetConnectionDate, setTargetConnectionDate] = useState("");
  const [utilityEstimate, setUtilityEstimate] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("Not Started");
  const [sanctionedLoad, setSanctionedLoad] = useState("");
  const [meterNumber, setMeterNumber] = useState("");
  const [energisationDate, setEnergisationDate] = useState("");
  const [contractorEngineer, setContractorEngineer] = useState("");
  const [electricalInspectorRef, setElectricalInspectorRef] = useState("");
  const [responsiblePerson, setResponsiblePerson] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [remarks, setRemarks] = useState("");

  // Checklists state
  const [docChecked, setDocChecked] = useState<Record<number, boolean>>({});
  const [safetyChecked, setSafetyChecked] = useState<Record<number, boolean>>({});

  // Activity History state
  const [activities, setActivities] = useState<
    Array<{ id: string; date: string; note: string; author: string }>
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");

  const toggleDoc = (index: number) => {
    setDocChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleSafety = (index: number) => {
    setSafetyChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const docCheckedCount = Object.values(docChecked).filter(Boolean).length;
  const safetyCheckedCount = Object.values(safetyChecked).filter(Boolean).length;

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
      serviceAddress,
      sectionOffice,
      distributionUtility,
      consumerCategory,
      connectionRequest,
      authorisedSignatory,
      mobileNumber,
      officialEmail,
      connectedLoad: `${connectedLoad} ${loadUnit}`,
      contractDemand,
      supplyPhase,
      supplyVoltage,
      dailyHours,
      powerFactor,
      natureOfOperations,
      majorEquipment,
      motorLoads,
      transformerReq,
      dgSet,
      solar,
      criticalBackup,
      applicationNumber,
      applicationDate,
      applicationStatus,
      existingConsumerNo,
      inspectionDate,
      targetConnectionDate,
      utilityEstimate,
      securityDeposit,
      paymentStatus,
      sanctionedLoad,
      meterNumber,
      energisationDate,
      contractorEngineer,
      electricalInspectorRef,
      responsiblePerson,
      followupDate,
      remarks,
      documentsReady: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      safetyReadiness: `${safetyCheckedCount} / ${SAFETY_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    toast.info("Connection Preview", {
      description: `Applicant: ${applicant} | Proposed Load: ${connectedLoad} ${loadUnit} (${supplyPhase}) | Status: ${applicationStatus}`,
    });
  };

  const handleReset = () => {
    setApplicant("Magnertia Private Limited");
    setState("Tamil Nadu");
    setDistrict("Namakkal");
    setServiceAddress("");
    setSectionOffice("");
    setDistributionUtility("TANGEDCO / successor distribution utility — confirm");
    setConsumerCategory("Industrial");
    setConnectionRequest("New Connection");
    setAuthorisedSignatory("");
    setMobileNumber("");
    setOfficialEmail("");
    setConnectedLoad("100");
    setLoadUnit("kW");
    setContractDemand("");
    setSupplyPhase("Three-phase");
    setSupplyVoltage("To be confirmed");
    setDailyHours("");
    setPowerFactor("");
    setNatureOfOperations("Manufacturing + R&D");
    setMajorEquipment(
      "Power electronics test benches, coil winding, assembly equipment, HVAC, lighting, and laboratory loads"
    );
    setMotorLoads("");
    setTransformerReq("Utility requirement to be assessed");
    setDgSet("Under assessment");
    setSolar("Under assessment");
    setCriticalBackup("UPS for critical loads");
    setApplicationNumber("");
    setApplicationDate("");
    setApplicationStatus("Draft");
    setExistingConsumerNo("");
    setInspectionDate("");
    setTargetConnectionDate("");
    setUtilityEstimate("");
    setSecurityDeposit("");
    setPaymentStatus("Not Started");
    setSanctionedLoad("");
    setMeterNumber("");
    setEnergisationDate("");
    setContractorEngineer("");
    setElectricalInspectorRef("");
    setResponsiblePerson("");
    setFollowupDate("");
    setRemarks("");
    setDocChecked({});
    setSafetyChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Power Connection Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Electricity Service Connection"
      description="Power & Utility Connection · TANGEDCO HT/LT industrial service connections"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Industrial Power
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {applicationStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → Utilities & Infrastructure → Electricity Service Connection
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Proposed Connected Load
            </div>
            <div className="font-mono text-xs font-bold text-primary">
              {connectedLoad ? `${connectedLoad} ${loadUnit}` : "—"}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Connection status:</span>
              <span className="font-semibold text-foreground">{applicationStatus}</span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-200">
          <p>
            The proposed load is a planning input, not a sanctioned demand. The distribution utility
            determines the applicable tariff, supply voltage, connection category, network works, and
            approval conditions.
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
                    Legal Entity / Applicant *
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
                    Section Office / Distribution Service Area
                  </label>
                  <input
                    type="text"
                    value={sectionOffice}
                    onChange={(e) => setSectionOffice(e.target.value)}
                    placeholder="e.g. Paramathi Section"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Distribution Utility
                  </label>
                  <input
                    type="text"
                    value={distributionUtility}
                    onChange={(e) => setDistributionUtility(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Consumer Category</label>
                  <select
                    value={consumerCategory}
                    onChange={(e) => setConsumerCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Industrial">Industrial</option>
                    <option value="Commercial">Commercial</option>
                    <option value="R&D / Testing">R&D / Testing</option>
                    <option value="High Tension (HT)">High Tension (HT)</option>
                    <option value="Low Tension (LT)">Low Tension (LT)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Connection Request
                  </label>
                  <select
                    value={connectionRequest}
                    onChange={(e) => setConnectionRequest(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="New Connection">New Connection</option>
                    <option value="Load Enhancement">Load Enhancement</option>
                    <option value="Temporary Connection">Temporary Connection</option>
                    <option value="Tariff Change">Tariff Change</option>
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
                    placeholder="e.g. Managing Director"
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
                    placeholder="regulatory@magnertia.com"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Full Service Address *
                  </label>
                  <textarea
                    rows={2}
                    value={serviceAddress}
                    onChange={(e) => setServiceAddress(e.target.value)}
                    placeholder="Plot / Survey No, Industrial Area, Namakkal, Tamil Nadu"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Electrical Load & Supply Requirements */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Electrical Load & Supply Requirements
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Connected Load *
                  </label>
                  <input
                    type="text"
                    value={connectedLoad}
                    onChange={(e) => setConnectedLoad(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Load Unit</label>
                  <select
                    value={loadUnit}
                    onChange={(e) => setLoadUnit(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="kW">kW</option>
                    <option value="kVA">kVA</option>
                    <option value="HP">HP</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Requested Contract Demand (kW / kVA)
                  </label>
                  <input
                    type="text"
                    value={contractDemand}
                    onChange={(e) => setContractDemand(e.target.value)}
                    placeholder="e.g. 100 kVA"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Supply Phase</label>
                  <select
                    value={supplyPhase}
                    onChange={(e) => setSupplyPhase(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Three-phase">Three-phase</option>
                    <option value="Single-phase">Single-phase</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Supply Voltage / Classification
                  </label>
                  <select
                    value={supplyVoltage}
                    onChange={(e) => setSupplyVoltage(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be confirmed">To be confirmed</option>
                    <option value="LT 415V">LT 415V</option>
                    <option value="HT 11kV">HT 11kV</option>
                    <option value="HT 22kV">HT 22kV</option>
                    <option value="HT 33kV">HT 33kV</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Target Daily Operating Hours
                  </label>
                  <input
                    type="text"
                    value={dailyHours}
                    onChange={(e) => setDailyHours(e.target.value)}
                    placeholder="e.g. 16 hours/day"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Expected Power Factor
                  </label>
                  <input
                    type="text"
                    value={powerFactor}
                    onChange={(e) => setPowerFactor(e.target.value)}
                    placeholder="e.g. 0.95 lag"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Nature of Operations
                  </label>
                  <input
                    type="text"
                    value={natureOfOperations}
                    onChange={(e) => setNatureOfOperations(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Major Electrical Equipment
                  </label>
                  <textarea
                    rows={2}
                    value={majorEquipment}
                    onChange={(e) => setMajorEquipment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Motor Loads / Starting Current
                  </label>
                  <input
                    type="text"
                    value={motorLoads}
                    onChange={(e) => setMotorLoads(e.target.value)}
                    placeholder="e.g. 15 kW motor (Star-Delta starter), 25A max starting"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 text-xs text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-200">
                <span className="font-semibold">Planning note for Magnertia: </span>
                Include peak test-bench demand, high-frequency inverter testing, HVAC, compressors,
                machine motors, lighting, and future production expansion. If developing a separate
                public EV charging station, create a separate load schedule for the charging equipment
                and site services.
              </div>
            </div>

            {/* Section 3: Transformer, Backup & Renewable Energy */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Transformer, Backup & Renewable Energy
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Transformer Requirement
                  </label>
                  <select
                    value={transformerReq}
                    onChange={(e) => setTransformerReq(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Utility requirement to be assessed">
                      Utility requirement to be assessed
                    </option>
                    <option value="Dedicated Substation Required">
                      Dedicated Substation Required
                    </option>
                    <option value="Shared Distribution Transformer">
                      Shared Distribution Transformer
                    </option>
                    <option value="Not Required (LT)">Not Required (LT)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    DG Set / Backup Generator
                  </label>
                  <select
                    value={dgSet}
                    onChange={(e) => setDgSet(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Under assessment">Under assessment</option>
                    <option value="Required (62.5 kVA)">Required (62.5 kVA)</option>
                    <option value="Required (125 kVA)">Required (125 kVA)</option>
                    <option value="Not Required">Not Required</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Rooftop Solar / Renewable Energy
                  </label>
                  <select
                    value={solar}
                    onChange={(e) => setSolar(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Under assessment">Under assessment</option>
                    <option value="Proposed (Captive/Net Metered)">
                      Proposed (Captive/Net Metered)
                    </option>
                    <option value="Not Proposed">Not Proposed</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Critical Load Backup
                  </label>
                  <select
                    value={criticalBackup}
                    onChange={(e) => setCriticalBackup(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="UPS for critical loads">UPS for critical loads</option>
                    <option value="Dedicated Inverter">Dedicated Inverter</option>
                    <option value="Redundant Feeder">Redundant Feeder</option>
                  </select>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                Transformer sizing, protection coordination, metering, HT/LT selection, DG
                synchronisation, solar interconnection, and export permissions require engineering
                design and utility approval as applicable.
              </p>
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
                    placeholder="e.g. TN-PWR-2026-0041"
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
                    <option value="Inspection Scheduled">Inspection Scheduled</option>
                    <option value="Demand Notice Issued">Demand Notice Issued</option>
                    <option value="Deposit Paid">Deposit Paid</option>
                    <option value="Work in Progress">Work in Progress</option>
                    <option value="Sanctioned">Sanctioned</option>
                    <option value="Energised">Energised</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Existing Service / Consumer Number
                  </label>
                  <input
                    type="text"
                    value={existingConsumerNo}
                    onChange={(e) => setExistingConsumerNo(e.target.value)}
                    placeholder="If enhancement"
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
                    Target Connection Date
                  </label>
                  <input
                    type="date"
                    value={targetConnectionDate}
                    onChange={(e) => setTargetConnectionDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Utility Estimate / Connection Cost (₹)
                  </label>
                  <input
                    type="text"
                    value={utilityEstimate}
                    onChange={(e) => setUtilityEstimate(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Security Deposit / Initial Payment (₹)
                  </label>
                  <input
                    type="text"
                    value={securityDeposit}
                    onChange={(e) => setSecurityDeposit(e.target.value)}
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
                    <option value="Receipt Issued">Receipt Issued</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Sanctioned Load</label>
                  <input
                    type="text"
                    value={sanctionedLoad}
                    onChange={(e) => setSanctionedLoad(e.target.value)}
                    placeholder="e.g. 100 kW"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Meter Number</label>
                  <input
                    type="text"
                    value={meterNumber}
                    onChange={(e) => setMeterNumber(e.target.value)}
                    placeholder="Not assigned"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Energisation Date</label>
                  <input
                    type="date"
                    value={energisationDate}
                    onChange={(e) => setEnergisationDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Electrical Contractor / Engineer
                  </label>
                  <input
                    type="text"
                    value={contractorEngineer}
                    onChange={(e) => setContractorEngineer(e.target.value)}
                    placeholder="Name & Licence No."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Electrical Inspector / Approval Reference
                  </label>
                  <input
                    type="text"
                    value={electricalInspectorRef}
                    onChange={(e) => setElectricalInspectorRef(e.target.value)}
                    placeholder="CEIG / Inspector ref"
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

            {/* Section 6: Internal Electrical Safety & Readiness Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Internal Electrical Safety & Readiness Checklist
                </h3>
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Readiness progress: {safetyCheckedCount} / {SAFETY_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {SAFETY_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      safetyChecked[idx]
                        ? "border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!safetyChecked[idx]}
                      onChange={() => toggleSafety(idx)}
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
                  Live Power Connection Summary & Actions
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{applicant}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Service Address:</span>
                  <div className="font-semibold text-foreground">
                    {serviceAddress ? `${serviceAddress}, ${district}, ${state}` : `Not entered, ${district}, ${state}`}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Utility / Consumer Category:</span>
                  <div className="font-semibold text-foreground">
                    {distributionUtility} / {consumerCategory}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Connection Type:</span>
                  <div className="font-semibold text-foreground">{connectionRequest}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Proposed Load:</span>
                  <div className="font-semibold text-foreground">
                    {connectedLoad ? `${connectedLoad} ${loadUnit}` : "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Supply Phase / Voltage:</span>
                  <div className="font-semibold text-foreground">
                    {supplyPhase} / {supplyVoltage}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Contract Demand:</span>
                  <div className="font-semibold text-foreground">
                    {contractDemand || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Equipment / Operation:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {natureOfOperations} — {majorEquipment}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Transformer:</span>
                  <div className="font-semibold text-foreground">{transformerReq}</div>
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
                  <span className="text-muted-foreground">Sanctioned Load:</span>
                  <div className="font-semibold text-foreground">
                    {sanctionedLoad || "Pending"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Estimate / Deposit:</span>
                  <div className="font-semibold text-foreground">
                    {utilityEstimate ? `₹ ${utilityEstimate}` : "Not entered"} /{" "}
                    {securityDeposit ? `₹ ${securityDeposit}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Payment Status:</span>
                  <div className="font-semibold text-foreground">{paymentStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Target / Energisation:</span>
                  <div className="font-semibold text-foreground">
                    {targetConnectionDate || "Not set"} / {energisationDate || "Not connected"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Meter Number:</span>
                  <div className="font-semibold text-foreground">
                    {meterNumber || "Not assigned"}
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
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} · Safety checks{" "}
                    {safetyCheckedCount}/{SAFETY_CHECKLIST.length}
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
                  <strong>Prototype disclaimer:</strong> this form does not submit an application to the
                  utility or save data permanently. Confirm the current distribution utility, tariff
                  category, application process, supply voltage, load requirements, fees, and inspection
                  rules directly with the competent utility. Do not energise an installation before
                  required approvals and safety checks.
                </p>
              </div>

              {/* Recommended workflow for Magnertia */}
              <div className="rounded-lg border border-blue-200 bg-blue-50/50 dark:border-blue-900/30 dark:bg-blue-950/20 p-3 text-[11px] space-y-1.5">
                <div className="font-bold text-foreground">Recommended workflow for Magnertia:</div>
                <ol className="list-decimal pl-4 space-y-1 text-muted-foreground">
                  <li>
                    Prepare an equipment-wise load schedule with connected load, expected simultaneous
                    demand, starting currents, and future expansion.
                  </li>
                  <li>
                    Confirm the applicable distribution utility, tariff category, supply voltage, and
                    LT/HT requirements for the proposed site.
                  </li>
                  <li>
                    Submit the connection application and technical documents, then track inspection,
                    utility estimates, deposits, and network works.
                  </li>
                  <li>
                    Complete electrical installation tests and any required statutory inspections
                    before energisation.
                  </li>
                  <li>
                    Record the sanctioned load, contract demand, meter details, tariff, billing cycle,
                    and renewal or maintenance obligations.
                  </li>
                </ol>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Transformer Installation & Electrical Inspector Approval Form</span>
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
