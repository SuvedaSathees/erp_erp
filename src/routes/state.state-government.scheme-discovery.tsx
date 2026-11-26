import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Gift,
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

export const Route = createFileRoute("/state/state-government/scheme-discovery")({
  head: () => ({
    meta: [
      { title: "Government Incentive Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track government grants, startup incentives, manufacturing subsidies, R&D support, capital subsidies, and disbursement claims.",
      },
    ],
  }),
  component: SchemeDiscoveryPage,
});

const SUPPORTING_DOCUMENTS = [
  "Certificate of incorporation and company PAN",
  "DPIIT recognition certificate, if required",
  "Udyam / MSME certificate, if applicable",
  "Directors / promoter KYC and authorisation",
  "Pitch deck and business plan",
  "Project report / technical proposal",
  "Product specifications, prototype evidence and roadmap",
  "R&D plan, work packages and milestone budget",
  "Detailed project cost and quotations",
  "Audited financial statements / CA-certified accounts, if required",
  "Bank account proof / cancelled cheque",
  "Incubator certificate / recommendation, if required",
  "Patent / IPR filings and ownership evidence, if relevant",
  "Testing, validation, certification or pilot evidence",
  "Tax registrations and statutory compliance documents, if required",
  "Declaration of other grants, subsidies and overlapping funding",
  "Scheme-specific application and declarations",
  "Sanction order, agreement, invoices and utilisation evidence, when applicable",
];

const SCHEME_READINESS_CHECKLIST = [
  "Official scheme guidelines and current application window verified",
  "Eligible applicant type and incorporation requirements checked",
  "Geographical and sector eligibility checked",
  "DPIIT / MSME / incubation conditions verified where applicable",
  "Eligible expenditure and exclusions mapped to project budget",
  "Matching contribution and working capital confirmed",
  "Other grants and double-funding restrictions reviewed",
  "Technical milestones and measurable outcomes defined",
  "Financial projections and cost estimates reconciled",
  "Application documents and signatory approvals complete",
  "Submission acknowledgement stored",
  "Sanction conditions and milestone calendar recorded",
  "Disbursements reconciled with bank records",
  "Permitted-use evidence and utilisation reporting maintained",
];

