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
  TrendingUp,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/investment-promotion-agencies")({
  head: () => ({
    meta: [
      { title: "Investment Promotion Agency Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage government-backed investment promotion bodies, investor facilitation offices, investment summits, project proposals, and incentive opportunities.",
      },
    ],
  }),
  component: InvestmentPromotionAgenciesPage,
});

const SERVICES_OPTIONS = [
  "Investment Facilitation",
  "Industrial Land / Infrastructure",
  "Manufacturing Incentives",
  "Capital Subsidy / Grants",
  "Single-Window Clearances",
  "Startup / MSME Support",
  "R&D / Technology Commercialisation",
  "EV / Clean Mobility Programmes",
  "Investor Summits / B2B Meetings",
  "Export Promotion",
  "Power / Utility Coordination",
  "Joint Venture / Strategic Partnership",
  "Other",
];

const SUPPORTING_DOCUMENTS = [
  "Company incorporation certificate and statutory registrations",
  "Company profile and promoter details",
  "Product portfolio / technical presentation",
  "Detailed Project Report (DPR) / business plan",
  "Investment and funding plan / financial projections",
  "Land, utilities and infrastructure requirements",
  "Scheme guidelines and eligibility evidence",
  "Application / meeting / event acknowledgement",
  "Official written approval / sanction / commitment, if issued",
];

const INTERNAL_REVIEW_CONTROLS = [
  "Agency identity, mandate and contact verified",
  "Investment programme and current policy source recorded",
  "Company and project eligibility checked against official criteria",
  "Investment estimate and job projections internally reviewed",
  "Land and infrastructure requirements documented",
  "Application dates and mandatory deadlines verified",
  "Proposal and supporting documents reviewed",
  "Approval status supported by official written evidence",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in progress",
  "Investor enquiry preparation",
  "Meeting requested",
  "Meeting scheduled",
  "Proposal in preparation",
  "Submitted",
  "Acknowledged",
  "Clarification required",
  "Eligibility assessment",
  "Under evaluation",
  "Incentive / support approved",
  "Implementation in progress",
  "On hold",
  "Closed",
];

