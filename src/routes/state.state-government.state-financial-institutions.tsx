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
  Landmark,
  Percent,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/state-financial-institutions")({
  head: () => ({
    meta: [
      { title: "State Financial Institutions Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a structured register of state financial corporations, industrial investment corporations, funding products, term loans, and credit appraisals.",
      },
    ],
  }),
  component: StateFinancialInstitutionsPage,
});

const FUNDING_PRODUCTS_OPTIONS = [
  "Term Loan",
  "Working Capital",
  "Machinery / Equipment Finance",
  "Project Finance",
  "MSME Finance",
  "Startup Finance",
  "Seed / Innovation Support",
  "Interest Subsidy",
  "Capital Subsidy",
  "Credit Guarantee-linked Finance",
  "Women / Special Category Entrepreneur Finance",
  "Technology Upgradation Finance",
  "Infrastructure Finance",
  "Export Finance",
  "Other",
];

const FINANCIAL_DOCUMENTS = [
  "Certificate of Incorporation and company statutory records",
  "PAN, Udyam / MSME and applicable startup registration",
  "Promoter KYC and ownership / shareholding details",
  "Detailed Project Report (DPR) and project cost estimate",
  "Audited financial statements and income tax returns, where applicable",
  "Projected P&L, balance sheet and cash flow statements",
  "Promoter contribution and funding proof",
  "Machinery quotations / vendor pro forma invoices",
  "Bank statements and existing loan / liability details",
  "Collateral, property or security documents, if required",
  "Institution application form and scheme-specific declarations",
];

const INTERNAL_FINANCIAL_REVIEW = [
  "Institution and current financing product verified from official sources",
  "Company eligibility and business stage reviewed",
  "Funding purpose matches permitted use of proceeds",
  "Project cost and promoter contribution reconciled",
  "Repayment capacity and cash flow reviewed",
  "Interest, fees, tenure and security conditions confirmed in writing",
  "Scheme deadlines and application prerequisites verified",
  "Sanction letter and conditions reviewed, if applicable",
  "Disbursement and repayment responsibilities assigned",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in progress",
  "Eligibility assessment",
  "Initial enquiry sent",
  "Meeting scheduled",
  "Application in preparation",
  "Submitted",
  "Acknowledged",
  "Additional documents required",
  "Under credit appraisal",
  "Sanctioned",
  "Rejected / not eligible",
  "Disbursement in progress",
  "Repayment in progress",
  "Closed",
  "On hold",
];