function SchemeDiscoveryPage() {
  // 1. Applicant & Startup Profile
  const [legalEntity, setLegalEntity] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [businessSector, setBusinessSector] = useState(
    "EV charging infrastructure / power electronics"
  );
  const [businessStage, setBusinessStage] = useState("Product launch / commercialisation");
  const [proposedProject, setProposedProject] = useState("");
  const [dpiitStatus, setDpiitStatus] = useState("To be verified");
  const [udyamStatus, setUdyamStatus] = useState("To be verified");
  const [incubator, setIncubator] = useState("");
  const [projectLocation, setProjectLocation] = useState("");
  const [projectOwner, setProjectOwner] = useState("");
  const [cinReference, setCinReference] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");

  // 2. Scheme Identification & Incentive Details
  const [schemeName, setSchemeName] = useState("");
  const [notificationRef, setNotificationRef] = useState("");
  const [schemeCategory, setSchemeCategory] = useState("Startup grant / innovation funding");
  const [governmentLevel, setGovernmentLevel] = useState("State Government");
  const [benefitType, setBenefitType] = useState("Grant / milestone-based funding");
  const [implementingAgency, setImplementingAgency] = useState("");
  const [eligibilityAssessment, setEligibilityAssessment] = useState("Under assessment");
  const [applicationDeadline, setApplicationDeadline] = useState("");
  const [requestedBenefit, setRequestedBenefit] = useState("");
  const [promoterContribution, setPromoterContribution] = useState("");
  const [totalProjectCost, setTotalProjectCost] = useState("");
  const [conditionsExclusions, setConditionsExclusions] = useState("");

  // 3. Application & Evaluation Tracker
  const [applicationStatus, setApplicationStatus] = useState("Scheme discovery");
  const [applicationNumber, setApplicationNumber] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [nextMilestoneDate, setNextMilestoneDate] = useState("");
  const [budgetBreakdown, setBudgetBreakdown] = useState("");
  const [deliverablesMilestones, setDeliverablesMilestones] = useState("");

  // 4. Sanction, Disbursement & Utilisation
  const [sanctionedAmount, setSanctionedAmount] = useState("");
  const [amountDisbursed, setAmountDisbursed] = useState("");
  const [unspentBalance, setUnspentBalance] = useState("");
  const [fundUtilisationEvidence, setFundUtilisationEvidence] = useState("");
  const [disbursementConditions, setDisbursementConditions] = useState("");
  const [followupDate, setFollowupDate] = useState("");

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
      author: "Grants & Incentives Lead",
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
      businessSector,
      businessStage,
      proposedProject,
      dpiitStatus,
      udyamStatus,
      incubator,
      projectLocation,
      projectOwner,
      cinReference,
      contactNumber,
      officialEmail,
      schemeName,
      notificationRef,
      schemeCategory,
      governmentLevel,
      benefitType,
      implementingAgency,
      eligibilityAssessment,
      applicationDeadline,
      requestedBenefit,
      promoterContribution,
      totalProjectCost,
      conditionsExclusions,
      applicationStatus,
      applicationNumber,
      submissionDate,
      nextMilestoneDate,
      budgetBreakdown,
      deliverablesMilestones,
      sanctionedAmount,
      amountDisbursed,
      unspentBalance,
      fundUtilisationEvidence,
      disbursementConditions,
      followupDate,
      documentsReady: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      readinessProgress: `${readinessCheckedCount} / ${SCHEME_READINESS_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    toast.info("Incentive Scheme Record Preview", {
      description: `Scheme: ${schemeName || "Not entered"} | Requested: ₹ ${requestedBenefit || "—"} | Status: ${applicationStatus}`,
    });
  };

  const handleReset = () => {
    setLegalEntity("Magnertia Private Limited");
    setState("Tamil Nadu");
    setDistrict("Namakkal");
    setBusinessSector("EV charging infrastructure / power electronics");
    setBusinessStage("Product launch / commercialisation");
    setProposedProject("");
    setDpiitStatus("To be verified");
    setUdyamStatus("To be verified");
    setIncubator("");
    setProjectLocation("");
    setProjectOwner("");
    setCinReference("");
    setContactNumber("");
    setOfficialEmail("");
    setSchemeName("");
    setNotificationRef("");
    setSchemeCategory("Startup grant / innovation funding");
    setGovernmentLevel("State Government");
    setBenefitType("Grant / milestone-based funding");
    setImplementingAgency("");
    setEligibilityAssessment("Under assessment");
    setApplicationDeadline("");
    setRequestedBenefit("");
    setPromoterContribution("");
    setTotalProjectCost("");
    setConditionsExclusions("");
    setApplicationStatus("Scheme discovery");
    setApplicationNumber("");
    setSubmissionDate("");
    setNextMilestoneDate("");
    setBudgetBreakdown("");
    setDeliverablesMilestones("");
    setSanctionedAmount("");
    setAmountDisbursed("");
    setUnspentBalance("");
    setFundUtilisationEvidence("");
    setDisbursementConditions("");
    setFollowupDate("");
    setDocChecked({});
    setReadinessChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Incentive Schemes Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Scheme Discovery & Claims"
      description="Government Incentive Register · Discovery, eligibility, claims & subsidies"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-purple-100 px-2 py-0.5 text-xs font-semibold text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                Funding & Grants
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {applicationStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → Government Benefits & Incentives → Scheme Discovery, Eligibility & Claims
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Requested Incentive
            </div>
            <div className="font-mono text-xs font-bold text-primary">
              {requestedBenefit ? `₹ ${requestedBenefit}` : "—"}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Sanctioned amount:</span>
              <span className="font-semibold text-foreground">
                {sanctionedAmount ? `₹ ${sanctionedAmount}` : "—"}
              </span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-4 text-xs text-purple-950 dark:border-purple-900/40 dark:bg-purple-950/20 dark:text-purple-200">
          <p>
            This interactive form helps Magnertia Private Limited track government grants, startup
            incentives, manufacturing subsidies, R&D support, capital subsidies, interest
            assistance, tax benefits, reimbursement claims, and disbursements. Scheme eligibility and
            benefit amounts must be verified against current official guidelines.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Applicant & Startup Profile */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Applicant & Startup Profile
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
                  <label className="text-xs font-semibold text-foreground">Business Sector</label>
                  <input
                    type="text"
                    value={businessSector}
                    onChange={(e) => setBusinessSector(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Business Stage</label>
                  <input
                    type="text"
                    value={businessStage}
                    onChange={(e) => setBusinessStage(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    DPIIT Startup Recognition
                  </label>
                  <select
                    value={dpiitStatus}
                    onChange={(e) => setDpiitStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be verified">To be verified</option>
                    <option value="Recognized">Recognized</option>
                    <option value="Application in Progress">Application in Progress</option>
                    <option value="Not Applied">Not Applied</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Udyam / MSME Status
                  </label>
                  <select
                    value={udyamStatus}
                    onChange={(e) => setUdyamStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="To be verified">To be verified</option>
                    <option value="Registered - Micro">Registered - Micro</option>
                    <option value="Registered - Small">Registered - Small</option>
                    <option value="Registered - Medium">Registered - Medium</option>
                    <option value="Not Registered">Not Registered</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Incubation / Accelerator
                  </label>
                  <input
                    type="text"
                    value={incubator}
                    onChange={(e) => setIncubator(e.target.value)}
                    placeholder="e.g. IIT Madras Incubation / T-Hub"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Registered / Proposed Project Location
                  </label>
                  <input
                    type="text"
                    value={projectLocation}
                    onChange={(e) => setProjectLocation(e.target.value)}
                    placeholder="Namakkal, Tamil Nadu"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Applicant / Project Owner
                  </label>
                  <input
                    type="text"
                    value={projectOwner}
                    onChange={(e) => setProjectOwner(e.target.value)}
                    placeholder="Founder / CTO"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Registration / CIN Reference
                  </label>
                  <input
                    type="text"
                    value={cinReference}
                    onChange={(e) => setCinReference(e.target.value)}
                    placeholder="CIN / LLPIN"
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
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    value={officialEmail}
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    placeholder="funding@magnertia.com"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Project / Funding Objective
                  </label>
                  <textarea
                    rows={2}
                    value={proposedProject}
                    onChange={(e) => setProposedProject(e.target.value)}
                    placeholder="Describe the research, development, or scaling project for which funding is sought..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Scheme Identification & Incentive Details */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Scheme Identification & Incentive Details
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">Scheme Name *</label>
                  <input
                    type="text"
                    value={schemeName}
                    onChange={(e) => setSchemeName(e.target.value)}
                    placeholder="e.g. TANSEED / PM E-DRIVE Innovation Grant"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Scheme / Notification Reference
                  </label>
                  <input
                    type="text"
                    value={notificationRef}
                    onChange={(e) => setNotificationRef(e.target.value)}
                    placeholder="e.g. GO (Ms) No. 44"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Scheme Category</label>
                  <select
                    value={schemeCategory}
                    onChange={(e) => setSchemeCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Startup grant / innovation funding">
                      Startup grant / innovation funding
                    </option>
                    <option value="Capital Investment Subsidy">Capital Investment Subsidy</option>
                    <option value="R&D & Patent Reimbursement">R&D & Patent Reimbursement</option>
                    <option value="Interest Subvention">Interest Subvention</option>
                    <option value="Power Tariff Subsidy">Power Tariff Subsidy</option>
                    <option value="Green Mobility / EV Promotion Scheme">
                      Green Mobility / EV Promotion Scheme
                    </option>
                  </select>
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
                    <option value="Joint Central-State">Joint Central-State</option>
                    <option value="Institutional / Agency">Institutional / Agency</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Benefit Type</label>
                  <select
                    value={benefitType}
                    onChange={(e) => setBenefitType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Grant / milestone-based funding">
                      Grant / milestone-based funding
                    </option>
                    <option value="Capital Subsidy">Capital Subsidy</option>
                    <option value="Interest Reimbursement">Interest Reimbursement</option>
                    <option value="Tax Exemption / Concession">Tax Exemption / Concession</option>
                    <option value="Soft Loan">Soft Loan</option>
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
                    placeholder="e.g. StartupTN / MSME Dept / Ministry of Heavy Industries"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Eligibility Assessment
                  </label>
                  <select
                    value={eligibilityAssessment}
                    onChange={(e) => setEligibilityAssessment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Under assessment">Under assessment</option>
                    <option value="Eligible">Eligible</option>
                    <option value="Conditionally Eligible">Conditionally Eligible</option>
                    <option value="Ineligible">Ineligible</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Deadline
                  </label>
                  <input
                    type="date"
                    value={applicationDeadline}
                    onChange={(e) => setApplicationDeadline(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Requested Benefit (₹)
                  </label>
                  <input
                    type="text"
                    value={requestedBenefit}
                    onChange={(e) => setRequestedBenefit(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Promoter / Matching Contribution (₹)
                  </label>
                  <input
                    type="text"
                    value={promoterContribution}
                    onChange={(e) => setPromoterContribution(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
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
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Scheme-Specific Conditions / Exclusions
                  </label>
                  <textarea
                    rows={2}
                    value={conditionsExclusions}
                    onChange={(e) => setConditionsExclusions(e.target.value)}
                    placeholder="Mention lock-in periods, co-funding mandates, prohibited expenses..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Application & Evaluation Tracker */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Application & Evaluation Tracker
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Application Status</label>
                  <select
                    value={applicationStatus}
                    onChange={(e) => setApplicationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Scheme discovery">Scheme discovery</option>
                    <option value="Expression of Interest">Expression of Interest</option>
                    <option value="Application Drafted">Application Drafted</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Presentation / Pitch Completed">
                      Presentation / Pitch Completed
                    </option>
                    <option value="Technical Committee Review">Technical Committee Review</option>
                    <option value="Sanctioned">Sanctioned</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Application Number
                  </label>
                  <input
                    type="text"
                    value={applicationNumber}
                    onChange={(e) => setApplicationNumber(e.target.value)}
                    placeholder="e.g. TN-STN-2026-081"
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
                  <label className="text-xs font-semibold text-foreground">
                    Next Milestone / Reporting Date
                  </label>
                  <input
                    type="date"
                    value={nextMilestoneDate}
                    onChange={(e) => setNextMilestoneDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project Budget Breakdown
                  </label>
                  <textarea
                    rows={2}
                    value={budgetBreakdown}
                    onChange={(e) => setBudgetBreakdown(e.target.value)}
                    placeholder="Capital expenditure, R&D testing costs, manpower, tooling, certifications..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Deliverables & Milestones
                  </label>
                  <textarea
                    rows={2}
                    value={deliverablesMilestones}
                    onChange={(e) => setDeliverablesMilestones(e.target.value)}
                    placeholder="Key deliverables corresponding to funding tranches..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Sanction, Disbursement & Utilisation */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Sanction, Disbursement & Utilisation
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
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
                    Amount Disbursed (₹)
                  </label>
                  <input
                    type="text"
                    value={amountDisbursed}
                    onChange={(e) => setAmountDisbursed(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Unspent Balance (₹)</label>
                  <input
                    type="text"
                    value={unspentBalance}
                    onChange={(e) => setUnspentBalance(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Fund Utilisation & Expenditure Evidence
                  </label>
                  <textarea
                    rows={2}
                    value={fundUtilisationEvidence}
                    onChange={(e) => setFundUtilisationEvidence(e.target.value)}
                    placeholder="CA certificates, bank statement references, equipment purchase invoices..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Disbursement / Utilisation Conditions
                  </label>
                  <input
                    type="text"
                    value={disbursementConditions}
                    onChange={(e) => setDisbursementConditions(e.target.value)}
                    placeholder="Tranche release conditions..."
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
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">Financial control: </span>
                Keep requested, sanctioned, disbursed, and spent amounts separate. Follow the scheme&apos;s
                permitted-use rules, milestone conditions, audit requirements, and treatment of
                unspent funds.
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
                  Documents ready: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}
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

            {/* Section 6: Internal Scheme Readiness Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Internal Scheme Readiness Checklist
                </h3>
                <div className="text-xs font-bold text-purple-700 dark:text-purple-400">
                  Readiness progress: {readinessCheckedCount} / {SCHEME_READINESS_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {SCHEME_READINESS_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      readinessChecked[idx]
                        ? "border-purple-500/40 bg-purple-50/50 dark:bg-purple-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!readinessChecked[idx]}
                      onChange={() => toggleReadiness(idx)}
                      className="mt-0.5 rounded border-border text-purple-600 focus:ring-purple-500"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 7: Activity History */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    7
                  </span>
                  Activity History
                </h3>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newActivityNote}
                  onChange={(e) => setNewActivityNote(e.target.value)}
                  placeholder="Add activity note or meeting follow-up..."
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
                  <div className="font-semibold text-foreground">{legalEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sector / Stage:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {businessSector} / {businessStage}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Scheme:</span>
                  <div className="font-semibold text-foreground">
                    {schemeName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Category / Government Level:</span>
                  <div className="font-semibold text-foreground">
                    {schemeCategory} / {governmentLevel}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Implementing Agency:</span>
                  <div className="font-semibold text-foreground">
                    {implementingAgency || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Eligibility:</span>
                  <div className="font-semibold text-foreground">{eligibilityAssessment}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Requested Benefit:</span>
                  <div className="font-semibold text-foreground">
                    {requestedBenefit ? `₹ ${requestedBenefit}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project Cost / Contribution:</span>
                  <div className="font-semibold text-foreground">
                    {totalProjectCost ? `₹ ${totalProjectCost}` : "Not entered"} /{" "}
                    {promoterContribution ? `₹ ${promoterContribution}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Deadline:</span>
                  <div className="font-semibold text-foreground">
                    {applicationDeadline || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Reference:</span>
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {applicationNumber || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status / Submission:</span>
                  <div className="font-semibold text-foreground">
                    {applicationStatus} / {submissionDate ? submissionDate : "Not submitted"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sanctioned / Disbursed:</span>
                  <div className="font-semibold text-foreground">
                    {sanctionedAmount ? `₹ ${sanctionedAmount}` : "Not sanctioned"} /{" "}
                    {amountDisbursed ? `₹ ${amountDisbursed}` : "Not received"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Unspent Balance:</span>
                  <div className="font-semibold text-foreground">
                    {unspentBalance ? `₹ ${unspentBalance}` : "Not entered"}
                  </div>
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
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} · Checks{" "}
                    {readinessCheckedCount}/{SCHEME_READINESS_CHECKLIST.length}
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
                  permanently save data. Verify active scheme windows, official guidelines, funding
                  caps, applicant eligibility, matching contribution, eligible costs, and disbursement
                  conditions with the implementing agency before applying.
                </p>
              </div>

              {/* Recommended incentive discovery shortlist */}
              <div className="rounded-lg border border-purple-200 bg-purple-50/50 dark:border-purple-900/30 dark:bg-purple-950/20 p-3 text-[11px] space-y-2">
                <div className="font-bold text-foreground">
                  Recommended incentive discovery shortlist:
                </div>
                <div className="space-y-1.5 text-muted-foreground">
                  <div>
                    <span className="font-semibold text-foreground">Tamil Nadu startup funding programmes: </span>
                    Investigate TANSEED and relevant StartupTN funding or innovation programmes. Verify the current cohort, stage requirements, application window, and eligible expenses.
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Central startup support: </span>
                    Check relevant Startup India / DPIIT-linked benefits, eligible incubator programmes, and innovation grant opportunities. Recognition does not automatically grant funding.
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">MSME and technology support: </span>
                    Assess applicable MSME, testing, quality certification, technology upgradation, credit guarantee, and manufacturing support programmes.
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Electric mobility and clean-tech programmes: </span>
                    Review relevant EV infrastructure, localisation, R&D, pilot deployment, and manufacturing initiatives. Confirm that the specific technology and expenditure category are covered by current guidelines.
                  </div>
                </div>
              </div>

              {/* Recommended workflow for Magnertia */}
              <div className="rounded-lg border border-border bg-muted/30 p-3 text-[11px] space-y-1.5">
                <div className="font-bold text-foreground">Recommended workflow for Magnertia:</div>
                <ol className="list-decimal pl-4 space-y-1 text-muted-foreground">
                  <li>
                    Build a scheme database with official guidelines, eligibility, open/close dates,
                    funding caps, and required registrations.
                  </li>
                  <li>
                    Match each scheme against the project, incorporation details, startup recognition,
                    MSME status, incubation records, and technical milestones.
                  </li>
                  <li>
                    Prepare a scheme-specific project budget, pitch deck, milestones, and declarations
                    on other funding.
                  </li>
                  <li>
                    Track submissions, clarifications, sanction orders, agreements, disbursements,
                    and utilisation evidence separately.
                  </li>
                  <li>
                    Review the scheme pipeline monthly and remove closed or ineligible opportunities.
                  </li>
                </ol>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Scheme Eligibility Matrix & Grant Application Calendar</span>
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