function InvestmentPromotionAgenciesPage() {
  // 1. Company & Agency Identification
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [officialAgencyName, setOfficialAgencyName] = useState("");
  const [country, setCountry] = useState("India");
  const [stateRegion, setStateRegion] = useState("Tamil Nadu");
  const [govLevel, setGovLevel] = useState("State");
  const [agencyType, setAgencyType] = useState("Investment Promotion Agency");
  const [parentDepartment, setParentDepartment] = useState("");
  const [mandateServices, setMandateServices] = useState("");

  // 2. Official Contact Directory & Source Verification
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [designation, setDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officialTelephone, setOfficialTelephone] = useState("");
  const [officeAddress, setOfficeAddress] = useState("");
  const [sourceType, setSourceType] = useState("Official government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Investment Opportunity & Project Profile
  const [targetSector, setTargetSector] = useState("EV Charging Equipment & Clean Mobility");
  const [engagementObjective, setEngagementObjective] = useState(
    "Manufacturing Investment Facilitation"
  );
  const [projectProposal, setProjectProposal] = useState(
    "Autonomous robotic wireless EV charging systems and EVSE manufacturing"
  );
  const [preferredLocation, setPreferredLocation] = useState("Namakkal / Coimbatore, Tamil Nadu");
  const [proposedInvestment, setProposedInvestment] = useState("");
  const [estimatedEmployment, setEstimatedEmployment] = useState("");
  const [landRequirement, setLandRequirement] = useState("To be assessed");

  // 4. Facilitation Services & Incentive Opportunities
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Investment Facilitation",
    "Industrial Land / Infrastructure",
    "Manufacturing Incentives",
  ]);
  const [policyScheme, setPolicyScheme] = useState("");
  const [eligibilityAssessment, setEligibilityAssessment] = useState("Not assessed");
  const [eligibilityNotes, setEligibilityNotes] = useState("");

  // 5. Application & Engagement Tracking
  const [applicationRef, setApplicationRef] = useState("");
  const [initialContactDate, setInitialContactDate] = useState("");
  const [deadlineDate, setDeadlineDate] = useState("");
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

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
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
    setOfficialAgencyName("");
    setCountry("India");
    setStateRegion("Tamil Nadu");
    setGovLevel("State");
    setAgencyType("Investment Promotion Agency");
    setParentDepartment("");
    setMandateServices("");
    setOfficialWebsite("");
    setContactPerson("");
    setDesignation("");
    setOfficialEmail("");
    setOfficialTelephone("");
    setOfficeAddress("");
    setSourceType("Official government website");
    setVerificationStatus("Pending Verification");
    setTargetSector("EV Charging Equipment & Clean Mobility");
    setEngagementObjective("Manufacturing Investment Facilitation");
    setProjectProposal("Autonomous robotic wireless EV charging systems and EVSE manufacturing");
    setPreferredLocation("Namakkal / Coimbatore, Tamil Nadu");
    setProposedInvestment("");
    setEstimatedEmployment("");
    setLandRequirement("To be assessed");
    setSelectedServices([
      "Investment Facilitation",
      "Industrial Land / Infrastructure",
      "Manufacturing Incentives",
    ]);
    setPolicyScheme("");
    setEligibilityAssessment("Not assessed");
    setEligibilityNotes("");
    setApplicationRef("");
    setInitialContactDate("");
    setDeadlineDate("");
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
      recordId: "IPA-2026-INV-0081",
      companyEntity,
      officialAgencyName,
      country,
      stateRegion,
      govLevel,
      agencyType,
      parentDepartment,
      mandateServices,
      officialWebsite,
      contactPerson,
      designation,
      officialEmail,
      officialTelephone,
      officeAddress,
      sourceType,
      verificationStatus,
      targetSector,
      engagementObjective,
      projectProposal,
      preferredLocation,
      proposedInvestment,
      estimatedEmployment,
      landRequirement,
      selectedServices,
      policyScheme,
      eligibilityAssessment,
      eligibilityNotes,
      applicationRef,
      initialContactDate,
      deadlineDate,
      priority,
      internalOwner,
      workflowStatus,
      followupDate,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      reviewControlsProgress: `${reviewCheckedCount}/${INTERNAL_REVIEW_CONTROLS.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Investment Promotion record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(`Previewing Agency: ${officialAgencyName || "Untitled Agency"} (${workflowStatus})`);
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Investment Promotion Agencies"
      description="Investment promotion agencies · Single window clearances · Incentive coordination"
      tabs={<StateGovernmentTabBar />}
    >
      

      <div className="flex-1 space-y-4 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span>Government Affairs</span>
            <span>&rarr;</span>
            <span>Investment Promotion</span>
            <span>&rarr;</span>
            <span className="font-semibold text-foreground">
              Investment Promotion Agencies
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <TrendingUp className="h-3 w-3" />
              Government Affairs
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Clock className="h-3 w-3" />
              {verificationStatus}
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
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Investment Promotion Agency Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Investor relations &middot; Investment proposals &middot; Government facilitation
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4 border-t border-border pt-3 md:border-t-0 md:pt-0">
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Project Location
                </span>
                <div className="text-xs font-semibold text-foreground">{preferredLocation}</div>
                <span className="text-[10px] text-muted-foreground">Namakkal / Coimbatore</span>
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
            Maintain one record per agency. Separate official agency information from internal assumptions, proposed investment commitments, and unconfirmed incentive opportunities.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Company & Agency Identification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Company & Agency Identification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record company entity, official agency name, jurisdiction level, and supervising ministry.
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
                    Official Agency Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Guidance Tamil Nadu / Invest India / FaMe TN"
                    value={officialAgencyName}
                    onChange={(e) => setOfficialAgencyName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Country <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    State / Region
                  </label>
                  <input
                    type="text"
                    value={stateRegion}
                    onChange={(e) => setStateRegion(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Government Level
                  </label>
                  <select
                    value={govLevel}
                    onChange={(e) => setGovLevel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="State">State</option>
                    <option value="Central / National">Central / National</option>
                    <option value="International / Bilateral">International / Bilateral</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Agency Type
                  </label>
                  <select
                    value={agencyType}
                    onChange={(e) => setAgencyType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Investment Promotion Agency">Investment Promotion Agency</option>
                    <option value="Single Window Investment Agency">Single Window Investment Agency</option>
                    <option value="Sector Promotion Council">Sector Promotion Council</option>
                    <option value="Export & Investment Board">Export & Investment Board</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Parent Department / Supervising Authority
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Industries, Investment Promotion & Commerce Department"
                    value={parentDepartment}
                    onChange={(e) => setParentDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Mandate & Investor Services
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe investor facilitation mandate, single-window services, investment MoU facilitation, and state incentive guidance..."
                    value={mandateServices}
                    onChange={(e) => setMandateServices(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 2. Official Contact Directory & Source Verification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Official Contact Directory & Source Verification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record official contact persons, investment desk coordinates, and verified authoritative sources.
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
                      placeholder="https://guidance.tn.gov.in"
                      value={officialWebsite}
                      onChange={(e) => setOfficialWebsite(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Contact Person
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Sector Head / Investment Facilitator"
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
                    placeholder="e.g. Vice President / Sector Specialist (EV & Electronics)"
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
                      placeholder="contact@guidancetn.com / evdesk@guidance.tn.gov.in"
                      value={officialEmail}
                      onChange={(e) => setOfficialEmail(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Telephone
                  </label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="+91 44 2855 3118"
                      value={officialTelephone}
                      onChange={(e) => setOfficialTelephone(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Source Type
                  </label>
                  <select
                    value={sourceType}
                    onChange={(e) => setSourceType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Official government website">Official government website</option>
                    <option value="Investment Summit Brochure">Investment Summit Brochure</option>
                    <option value="Gazette / Policy Notification">Gazette / Policy Notification</option>
                    <option value="Direct Investor Desk Meeting">Direct Investor Desk Meeting</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Verification Status
                  </label>
                  <select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Verified">Verified</option>
                    <option value="Obsolete">Obsolete</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Office Address
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter full address of investment promotion agency headquarters or facilitation bureau..."
                    value={officeAddress}
                    onChange={(e) => setOfficeAddress(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 3. Investment Opportunity & Project Profile */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Investment Opportunity & Project Profile
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Tailored to Magnertia's autonomous wireless EV charging technology and EVSE manufacturing plans.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Target Sector <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={targetSector}
                    onChange={(e) => setTargetSector(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Engagement Objective <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={engagementObjective}
                    onChange={(e) => setEngagementObjective(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Manufacturing Investment Facilitation">
                      Manufacturing Investment Facilitation
                    </option>
                    <option value="Structured Incentive Package">Structured Incentive Package</option>
                    <option value="Industrial Land Allotment">Industrial Land Allotment</option>
                    <option value="Investor Summit Representation">Investor Summit Representation</option>
                    <option value="R&D Subsidy & Grant Support">R&D Subsidy & Grant Support</option>
                    <option value="Single-Window Approvals">Single-Window Approvals</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Preferred Location
                  </label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      value={preferredLocation}
                      onChange={(e) => setPreferredLocation(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Land / Facility Requirement
                  </label>
                  <select
                    value={landRequirement}
                    onChange={(e) => setLandRequirement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Ready-built Factory (10,000–25,000 sq ft)">
                      Ready-built Factory (10,000–25,000 sq ft)
                    </option>
                    <option value="Industrial Land Allotment (3–5 Acres)">
                      Industrial Land Allotment (3–5 Acres)
                    </option>
                    <option value="Industrial Land Allotment (5–10 Acres)">
                      Industrial Land Allotment (5–10 Acres)
                    </option>
                    <option value="Land in EV / Electronics Cluster">
                      Land in EV / Electronics Cluster
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Investment Amount
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. ₹ 25,00,00,000"
                      value={proposedInvestment}
                      onChange={(e) => setProposedInvestment(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Employment
                  </label>
                  <div className="relative mt-1">
                    <Users className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 150 Direct Engineers & Technicians"
                      value={estimatedEmployment}
                      onChange={(e) => setEstimatedEmployment(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project / Investment Proposal <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter project summary, robotic charging equipment specifications, R&D testing scope, and capex phasing..."
                    value={projectProposal}
                    onChange={(e) => setProjectProposal(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 4. Facilitation Services & Incentive Opportunities */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Facilitation Services & Incentive Opportunities
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select services to discuss with the agency. Selection does not establish eligibility or entitlement.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SERVICES_OPTIONS.map((srv) => {
                  const isChecked = selectedServices.includes(srv);
                  return (
                    <label
                      key={srv}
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
                        onChange={() => toggleService(srv)}
                        className="rounded border-input text-primary focus:ring-primary"
                      />
                      <span>{srv}</span>
                    </label>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Policy / Scheme / Investment Programme
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu EV Special Incentive Package 2023"
                    value={policyScheme}
                    onChange={(e) => setPolicyScheme(e.target.value)}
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
                    <option value="Confirmed eligible by official authority">
                      Confirmed eligible by official authority
                    </option>
                    <option value="Not eligible">Not eligible</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Eligibility Notes / Conditions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Record turnover thresholds, capital investment milestones, solar power duty waivers, or stamp duty concessions..."
                    value={eligibilityNotes}
                    onChange={(e) => setEligibilityNotes(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 5. Application & Engagement Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    5
                  </span>
                  Application & Engagement Tracking
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track investor summit discussions, proposals, internal ownership, and follow-up milestones.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Enquiry / Event Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. GUIDANCE/INV/2026/EV-102"
                    value={applicationRef}
                    onChange={(e) => setApplicationRef(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Initial Contact / Submission Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={initialContactDate}
                      onChange={(e) => setInitialContactDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Deadline / Target Date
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
                    Workflow Status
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
                      placeholder="Enter meeting notes, follow-up conversation, or next steps..."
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

            {/* 6. Supporting Documents Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      6
                    </span>
                    Supporting Documents Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Mark documents ready in the secure corporate document store.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>Documents marked ready: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SUPPORTING_DOCUMENTS.map((doc, idx) => {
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

            {/* 7. Internal Review & Approval Controls */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      7
                    </span>
                    Internal Review & Approval Controls
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Confirm critical validations and management controls prior to government commitment.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Review completion: {reviewCheckedCount} / {INTERNAL_REVIEW_CONTROLS.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {INTERNAL_REVIEW_CONTROLS.map((ctrl, idx) => {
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
                      <span>{ctrl}</span>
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
                  Real-time synchronization of agency facilitation profile.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Agency:</span>
                  <div className="font-semibold text-foreground">
                    {officialAgencyName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Country / State:</span>
                  <div className="font-semibold text-foreground">
                    {country} / {stateRegion}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Level / Type:</span>
                  <div className="font-semibold text-foreground">
                    {govLevel} / {agencyType}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sector / Objective:</span>
                  <div className="font-semibold text-foreground">
                    {targetSector} / {engagementObjective}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project:</span>
                  <div className="font-semibold text-foreground line-clamp-2">
                    {projectProposal}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <div className="font-semibold text-foreground">{preferredLocation}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Investment / Employment:</span>
                  <div className="font-semibold text-foreground">
                    {proposedInvestment || "Not entered"} / {estimatedEmployment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Land / Facility:</span>
                  <div className="font-semibold text-foreground">{landRequirement}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Services:</span>
                  <div className="font-semibold text-foreground">
                    {selectedServices.length > 0
                      ? selectedServices.slice(0, 3).join(", ") +
                        (selectedServices.length > 3 ? ` +${selectedServices.length - 3} more` : "")
                      : "None selected"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Programme / Eligibility:</span>
                  <div className="font-semibold text-foreground">
                    {policyScheme || "Not entered"} / {eligibilityAssessment}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-amber-600 dark:text-amber-400">
                    {verificationStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status / Priority:</span>
                  <div className="font-semibold text-foreground">
                    {workflowStatus} / {priority}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {applicationRef || "Not assigned"}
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
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} &middot; Review {reviewCheckedCount}/{INTERNAL_REVIEW_CONTROLS.length}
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
                  <strong>Prototype limitation:</strong> actions operate within this chat form session.
                  Copy Record Data exports the current fields, but does not submit a government
                  application or save the record into a persistent ERP database. Verify agency details,
                  policy versions, incentives, and deadlines through official sources.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Investor Summit & Investment MoU Tracker</span>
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
