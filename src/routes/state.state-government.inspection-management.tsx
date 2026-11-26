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
  RotateCcw,
  ShieldCheck,
  Building,
  ArrowRight,
  ClipboardCheck,
  FileCheck2,
  Tag,
  Gauge,
  AlertTriangle,
  Layers,
  Wrench,
  Microscope,
  Cpu,
  AlertCircle,
  Hash,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";

import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/state/state-government/inspection-management")({
  head: () => ({
    meta: [
      { title: "Inspection Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage inspections across EV charging equipment lifecycle: incoming materials, assembly, electrical safety, wireless power transfer performance, and commissioning.",
      },
    ],
  }),
  component: InspectionManagementPage,
});

const INSPECTION_CHECKLIST = [
  "Material identification and traceability",
  "Visual inspection / workmanship",
  "Dimensions and mechanical fit",
  "Fastener torque / assembly verification",
  "Wiring, connectors and terminal tightness",
  "Protective earthing / bonding continuity",
  "Insulation resistance / dielectric test, as applicable",
  "Power electronics and control PCB inspection",
  "Transmitter / receiver coil inspection",
  "Ferrite, shielding and coil alignment",
  "Robotic mechanism / travel limits / interlocks",
  "Sensors and emergency-stop functionality",
  "Cooling system and thermal checks",
  "Communication / control / monitoring checks",
  "Functional power transfer and efficiency test",
  "EMI/EMC and safety evidence, where required",
  "Labels, serial number and documentation",
  "Packaging / installation / commissioning readiness",
];

const INITIAL_MEASUREMENTS = [
  { label: "Input voltage (V)", value: "", limit: "415 V ± 10%" },
  { label: "Input current (A)", value: "", limit: "≤ 150 A" },
  { label: "Output power (kW)", value: "", limit: "100 kW ± 2%" },
  { label: "Power transfer efficiency (%)", value: "", limit: "≥ 92%" },
  { label: "Coil air gap (mm)", value: "", limit: "150 mm ± 15 mm" },
  { label: "Coil alignment offset (mm)", value: "", limit: "≤ 20 mm" },
  { label: "Temperature at test point (°C)", value: "", limit: "≤ 65 °C" },
  { label: "Protective earth resistance (Ω)", value: "", limit: "≤ 0.1 Ω" },
];

const INSPECTION_TYPES = [
  "Incoming material inspection",
  "In-process inspection",
  "Sub-assembly inspection",
  "Final product inspection",
  "Electrical safety inspection",
  "Factory acceptance test (FAT)",
  "Site acceptance test (SAT)",
  "Pre-shipment inspection",
  "Customer / third-party inspection",
];

const DEPARTMENTS = [
  "Quality Engineering",
  "Manufacturing",
  "Power Electronics",
  "R&D Testing",
  "Field Commissioning",
];

const STAGES = [
  "Receiving",
  "SMT / PCB Assembly",
  "Magnetics / Coil Winding",
  "Assembly",
  "Testing / Burn-in",
  "Packaging",
  "Site Installation",
  "Commissioning",
];

const STATUS_OPTIONS = [
  "Scheduled",
  "In progress",
  "Accepted / Pass",
  "Conditionally accepted / Concession",
  "Rejected / Fail",
  "Rework required",
  "On hold / Quarantine",
];

