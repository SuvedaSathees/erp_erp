import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Target,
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
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

import { openPageViewer } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";
export const Route = createFileRoute("/state/state-government/missions")({
  head: () => ({
    meta: [
      { title: "Government Missions Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage state government missions, flagship initiatives, milestones, funding references, and EV charging opportunities for Magnertia Private Limited.",
      },
    ],
  }),
  component: MissionsPage,
});

const SECTOR_OPTIONS = [
  "EV Charging Infrastructure",
  "Energy / Electricity",
  "Renewable Energy",
  "Industrial Development",
  "MSME / Startups",
  "Urban Mobility",
  "Transport Infrastructure",
  "Smart Cities / Urban Development",
  "Digital Governance",
  "Research & Innovation",
  "Environment / Sustainability",
  "Investment Promotion",
  "Skill Development",
  "Public Procurement",
  "Rural Development",
  "Other",
];

const SUPPORTING_DOCUMENTS = [
  "Official mission notification / guidelines",
  "Nodal department and implementing agency details",
  "Eligibility criteria and application instructions",
  "Company incorporation and statutory documents",
  "Project concept note / DPR / technical proposal",
  "Financial projections / funding evidence, if required",
  "Application / tender submission and acknowledgement",
  "Official approval / evaluation / milestone evidence",
];

const VALIDATION_CHECKLIST = [
  "Official mission identity and current status verified",
  "Nodal department confirmed",
  "Implementing agency responsibility checked",
  "Mission objectives and scope documented",
  "Eligibility and participation conditions reviewed",
  "Funding and budget claims supported by official sources",
  "Application deadlines and milestones recorded",
  "Technical and financial documents reviewed",
  "Internal owner and follow-up assigned",
  "Reported progress and outcomes supported by evidence",
];

const WORKFLOW_STATUS_OPTIONS = [
  "Identified",
  "Research in Progress",
  "Eligibility / Applicability Review",
  "Opportunity Assessment",
  "Documents in Preparation",
  "Ready for Submission",
  "Submitted",
  "Acknowledged",
  "Clarification Required",
  "Under Evaluation",
  "Approved / Selected",
  "Implementation in Progress",
  "On Hold",
  "Rejected / Not Eligible",
  "Completed / Closed",
];

