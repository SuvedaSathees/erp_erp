import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Award,
  TrendingUp,
  Search,
  BookOpen,
  DollarSign,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/skill-development")({
  head: () => ({
    meta: [
      { title: "Skill Development · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage workforce skill development programs, employee technical upskilling, apprenticeships under NAPS, NSDC certifications, and government-supported workforce training for Magnertia Private Limited.",
      },
    ],
  }),
  component: SkillDevelopmentPage,
});

function MAICWBadge({ code }: { code: "M" | "A" | "I" | "C" | "W" }) {
  const configs = {
    M: { label: "M", bg: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900", title: "Mandatory" },
    A: { label: "A", bg: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900", title: "Auto" },
    I: { label: "I", bg: "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-900", title: "Input" },
    C: { label: "C", bg: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900", title: "Calculated" },
    W: { label: "W", bg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900", title: "Workflow" },
  };
  const c = configs[code];
  return (
    <span
      className={cn("inline-flex items-center justify-center font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border leading-none shrink-0", c.bg)}
      title={c.title}
    >
      {c.label}
    </span>
  );
}

const SAMPLE_TRAININGS = [
  {
    id: "SKL-2026-0001",
    name: "EVSE & Robotic Wireless Charging Technician Certification",
    category: "Technical Skill Development",
    authority: "Automotive Skills Development Council (ASDC) / MSDE",
    provider: "National Skill Training Institute (NSTI Chennai)",
    participants: "45 Engineers",
    hours: "120 Hours",
    budget: "₹12.50 Lakhs",
    status: "Active / In Progress",
    subsidy: "50% NSDC Reimbursed",
    website: "https://www.msde.gov.in",
  },
  {
    id: "SKL-2026-0002",
    name: "National Apprenticeship Promotion Scheme (NAPS-2)",
    category: "Apprenticeship Program",
    authority: "Ministry of Skill Development & Entrepreneurship (MSDE)",
    provider: "Magnertia In-House Manufacturing Facility (Namakkal)",
    participants: "20 Apprentices",
    hours: "1 Year On-the-Job",
    budget: "₹18.00 Lakhs",
    status: "Enrolled & Active",
    subsidy: "₹1,500/mo Stipend Subsidy per Apprentice",
    website: "https://www.apprenticeshipindia.gov.in",
  },
  {
    id: "SKL-2026-0003",
    name: "High-Voltage Power Electronics & WPT Safety Protocol",
    category: "Workplace Health & Safety",
    authority: "Central Electricity Authority (CEA) / TNSDC",
    provider: "TUV Rheinland India Training Academy",
    participants: "30 Technicians",
    hours: "40 Hours",
    budget: "₹8.00 Lakhs",
    status: "Scheduled",
    subsidy: "State Skill Mission Co-funded",
    website: "https://www.tnsdc.tn.gov.in",
  },
];

export function SkillDevelopmentPage() {
  const [selectedItem, setSelectedItem] = useState(SAMPLE_TRAININGS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [programId, setProgramId] = useState("SKL-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [category, setCategory] = useState("Technical Skill Development");
  const [courseName, setCourseName] = useState(SAMPLE_TRAININGS[0].name);
  const [nodalAuthority, setNodalAuthority] = useState(SAMPLE_TRAININGS[0].authority);
  const [trainingProvider, setTrainingProvider] = useState(SAMPLE_TRAININGS[0].provider);
  const [sector, setSector] = useState("EV Technology & Clean Mobility");
  const [targetParticipants, setTargetParticipants] = useState("Employees");
  const [trainingMode, setTrainingMode] = useState("Hybrid");
  const [certificationOutcome, setCertificationOutcome] = useState("ASDC Level 5 NSQF Certificate");
  const [startDate, setStartDate] = useState("2026-09-01");
  const [endDate, setEndDate] = useState("2026-11-30");
  const [location, setLocation] = useState("Namakkal Headquarters & Virtual LMS");
  const [participantCount, setParticipantCount] = useState("45");
  const [totalHours, setTotalHours] = useState("120");
  const [trainingBudget, setTrainingBudget] = useState("12,50,000");
  const [sponsorshipType, setSponsorshipType] = useState("Government-Supported (50% NSDC)");
  const [programStatus, setProgramStatus] = useState("Active / In Progress");
  const [website, setWebsite] = useState(SAMPLE_TRAININGS[0].website);

  // Technical Competencies Checklist
  const [competencies, setCompetencies] = useState({
    evChargingTech: true,
    wirelessPowerTransfer: true,
    powerElectronics: true,
    embeddedControls: true,
    roboticsAutomation: true,
    electricalSafety: true,
    cadDesign: true,
    leanMfg: true,
    qualityMgmt: true,
    testingCert: true,
    iotCloud: true,
    cybersecurity: false,
  });

  // Due Diligence Checklist
  const [dueDiligence, setDueDiligence] = useState({
    trainingProposalApproved: true,
    participantListEnrolled: true,
    trainerAccredited: true,
    schemeEligibilityVerified: true,
    budgetSanctioned: true,
    attendanceRegisterLive: true,
    assessmentRecordsMapped: true,
    nsqfCertificatesGenerated: false,
    stipendClaimsUploaded: true,
    completionReportReady: false,
  });

  const toggleCompetency = (k: keyof typeof competencies) => {
    setCompetencies((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const toggleDueDiligence = (k: keyof typeof dueDiligence) => {
    setDueDiligence((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_TRAININGS[0]) => {
    setSelectedItem(item);
    setProgramId(item.id);
    setCourseName(item.name);
    setCategory(item.category);
    setNodalAuthority(item.authority);
    setTrainingProvider(item.provider);
    setProgramStatus(item.status);
    setWebsite(item.website);
    toast.info("Loaded Skill Program: " + item.name);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Skill Development",
      programId,
      companyName,
      category,
      courseName,
      nodalAuthority,
      trainingProvider,
      sector,
      targetParticipants,
      trainingMode,
      certificationOutcome,
      startDate,
      endDate,
      location,
      participantCount,
      totalHours,
      trainingBudget,
      sponsorshipType,
      programStatus,
      competencies,
      dueDiligence,
      website,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Skill development record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save skill development program record");
  };

  const filteredTrainings = SAMPLE_TRAININGS.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Skill Development"
      description="Manage workforce skill development programs, employee technical upskilling, apprenticeships under NAPS, NSDC certifications, and government-supported workforce training for Magnertia Private Limited."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 pb-12">
        {/* Top Header Card */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Central Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Skill Development & MSDE
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {programStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; MSME Ecosystem &rarr; Skill Development
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm hover:bg-muted transition"
            >
              <Copy className="h-3.5 w-3.5 text-primary" />
              Copy Skill Record
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Save Program
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Trained Workforce</span>
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">95 Certified</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">NSQF Level 5 & 6 Qualified</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>NAPS Apprentices</span>
              <GraduationCap className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">20 Active</div>
            <div className="mt-1 text-xs text-muted-foreground">Direct Benefit Transfer Enabled</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Training Hours Delivered</span>
              <Clock className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">4,200 Hrs</div>
            <div className="mt-1 text-xs text-muted-foreground">Classroom, Lab & On-the-Job</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Govt Subsidy Reimbursement</span>
              <DollarSign className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹14.80 L</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">MSDE / NSDC Claims Received</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Program Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Organization & Skill Program Identification
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{programId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Company Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Program Category</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Technical Skill Development">Technical Skill Development</option>
                  <option value="Apprenticeship Program">Apprenticeship Program</option>
                  <option value="Workplace Health & Safety">Workplace Health & Safety</option>
                  <option value="Leadership & Management">Leadership & Management</option>
                  <option value="Quality & Lean Training">Quality & Lean Training</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Program / Course Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Nodal Ministry / Authority</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={nodalAuthority}
                  onChange={(e) => setNodalAuthority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Training Provider / Institution</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={trainingProvider}
                  onChange={(e) => setTrainingProvider(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Target Participants</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={targetParticipants}
                  onChange={(e) => setTargetParticipants(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Employees">Employees</option>
                  <option value="Apprentices">Apprentices</option>
                  <option value="Contract Technicians">Contract Technicians</option>
                  <option value="Franchise Service Engineers">Franchise Service Engineers</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Training Plan & Delivery */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Training Plan, Logistics & Curriculum Delivery
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Training Mode</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={trainingMode}
                  onChange={(e) => setTrainingMode(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Classroom">Classroom</option>
                  <option value="Online">Online</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-the-Job">On-the-Job</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Certification / Outcome</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={certificationOutcome}
                  onChange={(e) => setCertificationOutcome(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Number of Participants</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="number"
                  value={participantCount}
                  onChange={(e) => setParticipantCount(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Total Training Hours</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="number"
                  value={totalHours}
                  onChange={(e) => setTotalHours(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Training Start Date</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Training End Date</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Training Budget (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={trainingBudget}
                  onChange={(e) => setTrainingBudget(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Funding / Sponsorship</label>
                  <MAICWBadge code="W" />
                </div>
                <input
                  type="text"
                  value={sponsorshipType}
                  onChange={(e) => setSponsorshipType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>

            {/* Competency Matrix */}
            <div className="mt-4">
              <label className="text-xs font-semibold text-foreground block mb-2">
                Technical Competencies Covered
              </label>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { key: "evChargingTech", label: "EV Charging Infrastructure & CCS2/Type 2" },
                  { key: "wirelessPowerTransfer", label: "Wireless Power Transfer (85 kHz WPT)" },
                  { key: "powerElectronics", label: "SiC MOSFETs & Power Inverters" },
                  { key: "embeddedControls", label: "CAN Bus, PLC & STM32 Firmware" },
                  { key: "roboticsAutomation", label: "Robotic Alignment & Vision Systems" },
                  { key: "electricalSafety", label: "IS/IEC 61851 Electrical Safety" },
                  { key: "cadDesign", label: "SolidWorks & Thermal Simulation" },
                  { key: "iotCloud", label: "OCPP 2.0.1 Cloud Protocol Integration" },
                ].map(({ key, label }) => (
                  <label
                    key={key}
                    onClick={() => toggleCompetency(key as keyof typeof competencies)}
                    className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                  >
                    <input
                      type="checkbox"
                      checked={competencies[key as keyof typeof competencies]}
                      onChange={() => {}}
                      className="h-3.5 w-3.5 rounded text-primary"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Section 3: Statutory & Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Skill Development Due Diligence & Audit Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(dueDiligence).filter(Boolean).length} / {Object.keys(dueDiligence).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5 mt-4">
              {[
                { key: "trainingProposalApproved", label: "Training Proposal / Syllabus" },
                { key: "participantListEnrolled", label: "Participant Nomination List" },
                { key: "trainerAccredited", label: "Trainer / Institution Profile" },
                { key: "schemeEligibilityVerified", label: "MSDE Scheme Eligibility Evidence" },
                { key: "budgetSanctioned", label: "Budget / Cost Estimate Sanction" },
                { key: "attendanceRegisterLive", label: "Biometric Attendance Register" },
                { key: "assessmentRecordsMapped", label: "Assessment & Grade Records" },
                { key: "nsqfCertificatesGenerated", label: "NSQF Credentials Issued" },
                { key: "stipendClaimsUploaded", label: "Apprenticeship NAPS Claims" },
                { key: "completionReportReady", label: "Training Completion Report" },
              ].map(({ key, label }) => (
                <label
                  key={key}
                  onClick={() => toggleDueDiligence(key as keyof typeof dueDiligence)}
                  className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                >
                  <input
                    type="checkbox"
                    checked={dueDiligence[key as keyof typeof dueDiligence]}
                    onChange={() => {}}
                    className="h-3.5 w-3.5 rounded text-primary"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Skill Programs Register */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Skill Development & Apprenticeship Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized register of workforce skilling programs, NSDC partnerships, and NAPS apprenticeships
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search training programs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-1.5 text-xs font-medium"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-muted-foreground border-b border-border font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Program ID</th>
                  <th className="py-2.5 px-3">Course / Program</th>
                  <th className="py-2.5 px-3">Provider</th>
                  <th className="py-2.5 px-3">Participants</th>
                  <th className="py-2.5 px-3">Budget</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredTrainings.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedItem.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.subsidy}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.provider}</td>
                    <td className="py-2.5 px-3">{item.participants}</td>
                    <td className="py-2.5 px-3 font-mono font-semibold">{item.budget}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-primary hover:underline"
                      >
                        Portal <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recommended ERP Integrations Grid */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-3 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Skill Development ERP Cross-Module Workflows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "HRM & LMS", desc: "Employee Competency Profiles" },
              { module: "Finance & Accounts", desc: "Stipend Subsidy Disbursements" },
              { module: "Safety & Compliance", desc: "Mandatory HV Safety Records" },
              { module: "Government Affairs", desc: "MSDE Scheme Discovery" },
              { module: "Manufacturing & QA", desc: "Zero Defect Operator Certs" },
              { module: "Project Management", desc: "Apprenticeship Rotation Plan" },
              { module: "Audits & Registers", desc: "Labour Inspectorate Compliance" },
            ].map(({ module, desc }) => (
              <div key={module} className="rounded-lg border border-border bg-background p-2.5">
                <div className="text-primary font-bold">{module}</div>
                <div className="text-muted-foreground text-[10px] mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

