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
  Compass,
  CheckSquare,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/land-allotment")({
  head: () => ({
    meta: [
      { title: "Industrial Land Application Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage applications for industrial plots, government industrial estates, SIPCOT estates, SIDCO estates, and land allotment due diligence.",
      },
    ],
  }),
  component: LandAllotmentPage,
});

const SUPPORTING_DOCUMENTS = [
  "Certificate of Incorporation",
  "Company PAN and CIN details",
  "DPIIT recognition certificate, if applicable",
  "Udyam / MSME certificate, if applicable",
  "Board resolution / authorised signatory proof",
  "Detailed Project Report (DPR)",
  "Promoter profile and company background",
  "Project cost, means of finance, and investment plan",
  "Land requirement statement and justification",
  "Conceptual site plan / factory layout",
  "Machinery list and production capacity details",
  "Utility requirement statement: power, water, access",
  "Environmental / waste-management information, where applicable",
  "Net worth / financial statements / funding evidence as requested",
];

const DUE_DILIGENCE_CHECKLIST = [
  "Industrial land use and permitted activity confirmed",
  "Current plot availability confirmed with official authority",
  "Eligibility criteria and application route checked",
  "Plot area and future expansion needs validated",
  "Land title / allotment terms / lease or sale conditions reviewed",
  "Access road, drainage, power and water feasibility assessed",
  "Environmental and statutory approval applicability assessed",
  "Land cost, deposit, taxes and recurring charges verified",
  "Construction commencement and production milestones reviewed",
  "Possession, boundary demarcation and handover records filed",
];

const APPLICATION_STATUS_OPTIONS = [
  "Draft",
  "Submitted",
  "Scrutiny in Progress",
  "Land Allotment Committee Review",
  "Provisional Allotment Letter Issued",
  "Demand Notice Issued",
  "Allotment Order Issued",
  "Agreement Executed",
  "Possession Handed Over",
  "Cancelled / Rejected",
];

