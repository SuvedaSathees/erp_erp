import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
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

export const Route = createFileRoute("/state/state-government/grants-management")({
  head: () => ({
    meta: [
      { title: "Grant Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage grants from opportunity discovery through application, evaluation, award acceptance, milestone execution, fund disbursement, and closure.",
      },
    ],
  }),
  component: GrantsManagementPage,
});

const SUPPORTING_DOCUMENTS = [
  "Certificate of incorporation and company PAN",
  "DPIIT startup recognition, if required",
  "Udyam / MSME certificate, if applicable",
  "Promoter KYC and board authorisation",
  "Pitch deck and business plan",
  "Detailed project report / technical proposal",
  "Project budget with cost estimates and quotations",
  "Financial statements and projections, if required",
  "Incubator / institutional recommendation, if required",
  "Technical specifications and prototype evidence",
  "Patent / IP documentation, if relevant",
  "Bank proof and beneficiary details",
  "Declarations on existing grants and other funding",
  "Application acknowledgement and submitted form",
  "Award letter / grant agreement, when approved",
  "Milestone reports and utilisation certificate, when applicable",
];

const GOVERNANCE_CHECKLIST = [
  "Official grant guidelines and active application window verified",
  "Applicant, sector, location and stage eligibility documented",
  "Grant budget aligned with permitted expenditure",
  "Matching funds and cash-flow requirements assessed",
  "No duplicate claim for the same cost without authorisation",
  "Grant agreement, IP rights and asset conditions reviewed",
  "Milestone reports and financial records maintained",
  "Utilisation certificate / audit / closure obligations scheduled",
  "Fund receipts reconciled to bank and ledger",
  "Unspent funds and repayment obligations assessed",
];

