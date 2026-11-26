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
  Rocket,
  Lightbulb,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/state-startup-mission")({
  head: () => ({
    meta: [
      { title: "State Startup Mission Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage state startup missions and government-backed startup ecosystem organisations, incubation, seed funding, innovation grants, and pilot challenges.",
      },
    ],
  }),
  component: StateStartupMissionPage,
});

const SUPPORT_CATEGORIES = [
  "Startup Recognition / Registration Guidance",
  "Incubation",
  "Seed Funding",
  "Grant / Innovation Voucher",
  "Mentoring",
  "Investor Connect",
  "Technology / R&D Support",
  "Prototype / Product Validation",
  "Pilot / POC Opportunities",
  "Government Procurement Readiness",
  "Market Access / Export Support",
  "IPR / Patent Support",
  "Manufacturing / Scale-up Support",
  "Startup Challenges / Competitions",
  "Co-working / Lab Facilities",
  "Other",
];

const SUPPORTING_DOCUMENTS = [
  "Certificate of Incorporation and company details",
  "DPIIT Startup Recognition Certificate, if applicable",
  "Udyam / MSME certificate, if applicable",
  "Founder profile and team credentials",
  "Pitch deck and executive summary",
  "Detailed Project Report / business plan",
  "Product specification, prototype and validation evidence",
  "Project budget and funding utilisation plan",
  "Financial projections and promoter contribution proof",
  "Patent / IP documentation, if applicable",
  "Scheme-specific application, declarations and annexures",
];

const INTERNAL_VALIDATION = [
  "Mission identity and official contact verified",
  "Current programme notification and application window checked",
  "Startup recognition and state eligibility confirmed",
  "Product stage and technical claims supported by evidence",
  "Funding request aligned with eligible expenditure",
  "Matching contribution and co-funding conditions checked",
  "Pitch deck, DPR and financial projections reviewed",
  "Application deadlines and required declarations verified",
  "Written selection / sanction evidence filed, where applicable",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in progress",
  "Eligibility assessment",
  "Incubation enquiry",
  "Application in preparation",
  "Submitted",
  "Acknowledged",
  "Pitch / interview scheduled",
  "Clarification required",
  "Under evaluation",
  "Approved / selected",
  "Funding sanctioned",
  "Rejected / not eligible",
  "Milestone reporting",
  "Closed",
  "On hold",
];