function LandAllotmentPage() {
  // 1. Applicant & Company Details
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [applicantConstitution, setApplicantConstitution] = useState("Private Limited Company");
  const [dpiitStartup, setDpiitStartup] = useState("Yes");
  const [cinNumber, setCinNumber] = useState("");
  const [companyPan, setCompanyPan] = useState("");
  const [udyamReg, setUdyamReg] = useState("");
  const [signatoryName, setSignatoryName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  // 2. Land Location & Allotting Authority
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [district, setDistrict] = useState("Namakkal");
  const [preferredLocation, setPreferredLocation] = useState("Namakkal / Coimbatore");
  const [surveyDetails, setSurveyDetails] = useState("");
  const [landAuthority, setLandAuthority] = useState("To be identified");
  const [competentAuthority, setCompetentAuthority] = useState("");
  const [landType, setLandType] = useState("Industrial plot");
  const [applicableScheme, setApplicableScheme] = useState("");

  // 3. Project & Land Requirement
  const [proposedProject, setProposedProject] = useState(
    "Autonomous robotic wireless EV charging equipment manufacturing and R&D facility"
  );
  const [requiredArea, setRequiredArea] = useState("");
  const [areaUnit, setAreaUnit] = useState("Acres");
  const [proposedInvestment, setProposedInvestment] = useState("");
  const [expectedEmployment, setExpectedEmployment] = useState("");
  const [powerRequirement, setPowerRequirement] = useState("");
  const [waterRequirement, setWaterRequirement] = useState("");
  const [developmentPlan, setDevelopmentPlan] = useState("Phased development");

  // 4. Application & Allotment Tracking
  const [applicationRef, setApplicationRef] = useState("");
  const [applicationDate, setApplicationDate] = useState("");
  const [applicationStatus, setApplicationStatus] = useState("Draft");
  const [allotmentDate, setAllotmentDate] = useState("");
  const [possessionDate, setPossessionDate] = useState("");
  const [landCost, setLandCost] = useState("");
  const [depositAmount, setDepositAmount] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("Not Started");
  const [internalResponsible, setInternalResponsible] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [remarksConditions, setRemarksConditions] = useState("");

  // Checklists
  const [docChecklist, setDocChecklist] = useState<Record<number, boolean>>({});
  const [dueChecklist, setDueChecklist] = useState<Record<number, boolean>>({});

  const toggleDoc = (idx: number) => {
    setDocChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleDue = (idx: number) => {
    setDueChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const docCheckedCount = Object.values(docChecklist).filter(Boolean).length;
  const dueCheckedCount = Object.values(dueChecklist).filter(Boolean).length;

  const handleReset = () => {
    setCompanyEntity("Magnertia Private Limited");
    setApplicantConstitution("Private Limited Company");
    setDpiitStartup("Yes");
    setCinNumber("");
    setCompanyPan("");
    setUdyamReg("");
    setSignatoryName("");
    setEmailAddress("");
    setMobileNumber("");
    setStateName("Tamil Nadu");
    setDistrict("Namakkal");
    setPreferredLocation("Namakkal / Coimbatore");
    setSurveyDetails("");
    setLandAuthority("To be identified");
    setCompetentAuthority("");
    setLandType("Industrial plot");
    setApplicableScheme("");
    setProposedProject(
      "Autonomous robotic wireless EV charging equipment manufacturing and R&D facility"
    );
    setRequiredArea("");
    setAreaUnit("Acres");
    setProposedInvestment("");
    setExpectedEmployment("");
    setPowerRequirement("");
    setWaterRequirement("");
    setDevelopmentPlan("Phased development");
    setApplicationRef("");
    setApplicationDate("");
    setApplicationStatus("Draft");
    setAllotmentDate("");
    setPossessionDate("");
    setLandCost("");
    setDepositAmount("");
    setPaymentStatus("Not Started");
    setInternalResponsible("");
    setFollowupDate("");
    setRemarksConditions("");
    setDocChecklist({});
    setDueChecklist({});
    toast.info("Form reset to default values");
  };

  const handleCopyJSON = () => {
    const data = {
      recordId: "TN-LND-2026-0034",
      companyEntity,
      applicantConstitution,
      dpiitStartup,
      cinNumber,
      companyPan,
      udyamReg,
      signatoryName,
      emailAddress,
      mobileNumber,
      stateName,
      district,
      preferredLocation,
      surveyDetails,
      landAuthority,
      competentAuthority,
      landType,
      applicableScheme,
      proposedProject,
      requiredArea: `${requiredArea || "To be assessed"} ${areaUnit}`,
      proposedInvestment,
      expectedEmployment,
      powerRequirement,
      waterRequirement,
      developmentPlan,
      applicationRef,
      applicationDate,
      applicationStatus,
      allotmentDate,
      possessionDate,
      landCost,
      depositAmount,
      paymentStatus,
      internalResponsible,
      followupDate,
      remarksConditions,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      dueDiligenceProgress: `${dueCheckedCount}/${DUE_DILIGENCE_CHECKLIST.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Industrial Land Application copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(`Previewing Land Application: ${preferredLocation} (${applicationStatus})`);
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Land Allotment"
      description="Industrial Land Allotment · SIPCOT / SIDCO plot bookings & estate permissions"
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
            <span>Industrial Land & Infrastructure</span>
            <span>&rarr;</span>
            <span className="font-semibold text-foreground">Land Allotment</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <MapPin className="h-3 w-3" />
              Tamil Nadu
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Clock className="h-3 w-3" />
              {applicationStatus}
            </span>
          </div>
        </div>

        {/* Header Title & Top Metrics */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Industrial Land Application Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Land identification &middot; Application &middot; Allotment &middot; Payment &middot; Possession
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4 border-t border-border pt-3 md:border-t-0 md:pt-0">
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Proposed Location
                </span>
                <div className="text-xs font-semibold text-foreground">{preferredLocation}</div>
                <span className="text-[10px] text-muted-foreground">{district} District</span>
              </div>
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Land Requirement
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {requiredArea ? `${requiredArea} ${areaUnit}` : `To be assessed ${areaUnit}`}
                </div>
                <span className="text-[10px] text-muted-foreground">{landType}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            Use one record per land application. Allotment availability, eligibility, land rates, subsidies, and approval conditions must be confirmed with the relevant authority before submission.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Applicant & Company Details */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Applicant & Company Details
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record legal entity constitution, startup status, PAN, CIN, and authorized signatory.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Legal Entity Name <span className="text-destructive">*</span>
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
                    Applicant Constitution
                  </label>
                  <select
                    value={applicantConstitution}
                    onChange={(e) => setApplicantConstitution(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Private Limited Company">Private Limited Company</option>
                    <option value="Public Limited Company">Public Limited Company</option>
                    <option value="Limited Liability Partnership (LLP)">
                      Limited Liability Partnership (LLP)
                    </option>
                    <option value="Sole Proprietorship">Sole Proprietorship</option>
                    <option value="Partnership Firm">Partnership Firm</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    DPIIT Startup Recognition
                  </label>
                  <select
                    value={dpiitStartup}
                    onChange={(e) => setDpiitStartup(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="Applied / Pending">Applied / Pending</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    CIN / Incorporation Number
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
                    Company PAN
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AABCM1234F"
                    value={companyPan}
                    onChange={(e) => setCompanyPan(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Udyam Registration Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. UDYAM-TN-18-0012345"
                    value={udyamReg}
                    onChange={(e) => setUdyamReg(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Authorised Signatory / Applicant Contact
                  </label>
                  <input
                    type="text"
                    placeholder="Name of Director / CEO"
                    value={signatoryName}
                    onChange={(e) => setSignatoryName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Email Address
                  </label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="directors@magnertia.com"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Mobile Number
                  </label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Land Location & Allotting Authority */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    2
                  </span>
                  Land Location & Allotting Authority
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record state agency, target industrial park, survey numbers, and allotting committee.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    State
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
                    District <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Preferred Location / Industrial Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SIPCOT Industrial Park, Namakkal / SIDCO Rasipuram"
                    value={preferredLocation}
                    onChange={(e) => setPreferredLocation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Taluk / Village / Survey Details
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Taluk: Paramathi Velur, Survey No. 128/2A"
                    value={surveyDetails}
                    onChange={(e) => setSurveyDetails(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Industrial Estate / Land Authority
                  </label>
                  <select
                    value={landAuthority}
                    onChange={(e) => setLandAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="To be identified">To be identified</option>
                    <option value="SIPCOT (State Industries Promotion Corp of TN)">
                      SIPCOT (State Industries Promotion Corp of TN)
                    </option>
                    <option value="TANSIDCO (Small Industries Development Corp)">
                      TANSIDCO (Small Industries Development Corp)
                    </option>
                    <option value="TIDCO (Industrial Development Corp)">
                      TIDCO (Industrial Development Corp)
                    </option>
                    <option value="ELCOT (IT/Electronics Park)">ELCOT (IT/Electronics Park)</option>
                    <option value="Private Industrial Estate">Private Industrial Estate</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Competent Allotting Authority
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Managing Director / Allotment Committee, SIPCOT"
                    value={competentAuthority}
                    onChange={(e) => setCompetentAuthority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Land Type
                  </label>
                  <select
                    value={landType}
                    onChange={(e) => setLandType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Industrial plot">Industrial plot</option>
                    <option value="Ready-built Factory Shed">Ready-built Factory Shed</option>
                    <option value="Multi-storey Industrial Complex">
                      Multi-storey Industrial Complex
                    </option>
                    <option value="Special Economic Zone (SEZ) Plot">
                      Special Economic Zone (SEZ) Plot
                    </option>
                    <option value="IT / Electronic Park Plot">IT / Electronic Park Plot</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Applicable Scheme / Policy
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu Industrial Policy / EV Allotment Concession Scheme"
                    value={applicableScheme}
                    onChange={(e) => setApplicableScheme(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 3. Project & Land Requirement */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Project & Land Requirement
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Specify manufacturing process needs, plot size, power and water consumption.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Project <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    rows={2}
                    value={proposedProject}
                    onChange={(e) => setProposedProject(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Required Land Area
                  </label>
                  <div className="flex gap-2 mt-1">
                    <input
                      type="text"
                      placeholder="e.g. 5"
                      value={requiredArea}
                      onChange={(e) => setRequiredArea(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <select
                      value={areaUnit}
                      onChange={(e) => setAreaUnit(e.target.value)}
                      className="rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      <option value="Acres">Acres</option>
                      <option value="Hectares">Hectares</option>
                      <option value="Sq. Metres">Sq. Metres</option>
                      <option value="Sq. Feet">Sq. Feet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Proposed Investment (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 25,00,00,000"
                      value={proposedInvestment}
                      onChange={(e) => setProposedInvestment(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Expected Employment
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 150 Direct Employees"
                    value={expectedEmployment}
                    onChange={(e) => setExpectedEmployment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Power Requirement
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 500 kVA"
                    value={powerRequirement}
                    onChange={(e) => setPowerRequirement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Water Requirement
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 15,000 Litres/Day"
                    value={waterRequirement}
                    onChange={(e) => setWaterRequirement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Construction / Development Plan
                  </label>
                  <select
                    value={developmentPlan}
                    onChange={(e) => setDevelopmentPlan(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Phased development">Phased development</option>
                    <option value="Single Phase Immediate Construction">
                      Single Phase Immediate Construction
                    </option>
                    <option value="Build-to-Suit">Build-to-Suit</option>
                    <option value="Long-term Expansion">Long-term Expansion</option>
                  </select>
                </div>
              </div>

              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
                Attach a project report with manufacturing process, machinery layout, built-up area, utilities, environmental considerations, investment schedule, and employment estimates where required by the allotting authority.
              </div>
            </div>

            {/* 4. Application & Allotment Tracking */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Application & Allotment Tracking
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track demand notice payments, provisional allotment orders, and possession handovers.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application Number / Acknowledgement
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SIPCOT/APP/2026/IND-048"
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
                    Application Status
                  </label>
                  <select
                    value={applicationStatus}
                    onChange={(e) => setApplicationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {APPLICATION_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Allotment Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={allotmentDate}
                      onChange={(e) => setAllotmentDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Expected / Actual Possession Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={possessionDate}
                      onChange={(e) => setPossessionDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Payment Status
                  </label>
                  <select
                    value={paymentStatus}
                    onChange={(e) => setPaymentStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="Initial EMD Paid">Initial EMD Paid</option>
                    <option value="20% Down Payment Paid">20% Down Payment Paid</option>
                    <option value="Full Upfront Payment Completed">
                      Full Upfront Payment Completed
                    </option>
                    <option value="Instalment Schedule Active">Instalment Schedule Active</option>
                    <option value="Payment Overdue">Payment Overdue</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Land Cost / Premium (₹)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 3,50,00,000"
                    value={landCost}
                    onChange={(e) => setLandCost(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Deposit / Initial Payment (₹)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 70,00,000 (20%)"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Internal Responsible Person
                  </label>
                  <div className="relative mt-1">
                    <UserCheck className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Name or ERP User ID"
                      value={internalResponsible}
                      onChange={(e) => setInternalResponsible(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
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

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Remarks / Conditions / Pending Actions
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Awaiting board approval for 20% down payment transfer..."
                    value={remarksConditions}
                    onChange={(e) => setRemarksConditions(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* 5. Supporting Documents Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      5
                    </span>
                    Supporting Documents Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Assemble and verify required documents for industrial plot allotment.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>Document checklist: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}</span>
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

            {/* 6. Allotment Due Diligence & Compliance */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      6
                    </span>
                    Allotment Due Diligence & Compliance
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Complete statutory zoning, utility feasibility, and title verifications.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Due diligence progress: {dueCheckedCount} / {DUE_DILIGENCE_CHECKLIST.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {DUE_DILIGENCE_CHECKLIST.map((chk, idx) => {
                  const isChecked = !!dueChecklist[idx];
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
                        onChange={() => toggleDue(idx)}
                        className="mt-0.5 rounded border-input text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>{chk}</span>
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
                    7
                  </span>
                  Live Application Summary & Actions
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Real-time synchronization of land allotment profile.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Applicant:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Constitution / Startup:</span>
                  <div className="font-semibold text-foreground">
                    {applicantConstitution} / DPIIT: {dpiitStartup}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <div className="font-semibold text-foreground">
                    {stateName} &middot; {district} &middot; {preferredLocation}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Land Authority / Estate:</span>
                  <div className="font-semibold text-foreground">
                    {competentAuthority || "To be confirmed"} / {landAuthority}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Land Type / Area:</span>
                  <div className="font-semibold text-foreground">
                    {landType} / {requiredArea ? `${requiredArea} ${areaUnit}` : `To be assessed ${areaUnit}`}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Project:</span>
                  <div className="font-semibold text-foreground line-clamp-2">
                    {proposedProject}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Investment / Jobs:</span>
                  <div className="font-semibold text-foreground">
                    {proposedInvestment ? `₹ ${proposedInvestment}` : "Not entered"} / {expectedEmployment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Reference:</span>
                  <div className="font-mono font-semibold text-foreground">
                    {applicationRef || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Application Date:</span>
                  <div className="font-semibold text-foreground">
                    {applicationDate || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status:</span>
                  <div className="font-semibold text-foreground">{applicationStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Allotment / Possession:</span>
                  <div className="font-semibold text-foreground">
                    {allotmentDate || "Not entered"} / {possessionDate || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Land Cost / Deposit:</span>
                  <div className="font-semibold text-foreground">
                    {landCost ? `₹ ${landCost}` : "Not entered"} / {depositAmount ? `₹ ${depositAmount}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Payment Status:</span>
                  <div className="font-semibold text-foreground">{paymentStatus}</div>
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
                    Documents {docCheckedCount}/{SUPPORTING_DOCUMENTS.length} &middot; Due diligence {dueCheckedCount}/{DUE_DILIGENCE_CHECKLIST.length}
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
                    Preview Application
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

              {/* Prototype Notice */}
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-[11px] text-muted-foreground leading-relaxed">
                <p>
                  <strong>Prototype notice:</strong> this form is not an official government
                  application and does not submit or persist records in an ERP database. Confirm plot
                  availability, current land rates, eligibility, application documents, and
                  allotment conditions directly with the competent authority.
                </p>
              </div>

              {/* Recommended Workflow */}
              <div className="rounded-lg border border-border bg-card p-3 text-[11px] text-muted-foreground space-y-1">
                <div className="font-semibold text-foreground text-xs">
                  Recommended workflow for Magnertia:
                </div>
                <ul className="list-disc pl-3.5 space-y-1">
                  <li>Finalise the land requirement based on machinery layout and testing.</li>
                  <li>Identify a suitable industrial estate and verify permitted EVSE manufacturing.</li>
                  <li>Track demand notices, 20% down payment, and handover documentation.</li>
                </ul>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Industrial Plot Availability & Site Comparison Register</span>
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
