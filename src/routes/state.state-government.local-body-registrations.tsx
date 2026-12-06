import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Receipt,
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
export const Route = createFileRoute("/state/state-government/local-body-registrations")({
  head: () => ({
    meta: [
      { title: "Local Tax & Assessment Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track local tax registrations and payments in Tamil Nadu, including property tax, trade licence fees, professional tax, and local levies.",
      },
    ],
  }),
  component: LocalTaxRegistrationsPage,
});

const SUPPORTING_DOCUMENTS = [
  "Company incorporation certificate / PAN",
  "Premises ownership / lease agreement",
  "Property owner consent or authorisation, if applicable",
  "Survey number / plot allotment details",
  "Door number and official address proof",
  "Property tax assessment notice / previous receipt",
  "Building plan / occupancy or completion documents, if required",
  "Trade licence application / approval, if applicable",
  "Business activity description and supporting approvals",
  "Professional tax registration / payment records, if applicable",
  "Vacant land assessment records, if applicable",
  "Signage dimensions / permission documents, if applicable",
  "Water / drainage service account documents",
  "Official demand notice and tax calculation",
  "Payment receipts / bank transaction references",
  "Appeal, correction request or local authority correspondence",
];

const LOCAL_TAX_CHECKLIST = [
  "Responsible local body identified for the premises",
  "Property ownership / tenancy and tax responsibility documented",
  "Property tax assessment number verified",
  "Current assessment and arrears reconciled",
  "Applicable trade licence requirement confirmed",
  "Professional tax obligations reviewed",
  "Vacant land tax applicability checked where relevant",
  "Signage / advertisement permissions assessed where relevant",
  "Water, drainage and other local charges reconciled",
  "Tax demand notices reviewed and due dates entered",
  "Payments supported by official receipts",
  "Disputes / appeals documented and tracked",
];

