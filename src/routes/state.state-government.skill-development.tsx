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
  GraduationCap,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/skill-development")({
  head: () => ({
    meta: [
      { title: "Skill Development Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage government skill development departments, vocational institutes, apprenticeship programmes, training partners, and workforce partnerships.",
      },
    ],
  }),
  component: SkillDevelopmentPage,
});

const SKILL_COMPETENCIES = [
  "EV Charging Systems",
  "Power Electronics",
  "Wireless Power Transfer (WPT)",
  "Electrical Safety",
  "Embedded Systems",
  "STM32 / Microcontroller Programming",
  "Robotics & Automation",
  "CAD / Mechanical Design",
  "PCB Design & Testing",
  "Testing / Quality Assurance",
  "EMI / EMC Testing",
  "Manufacturing & Assembly",
  "Field Installation & Maintenance",
  "Cloud / IoT / OCPP",
  "Cybersecurity",
  "Sales / Service Technician",
  "Apprenticeship / On-the-Job Training",
  "Entrepreneurship / Business Operations",
  "Other",
];

const SUPPORTING_DOCUMENTS = [
  "Company incorporation / business registration",
  "Udyam / MSME or startup recognition documents, if applicable",
  "Official agency / training partner guidelines",
  "Training needs assessment and competency matrix",
  "Course curriculum and learning outcomes",
  "Trainer profiles and facility / equipment details",
  "Training budget and funding proposal",
  "Trainee eligibility / enrolment documentation",
  "Assessment and certification arrangements",
  "Application / approval / partnership agreement, if issued",
];

const INTERNAL_VALIDATION = [
  "Agency identity and official contact verified",
  "Current scheme guidelines and application window checked",
  "Target skills mapped to business workforce requirements",
  "Training partner and trainer qualifications assessed",
  "Training duration and trainee count approved",
  "Budget and funding conditions reviewed",
  "Assessment and certification method confirmed",
  "Safety, equipment and practical training requirements reviewed",
  "Follow-up owner and outcome reporting assigned",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in progress",
  "Training needs assessment",
  "Agency enquiry sent",
  "Partnership discussion",
  "Proposal in preparation",
  "Application submitted",
  "Approved / partner onboarded",
  "Training scheduled",
  "Training in progress",
  "Assessment / certification",
  "Completed",
  "On hold",
  "Closed",
];

