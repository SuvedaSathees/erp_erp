import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Coins,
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

export const Route = createFileRoute("/state/state-government/subsidy-management")({
  head: () => ({
    meta: [
      { title: "Subsidy Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage subsidies from identification through eligibility calculation, application, sanction, disbursement, reconciliation, and audit closure.",
      },
    ],
  }),
  component: SubsidyManagementPage,
});

const SUPPORTING_DOCUMENTS = [
  "Company incorporation certificate and PAN",
  "DPIIT recognition / startup certificate, if required",
  "Udyam / MSME certificate, if applicable",
  "Current scheme notification and guidelines",
  "Detailed project report and business plan",
  "Project cost estimates, vendor quotations and invoices",
  "Audited accounts / CA-certified financial statements, if required",
  "Bank proof and authorised signatory documents",
  "Land, lease, factory or asset ownership evidence, if required",
  "Technical specifications, prototype and testing evidence",
  "Incubator / institutional recommendation, if required",
  "Application acknowledgement and submitted forms",
  "Eligibility declaration and other-subsidy disclosure",
  "Sanction order and subsidy agreement",
  "Milestone completion / inspection report",
  "Utilisation certificate and expenditure reconciliation",
];

const COMPLIANCE_CHECKLIST = [
  "Scheme guidelines and current window verified from official source",
  "Eligibility and location conditions documented",
  "Eligible expenditure separated from ineligible expenses",
  "Matching contribution / promoter share evidenced",
  "Other grants and subsidy overlap disclosed",
  "Application acknowledgement and sanction order archived",
  "Assets funded by subsidy tagged in asset register, where required",
  "Utilisation and audit reports submitted by due dates",
];