function MissionsPage() {
  // 1. Mission Identification
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [state, setState] = useState("Tamil Nadu");
  const [missionType, setMissionType] = useState("Infrastructure Mission");
  const [missionName, setMissionName] = useState("");
  const [nodalDepartment, setNodalDepartment] = useState("");
  const [nodalOfficer, setNodalOfficer] = useState("");
  const [implementingAgencies, setImplementingAgencies] = useState("");
  const [jurisdiction, setJurisdiction] = useState("State");
  const [primarySector, setPrimarySector] = useState("");
  const [objectivesScope, setObjectivesScope] = useState("");
  const [enablingOrder, setEnablingOrder] = useState("");

  // 2. Mission Office & Source Verification
  const [officialWebsite, setOfficialWebsite] = useState("");
  const [missionHead, setMissionHead] = useState("");
  const [officialOfficeContact, setOfficialOfficeContact] = useState("");
  const [officialDesignation, setOfficialDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [officeTelephone, setOfficeTelephone] = useState("");
  const [informationSource, setInformationSource] = useState("Official government website");
  const [verificationStatus, setVerificationStatus] = useState("Pending Verification");

  // 3. Sector Mapping & Strategic Alignment
  const [selectedSectors, setSelectedSectors] = useState<Record<string, boolean>>({
    "EV Charging Infrastructure": true,
    "Energy / Electricity": true,
  });
  const [engagementPurpose, setEngagementPurpose] = useState(
    "Project / Infrastructure Opportunity"
  );
  const [subProgrammeName, setSubProgrammeName] = useState("");
  const [opportunityProject, setOpportunityProject] = useState("");

  // 4. Funding, Timeline & Execution
  const [budgetReference, setBudgetReference] = useState("");
  const [projectReference, setProjectReference] = useState("");
  const [startDate, setStartDate] = useState("");
  const [targetCompletion, setTargetCompletion] = useState("");
  const [currentMilestone, setCurrentMilestone] = useState("");
  const [progress, setProgress] = useState("");
  const [priority, setPriority] = useState("High");
  const [internalOwner, setInternalOwner] = useState("");
  const [workflowStatus, setWorkflowStatus] = useState("Identified");
  const [followupDate, setFollowupDate] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  // Checklists state
  const [docChecked, setDocChecked] = useState<Record<number, boolean>>({});
  const [valChecked, setValChecked] = useState<Record<number, boolean>>({});

  // Milestone / Activity History state
  const [activities, setActivities] = useState<
    Array<{ id: string; date: string; note: string; author: string }>
  >([]);
  const [newActivityNote, setNewActivityNote] = useState("");

  const toggleSector = (sector: string) => {
    setSelectedSectors((prev) => ({ ...prev, [sector]: !prev[sector] }));
  };

  const toggleDoc = (index: number) => {
    setDocChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleVal = (index: number) => {
    setValChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const docCheckedCount = Object.values(docChecked).filter(Boolean).length;
  const valCheckedCount = Object.values(valChecked).filter(Boolean).length;

  const handleAddActivity = () => {
    if (!newActivityNote.trim()) {
      toast.error("Type a note first.");
      return;
    }
    const item = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      note: newActivityNote.trim(),
      author: internalOwner || "Mission Lead",
    };
    setActivities([item, ...activities]);
    setNewActivityNote("");
    toast.success("Milestone / activity logged");
  };

  const handleCopyJSON = () => {
    const payload = {
      company,
      state,
      missionType,
      missionName,
      nodalDepartment,
      nodalOfficer,
      implementingAgencies,
      jurisdiction,
      primarySector,
      objectivesScope,
      enablingOrder,
      officialWebsite,
      missionHead,
      officialOfficeContact,
      officialDesignation,
      officialEmail,
      officeTelephone,
      informationSource,
      verificationStatus,
      selectedSectors: Object.keys(selectedSectors).filter((k) => selectedSectors[k]),
      engagementPurpose,
      subProgrammeName,
      opportunityProject,
      budgetReference,
      projectReference,
      startDate,
      targetCompletion,
      currentMilestone,
      progress: `${progress}% (internal estimate)`,
      priority,
      internalOwner,
      workflowStatus,
      followupDate,
      internalNotes,
      documentReadiness: `${docCheckedCount} / ${SUPPORTING_DOCUMENTS.length}`,
      validationCompletion: `${valCheckedCount} / ${VALIDATION_CHECKLIST.length}`,
      activities,
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Mission Record copied to clipboard as JSON");
  };

  const handlePreview = () => {
    openPageViewer("Preview Record");
  };

  const handleReset = () => {
    setCompany("Magnertia Private Limited");
    setState("Tamil Nadu");
    setMissionType("Infrastructure Mission");
    setMissionName("");
    setNodalDepartment("");
    setNodalOfficer("");
    setImplementingAgencies("");
    setJurisdiction("State");
    setPrimarySector("");
    setObjectivesScope("");
    setEnablingOrder("");
    setOfficialWebsite("");
    setMissionHead("");
    setOfficialOfficeContact("");
    setOfficialDesignation("");
    setOfficialEmail("");
    setOfficeTelephone("");
    setInformationSource("Official government website");
    setVerificationStatus("Pending Verification");
    setSelectedSectors({
      "EV Charging Infrastructure": true,
      "Energy / Electricity": true,
    });
    setEngagementPurpose("Project / Infrastructure Opportunity");
    setSubProgrammeName("");
    setOpportunityProject("");
    setBudgetReference("");
    setProjectReference("");
    setStartDate("");
    setTargetCompletion("");
    setCurrentMilestone("");
    setProgress("0");
    setPriority("High");
    setInternalOwner("");
    setWorkflowStatus("Identified");
    setFollowupDate("");
    setInternalNotes("");
    setDocChecked({});
    setValChecked({});
    setActivities([]);
    setNewActivityNote("");
    toast.info("Missions Form reset to default values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Missions"
      description="Mission directory · Flagship government initiatives · Partnership tracking"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Module Header & Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                State Government
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {verificationStatus}
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {workflowStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path:{" "}
              <span className="font-semibold text-foreground">
                Government Affairs → State Government → Missions
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Record ID
            </div>
            <div className="font-mono text-xs font-bold text-primary">Generated by ERP</div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Completion:</span>
              <span className="font-semibold text-foreground">{progress}%</span>
            </div>
          </div>
        </div>

        {/* Informative Guidance Banner */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-200">
          <p>
            Use this register to map government initiatives to the company&apos;s EV charging
            infrastructure, technology development, manufacturing, and public-sector opportunities.
            Verify mission guidelines, implementing arrangements, funding conditions, and
            eligibility through official publications.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form Fields (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Mission Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    1
                  </span>
                  Mission Identification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Company / Legal Entity<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    State / Union Territory<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Mission Type<RequiredMark /></label>
                  <select
                    value={missionType}
                    onChange={(e) => setMissionType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Infrastructure Mission">Infrastructure Mission</option>
                    <option value="Flagship State Mission">Flagship State Mission</option>
                    <option value="Innovation & Technology Mission">
                      Innovation & Technology Mission
                    </option>
                    <option value="Clean Mobility Mission">Clean Mobility Mission</option>
                    <option value="Smart City / Urban Mission">Smart City / Urban Mission</option>
                    <option value="Interdepartmental Task Force">Interdepartmental Task Force</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Official Mission Name<RequiredMark />
                  </label>
                  <input
                    type="text"
                    value={missionName}
                    onChange={(e) => setMissionName(e.target.value)}
                    placeholder="e.g. Tamil Nadu E-Mobility Mission / Smart Mobility Task Force"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Nodal Department</label>
                  <input
                    type="text"
                    value={nodalDepartment}
                    onChange={(e) => setNodalDepartment(e.target.value)}
                    placeholder="e.g. Transport / Energy Department"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Nodal Officer / Mission Directorate
                  </label>
                  <input
                    type="text"
                    value={nodalOfficer}
                    onChange={(e) => setNodalOfficer(e.target.value)}
                    placeholder="Name / Designation"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Implementing Agency / Agencies
                  </label>
                  <input
                    type="text"
                    value={implementingAgencies}
                    onChange={(e) => setImplementingAgencies(e.target.value)}
                    placeholder="e.g. TEDA, TANGEDCO, SIPCOT"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Jurisdiction<RequiredMark /></label>
                  <select
                    value={jurisdiction}
                    onChange={(e) => setJurisdiction(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="State">State</option>
                    <option value="District">District</option>
                    <option value="Corridor / Regional">Corridor / Regional</option>
                    <option value="Selected Municipal Cities">Selected Municipal Cities</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">Primary Sector</label>
                  <input
                    type="text"
                    value={primarySector}
                    onChange={(e) => setPrimarySector(e.target.value)}
                    placeholder="EV Infrastructure / Energy Transition / Clean Transportation"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Mission Objectives & Scope
                  </label>
                  <textarea
                    rows={2}
                    value={objectivesScope}
                    onChange={(e) => setObjectivesScope(e.target.value)}
                    placeholder="Key mission targets, infrastructure rollout goals, charging hub targets..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-foreground">
                    Enabling Government Order / Policy / Guidelines
                  </label>
                  <input
                    type="text"
                    value={enablingOrder}
                    onChange={(e) => setEnablingOrder(e.target.value)}
                    placeholder="e.g. G.O. (Ms) No. 12, Transport Dept / Tamil Nadu EV Policy 2023"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Mission Office & Source Verification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    2
                  </span>
                  Mission Office & Source Verification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Official Mission / Department Website
                  </label>
                  <input
                    type="text"
                    value={officialWebsite}
                    onChange={(e) => setOfficialWebsite(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Mission Head</label>
                  <input
                    type="text"
                    value={missionHead}
                    onChange={(e) => setMissionHead(e.target.value)}
                    placeholder="Director / Mission Director"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Office Contact
                  </label>
                  <input
                    type="text"
                    value={officialOfficeContact}
                    onChange={(e) => setOfficialOfficeContact(e.target.value)}
                    placeholder="Project Manager / Officer"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Official Designation
                  </label>
                  <input
                    type="text"
                    value={officialDesignation}
                    onChange={(e) => setOfficialDesignation(e.target.value)}
                    placeholder="e.g. Additional Director (Tech)"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Official Email</label>
                  <input
                    type="email"
                    value={officialEmail}
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    placeholder="mission@tn.gov.in"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Office Telephone</label>
                  <input
                    type="text"
                    value={officeTelephone}
                    onChange={(e) => setOfficeTelephone(e.target.value)}
                    placeholder="044-25670000"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Information Source<RequiredMark />
                  </label>
                  <select
                    value={informationSource}
                    onChange={(e) => setInformationSource(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Official government website">
                      Official government website
                    </option>
                    <option value="Government Order / Notification">
                      Government Order / Notification
                    </option>
                    <option value="Policy Document">Policy Document</option>
                    <option value="Press Information Bureau">Press Information Bureau</option>
                    <option value="Other Verified Source">Other Verified Source</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Verification Status<RequiredMark />
                  </label>
                  <select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Verified — Active">Verified — Active</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Closed / Sunset">Closed / Sunset</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: Sector Mapping & Strategic Alignment */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    3
                  </span>
                  Sector Mapping & Strategic Alignment
                </h3>
              </div>

              <div className="text-xs text-muted-foreground">
                Select all areas that align with the mission&apos;s published objectives.
              </div>

              <div className="grid gap-2 sm:grid-cols-3">
                {SECTOR_OPTIONS.map((sec) => (
                  <label
                    key={sec}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border p-2 text-xs cursor-pointer transition-colors",
                      selectedSectors[sec]
                        ? "border-primary/40 bg-primary/5 text-foreground font-semibold"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!selectedSectors[sec]}
                      onChange={() => toggleSector(sec)}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                    <span>{sec}</span>
                  </label>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Engagement Purpose<RequiredMark />
                  </label>
                  <select
                    value={engagementPurpose}
                    onChange={(e) => setEngagementPurpose(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Project / Infrastructure Opportunity">
                      Project / Infrastructure Opportunity
                    </option>
                    <option value="Pilot Deployment / Demonstration">
                      Pilot Deployment / Demonstration
                    </option>
                    <option value="Technology Partnership">Technology Partnership</option>
                    <option value="Grant / Subsidy Application">
                      Grant / Subsidy Application
                    </option>
                    <option value="Public Procurement / Tender Participation">
                      Public Procurement / Tender Participation
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Scheme / Sub-programme Name
                  </label>
                  <input
                    type="text"
                    value={subProgrammeName}
                    onChange={(e) => setSubProgrammeName(e.target.value)}
                    placeholder="e.g. Highway EV Fast Charging Corridor Component"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Opportunity / Proposed Project<RequiredMark />
                  </label>
                  <textarea
                    rows={2}
                    value={opportunityProject}
                    onChange={(e) => setOpportunityProject(e.target.value)}
                    placeholder="Describe specific pilot project, wireless EV charging deployment, or proposal..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Funding, Timeline & Execution */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    4
                  </span>
                  Funding, Timeline & Execution
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Budget / Funding Reference
                  </label>
                  <input
                    type="text"
                    value={budgetReference}
                    onChange={(e) => setBudgetReference(e.target.value)}
                    placeholder="e.g. State Budget 2026-27 Item 412"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Application / Mission / Project Reference
                  </label>
                  <input
                    type="text"
                    value={projectReference}
                    onChange={(e) => setProjectReference(e.target.value)}
                    placeholder="e.g. MSN-PRJ-2026-004"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Start / Submission Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Deadline / Target Completion
                  </label>
                  <input
                    type="date"
                    value={targetCompletion}
                    onChange={(e) => setTargetCompletion(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Current Milestone</label>
                  <input
                    type="text"
                    value={currentMilestone}
                    onChange={(e) => setCurrentMilestone(e.target.value)}
                    placeholder="e.g. Feasibility & Route Survey"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Estimated Execution Progress ({progress}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={(e) => setProgress(e.target.value)}
                    className="mt-2 w-full accent-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="High">High</option>
                    <option value="Normal">Normal</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Internal Owner<RequiredMark /></label>
                  <input
                    type="text"
                    value={internalOwner}
                    onChange={(e) => setInternalOwner(e.target.value)}
                    placeholder="Project Lead"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Workflow Status</label>
                  <select
                    value={workflowStatus}
                    onChange={(e) => setWorkflowStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    {WORKFLOW_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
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
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-foreground">
                    Internal Notes / Next Actions
                  </label>
                  <textarea
                    rows={2}
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    placeholder="Milestone achievements, coordination notes..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Activity History */}
              <div className="pt-4 border-t border-border space-y-3">
                <h4 className="text-xs font-bold text-foreground">
                  Milestone / Activity History
                </h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newActivityNote}
                    onChange={(e) => setNewActivityNote(e.target.value)}
                    placeholder="Add milestone note..."
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddActivity}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Milestone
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
                  Document readiness: {docCheckedCount} / {SUPPORTING_DOCUMENTS.length}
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

            {/* Section 6: Internal Validation Checklist */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                    6
                  </span>
                  Internal Validation Checklist
                </h3>
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Validation completion: {valCheckedCount} / {VALIDATION_CHECKLIST.length}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {VALIDATION_CHECKLIST.map((item, idx) => (
                  <label
                    key={idx}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-2.5 text-xs cursor-pointer transition-colors",
                      valChecked[idx]
                        ? "border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20 text-foreground font-medium"
                        : "border-border text-muted-foreground hover:bg-accent/40"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={!!valChecked[idx]}
                      onChange={() => toggleVal(idx)}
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
                  <div className="font-semibold text-foreground">{company}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Mission:</span>
                  <div className="font-semibold text-foreground">
                    {missionName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">State / Jurisdiction:</span>
                  <div className="font-semibold text-foreground">
                    {state} / {jurisdiction}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Mission Type:</span>
                  <div className="font-semibold text-foreground">{missionType}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Nodal Department:</span>
                  <div className="font-semibold text-foreground">
                    {nodalDepartment || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Implementing Agency:</span>
                  <div className="font-semibold text-foreground">
                    {implementingAgencies || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Legal Basis:</span>
                  <div className="font-semibold text-foreground">
                    {enablingOrder || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Verification:</span>
                  <div className="font-semibold text-foreground">{verificationStatus}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Engagement Purpose:</span>
                  <div className="font-semibold text-foreground">{engagementPurpose}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Scheme / Sub-programme:</span>
                  <div className="font-semibold text-foreground">
                    {subProgrammeName || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Opportunity:</span>
                  <div className="font-semibold text-foreground text-[11px] leading-relaxed">
                    {opportunityProject || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Budget / Funding Reference:</span>
                  <div className="font-semibold text-foreground">
                    {budgetReference || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Current Milestone:</span>
                  <div className="font-semibold text-foreground">
                    {currentMilestone || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Progress:</span>
                  <div className="font-semibold text-foreground">
                    {progress}% (internal estimate)
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Start / Deadline:</span>
                  <div className="font-semibold text-foreground">
                    {startDate || "Not entered"} / {targetCompletion || "Not entered"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Priority / Status:</span>
                  <div className="font-semibold text-foreground">
                    {priority} / {workflowStatus}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Internal Owner:</span>
                  <div className="font-semibold text-foreground">
                    {internalOwner || "Not assigned"}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Next Follow-up:</span>
                  <div className="font-semibold text-foreground">
                    {followupDate || "Not scheduled"}
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <span className="text-muted-foreground">Document / Validation Progress:</span>
                  <div className="font-bold text-foreground">
                    {docCheckedCount}/8 · {valCheckedCount}/10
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
                  mission details, establish funding eligibility, submit applications, or save records
                  permanently. Persistent storage, access controls, document uploads, reminders, and
                  external government integrations require authorised ERP services.
                </p>
              </div>

              {/* Suggested Next Module */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                <div className="text-[11px] text-muted-foreground">Suggested next module:</div>
                <div className="font-semibold text-foreground mt-0.5 flex items-center gap-1 text-primary">
                  <span>Government Programmes</span>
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