function StateStartupMissionPage() {
  // 1. Startup Mission Identification
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [officialMissionName, setOfficialMissionName] = useState("");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [organisationType, setOrganisationType] = useState("State Startup Mission");
  const [adminDepartment, setAdminDepartment] = useState("");
  const [missionMandate, setMissionMandate] = useState("");

  // 2. Official Contact & Verification
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [designation, setDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officeTelephone, setOfficeTelephone] = useState("");
  const [infoSource, setInfoSource] = useState("Official government / mission website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Startup Profile & Recognition
  const [cinNumber, setCinNumber] = useState("");
  const [dpiitStatus, setDpiitStatus] = useState("Registered — details to verify");
  const [udyamRef, setUdyamRef] = useState("");
  const [businessStage, setBusinessStage] = useState("Product Launch Stage");
  const [sectorIndustry, setSectorIndustry] = useState("EV / Clean Mobility / Deep Tech");
  const [problemStatement, setProblemStatement] = useState("");
  const [solutionProduct, setSolutionProduct] = useState(
    "Autonomous robotic wireless EV charging station and EVSE platform"
  );
  const [techReadiness, setTechReadiness] = useState("TRL 7 (Operational prototype validated)");
  const [iprStatus, setIprStatus] = useState("2 Provisional Patents Filed for WPT magnetic flux steering");

  // 4. Startup Mission Programmes & Support
  const [selectedSupport, setSelectedSupport] = useState<string[]>([
    "Seed Funding",
    "Incubation",
    "Mentoring",
    "Pilot / POC Opportunities",
  ]);
  const [targetScheme, setTargetScheme] = useState("");
  const [eligibilityAssessment, setEligibilityAssessment] = useState("Not assessed");
  const [eligibilityNotes, setEligibilityNotes] = useState("");

  // 5. Funding Request & Project Plan
  const [grantProposal, setGrantProposal] = useState(
    "Commercial Pilot and Manufacturing Validation for Automated Robotic Wireless EV Charging Pods"
  );
  const [fundingRequested, setFundingRequested] = useState("");
  const [promoterContribution, setPromoterContribution] = useState("");
  const [projectLocation, setProjectLocation] = useState("Namakkal / Coimbatore, Tamil Nadu");
  const [applicationDate, setApplicationDate] = useState("");
  const [programmeDeadline, setProgrammeDeadline] = useState("");
  const [registrationRef, setRegistrationRef] = useState("");

  // 6. Engagement Workflow & Follow-up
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
  const [valChecklist, setValChecklist] = useState<Record<number, boolean>>({});

  const toggleSupport = (cat: string) => {
    setSelectedSupport((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleDoc = (idx: number) => {
    setDocChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleVal = (idx: number) => {
    setValChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const docCheckedCount = Object.values(docChecklist).filter(Boolean).length;
  const valCheckedCount = Object.values(valChecklist).filter(Boolean).length;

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
    setOfficialMissionName("");
    setStateName("Tamil Nadu");
    setOrganisationType("State Startup Mission");
    setAdminDepartment("");
    setMissionMandate("");
    setOfficialWebsite("");
    setContactPerson("");
    setDesignation("");
    setOfficialEmail("");
    setOfficeTelephone("");
    setInfoSource("Official government / mission website");
    setVerificationStatus("Pending Verification");
    setCinNumber("");
    setDpiitStatus("Registered — details to verify");
    setUdyamRef("");
    setBusinessStage("Product Launch Stage");
    setSectorIndustry("EV / Clean Mobility / Deep Tech");
    setProblemStatement("");
    setSolutionProduct("Autonomous robotic wireless EV charging station and EVSE platform");
    setTechReadiness("TRL 7 (Operational prototype validated)");
    setIprStatus("2 Provisional Patents Filed for WPT magnetic flux steering");
    setSelectedSupport(["Seed Funding", "Incubation", "Mentoring", "Pilot / POC Opportunities"]);
    setTargetScheme("");
    setEligibilityAssessment("Not assessed");
    setEligibilityNotes("");
    setGrantProposal(
      "Commercial Pilot and Manufacturing Validation for Automated Robotic Wireless EV Charging Pods"
    );
    setFundingRequested("");
    setPromoterContribution("");
    setProjectLocation("Namakkal / Coimbatore, Tamil Nadu");
    setApplicationDate("");
    setProgrammeDeadline("");
    setRegistrationRef("");
    setPriority("High");
    setInternalOwner("");
    setWorkflowStatus("Identified");
    setFollowupDate("");
    setActivityHistory([]);
    setDocChecklist({});
    setValChecklist({});
    toast.info("Form reset to default values");
  };

  const handleCopyJSON = () => {
    const data = {
      recordId: "TN-SSM-2026-0092",
      companyEntity,
      officialMissionName,
      stateName,
      organisationType,
      adminDepartment,
      missionMandate,
      officialWebsite,
      contactPerson,
      designation,
      officialEmail,
      officeTelephone,
      infoSource,
      verificationStatus,
      cinNumber,
      dpiitStatus,
      udyamRef,
      businessStage,
      sectorIndustry,
      problemStatement,
      solutionProduct,
      techReadiness,
      iprStatus,
      selectedSupport,
      targetScheme,
      eligibilityAssessment,
      eligibilityNotes,
      grantProposal,
      fundingRequested,
      promoterContribution,
      projectLocation,
      applicationDate,
      programmeDeadline,
      registrationRef,
      priority,
      internalOwner,
      workflowStatus,
      followupDate,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      validationChecklistProgress: `${valCheckedCount}/${INTERNAL_VALIDATION.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Startup Mission record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(
      `Previewing Mission: ${officialMissionName || "Untitled Mission"} (${workflowStatus})`
    );
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="State Startup Mission"
      description="State Startup Mission · Seed capital · Incubation · Innovation grants"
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
            <span>Startup Ecosystem</span>
            <span>&rarr;</span>
            <span className="font-semibold text-foreground">
              State Startup Mission
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <Rocket className="h-3 w-3" />
              Startup Ecosystem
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
                  <Rocket className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    State Startup Mission Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Startup ecosystem &middot; Grants &middot; Incubation &middot; Innovation programmes
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4 border-t border-border pt-3 md:border-t-0 md:pt-0">
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Target State
                </span>
                <div className="text-xs font-semibold text-foreground">{stateName}</div>
                <span className="text-[10px] text-muted-foreground">Tamil Nadu</span>
              </div>
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Funding Request
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {fundingRequested ? `₹ ${fundingRequested}` : "Not entered"}
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {targetScheme || "General Programme"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            Create a separate record for each mission, scheme, incubation programme, or application. A mission's existence does not imply that a specific grant or application window is currently open.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Startup Mission Identification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Startup Mission Identification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record nodal startup body, legal status, parent administrative department, and mission mandates.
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
                    Official Startup Mission / Agency Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. StartupTN (Tamil Nadu Startup and Innovation Mission - TANSIM)"
                    value={officialMissionName}
                    onChange={(e) => setOfficialMissionName(e.target.value)}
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
                    Organisation Type
                  </label>
                  <select
                    value={organisationType}
                    onChange={(e) => setOrganisationType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="State Startup Mission">State Startup Mission</option>
                    <option value="Innovation Agency">Innovation Agency</option>
                    <option value="Nodal Incubator">Nodal Incubator</option>
                    <option value="Technology Business Incubator (TBI)">
                      Technology Business Incubator (TBI)
                    </option>
                    <option value="Venture Capital / Seed Fund Nodal Agency">
                      Venture Capital / Seed Fund Nodal Agency
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Administrative Department
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Micro, Small and Medium Enterprises (MSME) Department"
                    value={adminDepartment}
                    onChange={(e) => setAdminDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Mission Mandate / Functions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe TANSEED seed funding, innovation voucher schemes, regional startup hubs, incubation networks, and mentor panels..."
                    value={missionMandate}
                    onChange={(e) => setMissionMandate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 2. Official Contact & Verification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Official Contact & Verification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record official mission portal, CEO coordinates, and nodal helpdesk.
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
                      placeholder="https://startuptn.in"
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
                    placeholder="Name of Mission Director / Project Lead"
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
                    placeholder="e.g. Chief Executive Officer / Mission Director"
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
                      placeholder="support@startuptn.in / ceo@startuptn.in"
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
                      placeholder="+91 44 2225 1500"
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
                    <option value="Official government / mission website">
                      Official government / mission website
                    </option>
                    <option value="State MSME Portal">State MSME Portal</option>
                    <option value="DPIIT Startup India">DPIIT Startup India</option>
                    <option value="Direct Incubation Desk Interaction">
                      Direct Incubation Desk Interaction
                    </option>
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
              </div>
            </div>

            {/* 3. Startup Profile & Recognition */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Startup Profile & Recognition
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record DPIIT certificate status, Udyam registration, technology readiness level, and patent assets.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    CIN / Company Registration Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. U31900TN2026PTC123456"
                    value={cinNumber}
                    onChange={(e) => setCinNumber(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    DPIIT Startup Recognition Status
                  </label>
                  <select
                    value={dpiitStatus}
                    onChange={(e) => setDpiitStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Registered — details to verify">Registered — details to verify</option>
                    <option value="DPIIT Certificate Issued">DPIIT Certificate Issued</option>
                    <option value="Application Under Review">Application Under Review</option>
                    <option value="Not Registered / To be applied">Not Registered / To be applied</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Udyam / MSME Registration Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. UDYAM-TN-18-0012345"
                    value={udyamRef}
                    onChange={(e) => setUdyamRef(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Business Stage
                  </label>
                  <select
                    value={businessStage}
                    onChange={(e) => setBusinessStage(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Ideation / Validation Stage">Ideation / Validation Stage</option>
                    <option value="Proof of Concept (POC) Stage">Proof of Concept (POC) Stage</option>
                    <option value="Prototype Ready">Prototype Ready</option>
                    <option value="Product Launch Stage">Product Launch Stage</option>
                    <option value="Early Revenue / Commercial Scale">
                      Early Revenue / Commercial Scale
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Sector / Industry
                  </label>
                  <input
                    type="text"
                    value={sectorIndustry}
                    onChange={(e) => setSectorIndustry(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Technology Readiness / Validation Stage
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TRL 7 (Operational prototype validated)"
                    value={techReadiness}
                    onChange={(e) => setTechReadiness(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    IPR / Patent Status
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2 Provisional Patents Filed for WPT magnetic flux steering"
                    value={iprStatus}
                    onChange={(e) => setIprStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Problem Statement
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe manual plugin charging bottlenecks, downtime, fleet scheduling delays, and high power grid stress..."
                    value={problemStatement}
                    onChange={(e) => setProblemStatement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Solution / Product
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe automated robotic wireless EV charging station and smart EVSE cloud platform..."
                    value={solutionProduct}
                    onChange={(e) => setSolutionProduct(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 4. Startup Mission Programmes & Support */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Startup Mission Programmes & Support
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select support categories to explore against the mission's current published programme rules.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SUPPORT_CATEGORIES.map((cat) => {
                  const isChecked = selectedSupport.includes(cat);
                  return (
                    <label
                      key={cat}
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
                        onChange={() => toggleSupport(cat)}
                        className="rounded border-input text-primary focus:ring-primary"
                      />
                      <span>{cat}</span>
                    </label>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Target Scheme / Programme <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TANSEED (Tamil Nadu Startup Seed Grant Fund) / IVP"
                    value={targetScheme}
                    onChange={(e) => setTargetScheme(e.target.value)}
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
                    <option value="Potentially relevant — verify criteria">
                      Potentially relevant — verify criteria
                    </option>
                    <option value="Documents under review">Documents under review</option>
                    <option value="Eligibility confirmed by mission">
                      Eligibility confirmed by mission
                    </option>
                    <option value="Not eligible">Not eligible</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Eligibility Conditions / Open Questions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Record DPIIT turnover rules, state domicile criteria, matching funding requirements, and equity covenants..."
                    value={eligibilityNotes}
                    onChange={(e) => setEligibilityNotes(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 5. Funding Request & Project Plan */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    5
                  </span>
                  Funding Request & Project Plan
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Define grant proposals, grant amounts, matching co-funding, deadlines, and references.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Project / Grant Proposal <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter project summary and commercial pilot objectives..."
                    value={grantProposal}
                    onChange={(e) => setGrantProposal(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Funding Requested (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 50,00,000"
                      value={fundingRequested}
                      onChange={(e) => setFundingRequested(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Promoter / Matching Contribution (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 20,00,000"
                      value={promoterContribution}
                      onChange={(e) => setPromoterContribution(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Project Location
                  </label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      value={projectLocation}
                      onChange={(e) => setProjectLocation(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Registration Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TANSEED/2026/ROUND-7/EV-048"
                    value={registrationRef}
                    onChange={(e) => setRegistrationRef(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Enquiry Date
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
                    Programme Deadline
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={programmeDeadline}
                      onChange={(e) => setProgrammeDeadline(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Scheme Notice:</strong> Funding amounts, eligible expenses, disbursement milestones, and matching contribution requirements must follow the relevant current scheme notification. Do not record an award as confirmed until written approval is received.
                </p>
              </div>
            </div>

            {/* 6. Engagement Workflow & Follow-up */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    6
                  </span>
                  Engagement Workflow & Follow-up
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track incubation discussions, pitch rounds, grant appraisal, and reporting.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
                      placeholder="Enter pitch presentation notes, jury questions, or grant documentation milestones..."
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

            {/* 7. Supporting Documents Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      7
                    </span>
                    Supporting Documents Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Verify statutory registrations, pitch deck, validation reports, and DPR assets.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>Document readiness: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}</span>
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

            {/* 8. Internal Validation Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      8
                    </span>
                    Internal Validation Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ensure alignment with scheme expenditure guidelines, IP claims, and co-funding.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Validation completion: {valCheckedCount} / {INTERNAL_VALIDATION.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {INTERNAL_VALIDATION.map((val, idx) => {
                  const isChecked = !!valChecklist[idx];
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
                        onChange={() => toggleVal(idx)}
                        className="mt-0.5 rounded border-input text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>{val}</span>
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
                    9
                  </span>
                  Live Record Summary & Actions
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Real-time synchronization of state startup mission record.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Startup Mission:</span>
                  <div className="font-semibold text-foreground">
                    {officialMissionName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">State / Organisation Type:</span>
                  <div className="font-semibold text-foreground">
                    {stateName} / {organisationType}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Department:</span>
                  <div className="font-semibold text-foreground">
                    {adminDepartment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-amber-600 dark:text-amber-400">
                    {verificationStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">DPIIT Status:</span>
                  <div className="font-semibold text-foreground">{dpiitStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Business Stage / Sector:</span>
                  <div className="font-semibold text-foreground">
                    {businessStage} / {sectorIndustry}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Solution:</span>
                  <div className="font-semibold text-foreground line-clamp-2">
                    {solutionProduct}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Target Programme:</span>
                  <div className="font-semibold text-foreground">
                    {targetScheme || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Support Categories:</span>
                  <div className="font-semibold text-foreground">
                    {selectedSupport.length > 0
                      ? selectedSupport.slice(0, 3).join(", ") +
                        (selectedSupport.length > 3 ? ` +${selectedSupport.length - 3} more` : "")
                      : "None selected"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Eligibility:</span>
                  <div className="font-semibold text-foreground">{eligibilityAssessment}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Funding Request:</span>
                  <div className="font-semibold text-foreground">
                    {fundingRequested ? `₹ ${fundingRequested}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project Location:</span>
                  <div className="font-semibold text-foreground">{projectLocation}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {registrationRef || "Not assigned"}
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
                    {programmeDeadline || "Not entered"} / {followupDate || "Not scheduled"}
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
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} &middot; Validation {valCheckedCount}/{INTERNAL_VALIDATION.length}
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
                  <strong>Prototype disclaimer:</strong> this form does not independently verify
                  mission details, determine scheme eligibility, submit applications, guarantee
                  funding, or save records into a persistent ERP database. Persistent storage, secure
                  document management, reminders, and government portal integrations require
                  authorised ERP services.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Startup Incubators & Accelerators Register</span>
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