function SkillDevelopmentPage() {
  // 1. Agency & Institution Identification
  const [companyEntity, setCompanyEntity] = useState("Magnertia Private Limited");
  const [officialAgencyName, setOfficialAgencyName] = useState("");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [districtServiceArea, setDistrictServiceArea] = useState("Namakkal");
  const [agencyType, setAgencyType] = useState("State Skill Development Mission");
  const [adminDepartment, setAdminDepartment] = useState("");
  const [mandateServices, setMandateServices] = useState("");

  // 2. Official Contact & Verification
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [designation, setDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officeTelephone, setOfficeTelephone] = useState("");
  const [infoSource, setInfoSource] = useState("Official government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Skill Development Requirements
  const [trainingObjective, setTrainingObjective] = useState("Industry-specific technical training");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "Power Electronics",
    "Embedded Systems",
    "Robotics & Automation",
    "EV Charging Systems",
  ]);
  const [industrySector, setIndustrySector] = useState(
    "EV Charging / Power Electronics / Robotics"
  );
  const [targetProgramme, setTargetProgramme] = useState("");
  const [deliveryModel, setDeliveryModel] = useState("Industry-led practical training");
  const [expectedTrainees, setExpectedTrainees] = useState("");
  const [trainingDuration, setTrainingDuration] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("Coimbatore / Namakkal, Tamil Nadu");

  // 4. Funding, Certification & Placement
  const [fundingArrangement, setFundingArrangement] = useState("To be assessed");
  const [estimatedBudget, setEstimatedBudget] = useState("");
  const [assessmentBody, setAssessmentBody] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [eligibilityAssessment, setEligibilityAssessment] = useState("Not assessed");
  const [placementPlan, setPlacementPlan] = useState("");

  // 5. Engagement Workflow & Follow-up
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

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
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
    setOfficialAgencyName("");
    setStateName("Tamil Nadu");
    setDistrictServiceArea("Namakkal");
    setAgencyType("State Skill Development Mission");
    setAdminDepartment("");
    setMandateServices("");
    setOfficialWebsite("");
    setContactPerson("");
    setDesignation("");
    setOfficialEmail("");
    setOfficeTelephone("");
    setInfoSource("Official government website");
    setVerificationStatus("Pending Verification");
    setTrainingObjective("Industry-specific technical training");
    setSelectedSkills([
      "Power Electronics",
      "Embedded Systems",
      "Robotics & Automation",
      "EV Charging Systems",
    ]);
    setIndustrySector("EV Charging / Power Electronics / Robotics");
    setTargetProgramme("");
    setDeliveryModel("Industry-led practical training");
    setExpectedTrainees("");
    setTrainingDuration("");
    setDeliveryLocation("Coimbatore / Namakkal, Tamil Nadu");
    setFundingArrangement("To be assessed");
    setEstimatedBudget("");
    setAssessmentBody("");
    setStartDate("");
    setEndDate("");
    setEligibilityAssessment("Not assessed");
    setPlacementPlan("");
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
      recordId: "TN-SKILL-2026-0078",
      companyEntity,
      officialAgencyName,
      stateName,
      districtServiceArea,
      agencyType,
      adminDepartment,
      mandateServices,
      officialWebsite,
      contactPerson,
      designation,
      officialEmail,
      officeTelephone,
      infoSource,
      verificationStatus,
      trainingObjective,
      selectedSkills,
      industrySector,
      targetProgramme,
      deliveryModel,
      expectedTrainees,
      trainingDuration,
      deliveryLocation,
      fundingArrangement,
      estimatedBudget,
      assessmentBody,
      startDate,
      endDate,
      eligibilityAssessment,
      placementPlan,
      priority,
      internalOwner,
      workflowStatus,
      followupDate,
      activityHistory,
      documentChecklistProgress: `${docCheckedCount}/${SUPPORTING_DOCUMENTS.length}`,
      validationChecklistProgress: `${valCheckedCount}/${INTERNAL_VALIDATION.length}`,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Skill Development record copied to clipboard");
  };

  const handlePreview = () => {
    toast.info(
      `Previewing Skill Agency: ${officialAgencyName || "Untitled Agency"} (${workflowStatus})`
    );
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Skill Development"
      description="Skill Development · Vocational training · Apprenticeships · Workforce partnerships"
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
            <span className="font-semibold text-foreground">Skill Development</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <GraduationCap className="h-3 w-3" />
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
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    Skill Development Register
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Training programmes &middot; Apprenticeships &middot; Workforce partnerships
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4 border-t border-border pt-3 md:border-t-0 md:pt-0">
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Target District
                </span>
                <div className="text-xs font-semibold text-foreground">{districtServiceArea}</div>
                <span className="text-[10px] text-muted-foreground">Namakkal, Tamil Nadu</span>
              </div>
              <div className="rounded-lg bg-muted/50 p-2.5 text-left min-w-[140px]">
                <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Planned Trainees
                </span>
                <div className="text-xs font-semibold text-foreground">
                  {expectedTrainees || "Not entered"}
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {deliveryModel.substring(0, 18)}...
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            Use this record to manage government contacts, training requirements, programme eligibility, course delivery, assessment, certification, funding, and placement outcomes.
          </div>
        </div>

        {/* Main Content Layout: Form (Left) & Summary (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form Sections (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Agency & Institution Identification */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    1
                  </span>
                  Agency & Institution Identification
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Record official agency name, district jurisdiction, vocational category, and parent ministry.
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
                    Official Agency / Institution Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tamil Nadu Skill Development Corporation (TNSDC) / ITI"
                    value={officialAgencyName}
                    onChange={(e) => setOfficialAgencyName(e.target.value)}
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
                    District / Service Area
                  </label>
                  <input
                    type="text"
                    value={districtServiceArea}
                    onChange={(e) => setDistrictServiceArea(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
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
                    <option value="State Skill Development Mission">State Skill Development Mission</option>
                    <option value="Sector Skill Council (Automotive / Electronics)">
                      Sector Skill Council (Automotive / Electronics)
                    </option>
                    <option value="Government ITI / Polytechnic College">
                      Government ITI / Polytechnic College
                    </option>
                    <option value="National Apprenticeship Promotion Scheme (NAPS) Agency">
                      National Apprenticeship Promotion Scheme (NAPS) Agency
                    </option>
                    <option value="Private Empanelled Training Partner">
                      Private Empanelled Training Partner
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Administrative Department
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Labour Welfare and Skill Development Department"
                    value={adminDepartment}
                    onChange={(e) => setAdminDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Mandate / Training Services
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe skill mission mandate, advanced training institutes, Naan Mudhalvan tie-ups, and apprentice placement support..."
                    value={mandateServices}
                    onChange={(e) => setMandateServices(e.target.value)}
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
                  Record official institutional officers, contact details, and source verification.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Website / Portal
                  </label>
                  <div className="relative mt-1">
                    <Globe className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="url"
                      placeholder="https://tnsdc.tn.gov.in / naanmudhalvan.tn.gov.in"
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
                    placeholder="Name of Managing Director / Training Coordinator"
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
                    placeholder="e.g. District Skill Development Officer / Principal"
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
                      placeholder="md@tnsdc.in / namakkal_skill@tn.gov.in"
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
                      placeholder="+91 44 2250 0107"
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
                    <option value="Official government website">Official government website</option>
                    <option value="State Skill Portal">State Skill Portal</option>
                    <option value="Apprenticeship Portal (NAPS)">Apprenticeship Portal (NAPS)</option>
                    <option value="Direct Institutional Meeting">Direct Institutional Meeting</option>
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

            {/* 3. Skill Development Requirements */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    3
                  </span>
                  Skill Development Requirements
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Select workforce competencies for EV charging equipment manufacturing, robotics, and testing.
                </p>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">
                  Training Objective
                </label>
                <select
                  value={trainingObjective}
                  onChange={(e) => setTrainingObjective(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Industry-specific technical training">
                    Industry-specific technical training
                  </option>
                  <option value="New Hire Onboarding">New Hire Onboarding</option>
                  <option value="Advanced Upskilling & Specialisation">
                    Advanced Upskilling & Specialisation
                  </option>
                  <option value="Apprenticeship / Dual Training System">
                    Apprenticeship / Dual Training System
                  </option>
                  <option value="Shopfloor Safety & Compliance">
                    Shopfloor Safety & Compliance
                  </option>
                  <option value="Placement-linked Training">Placement-linked Training</option>
                </select>
              </div>

              <div className="pt-2">
                <label className="text-xs font-semibold text-foreground mb-2 block">
                  Select Technical Skills & Competencies
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {SKILL_COMPETENCIES.map((skill) => {
                    const isChecked = selectedSkills.includes(skill);
                    return (
                      <label
                        key={skill}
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
                          onChange={() => toggleSkill(skill)}
                          className="rounded border-input text-primary focus:ring-primary"
                        />
                        <span>{skill}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Industry / Sector
                  </label>
                  <input
                    type="text"
                    value={industrySector}
                    onChange={(e) => setIndustrySector(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Target Programme / Scheme
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Naan Mudhalvan Scheme / NAPS / PMKVY"
                    value={targetProgramme}
                    onChange={(e) => setTargetProgramme(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Training Delivery Model
                  </label>
                  <select
                    value={deliveryModel}
                    onChange={(e) => setDeliveryModel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Industry-led practical training">
                      Industry-led practical training
                    </option>
                    <option value="Institutional Classroom + Lab">
                      Institutional Classroom + Lab
                    </option>
                    <option value="Dual Apprenticeship Model">Dual Apprenticeship Model</option>
                    <option value="Blended (Online Theory + Shopfloor Practical)">
                      Blended (Online Theory + Shopfloor Practical)
                    </option>
                    <option value="Boot Camp / Finishing School">Boot Camp / Finishing School</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Expected Trainee Count
                  </label>
                  <div className="relative mt-1">
                    <Users className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 50 Technicians"
                      value={expectedTrainees}
                      onChange={(e) => setExpectedTrainees(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Training Duration
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 3 Months / 240 Hours"
                    value={trainingDuration}
                    onChange={(e) => setTrainingDuration(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Delivery Location
                  </label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Funding, Certification & Placement */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    4
                  </span>
                  Funding, Certification & Placement
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Plan subsidy models, certification accreditation, budget, and placement outcomes.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Funding Arrangement
                  </label>
                  <select
                    value={fundingArrangement}
                    onChange={(e) => setFundingArrangement(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="To be assessed">To be assessed</option>
                    <option value="Government Subsidised / 100% Funded">
                      Government Subsidised / 100% Funded
                    </option>
                    <option value="Cost Sharing (50% Government / 50% Industry)">
                      Cost Sharing (50% Government / 50% Industry)
                    </option>
                    <option value="NAPS Stipend Reimbursement">NAPS Stipend Reimbursement</option>
                    <option value="Fully Company-funded CSR / Training">
                      Fully Company-funded CSR / Training
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Programme Budget (₹)
                  </label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. 15,00,000"
                      value={estimatedBudget}
                      onChange={(e) => setEstimatedBudget(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Certification / Assessment Body
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Automotive Skills Development Council (ASDC) / ESSCI"
                    value={assessmentBody}
                    onChange={(e) => setAssessmentBody(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Eligibility / Programme Notes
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
                    <option value="Eligibility confirmed by authority">
                      Eligibility confirmed by authority
                    </option>
                    <option value="Not eligible">Not eligible</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Planned Start Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Planned End Date
                  </label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Training Outcomes / Placement Plan
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter planned absorption into Magnertia assembly plant, field deployment technicians, and apprenticeship contracts..."
                    value={placementPlan}
                    onChange={(e) => setPlacementPlan(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Funding Notice:</strong> Government funding, certification recognition, training reimbursement, and placement obligations depend on the specific programme and authorised implementing agency.
                </p>
              </div>
            </div>

            {/* 5. Engagement Workflow & Follow-up */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="border-b border-border pb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                    5
                  </span>
                  Engagement Workflow & Follow-up
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Track training rollout, trainer onboarding, assessment milestones, and follow-ups.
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
                      placeholder="Enter training coordination note, trainer review, or curriculum discussion..."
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
                    Prepare and confirm training materials, curricula, and institutional partnership agreements.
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

            {/* 7. Internal Validation Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      7
                    </span>
                    Internal Validation Checklist
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ensure safety requirements, certified trainer qualifications, and outcome metrics are established.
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
                    8
                  </span>
                  Live Record Summary & Actions
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Real-time synchronization of skill development record.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Company:</span>
                  <div className="font-semibold text-foreground">{companyEntity}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Agency / Institution:</span>
                  <div className="font-semibold text-foreground">
                    {officialAgencyName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">State / District:</span>
                  <div className="font-semibold text-foreground">
                    {stateName} / {districtServiceArea}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Agency Type:</span>
                  <div className="font-semibold text-foreground">{agencyType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-amber-600 dark:text-amber-400">
                    {verificationStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Objective / Sector:</span>
                  <div className="font-semibold text-foreground">
                    {trainingObjective} / {industrySector}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Skills:</span>
                  <div className="font-semibold text-foreground">
                    {selectedSkills.length > 0
                      ? selectedSkills.slice(0, 3).join(", ") +
                        (selectedSkills.length > 3 ? ` +${selectedSkills.length - 3} more` : "")
                      : "None selected"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Programme:</span>
                  <div className="font-semibold text-foreground">
                    {targetProgramme || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Delivery Model:</span>
                  <div className="font-semibold text-foreground">{deliveryModel}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Trainees / Duration:</span>
                  <div className="font-semibold text-foreground">
                    {expectedTrainees || "Not entered"} / {trainingDuration || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <div className="font-semibold text-foreground">{deliveryLocation}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Funding / Budget:</span>
                  <div className="font-semibold text-foreground">
                    {fundingArrangement} / {estimatedBudget ? `₹ ${estimatedBudget}` : "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Eligibility:</span>
                  <div className="font-semibold text-foreground">{eligibilityAssessment}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Schedule:</span>
                  <div className="font-semibold text-foreground">
                    {startDate || "Not set"} &ndash; {endDate || "Not set"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status / Priority:</span>
                  <div className="font-semibold text-foreground">
                    {workflowStatus} / {priority}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {followupDate || "Not scheduled"}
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
                  agencies or schemes, enrol trainees, issue certificates, submit applications, or
                  persist records in an ERP database. Secure storage, document uploads, reminders,
                  and portal integrations require authorised ERP services.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Apprenticeship & Employer Partnership Register</span>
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