function LocalTaxRegistrationsPage() {
  // 1. Business & Local Authority Details
  const [legalEntity, setLegalEntity] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("");
  const [localBodyName, setLocalBodyName] = useState("");
  const [premisesAddress, setPremisesAddress] = useState("");
  const [premisesType, setPremisesType] = useState("Industrial / Manufacturing Unit");
  const [ownership, setOwnership] = useState("");
  const [propertyOwner, setPropertyOwner] = useState("");
  const [surveyPlotNo, setSurveyPlotNo] = useState("");
  const [doorBuildingNo, setDoorBuildingNo] = useState("");
  const [landArea, setLandArea] = useState("");
  const [builtUpArea, setBuiltUpArea] = useState("");
  const [propertyUseClassification, setPropertyUseClassification] = useState("Industrial");
  const [authorisedSignatory, setAuthorisedSignatory] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");

  // 2. Local Tax / Fee Registration
  const [taxType, setTaxType] = useState("Property Tax");
  const [propertyTaxId, setPropertyTaxId] = useState("");
  const [tradeLicenceNo, setTradeLicenceNo] = useState("");
  const [applicationNumber, setApplicationNumber] = useState("");
  const [financialYear, setFinancialYear] = useState("2026–27");
  const [assessmentPeriod, setAssessmentPeriod] = useState("Half-yearly");
  const [assessmentAmount, setAssessmentAmount] = useState("");
  const [currentDue, setCurrentDue] = useState("");
  const [arrears, setArrears] = useState("");
  const [penalty, setPenalty] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("Draft");
  const [amountPaid, setAmountPaid] = useState("");
  const [receiptReference, setReceiptReference] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [responsibleLocalAuthority, setResponsibleLocalAuthority] = useState("");

  // 3. Local Registration Applicability Tracker
  const [propTaxAssessmentNo, setPropTaxAssessmentNo] = useState("");
  const [tradeLicenceActivity, setTradeLicenceActivity] = useState("");
  const [tradeLicenceStatus, setTradeLicenceStatus] = useState("Applicability to be assessed");
  const [professionalTaxStatus, setProfessionalTaxStatus] = useState("Applicability to be assessed");
  const [vacantLandTaxStatus, setVacantLandTaxStatus] = useState("Applicability to be assessed");
  const [signageFeeStatus, setSignageFeeStatus] = useState("No signage approval recorded");
  const [waterDrainageStatus, setWaterDrainageStatus] = useState("To be confirmed");
  const [otherLocalTaxFee, setOtherLocalTaxFee] = useState("");

  // 4. Inspection, Assessment & Follow-up
  const [inspectionDate, setInspectionDate] = useState("");
  const [assessmentFindings, setAssessmentFindings] = useState("");
  const [appealResolution, setAppealResolution] = useState("");
  const [responsiblePerson, setResponsiblePerson] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [correctiveActionNotes, setCorrectiveActionNotes] = useState("");

  // Checklists state
  const [docChecked, setDocChecked] = useState<Record<number, boolean>>({});
  const [taxChecked, setTaxChecked] = useState<Record<number, boolean>>({});

  // Activity History state
  const [activities, setActivities] = useState<
    Array<{ id: string; date: string; note: string; author: string }>
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");

  const toggleDoc = (index: number) => {
    setDocChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleTax = (index: number) => {
    setTaxChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const docCheckedCount = Object.values(docChecked).filter(Boolean).length;
  const taxCheckedCount = Object.values(taxChecked).filter(Boolean).length;

  const handleAddActivity = () => {
    if (!newActivityNote.trim()) {
      toast.error("Type a note first.");
      return;
    }
    const item = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      note: newActivityNote.trim(),
      author: "Internal Tax Officer",
    };
    setActivities([item, ...activities]);
    setNewActivityNote("");
    toast.success("Activity logged");
  };

  const handleCopyJSON = () => {
    const payload = {
      legalEntity,
      state,
      district,
      localBodyName,
      premisesAddress,
      premisesType,
      ownership,
      propertyOwner,
      surveyPlotNo,
      doorBuildingNo,
      landArea: landArea ? `${landArea} m²` : "",
      builtUpArea: builtUpArea ? `${builtUpArea} m²` : "",
      propertyUseClassification,
      authorisedSignatory,
      mobileNumber,
      officialEmail,
      taxType,
      propertyTaxId,
      tradeLicenceNo,
      applicationNumber,
      financialYear,
      assessmentPeriod,
      assessmentAmount,
      currentDue,
      arrears,
      penalty,
      dueDate,
      paymentStatus,
      amountPaid,
      receiptReference,
      paymentDate,
      responsibleLocalAuthority,
      applicabilityTracker: {
        propTaxAssessmentNo,
        tradeLicenceActivity,
        tradeLicenceStatus,
        professionalTaxStatus,
        vacantLandTaxStatus,
        signageFeeStatus,
        waterDrainageStatus,
        otherLocalTaxFee,
      },
      inspectionDate,
      assessmentFindings,
      appealResolution,
      responsiblePerson,
      followupDate,
      correctiveActionNotes,
      documentsCollected: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      checklistProgress: `${taxCheckedCount} / ${LOCAL_TAX_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    openPageViewer("Preview Record");
  };

  const handleReset = () => {
    setLegalEntity("Magnertia Private Limited");
    setState("Tamil Nadu");
    setDistrict("Namakkal");
    setLocalBodyName("");
    setPremisesAddress("");
    setPremisesType("Industrial / Manufacturing Unit");
    setOwnership("Leased");
    setPropertyOwner("");
    setSurveyPlotNo("");
    setDoorBuildingNo("");
    setLandArea("");
    setBuiltUpArea("");
    setPropertyUseClassification("Industrial");
    setAuthorisedSignatory("");
    setMobileNumber("");
    setOfficialEmail("");
    setTaxType("Property Tax");
    setPropertyTaxId("");
    setTradeLicenceNo("");
    setApplicationNumber("");
    setFinancialYear("2026–27");
    setAssessmentPeriod("Half-yearly");
    setAssessmentAmount("");
    setCurrentDue("");
    setArrears("");
    setPenalty("");
    setDueDate("");
    setPaymentStatus("Draft");
    setAmountPaid("");
    setReceiptReference("");
    setPaymentDate("");
    setResponsibleLocalAuthority("");
    setPropTaxAssessmentNo("");
    setTradeLicenceActivity("");
    setTradeLicenceStatus("Applicability to be assessed");
    setProfessionalTaxStatus("Applicability to be assessed");
    setVacantLandTaxStatus("Applicability to be assessed");
    setSignageFeeStatus("No signage approval recorded");
    setWaterDrainageStatus("To be confirmed");
    setOtherLocalTaxFee("");
    setInspectionDate("");
    setAssessmentFindings("");
    setAppealResolution("");
    setResponsiblePerson("");
    setFollowupDate("");
    setCorrectiveActionNotes("");
    setDocChecked({});
    setTaxChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Local Tax Registrations Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Local Body Registrations & Tax"
      description="Local Body Taxes & Registrations · Property tax, trade licenses & civic dues"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                Finance / Government Affairs
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {paymentStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → Tax & Revenue → Local Body Registrations
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Current Tax / Fee
            </div>
            <div className="font-mono text-xs font-bold text-primary">
              {currentDue ? `₹ ${currentDue}` : "—"}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Assessment reference:</span>
              <span className="font-semibold text-foreground">
                {propertyTaxId || tradeLicenceNo || "Not entered"}
              </span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-border bg-muted/40 p-4 text-xs text-foreground">
          <p>
            This is an internal ERP form, not a government filing portal. Maintain separate records
            for each assessment, tax period, property, and local authority.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Business & Local Authority Details */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Business & Local Authority Details
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Legal Entity / Applicant<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={legalEntity}
                    onChange={(e) => setLegalEntity(e.target.value)}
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
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Municipality / Corporation / Town Panchayat / Village Panchayat *
                  </label>
                  <input
                    type="text"
                    value={localBodyName}
                    onChange={(e) => setLocalBodyName(e.target.value)}
                    placeholder="e.g. Paramathi Town Panchayat / Namakkal Municipality"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">Premises Address<RequiredMark /></label>
                  <textarea
                    rows={2}
                    value={premisesAddress}
                    onChange={(e) => setPremisesAddress(e.target.value)}
                    placeholder="Full street and location address..."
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
                    <option value="Industrial / Manufacturing Unit">
                      Industrial / Manufacturing Unit
                    </option>
                    <option value="Commercial Office">Commercial Office</option>
                    <option value="Warehouse">Warehouse</option>
                    <option value="R&D Centre">R&D Centre</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Ownership</label>
                  <select
                    value={ownership}
                    onChange={(e) => setOwnership(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Leased">Leased</option>
                    <option value="Owned">Owned</option>
                    <option value="Industrial Estate Allotted">Industrial Estate Allotted</option>
                    <option value="Government Sub-Leased">Government Sub-Leased</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Property Owner / Lessor
                  </label>
                  <input
                    type="text"
                    value={propertyOwner}
                    onChange={(e) => setPropertyOwner(e.target.value)}
                    placeholder="Owner / Allotting Agency"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Survey / Plot Number
                  </label>
                  <input
                    type="text"
                    value={surveyPlotNo}
                    onChange={(e) => setSurveyPlotNo(e.target.value)}
                    placeholder="SF No / Plot No"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Door / Building Number
                  </label>
                  <input
                    type="text"
                    value={doorBuildingNo}
                    onChange={(e) => setDoorBuildingNo(e.target.value)}
                    placeholder="e.g. 14/2B"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Land Area (m²)</label>
                  <input
                    type="text"
                    value={landArea}
                    onChange={(e) => setLandArea(e.target.value)}
                    placeholder="e.g. 3500"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Built-up Area (m²)
                  </label>
                  <input
                    type="text"
                    value={builtUpArea}
                    onChange={(e) => setBuiltUpArea(e.target.value)}
                    placeholder="e.g. 2100"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Property Use Classification
                  </label>
                  <select
                    value={propertyUseClassification}
                    onChange={(e) => setPropertyUseClassification(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Industrial">Industrial</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Mixed">Mixed</option>
                    <option value="Special Industrial">Special Industrial</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Authorised Signatory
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
                    placeholder="finance@magnertia.com"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Local Tax / Fee Registration */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Local Tax / Fee Registration
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Tax / Registration Type<RequiredMark />
                  </label>
                  <select
                    value={taxType}
                    onChange={(e) => setTaxType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Property Tax">Property Tax</option>
                    <option value="Trade Licence Fee">Trade Licence Fee</option>
                    <option value="Professional Tax (Employer)">
                      Professional Tax (Employer)
                    </option>
                    <option value="Vacant Land Tax">Vacant Land Tax</option>
                    <option value="Signage / Advertisement Fee">
                      Signage / Advertisement Fee
                    </option>
                    <option value="Water / Drainage Local Levy">
                      Water / Drainage Local Levy
                    </option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Assessment / Property Tax ID
                  </label>
                  <input
                    type="text"
                    value={propertyTaxId}
                    onChange={(e) => setPropertyTaxId(e.target.value)}
                    placeholder="e.g. PT-NMK-08412"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Registration / Trade Licence Number
                  </label>
                  <input
                    type="text"
                    value={tradeLicenceNo}
                    onChange={(e) => setTradeLicenceNo(e.target.value)}
                    placeholder="e.g. TL-2026-092"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Acknowledgement Number
                  </label>
                  <input
                    type="text"
                    value={applicationNumber}
                    onChange={(e) => setApplicationNumber(e.target.value)}
                    placeholder="e.g. ACK-2026-441"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Financial Year</label>
                  <select
                    value={financialYear}
                    onChange={(e) => setFinancialYear(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="2026–27">2026–27</option>
                    <option value="2025–26">2025–26</option>
                    <option value="2024–25">2024–25</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Assessment / Payment Period
                  </label>
                  <select
                    value={assessmentPeriod}
                    onChange={(e) => setAssessmentPeriod(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Half-yearly">Half-yearly</option>
                    <option value="Annual">Annual</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="One-time">One-time</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Assessment / Tax Amount (₹)
                  </label>
                  <input
                    type="text"
                    value={assessmentAmount}
                    onChange={(e) => setAssessmentAmount(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Current Amount Due (₹)
                  </label>
                  <input
                    type="text"
                    value={currentDue}
                    onChange={(e) => setCurrentDue(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Arrears (₹)</label>
                  <input
                    type="text"
                    value={arrears}
                    onChange={(e) => setArrears(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Penalty / Interest (₹)
                  </label>
                  <input
                    type="text"
                    value={penalty}
                    onChange={(e) => setPenalty(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Payment Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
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
                    <option value="Draft">Draft</option>
                    <option value="Demand Received">Demand Received</option>
                    <option value="Approved for Payment">Approved for Payment</option>
                    <option value="Paid">Paid</option>
                    <option value="Overdue / In Dispute">Overdue / In Dispute</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Amount Paid (₹)</label>
                  <input
                    type="text"
                    value={amountPaid}
                    onChange={(e) => setAmountPaid(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Receipt / Transaction Reference
                  </label>
                  <input
                    type="text"
                    value={receiptReference}
                    onChange={(e) => setReceiptReference(e.target.value)}
                    placeholder="e.g. TXN-9948214"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Payment Date</label>
                  <input
                    type="date"
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Responsible Local Authority
                  </label>
                  <input
                    type="text"
                    value={responsibleLocalAuthority}
                    onChange={(e) => setResponsibleLocalAuthority(e.target.value)}
                    placeholder="e.g. Commissioner / Executive Officer, Namakkal Local Body"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Local Registration Applicability Tracker */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Local Registration Applicability Tracker
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                {/* Property Tax Item */}
                <div className="rounded-lg border border-border p-3 space-y-2">
                  <div className="font-semibold text-foreground">Property Tax</div>
                  <p className="text-muted-foreground text-[11px]">
                    Track property assessment, owner / occupier responsibilities, demand notices,
                    arrears and receipts.
                  </p>
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground">
                      Property Tax Assessment Number
                    </label>
                    <input
                      type="text"
                      value={propTaxAssessmentNo}
                      onChange={(e) => setPropTaxAssessmentNo(e.target.value)}
                      placeholder="e.g. PT-2026-NMKL-10"
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>

                {/* Trade Licence Item */}
                <div className="rounded-lg border border-border p-3 space-y-2">
                  <div className="font-semibold text-foreground">
                    Trade Licence / Business Licence
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-[11px] font-semibold text-muted-foreground">
                        Business Activity for Licence
                      </label>
                      <input
                        type="text"
                        value={tradeLicenceActivity}
                        onChange={(e) => setTradeLicenceActivity(e.target.value)}
                        placeholder="EVSE manufacturing & assembly"
                        className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-muted-foreground">
                        Trade Licence Status
                      </label>
                      <select
                        value={tradeLicenceStatus}
                        onChange={(e) => setTradeLicenceStatus(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                      >
                        <option value="Applicability to be assessed">
                          Applicability to be assessed
                        </option>
                        <option value="Applied">Applied</option>
                        <option value="Licensed">Licensed</option>
                        <option value="Exempt">Exempt</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Other Levies Grid */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-border p-3 space-y-1">
                    <div className="font-semibold text-foreground">Professional Tax</div>
                    <select
                      value={professionalTaxStatus}
                      onChange={(e) => setProfessionalTaxStatus(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                    >
                      <option value="Applicability to be assessed">
                        Applicability to be assessed
                      </option>
                      <option value="Enrolled & Compliant">Enrolled & Compliant</option>
                      <option value="Registration Pending">Registration Pending</option>
                      <option value="Exempt">Exempt</option>
                    </select>
                    <p className="text-[10px] text-muted-foreground">
                      Confirm the applicable local body rules, employer obligations, employee
                      deductions where relevant, and payment schedule.
                    </p>
                  </div>

                  <div className="rounded-lg border border-border p-3 space-y-1">
                    <div className="font-semibold text-foreground">Vacant Land Tax</div>
                    <select
                      value={vacantLandTaxStatus}
                      onChange={(e) => setVacantLandTaxStatus(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                    >
                      <option value="Applicability to be assessed">
                        Applicability to be assessed
                      </option>
                      <option value="Not Applicable (Fully Built)">
                        Not Applicable (Fully Built)
                      </option>
                      <option value="Applicable & Assessed">Applicable & Assessed</option>
                    </select>
                  </div>

                  <div className="rounded-lg border border-border p-3 space-y-1">
                    <div className="font-semibold text-foreground">
                      Advertisement / Signage Fee
                    </div>
                    <select
                      value={signageFeeStatus}
                      onChange={(e) => setSignageFeeStatus(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                    >
                      <option value="No signage approval recorded">
                        No signage approval recorded
                      </option>
                      <option value="Permission Applied">Permission Applied</option>
                      <option value="Fee Paid & Permitted">Fee Paid & Permitted</option>
                      <option value="Not Applicable">Not Applicable</option>
                    </select>
                  </div>

                  <div className="rounded-lg border border-border p-3 space-y-1">
                    <div className="font-semibold text-foreground">
                      Water / Drainage / Other Local Charges
                    </div>
                    <select
                      value={waterDrainageStatus}
                      onChange={(e) => setWaterDrainageStatus(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                    >
                      <option value="To be confirmed">To be confirmed</option>
                      <option value="Assessed & Billed">Assessed & Billed</option>
                      <option value="Included in Maintenance">Included in Maintenance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Other Local Tax / Fee
                  </label>
                  <input
                    type="text"
                    value={otherLocalTaxFee}
                    onChange={(e) => setOtherLocalTaxFee(e.target.value)}
                    placeholder="Describe any other local surcharge, development cess, or municipal fee..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Inspection, Assessment & Follow-up */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Inspection, Assessment & Follow-up
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Inspection / Assessment Visit Date
                  </label>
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
                    placeholder="Name"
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
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Correction / Appeal / Resolution
                  </label>
                  <input
                    type="text"
                    value={appealResolution}
                    onChange={(e) => setAppealResolution(e.target.value)}
                    placeholder="Notes on appeal or revised assessment"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Assessment Findings / Notice Details
                  </label>
                  <textarea
                    rows={2}
                    value={assessmentFindings}
                    onChange={(e) => setAssessmentFindings(e.target.value)}
                    placeholder="Enter details of local assessment findings or demand notices..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Corrective Action / Additional Notes
                  </label>
                  <textarea
                    rows={2}
                    value={correctiveActionNotes}
                    onChange={(e) => setCorrectiveActionNotes(e.target.value)}
                    placeholder="Action notes..."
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

            {/* Section 6: Local Tax Compliance Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Local Tax Compliance Checklist
                </h3>
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Checklist progress: {taxCheckedCount} / {LOCAL_TAX_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {LOCAL_TAX_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      taxChecked[idx]
                        ? "border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!taxChecked[idx]}
                      onChange={() => toggleTax(idx)}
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
                  Live Record Summary & Actions
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{legalEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Premises:</span>
                  <div className="font-semibold text-foreground">
                    {premisesAddress ? `${premisesAddress}, ${district}, ${state}` : `Not entered, ${district}, ${state}`}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Local Body:</span>
                  <div className="font-semibold text-foreground">
                    {localBodyName || "To be confirmed"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Property / Ownership:</span>
                  <div className="font-semibold text-foreground">
                    {premisesType} / {ownership}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Property Tax Assessment:</span>
                  <div className="font-semibold text-foreground">
                    {propTaxAssessmentNo || propertyTaxId || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Tax Type:</span>
                  <div className="font-semibold text-foreground">{taxType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Financial Year / Period:</span>
                  <div className="font-semibold text-foreground">
                    {financialYear} / {assessmentPeriod}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Tax ID / Application:</span>
                  <div className="font-semibold text-foreground">
                    {propertyTaxId || "Not entered"} / {applicationNumber || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Assessment / Current Due:</span>
                  <div className="font-semibold text-foreground">
                    {assessmentAmount ? `₹ ${assessmentAmount}` : "—"} /{" "}
                    {currentDue ? `₹ ${currentDue}` : "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Arrears / Penalty:</span>
                  <div className="font-semibold text-foreground">
                    {arrears ? `₹ ${arrears}` : "—"} / {penalty ? `₹ ${penalty}` : "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Paid / Receipt:</span>
                  <div className="font-semibold text-foreground">
                    {amountPaid ? `₹ ${amountPaid}` : "—"} / {receiptReference || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Due Date / Status:</span>
                  <div className="font-semibold text-foreground">
                    {dueDate || "Not scheduled"} / {paymentStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Trade Licence:</span>
                  <div className="font-semibold text-foreground">
                    {tradeLicenceStatus} · {tradeLicenceNo ? `No. ${tradeLicenceNo}` : "No number entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Professional Tax / Vacant Land:</span>
                  <div className="font-semibold text-foreground">
                    {professionalTaxStatus} / {vacantLandTaxStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Signage / Water & Drainage:</span>
                  <div className="font-semibold text-foreground">
                    {signageFeeStatus} / {waterDrainageStatus}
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
                    {taxCheckedCount}/{LOCAL_TAX_CHECKLIST.length}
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
                  <strong>Prototype disclaimer:</strong> this form does not submit tax returns or
                  payments and does not save records permanently. Verify tax rates, applicability,
                  assessment periods, local-body jurisdiction, and due dates with the relevant
                  authority. Professional tax may be governed by state and local provisions; it should
                  not be assumed to be the same as property tax or trade licence fees.
                </p>
              </div>

              {/* Recommended workflow for Magnertia */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/30 dark:bg-emerald-950/20 p-3 text-[11px] space-y-1.5">
                <div className="font-bold text-foreground">Recommended workflow for Magnertia:</div>
                <ol className="list-decimal pl-4 space-y-1 text-muted-foreground">
                  <li>
                    Identify the correct local body for each factory, office, R&D centre, warehouse,
                    or charging station.
                  </li>
                  <li>
                    Confirm property responsibility: determine whether property tax is payable by
                    the owner, occupier, or another party under the relevant arrangement.
                  </li>
                  <li>
                    Assess business-related requirements: check trade licence, professional tax,
                    signage permissions, and any additional local levies.
                  </li>
                  <li>
                    Reconcile and pay: match demand notices against assessments, track arrears, make
                    authorised payments, and retain official receipts.
                  </li>
                  <li>
                    Maintain a compliance calendar: assign a responsible person and reminder for each
                    assessment period, renewal, and follow-up.
                  </li>
                </ol>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>GST Registration, Local Tax Reconciliation & Statutory Payment Calendar</span>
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