function StateFinancialInstitutionsPage() {
  // 1. Institution Identification
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [officialInstitutionName, setOfficialInstitutionName] = useState("");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [institutionType, setInstitutionType] = useState("State Financial Corporation");
  const [parentDepartment, setParentDepartment] = useState("");
  const [jurisdiction, setJurisdiction] = useState("Statewide");
  const [institutionVerification, setInstitutionVerification] = useState("Pending Verification");
  const [mandateFunctions, setMandateFunctions] = useState("");

  // 2. Official Contact Directory
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [designation, setDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officeTelephone, setOfficeTelephone] = useState("");
  const [officeAddress, setOfficeAddress] = useState("");
  const [infoSource, setInfoSource] = useState("Official institution website");

  // 3. Funding Products & Services
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    "Term Loan",
    "Machinery / Equipment Finance",
    "Project Finance",
    "MSME Finance",
  ]);
  const [primaryFundingProduct, setPrimaryFundingProduct] = useState("Term Loan");
  const [fundingPurpose, setFundingPurpose] = useState("Manufacturing Equipment & Machinery");
  const [schemeName, setSchemeName] = useState("");
  const [eligibilityAssessment, setEligibilityAssessment] = useState("Not assessed");

  // 4. Project & Funding Requirements
  const [projectDescription, setProjectDescription] = useState(
    "Setup of automated manufacturing and testing line for high-power wireless EV charging pads and EVSE systems"
  );
  const [projectStage, setProjectStage] = useState("Product Launch / Manufacturing Scale-up");
  const [requestedFinance, setRequestedFinance] = useState("");
  const [promoterContribution, setPromoterContribution] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [indicativeInterest, setIndicativeInterest] = useState("");
  const [collateralRequirement, setCollateralRequirement] = useState("To be confirmed");
  const [creditNotes, setCreditNotes] = useState("");

  // 5. Application, Sanction & Disbursement Tracker
  const [applicationRef, setApplicationRef] = useState("");
  const [applicationDate, setApplicationDate] = useState("");
  const [deadlineDate, setDeadlineDate] = useState("");
  const [sanctionedAmount, setSanctionedAmount] = useState("");
  const [disbursementStatus, setDisbursementStatus] = useState("Select...");
  const [repaymentTracking, setRepaymentTracking] = useState("Select...");
  const [priority, setPriority] = useState("High");
  const [internalOwner, setInternalOwner] = useState("");
  const [workflowStatus, setWorkflowStatus] = useState("Identified");
  const [followupDate, setFollowupDate] = useState("");

  // Activity History
  const [activityHistory, setActivityHistory] = useState<
    { id: string; date: string; user: string; note: string }[]
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");
  const [showAddActivity, setShowAddActivity] = useState(false);

  // Checklists
  const [docChecklist, setDocChecklist] = useState<Record<number, boolean>>({});
  const [reviewChecklist, setReviewChecklist] = useState<Record<number, boolean>>({});

  const toggleProduct = (prod: string) => {
    setSelectedProducts((prev) =>
      prev.includes(prod) ? prev.filter((p) => p !== prod) : [...prev, prod]
    );
  };

  const toggleDoc = (idx: number) => {
    setDocChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleReview = (idx: number) => {
    setReviewChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const docCheckedCount = Object.values(docChecklist).filter(Boolean).length;
  const reviewCheckedCount = Object.values(reviewChecklist).filter(Boolean).length;

  const handleAddActivity = () => {
    if (!newActivityNote.trim()) {
      toast.error("Please enter activity notes");
      return;
    }
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      user: internalOwner || "ERP User",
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
    setOfficialInstitutionName("");
    setStateName("Tamil Nadu");
    setInstitutionType("State Financial Corporation");
    setParentDepartment("");
    setJurisdiction("Statewide");
    setInstitutionVerification("Pending Verification");
    setMandateFunctions("");
    setOfficialWebsite("");
    setContactPerson("");
    setDesignation("");
    setOfficialEmail("");
    setOfficeTelephone("");
    setOfficeAddress("");
    setInfoSource("Official institution website");
    setSelectedProducts(["Term Loan", "Machinery / Equipment Finance", "Project Finance", "MSME Finance"]);
    setPrimaryFundingProduct("Term Loan");
    setFundingPurpose("Manufacturing Equipment & Machinery");
    setSchemeName("");
    setEligibilityAssessment("Not assessed");
    setProjectDescription(
      "Setup of automated manufacturing and testing line for high-power wireless EV charging pads and EVSE systems"
    );
    setProjectStage("Product Launch / Manufacturing Scale-up");
    setRequestedFinance("");
    setPromoterContribution("");
    setLoanTenure("");
    setIndicativeInterest("");
    setCollateralRequirement("To be confirmed");
    setCreditNotes("");
    setApplicationRef("");
    setApplicationDate("");
    setDeadlineDate("");
    setSanctionedAmount("");
    setDisbursementStatus("Select...");
    setRepaymentTracking("Select...");
    setPriority("High");
    setInternalOwner("");
    setWorkflowStatus("Identified");
    setFollowupDate("");
    setActivityHistory([]);
    setDocChecklist({});
    setReviewChecklist({});
    toast.info("Form reset to default values");
  };

  const handleCopyJSON = () => {
    const data = {
      recordId: "TN-SFI-2026-0056",
      companyEntity,
      officialInstitutionName,
      stateName,
      institutionType,
      parentDepartment,
      jurisdiction,
      institutionVerification,
      mandateFunctions,
      officialWebsite,
      contactPerson,
      designation,
      officialEmail,
      officeTelephone,
      officeAddress,
      infoSource,
      selectedProducts,
      primaryFundingProduct,
      fundingPurpose,
      schemeName,
      eligibilityAssessment,
      projectDescription,
      projectStage,
      requestedFinance,
      promoterContribution,
      loanTenure,
      indicativeInterest,
      collateralRequirement,
      creditNotes,
      applicationRef,
      applicationDate,
      deadlineDate,
      sanctionedAmount,
      disbursementStatus,
      repaymentTracking,
      priority,
      internalOwner,
      workflowStatus,
      followupDate,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${FINANCIAL_DOCUMENTS.length}`,
      reviewProgress: `${reviewCheckedCount}/${INTERNAL_FINANCIAL_REVIEW.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Financial Institution record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(
      `Previewing Institution: ${officialInstitutionName || "Untitled Institution"} (${workflowStatus})`
    );
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="State Financial Institutions"
      description="State financial institutions · Term loans · Subsidised financing"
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
            <span className="font-semibold text-foreground">
              State Financial Institutions
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <Landmark className="h-3 w-3" />
              State Government
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Clock className="h-3 w-3" />
              {institutionVerification}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              <Tag className="h-3 w-3" />
              {workflowStatus}
            </span>
          </div>
        </div>

        {/* Header Title & Top Metrics */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Landmark className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Financial Institution Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Institution directory &middot; Funding opportunities &middot; Loan application lifecycle
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4 border-t border-border pt-3 md:border-t-0 md:pt-0">
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Funding Requirement
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {requestedFinance ? `₹ ${requestedFinance}` : "Not entered"}
                </div>
                <span className="text-[10px] text-muted-foreground">{primaryFundingProduct}</span>
              </div>
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Next Follow-up
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {followupDate || "Not scheduled"}
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {workflowStatus} &middot; {priority}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            Create one record per institution or funding programme. Record published terms separately from proposed funding requirements and internal estimates.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Institution Identification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Institution Identification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record institution name, state corporation type, parent department, and jurisdiction.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Company / Legal Entity <span className="text-destructive">*</span>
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
                    Official Institution Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu Industrial Investment Corporation Limited (TIIC)"
                    value={officialInstitutionName}
                    onChange={(e) => setOfficialInstitutionName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    State / Union Territory <span className="text-destructive">*</span>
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
                    Institution Type <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={institutionType}
                    onChange={(e) => setInstitutionType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="State Financial Corporation">State Financial Corporation</option>
                    <option value="State Industrial Investment Corporation">
                      State Industrial Investment Corporation
                    </option>
                    <option value="State Infrastructure Finance Corporation">
                      State Infrastructure Finance Corporation
                    </option>
                    <option value="State Microfinance / Women Development Corp">
                      State Microfinance / Women Development Corp
                    </option>
                    <option value="State Venture Fund / Seed Fund">
                      State Venture Fund / Seed Fund
                    </option>
                    <option value="Cooperative Apex Bank">Cooperative Apex Bank</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Parent Department / Ownership
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Industries Department / Government of Tamil Nadu"
                    value={parentDepartment}
                    onChange={(e) => setParentDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Jurisdiction
                  </label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Statewide">Statewide</option>
                    <option value="Regional">Regional</option>
                    <option value="District-specific">District-specific</option>
                    <option value="Special Focus Zone">Special Focus Zone</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Institution Verification
                  </label>
                  <select
                    value={institutionVerification}
                    onChange={(e) => setInstitutionVerification(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Verified">Verified</option>
                    <option value="Obsolete">Obsolete</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Mandate & Functions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe financing mandate, SME lending limits, concessionary interest rates, and priority sector programs..."
                    value={mandateFunctions}
                    onChange={(e) => setMandateFunctions(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 2. Official Contact Directory */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Official Contact Directory
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record official website, branch officers, credit managers, and verified channels.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Website
                  </label>
                  <div className="relative mt-1">
                    <Globe className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="url"
                      placeholder="https://tiic.org"
                      value={officialWebsite}
                      onChange={(e) => setOfficialWebsite(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Contact Person
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Branch Manager / Credit Officer"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Designation
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Branch Manager (SME & Project Finance)"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Email
                  </label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="ho@tiic.org / salem_bm@tiic.org"
                      value={officialEmail}
                      onChange={(e) => setOfficialEmail(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Office Telephone
                  </label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="+91 44 2430 6100"
                      value={officeTelephone}
                      onChange={(e) => setOfficeTelephone(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Information Source
                  </label>
                  <select
                    value={infoSource}
                    onChange={(e) => setInfoSource(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Official institution website">Official institution website</option>
                    <option value="Government Directory">Government Directory</option>
                    <option value="Loan Scheme Brochure">Loan Scheme Brochure</option>
                    <option value="Direct Branch Interaction">Direct Branch Interaction</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Office Address
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter branch or zonal office address with pincode..."
                    value={officeAddress}
                    onChange={(e) => setOfficeAddress(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 3. Funding Products & Services */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Funding Products & Services
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select products that the institution is officially confirmed to offer, or mark them for further enquiry.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {FUNDING_PRODUCTS_OPTIONS.map((prod) => {
                  const isChecked = selectedProducts.includes(prod);
                  return (
                    <label
                      key={prod}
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
                        onChange={() => toggleProduct(prod)}
                        className="rounded border-input text-primary focus:ring-primary"
                      />
                      <span>{prod}</span>
                    </label>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Primary Funding Product
                  </label>
                  <select
                    value={primaryFundingProduct}
                    onChange={(e) => setPrimaryFundingProduct(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Term Loan">Term Loan</option>
                    <option value="Working Capital">Working Capital</option>
                    <option value="Machinery / Equipment Finance">Machinery / Equipment Finance</option>
                    <option value="Project Finance">Project Finance</option>
                    <option value="MSME Finance">MSME Finance</option>
                    <option value="Startup Finance">Startup Finance</option>
                    <option value="Credit Guarantee-linked Finance">
                      Credit Guarantee-linked Finance
                    </option>
                    <option value="Technology Upgradation Finance">
                      Technology Upgradation Finance
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Funding Purpose
                  </label>
                  <select
                    value={fundingPurpose}
                    onChange={(e) => setFundingPurpose(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Manufacturing Equipment & Machinery">
                      Manufacturing Equipment & Machinery
                    </option>
                    <option value="Factory Land & Building Construction">
                      Factory Land & Building Construction
                    </option>
                    <option value="Working Capital for Inventory">
                      Working Capital for Inventory
                    </option>
                    <option value="R&D Lab & Testing Facility">R&D Lab & Testing Facility</option>
                    <option value="Electric Vehicle Fleet / Network Assets">
                      Electric Vehicle Fleet / Network Assets
                    </option>
                    <option value="Prototype & Tooling Scale-up">Prototype & Tooling Scale-up</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Scheme / Product Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TIIC General Term Loan Scheme / Equipment Finance Scheme"
                    value={schemeName}
                    onChange={(e) => setSchemeName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Eligibility Assessment
                  </label>
                  <select
                    value={eligibilityAssessment}
                    onChange={(e) => setEligibilityAssessment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Not assessed">Not assessed</option>
                    <option value="Potentially relevant — criteria to verify">
                      Potentially relevant — criteria to verify
                    </option>
                    <option value="Documents under review">Documents under review</option>
                    <option value="Eligibility confirmed by institution">
                      Eligibility confirmed by institution
                    </option>
                    <option value="Not eligible">Not eligible</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 4. Project & Funding Requirements */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Project & Funding Requirements
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Specify requested financial facilities, promoter equity share, tenure, and security parameters.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project Description <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Setup of automated manufacturing and testing line for high-power wireless EV charging pads and EVSE systems..."
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Business / Project Stage
                  </label>
                  <select
                    value={projectStage}
                    onChange={(e) => setProjectStage(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Prototype Validation Stage">Prototype Validation Stage</option>
                    <option value="Early Commercialisation">Early Commercialisation</option>
                    <option value="Product Launch / Manufacturing Scale-up">
                      Product Launch / Manufacturing Scale-up
                    </option>
                    <option value="Established Growth / Expansion">Established Growth / Expansion</option>
                    <option value="Diversification">Diversification</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Collateral / Security Requirement
                  </label>
                  <select
                    value={collateralRequirement}
                    onChange={(e) => setCollateralRequirement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="To be confirmed">To be confirmed</option>
                    <option value="Hypothecation of Plant & Machinery + Mortgage of Factory Land">
                      Hypothecation of Plant & Machinery + Mortgage of Factory Land
                    </option>
                    <option value="CGTMSE / Credit Guarantee Scheme (Collateral-free)">
                      CGTMSE / Credit Guarantee Scheme (Collateral-free)
                    </option>
                    <option value="Personal Guarantee of Promoters">Personal Guarantee of Promoters</option>
                    <option value="Third-Party Guarantee / Liquid Security">
                      Third-Party Guarantee / Liquid Security
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Requested Finance (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 5,00,00,000"
                      value={requestedFinance}
                      onChange={(e) => setRequestedFinance(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Promoter Contribution (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 2,00,00,000"
                      value={promoterContribution}
                      onChange={(e) => setPromoterContribution(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Loan Tenure
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 7 Years (including 1 year moratorium)"
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Indicative Interest Rate
                  </label>
                  <div className="relative mt-1">
                    <Percent className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 9.5% p.a. (subject to subsidy link)"
                      value={indicativeInterest}
                      onChange={(e) => setIndicativeInterest(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Financial / Credit Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Notes on debt service coverage ratio (DSCR), capital subsidies, interest subvention, or co-financing..."
                    value={creditNotes}
                    onChange={(e) => setCreditNotes(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Credit Advisory:</strong> Interest rates, collateral, tenure, moratorium, processing fees, and repayment terms are lender-specific. Enter actual terms only after receiving a current official quotation or written communication.
                </p>
              </div>
            </div>

            {/* 5. Application, Sanction & Disbursement Tracker */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    5
                  </span>
                  Application, Sanction & Disbursement Tracker
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track proposal lifecycle from initial credit appraisal through sanction, disbursement, and repayment.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Enquiry Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TIIC/SLM/2026/TL-042"
                    value={applicationRef}
                    onChange={(e) => setApplicationRef(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={applicationDate}
                      onChange={(e) => setApplicationDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Target / Scheme Deadline
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={deadlineDate}
                      onChange={(e) => setDeadlineDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Sanctioned Amount (₹)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ₹ 4,50,00,000"
                    value={sanctionedAmount}
                    onChange={(e) => setSanctionedAmount(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Disbursement Status
                  </label>
                  <select
                    value={disbursementStatus}
                    onChange={(e) => setDisbursementStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Select...">Select...</option>
                    <option value="Not Disbursed">Not Disbursed</option>
                    <option value="1st Tranche Released">1st Tranche Released</option>
                    <option value="Multiple Tranches Released">Multiple Tranches Released</option>
                    <option value="Fully Disbursed">Fully Disbursed</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Repayment Tracking
                  </label>
                  <select
                    value={repaymentTracking}
                    onChange={(e) => setRepaymentTracking(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Select...">Select...</option>
                    <option value="Moratorium Period Active">Moratorium Period Active</option>
                    <option value="Regular Repayment on Schedule">Regular Repayment on Schedule</option>
                    <option value="Advance Repayment">Advance Repayment</option>
                    <option value="Restructured / Rescheduled">Restructured / Rescheduled</option>
                    <option value="Closed / NOC Obtained">Closed / NOC Obtained</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Owner <span className="text-destructive">*</span>
                  </label>
                  <div className="relative mt-1">
                    <UserCheck className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Name or ERP User ID"
                      value={internalOwner}
                      onChange={(e) => setInternalOwner(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Workflow Status
                  </label>
                  <select
                    value={workflowStatus}
                    onChange={(e) => setWorkflowStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {WORKFLOW_STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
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
                      placeholder="Enter credit discussion notes, valuer inspection comments, or loan documentation follow-up..."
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

            {/* 6. Financial Documents Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      6
                    </span>
                    Financial Documents Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Prepare and confirm documentation required for loan appraisal and credit sanction.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>Document readiness: {docCheckedCount} / {FINANCIAL_DOCUMENTS.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FINANCIAL_DOCUMENTS.map((doc, idx) => {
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

            {/* 7. Internal Financial Review */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      7
                    </span>
                    Internal Financial Review
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Reconcile project debt coverage, covenants, promoter stake, and compliance prerequisites.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Review completion: {reviewCheckedCount} / {INTERNAL_FINANCIAL_REVIEW.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {INTERNAL_FINANCIAL_REVIEW.map((rev, idx) => {
                  const isChecked = !!reviewChecklist[idx];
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
                        onChange={() => toggleReview(idx)}
                        className="mt-0.5 rounded border-input text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>{rev}</span>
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
                  Real-time synchronization of state financial institution record.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Institution:</span>
                  <div className="font-semibold text-foreground">
                    {officialInstitutionName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">State / Type:</span>
                  <div className="font-semibold text-foreground">
                    {stateName} / {institutionType}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Parent Department:</span>
                  <div className="font-semibold text-foreground">
                    {parentDepartment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-amber-600 dark:text-amber-400">
                    {institutionVerification}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Funding Product / Purpose:</span>
                  <div className="font-semibold text-foreground">
                    {primaryFundingProduct} / {fundingPurpose}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project Stage:</span>
                  <div className="font-semibold text-foreground">{projectStage}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Requested Finance:</span>
                  <div className="font-semibold text-foreground">
                    {requestedFinance ? `₹ ${requestedFinance}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Promoter Contribution:</span>
                  <div className="font-semibold text-foreground">
                    {promoterContribution ? `₹ ${promoterContribution}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Tenure / Interest:</span>
                  <div className="font-semibold text-foreground">
                    {loanTenure || "Not entered"} / {indicativeInterest || "Not confirmed"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Collateral:</span>
                  <div className="font-semibold text-foreground">{collateralRequirement}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Scheme / Eligibility:</span>
                  <div className="font-semibold text-foreground">
                    {schemeName || "Not entered"} / {eligibilityAssessment}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {applicationRef || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sanctioned Amount:</span>
                  <div className="font-semibold text-foreground">
                    {sanctionedAmount || "Not sanctioned / not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Disbursement / Repayment:</span>
                  <div className="font-semibold text-foreground">
                    {disbursementStatus} / {repaymentTracking}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status / Priority:</span>
                  <div className="font-semibold text-foreground">
                    {workflowStatus} / {priority}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Deadline / Follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {deadlineDate || "Not entered"} / {followupDate || "Not scheduled"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Internal Owner:</span>
                  <div className="font-semibold text-foreground">
                    {internalOwner || "Not assigned"}
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Readiness:</span>
                  <div className="font-bold text-foreground">
                    Documents {docCheckedCount}/{FINANCIAL_DOCUMENTS.length} &middot; Review {reviewCheckedCount}/{INTERNAL_FINANCIAL_REVIEW.length}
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
                  <strong>Prototype disclaimer:</strong> this form does not verify institution details,
                  determine creditworthiness, guarantee loan approval, submit applications, or store
                  records in a persistent ERP database. Financial data and supporting documents should
                  be handled with appropriate access controls. Confirm all lending terms and scheme
                  conditions directly with the institution.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>State Subsidy & Incentive Schemes</span>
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