export function InspectionManagementPage() {
  const initialData = {
    inspectionId: "INS-2026-0001",
    inspectionDate: "",
    inspectionType: "In-process inspection",
    productEquipment: "Autonomous robotic wireless EV charging station",
    modelPartNumber: "",
    serialAssetNumber: "",
    batchLotNumber: "",
    workOrderNumber: "",
    department: "Quality Engineering",
    inspectionStage: "Assembly",
    inspectionLocation: "Coimbatore Development Centre",
    inspectorName: "",
    supplierContractor: "",
    testProcedureStandard: "",
    quantityToInspect: "",
    sampleSize: "",
    unitsPassed: "",
    unitsFailed: "",
    overallStatus: "Scheduled",
    inspectionObservations: "",
    severity: "Medium",
    correctiveActionOwner: "",
    defectDescription: "",
    rootCauseAnalysis: "",
    capaPlan: "",
    actionDueDate: "",
    reinspectionDate: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [measurements, setMeasurements] = useState(INITIAL_MEASUREMENTS);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const toggleChecklistItem = (index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const updateMeasurementValue = (index: number, val: string) => {
    setMeasurements((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], value: val };
      return copy;
    });
  };

  const updateMeasurementLimit = (index: number, val: string) => {
    setMeasurements((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], limit: val };
      return copy;
    });
  };

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const recordedMeasurementsCount = measurements.filter((m) => m.value.trim() !== "").length;

  const handleReset = () => {
    setFormData(initialData);
    setCheckedItems({});
    setMeasurements(INITIAL_MEASUREMENTS);
    toast.info("Inspection form reset to defaults.");
  };

  const handleCopyJson = () => {
    const payload = {
      formData,
      checklist: INSPECTION_CHECKLIST.map((item, idx) => ({
        item,
        checked: !!checkedItems[idx],
      })),
      measurements,
      metrics: {
        checklistCompletion: `${completedChecklistCount}/${INSPECTION_CHECKLIST.length}`,
        measurementsRecorded: `${recordedMeasurementsCount}/${measurements.length}`,
      },
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Inspection record JSON copied to clipboard!");
  };

  const handleLogActivity = () => {
    void savePageState("Log activity", { message: "Activity logged in quality inspection log." });
  };

  const qty = Number(formData.quantityToInspect) || 0;
  const passed = Number(formData.unitsPassed) || 0;
  const failed = Number(formData.unitsFailed) || 0;

  return (
    <AppShell
      breadcrumb="State Government"
      title="Inspection Management"
      description="Statutory Inspections · Factory, fire, pollution, labor & electrical safety audits"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex flex-col min-h-screen bg-background">
        

        <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Operations</span>
              <span>&rarr;</span>
              <span>Quality Management</span>
              <span>&rarr;</span>
              <span className="text-foreground font-medium">Inspection Management</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <ClipboardCheck className="h-6 w-6 text-primary" />
                  Inspection Register
                </h1>
                <p className="text-sm text-muted-foreground">
                  Incoming QC · In-process QC · Final QC · Site inspection
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  {formData.overallStatus}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Quality Management
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  {formData.department}
                </span>
              </div>
            </div>
          </div>

          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-primary" />
                <span>Overall status</span>
              </div>
              <div className="text-sm font-semibold truncate text-foreground">
                {formData.overallStatus}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <FileCheck2 className="h-3.5 w-3.5 text-blue-500" />
                <span>Checklist completion</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {completedChecklistCount} / {INSPECTION_CHECKLIST.length}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-emerald-500" />
                <span>Inspection measurements</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {recordedMeasurementsCount} / {measurements.length}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Hash className="h-3.5 w-3.5 text-indigo-500" />
                <span>Units inspected</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.quantityToInspect ? `${formData.quantityToInspect} units` : "—"}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
                <span>Recorded defects</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.unitsFailed ? `${formData.unitsFailed} failed` : "—"}
              </div>
            </div>
          </div>

          {/* Form & Sidebar Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Inspection Identification */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Microscope className="h-4 w-4 text-primary" />
                  1. Inspection Identification
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Inspection ID <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.inspectionId}
                      onChange={(e) => setFormData({ ...formData, inspectionId: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Inspection Date</label>
                    <input
                      type="date"
                      value={formData.inspectionDate}
                      onChange={(e) => setFormData({ ...formData, inspectionDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Inspection Type</label>
                    <select
                      value={formData.inspectionType}
                      onChange={(e) => setFormData({ ...formData, inspectionType: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {INSPECTION_TYPES.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Product / Equipment</label>
                    <input
                      type="text"
                      value={formData.productEquipment}
                      onChange={(e) => setFormData({ ...formData, productEquipment: e.target.value })}
                      placeholder="e.g., Autonomous robotic wireless EV charging station"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Model / Part Number</label>
                    <input
                      type="text"
                      value={formData.modelPartNumber}
                      onChange={(e) => setFormData({ ...formData, modelPartNumber: e.target.value })}
                      placeholder="e.g., MGN-WCS-100KW-V2"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Serial / Asset Number</label>
                    <input
                      type="text"
                      value={formData.serialAssetNumber}
                      onChange={(e) => setFormData({ ...formData, serialAssetNumber: e.target.value })}
                      placeholder="e.g., SN-2026-WPT-0104"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Batch / Lot Number</label>
                    <input
                      type="text"
                      value={formData.batchLotNumber}
                      onChange={(e) => setFormData({ ...formData, batchLotNumber: e.target.value })}
                      placeholder="e.g., LOT-2026-B04"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Work Order / Production Order</label>
                    <input
                      type="text"
                      value={formData.workOrderNumber}
                      onChange={(e) => setFormData({ ...formData, workOrderNumber: e.target.value })}
                      placeholder="e.g., WO-2026-0428"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Department</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {DEPARTMENTS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Inspection Stage</label>
                    <select
                      value={formData.inspectionStage}
                      onChange={(e) => setFormData({ ...formData, inspectionStage: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {STAGES.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Inspection Location</label>
                    <input
                      type="text"
                      value={formData.inspectionLocation}
                      onChange={(e) => setFormData({ ...formData, inspectionLocation: e.target.value })}
                      placeholder="e.g., Coimbatore Development Centre"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Inspector / Responsible Person</label>
                    <input
                      type="text"
                      value={formData.inspectorName}
                      onChange={(e) => setFormData({ ...formData, inspectorName: e.target.value })}
                      placeholder="e.g., Lead Quality Inspector / Test Engineer"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Supplier / Contractor</label>
                    <input
                      type="text"
                      value={formData.supplierContractor}
                      onChange={(e) => setFormData({ ...formData, supplierContractor: e.target.value })}
                      placeholder="e.g., Internal Manufacturing / External Vendor"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Inspection Standard / Drawing / Test Procedure
                    </label>
                    <input
                      type="text"
                      value={formData.testProcedureStandard}
                      onChange={(e) => setFormData({ ...formData, testProcedureStandard: e.target.value })}
                      placeholder="e.g., SOP-QC-EV-042 / IEC 61980 / ISO 15118"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Inspection Quantity & Results */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Gauge className="h-4 w-4 text-primary" />
                  2. Inspection Quantity & Results
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Quantity to Inspect</label>
                    <input
                      type="number"
                      value={formData.quantityToInspect}
                      onChange={(e) => setFormData({ ...formData, quantityToInspect: e.target.value })}
                      placeholder="e.g., 10"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Sample Size</label>
                    <input
                      type="number"
                      value={formData.sampleSize}
                      onChange={(e) => setFormData({ ...formData, sampleSize: e.target.value })}
                      placeholder="e.g., 2"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Units Passed</label>
                    <input
                      type="number"
                      value={formData.unitsPassed}
                      onChange={(e) => setFormData({ ...formData, unitsPassed: e.target.value })}
                      placeholder="e.g., 10"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Units Failed</label>
                    <input
                      type="number"
                      value={formData.unitsFailed}
                      onChange={(e) => setFormData({ ...formData, unitsFailed: e.target.value })}
                      placeholder="e.g., 0"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Overall Inspection Status</label>
                    <select
                      value={formData.overallStatus}
                      onChange={(e) => setFormData({ ...formData, overallStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Inspection Observations</label>
                    <textarea
                      rows={2}
                      value={formData.inspectionObservations}
                      onChange={(e) => setFormData({ ...formData, inspectionObservations: e.target.value })}
                      placeholder="Enter visual, mechanical, electrical, and general inspection observations..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Inspection Checklist */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <div>
                    <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                      <FileCheck2 className="h-4 w-4 text-primary" />
                      3. Inspection Checklist
                    </h2>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Mark an item complete only after checking the applicable requirement and recording evidence. Completion alone does not establish a technical pass.
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary shrink-0 ml-2">
                    {completedChecklistCount} / {INSPECTION_CHECKLIST.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {INSPECTION_CHECKLIST.map((item, idx) => {
                    const isChecked = !!checkedItems[idx];
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleChecklistItem(idx)}
                        className={cn(
                          "flex items-start gap-2.5 p-2 rounded-lg text-left text-xs transition-colors border",
                          isChecked
                            ? "bg-primary/5 border-primary/30 text-foreground"
                            : "bg-background border-border/60 text-muted-foreground hover:bg-muted/50"
                        )}
                      >
                        <div
                          className={cn(
                            "h-4 w-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors",
                            isChecked
                              ? "bg-primary border-primary text-primary-foreground"
                              : "border-muted-foreground/40 bg-background"
                          )}
                        >
                          {isChecked && <CheckCircle2 className="h-3 w-3" />}
                        </div>
                        <span className="leading-snug">{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 4: Technical Measurements */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <div>
                    <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                      <Gauge className="h-4 w-4 text-primary" />
                      4. Technical Measurements
                    </h2>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Enter actual readings and the applicable acceptance limits from the approved test procedure. The form does not automatically certify compliance.
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary shrink-0 ml-2">
                    {recordedMeasurementsCount} / {measurements.length} recorded
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {measurements.map((m, idx) => (
                    <div key={m.label} className="p-2.5 rounded-lg border bg-muted/20 space-y-2">
                      <span className="font-semibold text-foreground block">{m.label}</span>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-muted-foreground block mb-0.5">Actual Reading</label>
                          <input
                            type="text"
                            value={m.value}
                            onChange={(e) => updateMeasurementValue(idx, e.target.value)}
                            placeholder="Enter value..."
                            className="w-full h-7 px-2 rounded border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-muted-foreground block mb-0.5">Acceptance Limit</label>
                          <input
                            type="text"
                            value={m.limit}
                            onChange={(e) => updateMeasurementLimit(idx, e.target.value)}
                            placeholder="e.g., ± 10%"
                            className="w-full h-7 px-2 rounded border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Safety Reminder */}
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                  <div className="font-semibold flex items-center gap-1.5 mb-0.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    Safety Reminder
                  </div>
                  High-voltage, insulation, earthing, thermal, electromagnetic compatibility and power-transfer tests must follow approved procedures, suitable instruments and qualified-person requirements. Use product-specific limits; do not treat example fields as approved specifications.
                </div>
              </div>

              {/* Section 5: Non-Conformance & Corrective Action */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <AlertTriangle className="h-4 w-4 text-primary" />
                  5. Non-Conformance & Corrective Action
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Severity</label>
                    <select
                      value={formData.severity}
                      onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Critical">Critical</option>
                      <option value="Major">Major</option>
                      <option value="Medium">Medium</option>
                      <option value="Minor">Minor</option>
                      <option value="Observation">Observation</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Corrective Action Owner</label>
                    <input
                      type="text"
                      value={formData.correctiveActionOwner}
                      onChange={(e) => setFormData({ ...formData, correctiveActionOwner: e.target.value })}
                      placeholder="e.g., Production Lead / Quality Engineer"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Defect / Non-Conformance Description</label>
                    <textarea
                      rows={2}
                      value={formData.defectDescription}
                      onChange={(e) => setFormData({ ...formData, defectDescription: e.target.value })}
                      placeholder="Describe any defect, anomaly, deviation, or non-conformance identified during inspection..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Root Cause Analysis</label>
                    <textarea
                      rows={2}
                      value={formData.rootCauseAnalysis}
                      onChange={(e) => setFormData({ ...formData, rootCauseAnalysis: e.target.value })}
                      placeholder="Identified or suspected root cause..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Corrective / Preventive Action</label>
                    <textarea
                      rows={2}
                      value={formData.capaPlan}
                      onChange={(e) => setFormData({ ...formData, capaPlan: e.target.value })}
                      placeholder="Proposed corrective action and preventive measures..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Action Due Date</label>
                    <input
                      type="date"
                      value={formData.actionDueDate}
                      onChange={(e) => setFormData({ ...formData, actionDueDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Reinspection Date</label>
                    <input
                      type="date"
                      value={formData.reinspectionDate}
                      onChange={(e) => setFormData({ ...formData, reinspectionDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar / Section 6: Inspection Record Summary */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4 sticky top-6">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <ClipboardCheck className="h-4 w-4 text-primary" />
                  6. Inspection Record Summary
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Inspection ID</span>
                    <span className="font-medium text-foreground text-right">{formData.inspectionId}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Product / serial</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.productEquipment || "Not entered"} / {formData.serialAssetNumber || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Inspection type / stage</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.inspectionType} / {formData.inspectionStage}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Inspector</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.inspectorName || "Not assigned"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Date / location</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.inspectionDate || "Not entered"} / {formData.inspectionLocation}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Overall status</span>
                    <span className="font-medium text-foreground text-right">{formData.overallStatus}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Passed / failed</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.unitsPassed ? `${formData.unitsPassed} passed` : "—"} /{" "}
                      {formData.unitsFailed ? `${formData.unitsFailed} failed` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Checklist</span>
                    <span className="font-medium text-foreground text-right">
                      {completedChecklistCount}/{INSPECTION_CHECKLIST.length} completed
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Measurements</span>
                    <span className="font-medium text-foreground text-right">
                      {recordedMeasurementsCount}/{measurements.length} recorded
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Non-conformance severity</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.defectDescription ? `${formData.severity} — ${formData.defectDescription}` : "No defect description entered"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-secondary text-secondary-foreground text-xs font-medium hover:bg-secondary/80 transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview Record
                  </button>

                  <button
                    type="button"
                    onClick={handleLogActivity}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-foreground text-xs font-medium hover:bg-muted transition-colors"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Log Activity
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-muted-foreground text-xs font-medium hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>

                {/* Preview Drawer / Modal */}
                {isPreviewOpen && (
                  <div className="p-3 bg-muted/60 rounded-lg border text-xs space-y-2">
                    <div className="font-semibold text-foreground flex items-center justify-between">
                      <span>Inspection Record Preview</span>
                      <button
                        type="button"
                        onClick={() => setIsPreviewOpen(false)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        &times;
                      </button>
                    </div>
                    <pre className="max-h-48 overflow-y-auto text-[11px] bg-background p-2 rounded border">
                      {JSON.stringify({ formData, completedChecklistCount, recordedMeasurementsCount, measurements }, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                  <div className="font-semibold flex items-center gap-1.5 mb-1">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    Prototype Notice
                  </div>
                  Prototype disclaimer: this form does not create a permanent ERP record, issue an inspection certificate, or verify regulatory compliance. Store approved procedures, actual readings, instrument calibration records and authorised sign-offs in the controlled quality system.
                </div>

                {/* Recommended Inspection Workflow */}
                <div className="p-3 bg-card border rounded-lg text-xs space-y-2">
                  <h4 className="font-semibold text-foreground text-xs">Recommended inspection workflow</h4>
                  <div className="space-y-1.5 text-[11px] text-muted-foreground">
                    <div>
                      <span className="font-medium text-foreground">1. Incoming inspection:</span> Verify supplier materials, traceability, dimensions, electrical components and incoming test certificates.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">2. In-process inspection:</span> Inspect coil fabrication, power electronics, wiring, mechanical assembly, robotic movement and interlocks.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">3. Final inspection and acceptance:</span> Complete approved safety, functional, thermal, power-transfer and documentation checks before release.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">4. Non-conformance closure:</span> Contain defects, record root cause, implement corrective action and document reinspection approval.
                    </div>
                  </div>
                </div>

                {/* Suggested Next Form */}
                <div className="p-3 rounded-lg border border-primary/20 bg-primary/5 text-xs space-y-1">
                  <span className="text-[11px] text-muted-foreground">Suggested next module:</span>
                  <div className="font-medium text-foreground flex items-center gap-1 text-primary">
                    <span>Non-Conformance Report (NCR) & Corrective Action</span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Formal NCR ticketing, containment actions, 5-Why root cause analysis, CAPA verification, and closure sign-off.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