function GrantsManagementPage() {
  // 1. Applicant & Project Profile
  const [applicantLegalName, setApplicantLegalName] = useState("Magnertia Private Limited");
  const [projectTitle, setProjectTitle] = useState(
    "Autonomous robotic wireless EV charging system"
  );
  const [projectDescription, setProjectDescription] = useState("");
  const [projectLocation, setProjectLocation] = useState("Namakkal, Tamil Nadu");
  const [businessStage, setBusinessStage] = useState("Product launch / commercialisation");
  const [grantProjectOwner, setGrantProjectOwner] = useState("");

  // 2. Grant Opportunity & Funder Details
  const [grantName, setGrantName] = useState("");
  const [fundingAgency, setFundingAgency] = useState("");
  const [grantCategory, setGrantCategory] = useState("R&D / Prototype Development");
  const [fundingLevel, setFundingLevel] = useState("State Government");
  const [schemeReference, setSchemeReference] = useState("");
  const [opportunityStatus, setOpportunityStatus] = useState("Opportunity identified");
  const [eligibilityAssessment, setEligibilityAssessment] = useState("Under assessment");
  const [openDate, setOpenDate] = useState("");
  const [deadline, setDeadline] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [projectDuration, setProjectDuration] = useState("18 Months");
  const [applicationRefNo, setApplicationRefNo] = useState("");

  // 3. Grant Budget & Funding Plan
  const [totalProjectCost, setTotalProjectCost] = useState("");
  const [grantRequested, setGrantRequested] = useState("");
  const [matchingContribution, setMatchingContribution] = useState("");
  const [budgetByWorkPackage, setBudgetByWorkPackage] = useState("");
  const [milestonesDeliverables, setMilestonesDeliverables] = useState("");
  const [funderConditions, setFunderConditions] = useState("");

  // 4. Grant Award & Disbursement
  const [awardedAmount, setAwardedAmount] = useState("");
  const [fundsReceived, setFundsReceived] = useState("");
  const [eligibleExpenditure, setEligibleExpenditure] = useState("");
  const [nextReportDate, setNextReportDate] = useState("");
  const [utilisationEvidence, setUtilisationEvidence] = useState("");

  // Follow-up notes & contact
  const [ownerNotes, setOwnerNotes] = useState("");
  const [nextActionRemarks, setNextActionRemarks] = useState("");
  const [programmeContact, setProgrammeContact] = useState("");

  // Checklists state
  const [docChecked, setDocChecked] = useState<Record<number, boolean>>({});
  const [govChecked, setGovChecked] = useState<Record<number, boolean>>({});

  // Activity History state
  const [activities, setActivities] = useState<
    Array<{ id: string; date: string; note: string; author: string }>
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");

  const toggleDoc = (index: number) => {
    setDocChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleGov = (index: number) => {
    setGovChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const docCheckedCount = Object.values(docChecked).filter(Boolean).length;
  const govCheckedCount = Object.values(govChecked).filter(Boolean).length;

  // Unspent calculation: fundsReceived - eligibleExpenditure
  const numReceived = parseFloat(fundsReceived.replace(/[^0-9.]/g, "")) || 0;
  const numSpent = parseFloat(eligibleExpenditure.replace(/[^0-9.]/g, "")) || 0;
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
      author: "Principal Investigator / Owner",
    };
    setActivities([item, ...activities]);
    setNewActivityNote("");
    toast.success("Activity logged");
  };

  const handleCopyJSON = () => {
    const payload = {
      applicantLegalName,
      projectTitle,
      projectDescription,
      projectLocation,
      businessStage,
      grantProjectOwner,
      grantName,
      fundingAgency,
      grantCategory,
      fundingLevel,
      schemeReference,
      opportunityStatus,
      eligibilityAssessment,
      openDate,
      deadline,
      submissionDate,
      projectDuration,
      applicationRefNo,
      totalProjectCost,
      grantRequested,
      matchingContribution,
      budgetByWorkPackage,
      milestonesDeliverables,
      funderConditions,
      awardedAmount,
      fundsReceived,
      eligibleExpenditure,
      unspentBalance: `₹ ${unspentBalance.toLocaleString()}`,
      nextReportDate,
      utilisationEvidence,
      ownerNotes,
      nextActionRemarks,
      programmeContact,
      documentsReady: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      controlsReadiness: `${govCheckedCount} / ${GOVERNANCE_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Grant JSON copied to clipboard");
  };

  const handlePreview = () => {
    toast.info("Grant Record Preview", {
      description: `Project: ${projectTitle} | Status: ${opportunityStatus} | Awarded: ${awardedAmount || "—"}`,
    });
  };

  const handleReset = () => {
    setApplicantLegalName("Magnertia Private Limited");
    setProjectTitle("Autonomous robotic wireless EV charging system");
    setProjectDescription("");
    setProjectLocation("Namakkal, Tamil Nadu");
    setBusinessStage("Product launch / commercialisation");
    setGrantProjectOwner("");
    setGrantName("");
    setFundingAgency("");
    setGrantCategory("R&D / Prototype Development");
    setFundingLevel("State Government");
    setSchemeReference("");
    setOpportunityStatus("Opportunity identified");
    setEligibilityAssessment("Under assessment");
    setOpenDate("");
    setDeadline("");
    setSubmissionDate("");
    setProjectDuration("18 Months");
    setApplicationRefNo("");
    setTotalProjectCost("");
    setGrantRequested("");
    setMatchingContribution("");
    setBudgetByWorkPackage("");
    setMilestonesDeliverables("");
    setFunderConditions("");
    setAwardedAmount("");
    setFundsReceived("");
    setEligibleExpenditure("");
    setNextReportDate("");
    setUtilisationEvidence("");
    setOwnerNotes("");
    setNextActionRemarks("");
    setProgrammeContact("");
    setDocChecked({});
    setGovChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Grants Management Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Grants Management"
      description="State R&D & Innovation Grants · Grant agreements, milestone deliverables & funds"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                {opportunityStatus}
              </span>
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                State Government
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → Government Benefits & Incentives → Grants Management
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Grant Requested
            </div>
            <div className="font-mono text-xs font-bold text-primary">
              {grantRequested ? `₹ ${grantRequested}` : "—"}
            </div>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <span>Awarded: <strong className="text-foreground">{awardedAmount ? `₹ ${awardedAmount}` : "—"}</strong></span>
              <span>·</span>
              <span>Received: <strong className="text-foreground">{fundsReceived ? `₹ ${fundsReceived}` : "—"}</strong></span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-border bg-muted/40 p-4 text-xs text-foreground">
          <p>
            This dashboard reflects the values entered below; it does not retrieve live grant
            balances or confirm a grant award.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Applicant & Project Profile */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Applicant & Project Profile
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Applicant Legal Name *
                  </label>
                  <input
                    type="text"
                    value={applicantLegalName}
                    onChange={(e) => setApplicantLegalName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project / Research Title *
                  </label>
                  <input
                    type="text"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Project Location</label>
                  <input
                    type="text"
                    value={projectLocation}
                    onChange={(e) => setProjectLocation(e.target.value)}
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
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Internal Grant Project Owner
                  </label>
                  <input
                    type="text"
                    value={grantProjectOwner}
                    onChange={(e) => setGrantProjectOwner(e.target.value)}
                    placeholder="Name / Principal Investigator"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project Description & Objectives
                  </label>
                  <textarea
                    rows={2}
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Describe research scope, problem addressed, target efficiency, and expected outcomes..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Grant Opportunity & Funder Details */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Grant Opportunity & Funder Details
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Grant / Programme Name *
                  </label>
                  <input
                    type="text"
                    value={grantName}
                    onChange={(e) => setGrantName(e.target.value)}
                    placeholder="e.g. DST Clean Energy Innovation Grant"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Grant Category</label>
                  <select
                    value={grantCategory}
                    onChange={(e) => setGrantCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="R&D / Prototype Development">
                      R&D / Prototype Development
                    </option>
                    <option value="Demonstration / Pilot Deployment">
                      Demonstration / Pilot Deployment
                    </option>
                    <option value="Commercialisation & Scaling">Commercialisation & Scaling</option>
                    <option value="IP Protection & Patent Support">
                      IP Protection & Patent Support
                    </option>
                    <option value="International Collaboration">International Collaboration</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Funding Agency / Implementing Institution
                  </label>
                  <input
                    type="text"
                    value={fundingAgency}
                    onChange={(e) => setFundingAgency(e.target.value)}
                    placeholder="e.g. BIRAC / StartupTN / DST / TDB"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Funding Level</label>
                  <select
                    value={fundingLevel}
                    onChange={(e) => setFundingLevel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="State Government">State Government</option>
                    <option value="Central Government">Central Government</option>
                    <option value="Bilateral / Multilateral">Bilateral / Multilateral</option>
                    <option value="Private Foundation / CSR">Private Foundation / CSR</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Official Scheme Reference / Guideline
                  </label>
                  <input
                    type="text"
                    value={schemeReference}
                    onChange={(e) => setSchemeReference(e.target.value)}
                    placeholder="Call for proposals reference or URL"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Grant Opportunity Status
                  </label>
                  <select
                    value={opportunityStatus}
                    onChange={(e) => setOpportunityStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Opportunity identified">Opportunity identified</option>
                    <option value="Proposal in Drafting">Proposal in Drafting</option>
                    <option value="Internal Review Completed">Internal Review Completed</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Shortlisted / Interview Scheduled">
                      Shortlisted / Interview Scheduled
                    </option>
                    <option value="Awarded">Awarded</option>
                    <option value="Contract Signed">Contract Signed</option>
                    <option value="Active / In Progress">Active / In Progress</option>
                    <option value="Completed & Closed">Completed & Closed</option>
                    <option value="Unsuccessful">Unsuccessful</option>
                  </select>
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
                    Opportunity Open Date
                  </label>
                  <input
                    type="date"
                    value={openDate}
                    onChange={(e) => setOpenDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Deadline
                  </label>
                  <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Planned / Actual Submission Date
                  </label>
                  <input
                    type="date"
                    value={submissionDate}
                    onChange={(e) => setSubmissionDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Project Duration</label>
                  <input
                    type="text"
                    value={projectDuration}
                    onChange={(e) => setProjectDuration(e.target.value)}
                    placeholder="e.g. 18 Months"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Grant Reference Number
                  </label>
                  <input
                    type="text"
                    value={applicationRefNo}
                    onChange={(e) => setApplicationRefNo(e.target.value)}
                    placeholder="e.g. GR-2026-904"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Grant Budget & Funding Plan */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Grant Budget & Funding Plan
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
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
                  <label className="text-xs font-semibold text-foreground">Grant Requested (₹)</label>
                  <input
                    type="text"
                    value={grantRequested}
                    onChange={(e) => setGrantRequested(e.target.value)}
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
                    value={matchingContribution}
                    onChange={(e) => setMatchingContribution(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Detailed Budget by Work Package
                  </label>
                  <textarea
                    rows={2}
                    value={budgetByWorkPackage}
                    onChange={(e) => setBudgetByWorkPackage(e.target.value)}
                    placeholder="WP1: High-frequency coil prototyping (₹ 12L), WP2: Power electronics test bench (₹ 18L)..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Milestones & Deliverables
                  </label>
                  <textarea
                    rows={2}
                    value={milestonesDeliverables}
                    onChange={(e) => setMilestonesDeliverables(e.target.value)}
                    placeholder="M1: Simulation validation; M2: Prototype assembly; M3: Thermal and efficiency testing..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Funder Conditions / Cost Restrictions
                  </label>
                  <textarea
                    rows={2}
                    value={funderConditions}
                    onChange={(e) => setFunderConditions(e.target.value)}
                    placeholder="Permitted indirect costs, equipment asset ownership terms, publication rights..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Grant Award & Disbursement */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Grant Award & Disbursement
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Approved / Awarded Amount (₹)
                  </label>
                  <input
                    type="text"
                    value={awardedAmount}
                    onChange={(e) => setAwardedAmount(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Funds Received (₹)</label>
                  <input
                    type="text"
                    value={fundsReceived}
                    onChange={(e) => setFundsReceived(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Eligible Expenditure to Date (₹)
                  </label>
                  <input
                    type="text"
                    value={eligibleExpenditure}
                    onChange={(e) => setEligibleExpenditure(e.target.value)}
                    placeholder="₹ 0"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Unspent Balance (₹)
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={`₹ ${unspentBalance.toLocaleString()}`}
                    className="mt-1 w-full rounded-lg border border-input bg-muted px-3 py-2 text-xs font-mono font-semibold"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Next Progress / Utilisation Report Date
                  </label>
                  <input
                    type="date"
                    value={nextReportDate}
                    onChange={(e) => setNextReportDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="text-xs font-semibold text-foreground">
                    Grant Utilisation & Evidence
                  </label>
                  <textarea
                    rows={2}
                    value={utilisationEvidence}
                    onChange={(e) => setUtilisationEvidence(e.target.value)}
                    placeholder="Audit certificates, dedicated escrow statement, milestone sign-offs..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 5: Grant Application Documents */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    5
                  </span>
                  Grant Application Documents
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

            {/* Section 6: Governance & Grant Compliance */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Governance & Grant Compliance
                </h3>
                <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                  Compliance readiness: {govCheckedCount} / {GOVERNANCE_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {GOVERNANCE_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      govChecked[idx]
                        ? "border-indigo-500/40 bg-indigo-50/50 dark:bg-indigo-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!govChecked[idx]}
                      onChange={() => toggleGov(idx)}
                      className="mt-0.5 rounded border-border text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Grant Owner / Follow-up Notes
                  </label>
                  <textarea
                    rows={2}
                    value={ownerNotes}
                    onChange={(e) => setOwnerNotes(e.target.value)}
                    placeholder="Owner follow-up notes..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Next Action / Remarks
                  </label>
                  <textarea
                    rows={2}
                    value={nextActionRemarks}
                    onChange={(e) => setNextActionRemarks(e.target.value)}
                    placeholder="Next action items..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Grant Programme Contact
                  </label>
                  <input
                    type="text"
                    value={programmeContact}
                    onChange={(e) => setProgrammeContact(e.target.value)}
                    placeholder="Funder contact person / email / phone"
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
                    placeholder="Log grant activity or evaluation review..."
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
                  Grant Register Summary
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Applicant:</span>
                  <div className="font-semibold text-foreground">{applicantLegalName}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Grant programme:</span>
                  <div className="font-semibold text-foreground">{grantName || "Not entered"}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Funding agency:</span>
                  <div className="font-semibold text-foreground">
                    {fundingAgency || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Grant type / level:</span>
                  <div className="font-semibold text-foreground">
                    {grantCategory} / {fundingLevel}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {projectTitle}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Eligibility / status:</span>
                  <div className="font-semibold text-foreground">
                    {eligibilityAssessment} / {opportunityStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project cost:</span>
                  <div className="font-semibold text-foreground">
                    {totalProjectCost ? `₹ ${totalProjectCost}` : "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Requested / awarded:</span>
                  <div className="font-semibold text-foreground">
                    {grantRequested ? `₹ ${grantRequested}` : "—"} /{" "}
                    {awardedAmount ? `₹ ${awardedAmount}` : "—"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Received / unspent (entered):</span>
                  <div className="font-semibold text-foreground">
                    {fundsReceived ? `₹ ${fundsReceived}` : "—"} / ₹{" "}
                    {unspentBalance.toLocaleString()}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Deadline / follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {deadline || "Not entered"} / {nextReportDate || "Not scheduled"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application reference:</span>
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {applicationRefNo || "Not assigned"}
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Readiness:</span>
                  <div className="font-bold text-foreground">
                    {docCheckedCount}/16 documents · {govCheckedCount}/10 controls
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
                  Copy Grant JSON
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handlePreview}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold text-foreground hover:bg-accent"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview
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
                  <strong>Prototype disclaimer:</strong> data stays in this interactive form session
                  unless you copy it. No grant application is submitted, no award is confirmed, and no
                  permanent ERP record is created by these controls.
                </p>
              </div>

              {/* Recommended grant opportunity pipeline */}
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 dark:border-indigo-900/30 dark:bg-indigo-950/20 p-3 text-[11px] space-y-1.5">
                <div className="font-bold text-foreground">
                  Recommended grant opportunity pipeline:
                </div>
                <div className="text-muted-foreground text-[10px]">
                  For Magnertia, prioritise grants that support:
                </div>
                <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                  <li>
                    <strong>Technology R&D:</strong> wireless power transfer coils, power
                    electronics, robotic alignment and control systems.
                  </li>
                  <li>
                    <strong>Prototype validation:</strong> safety testing, EMI/EMC, efficiency
                    measurement, environmental testing and certification.
                  </li>
                  <li>
                    <strong>Pilot deployments:</strong> demonstration installations, field trials
                    and customer validation.
                  </li>
                  <li>
                    <strong>Commercialisation:</strong> manufacturing readiness, tooling, quality
                    systems, IP protection and market pilots.
                  </li>
                </ul>
                <p className="text-[10px] text-muted-foreground pt-1">
                  Maintain separate records for grants, subsidies, loans, equity investments, and
                  reimbursements because their permitted use, accounting treatment, repayment
                  obligations, and reporting requirements can differ.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next form:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Grant Milestone & Utilisation Certificate Form</span>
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