function SubsidyManagementPage() {
  // 1. Subsidy & Project Details
  const [legalEntity, setLegalEntity] = useState("Magnertia Private Limited");
  const [schemeName, setSchemeName] = useState("");
  const [subsidyType, setSubsidyType] = useState("Capital subsidy");
  const [governmentLevel, setGovernmentLevel] = useState("State Government");
  const [implementingAgency, setImplementingAgency] = useState("");
  const [fundedProject, setFundedProject] = useState("");
  const [projectDistrict, setProjectDistrict] = useState("Namakkal");
  const [projectSite, setProjectSite] = useState("");
  const [subsidyOwner, setSubsidyOwner] = useState("");

  // 2. Eligibility & Subsidy Calculation
  const [eligibilityStatus, setEligibilityStatus] = useState("Under verification");
  const [totalProjectCost, setTotalProjectCost] = useState("");
  const [eligibleCost, setEligibleCost] = useState("");
  const [subsidyRate, setSubsidyRate] = useState("25");
  const [maxSchemeCap, setMaxSchemeCap] = useState("");
  const [requestedSubsidy, setRequestedSubsidy] = useState("");
  const [conditionsRestrictions, setConditionsRestrictions] = useState("");

  // 3. Application & Approval Tracking
  const [lifecycleStatus, setLifecycleStatus] = useState("Identified");
  const [claimReference, setClaimReference] = useState("");
  const [applicationDate, setApplicationDate] = useState("");
  const [submissionDeadline, setSubmissionDeadline] = useState("");
  const [sanctionDate, setSanctionDate] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [sanctionConditions, setSanctionConditions] = useState("");

  // 4. Disbursement & Financial Reconciliation
  const [sanctionedAmount, setSanctionedAmount] = useState("");
  const [amountReceived, setAmountReceived] = useState("");
  const [amountSpent, setAmountSpent] = useState("");
  const [bankUtrReference, setBankUtrReference] = useState("");
  const [utilisationStatus, setUtilisationStatus] = useState("Draft");
  const [expenditureNotes, setExpenditureNotes] = useState("");
  const [internalRemarks, setInternalRemarks] = useState("");

  // Checklists state
  const [docChecked, setDocChecked] = useState<Record<number, boolean>>({});
  const [complianceChecked, setComplianceChecked] = useState<Record<number, boolean>>({});

  // Activity History state
  const [activities, setActivities] = useState<
    Array<{ id: string; date: string; note: string; author: string }>
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");

  const toggleDoc = (index: number) => {
    setDocChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleCompliance = (index: number) => {
    setComplianceChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const docCheckedCount = Object.values(docChecked).filter(Boolean).length;
  const complianceCheckedCount = Object.values(complianceChecked).filter(Boolean).length;

  // Indicative calculation: eligible cost * subsidy rate / 100
  const numEligible = parseFloat(eligibleCost.replace(/[^0-9.]/g, "")) || 0;
  const numRate = parseFloat(subsidyRate) || 0;
  const numCap = parseFloat(maxSchemeCap.replace(/[^0-9.]/g, "")) || Infinity;
  const calculatedSubsidyRaw = (numEligible * numRate) / 100;
  const calculatedSubsidy = Math.min(calculatedSubsidyRaw, numCap);

  // Financial reconciliation: pending = sanctioned - received; unspent = received - spent
  const numSanctioned = parseFloat(sanctionedAmount.replace(/[^0-9.]/g, "")) || 0;
  const numReceived = parseFloat(amountReceived.replace(/[^0-9.]/g, "")) || 0;
  const numSpent = parseFloat(amountSpent.replace(/[^0-9.]/g, "")) || 0;
  const pendingDisbursement = Math.max(0, numSanctioned - numReceived);
  const unspentBalance = Math.max(0, numReceived - numSpent);

  const handleAddActivity = () => {
    if (!newActivityNote.trim()) {
      toast.error("Type a note first.");
      return;
    }
    const item = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      note: newActivityNote.trim(),
      author: "Subsidy Controller",
    };
    setActivities([item, ...activities]);
    setNewActivityNote("");
    toast.success("Activity logged");
  };

  const handleCopyJSON = () => {
    const payload = {
      legalEntity,
      schemeName,
      subsidyType,
      governmentLevel,
      implementingAgency,
      fundedProject,
      projectDistrict,
      projectSite,
      subsidyOwner,
      eligibilityStatus,
      totalProjectCost,
      eligibleCost,
      subsidyRate: `${subsidyRate}%`,
      maxSchemeCap,
      indicativeCalculation: calculatedSubsidy > 0 ? `₹ ${calculatedSubsidy.toLocaleString()}` : "—",
      requestedSubsidy,
      conditionsRestrictions,
      lifecycleStatus,
      claimReference,
      applicationDate,
      submissionDeadline,
      sanctionDate,
      followupDate,
      sanctionConditions,
      sanctionedAmount,
      amountReceived,
      amountSpent,
      pendingDisbursement: `₹ ${pendingDisbursement.toLocaleString()}`,
      unspentBalance: `₹ ${unspentBalance.toLocaleString()}`,
      bankUtrReference,
      utilisationStatus,
      expenditureNotes,
      internalRemarks,
      documentsReady: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      complianceChecks: `${complianceCheckedCount} / ${COMPLIANCE_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Subsidy Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    toast.info("Subsidy Record Preview", {
      description: `Scheme: ${schemeName || "Not entered"} | Requested: ₹ ${requestedSubsidy || "—"} | Status: ${lifecycleStatus}`,
    });
  };

  const handleReset = () => {
    setLegalEntity("Magnertia Private Limited");
    setSchemeName("");
    setSubsidyType("Capital subsidy");
    setGovernmentLevel("State Government");
    setImplementingAgency("");
    setFundedProject("");
    setProjectDistrict("Namakkal");
    setProjectSite("");
    setSubsidyOwner("");
    setEligibilityStatus("Under verification");
    setTotalProjectCost("");
    setEligibleCost("");
    setSubsidyRate("25");
    setMaxSchemeCap("");
    setRequestedSubsidy("");
    setConditionsRestrictions("");
    setLifecycleStatus("Identified");
    setClaimReference("");
    setApplicationDate("");
    setSubmissionDeadline("");
    setSanctionDate("");
    setFollowupDate("");
    setSanctionConditions("");
    setSanctionedAmount("");
    setAmountReceived("");
    setAmountSpent("");
    setBankUtrReference("");
    setUtilisationStatus("Draft");
    setExpenditureNotes("");
    setInternalRemarks("");
    setDocChecked({});
    setComplianceChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Subsidy Management Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Subsidy Management"
      description="Capital & Operational Subsidies · Sanction tracking, claim vouchers & disbursements"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {lifecycleStatus}
              </span>
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                State Government
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → Government Benefits & Incentives → Subsidy Management
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Requested Subsidy
            </div>
            <div className="font-mono text-xs font-bold text-primary">
              {requestedSubsidy ? `₹ ${requestedSubsidy}` : "—"}
            </div>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <span>Received: <strong className="text-foreground">{amountReceived ? `₹ ${amountReceived}` : "—"}</strong></span>
              <span>·</span>
              <span>Pending: <strong className="text-foreground">₹ {pendingDisbursement.toLocaleString()}</strong></span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-border bg-muted/40 p-4 text-xs text-foreground">
          <p>
            Figures are calculated from the values entered in this form. A calculated estimate is not
            an official subsidy entitlement or sanction.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Subsidy & Project Details */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Subsidy & Project Details
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">Legal Entity *</label>
                  <input
                    type="text"
                    value={legalEntity}
                    onChange={(e) => setLegalEntity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Government Level</label>
                  <select
                    value={governmentLevel}
                    onChange={(e) => setGovernmentLevel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="State Government">State Government</option>
                    <option value="Central Government">Central Government</option>
                    <option value="Local / Industrial Area Authority">
                      Local / Industrial Area Authority
                    </option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Subsidy / Scheme Name *
                  </label>
                  <input
                    type="text"
                    value={schemeName}
                    onChange={(e) => setSchemeName(e.target.value)}
                    placeholder="e.g. Tamil Nadu EV Policy Capital Subsidy"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Subsidy Type</label>
                  <select
                    value={subsidyType}
                    onChange={(e) => setSubsidyType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Capital subsidy">Capital subsidy</option>
                    <option value="Interest Subvention">Interest Subvention</option>
                    <option value="Stamp Duty Exemption">Stamp Duty Exemption</option>
                    <option value="Power Tariff Subsidy">Power Tariff Subsidy</option>
                    <option value="Employment / Skill Subsidy">Employment / Skill Subsidy</option>
                    <option value="Quality Certification Reimbursement">
                      Quality Certification Reimbursement
                    </option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Implementing Agency / Department
                  </label>
                  <input
                    type="text"
                    value={implementingAgency}
                    onChange={(e) => setImplementingAgency(e.target.value)}
                    placeholder="e.g. Guidance Tamil Nadu / SIPCOT / Industries Department"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Project District</label>
                  <input
                    type="text"
                    value={projectDistrict}
                    onChange={(e) => setProjectDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Subsidy-Funded Project
                  </label>
                  <input
                    type="text"
                    value={fundedProject}
                    onChange={(e) => setFundedProject(e.target.value)}
                    placeholder="EV charger manufacturing unit & testing lab"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Project Site / Industrial Estate
                  </label>
                  <input
                    type="text"
                    value={projectSite}
                    onChange={(e) => setProjectSite(e.target.value)}
                    placeholder="e.g. Namakkal Industrial Park"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Internal Subsidy Owner
                  </label>
                  <input
                    type="text"
                    value={subsidyOwner}
                    onChange={(e) => setSubsidyOwner(e.target.value)}
                    placeholder="Name / Finance Controller"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Eligibility & Subsidy Calculation */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Eligibility & Subsidy Calculation
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Eligibility Status</label>
                  <select
                    value={eligibilityStatus}
                    onChange={(e) => setEligibilityStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Under verification">Under verification</option>
                    <option value="Eligible">Eligible</option>
                    <option value="Partially Eligible">Partially Eligible</option>
                    <option value="Ineligible">Ineligible</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Total Project Cost (₹)
                  </label>
                  <input
                    type="text"
                    value={totalProjectCost}
                    onChange={(e) => setTotalProjectCost(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Eligible Project Cost (₹)
                  </label>
                  <input
                    type="text"
                    value={eligibleCost}
                    onChange={(e) => setEligibleCost(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Subsidy Rate (%)</label>
                  <input
                    type="number"
                    value={subsidyRate}
                    onChange={(e) => setSubsidyRate(e.target.value)}
                    placeholder="25"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Maximum Scheme Cap (₹)
                  </label>
                  <input
                    type="text"
                    value={maxSchemeCap}
                    onChange={(e) => setMaxSchemeCap(e.target.value)}
                    placeholder="e.g. 50,00,000"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Requested Subsidy Amount (₹)
                  </label>
                  <input
                    type="text"
                    value={requestedSubsidy}
                    onChange={(e) => setRequestedSubsidy(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/30 dark:bg-emerald-950/20 p-3 text-xs space-y-1">
                    <div className="font-semibold text-foreground">
                      Indicative calculation: eligible cost × entered subsidy rate
                    </div>
                    <div className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {calculatedSubsidy > 0 ? `₹ ${calculatedSubsidy.toLocaleString()}` : "—"}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Estimate only. Verify cost exclusions, limits, tax treatment, eligible dates and
                      the official calculation method.
                    </div>
                  </div>
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Eligibility Conditions / Restrictions
                  </label>
                  <textarea
                    rows={2}
                    value={conditionsRestrictions}
                    onChange={(e) => setConditionsRestrictions(e.target.value)}
                    placeholder="Specific equipment criteria, minimum investment thresholds, local hiring rules..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Application & Approval Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Application & Approval Tracking
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Subsidy Lifecycle Status
                  </label>
                  <select
                    value={lifecycleStatus}
                    onChange={(e) => setLifecycleStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Identified">Identified</option>
                    <option value="Eligibility Assessed">Eligibility Assessed</option>
                    <option value="Application Submitted">Application Submitted</option>
                    <option value="Inspection Conducted">Inspection Conducted</option>
                    <option value="Sanction Order Issued">Sanction Order Issued</option>
                    <option value="Disbursement Pending">Disbursement Pending</option>
                    <option value="Disbursed">Disbursed</option>
                    <option value="Utilisation Certified">Utilisation Certified</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Claim Reference
                  </label>
                  <input
                    type="text"
                    value={claimReference}
                    onChange={(e) => setClaimReference(e.target.value)}
                    placeholder="e.g. SUB-TN-2026-118"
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
                  <label className="text-xs font-semibold text-foreground">
                    Submission Deadline
                  </label>
                  <input
                    type="date"
                    value={submissionDeadline}
                    onChange={(e) => setSubmissionDeadline(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Sanction Date</label>
                  <input
                    type="date"
                    value={sanctionDate}
                    onChange={(e) => setSanctionDate(e.target.value)}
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
                    Sanction / Approval Conditions
                  </label>
                  <textarea
                    rows={2}
                    value={sanctionConditions}
                    onChange={(e) => setSanctionConditions(e.target.value)}
                    placeholder="Asset hypothecation, operational lock-in period, production commencement milestones..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Disbursement & Financial Reconciliation */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Disbursement & Financial Reconciliation
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Sanctioned Amount (₹)
                  </label>
                  <input
                    type="text"
                    value={sanctionedAmount}
                    onChange={(e) => setSanctionedAmount(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Amount Received (₹)
                  </label>
                  <input
                    type="text"
                    value={amountReceived}
                    onChange={(e) => setAmountReceived(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Amount Spent (₹)</label>
                  <input
                    type="text"
                    value={amountSpent}
                    onChange={(e) => setAmountSpent(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Unspent Balance (₹)</label>
                  <input
                    type="text"
                    readOnly
                    value={`₹ ${unspentBalance.toLocaleString()}`}
                    className="mt-1 w-full rounded-lg border border-input bg-muted px-3 py-2 text-xs font-mono font-semibold"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Bank Transaction / UTR Reference
                  </label>
                  <input
                    type="text"
                    value={bankUtrReference}
                    onChange={(e) => setBankUtrReference(e.target.value)}
                    placeholder="e.g. UTR-AXIS-2026-8941"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Utilisation Certificate / Audit Status
                  </label>
                  <select
                    value={utilisationStatus}
                    onChange={(e) => setUtilisationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Auditor Certified">Auditor Certified</option>
                    <option value="Accepted by Dept">Accepted by Dept</option>
                  </select>
                </div>
                <div className="sm:col-span-4">
                  <label className="text-xs font-semibold text-foreground">
                    Project Milestones / Expenditure Notes
                  </label>
                  <textarea
                    rows={2}
                    value={expenditureNotes}
                    onChange={(e) => setExpenditureNotes(e.target.value)}
                    placeholder="Expenditure reconciliation notes..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 5: Supporting Documents */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    5
                  </span>
                  Supporting Documents
                </h3>
                <div className="text-xs font-bold text-primary">
                  Documents marked ready: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}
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

            {/* Section 6: Compliance & Closure Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Compliance & Closure Checklist
                </h3>
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Compliance completion: {complianceCheckedCount} / {COMPLIANCE_CHECKLIST.length}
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

              <div className="pt-2">
                <label className="text-xs font-semibold text-foreground">
                  Internal Remarks / Risks / Follow-up
                </label>
                <textarea
                  rows={2}
                  value={internalRemarks}
                  onChange={(e) => setInternalRemarks(e.target.value)}
                  placeholder="Record risk factors, audit follow-ups, repayment covenants..."
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              {/* Activity History */}
              <div className="pt-4 border-t border-border space-y-3">
                <h4 className="text-xs font-bold text-foreground">Activity History</h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newActivityNote}
                    onChange={(e) => setNewActivityNote(e.target.value)}
                    placeholder="Log subsidy activity..."
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddActivity}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Log Activity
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
          </div>

          {/* Right Column: Live Summary Card & Actions (Column 3) */}
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    7
                  </span>
                  Subsidy Record Summary
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Applicant:</span>
                  <div className="font-semibold text-foreground">{legalEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Scheme:</span>
                  <div className="font-semibold text-foreground">{schemeName || "Not entered"}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Type / Authority:</span>
                  <div className="font-semibold text-foreground">
                    {subsidyType} / {governmentLevel}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Implementing agency:</span>
                  <div className="font-semibold text-foreground">
                    {implementingAgency || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project location:</span>
                  <div className="font-semibold text-foreground">
                    {projectDistrict}, {projectSite || "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Eligibility:</span>
                  <div className="font-semibold text-foreground">{eligibilityStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project / eligible cost:</span>
                  <div className="font-semibold text-foreground">
                    {totalProjectCost ? `₹ ${totalProjectCost}` : "—"} /{" "}
                    {eligibleCost ? `₹ ${eligibleCost}` : "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Requested / sanctioned:</span>
                  <div className="font-semibold text-foreground">
                    {requestedSubsidy ? `₹ ${requestedSubsidy}` : "—"} /{" "}
                    {sanctionedAmount ? `₹ ${sanctionedAmount}` : "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Received / pending:</span>
                  <div className="font-semibold text-foreground">
                    {amountReceived ? `₹ ${amountReceived}` : "—"} / ₹{" "}
                    {pendingDisbursement.toLocaleString()}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application reference:</span>
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {claimReference || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status / next follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {lifecycleStatus} / {followupDate || "Not scheduled"}
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Readiness:</span>
                  <div className="font-bold text-foreground">
                    {docCheckedCount}/16 documents · {complianceCheckedCount}/8 compliance checks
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
                  Copy JSON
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
                    Reset
                  </button>
                </div>
              </div>

              {/* Prototype Disclaimer */}
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-[11px] text-muted-foreground leading-relaxed">
                <p>
                  <strong>Prototype only:</strong> this form does not file subsidy claims or store
                  records in an ERP database. Copy the JSON record for transfer to your system.
                  Validate eligibility, benefit limits, tax treatment, application deadlines, and
                  permitted expenditure against the relevant official scheme documents.
                </p>
              </div>

              {/* Suggested subsidy-management workflow */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/30 dark:bg-emerald-950/20 p-3 text-[11px] space-y-1.5">
                <div className="font-bold text-foreground">
                  Suggested subsidy-management workflow:
                </div>
                <div className="space-y-1 text-muted-foreground">
                  <div>
                    <strong>Identify & verify:</strong> Record the official scheme, active window,
                    eligible applicant and eligible project expenses.
                  </div>
                  <div>
                    <strong>Apply & obtain sanction:</strong> Track application reference,
                    clarifications, approvals and formal sanction terms.
                  </div>
                  <div>
                    <strong>Receive & reconcile:</strong> Reconcile the sanction, bank receipts,
                    project expenditure and remaining balance.
                  </div>
                  <div>
                    <strong>Report & close:</strong> Complete utilisation reporting, maintain audit
                    evidence, and track any asset lock-in or repayment conditions.
                  </div>
                </div>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Recommended next ERP form:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Subsidy Claim & Reimbursement Form</span>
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
