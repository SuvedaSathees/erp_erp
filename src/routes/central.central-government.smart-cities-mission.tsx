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
  Zap,
  TrendingUp,
  Search,
  Radio,
  Cpu,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/smart-cities-mission")({
  head: () => ({
    meta: [
      { title: "Smart Cities Mission · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, evaluate, and manage Smart Cities Mission opportunities for Magnertia Private Limited, covering municipal EV charging infrastructure, smart mobility, IoT grid integration, and PPP urban concessions.",
      },
    ],
  }),
  component: SmartCitiesMissionPage,
});

function MAICWBadge({ code }: { code: "M" | "A" | "I" | "C" | "W" }) {
  const configs = {
    M: { label: "M", bg: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900", title: "Mandatory" },
    A: { label: "A", bg: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900", title: "Auto" },
    I: { label: "I", bg: "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-900", title: "Input" },
    C: { label: "C", bg: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900", title: "Calculated" },
    W: { label: "W", bg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900", title: "Workflow" },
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

const SAMPLE_PROJECTS = [
  {
    id: "SCM-2026-0001",
    name: "Coimbatore Smart City Public EV Charging Network",
    category: "EV Charging Infrastructure",
    city: "Coimbatore",
    state: "Tamil Nadu",
    location: "RS Puram, Gandhipuram & Airport Nodes",
    authority: "Coimbatore Smart City Limited (CSCL)",
    rfpRef: "CSCL/EV/2026/RFP-09",
    status: "Bid Preparation",
    deadline: "2026-12-15",
    projectCost: "₹18.50 Cr",
    magnertiaBid: "₹14.20 Cr",
    website: "https://smartcities.gov.in",
  },
  {
    id: "SCM-2026-0002",
    name: "Pune Smart City Fleet Wireless Charging Corridor",
    category: "Smart Mobility & Transport",
    city: "Pune",
    state: "Maharashtra",
    location: "Baner-Balewadi High Street & Bus Depots",
    authority: "Pune Smart City Development Corporation (PSCDCL)",
    rfpRef: "PSCDCL/MOB/2025/112",
    status: "Tender Published",
    deadline: "2026-11-30",
    projectCost: "₹32.00 Cr",
    magnertiaBid: "₹26.50 Cr",
    website: "https://punesmartcity.in",
  },
  {
    id: "SCM-2026-0003",
    name: "Bhubaneswar Smart Energy & EV Hub Integration",
    category: "Smart Energy Management",
    city: "Bhubaneswar",
    state: "Odisha",
    location: "Railway Station Plaza & Infocity",
    authority: "Bhubaneswar Smart City Limited (BSCL)",
    rfpRef: "BSCL/ENERGY/44-A",
    status: "Under Evaluation",
    deadline: "2027-01-20",
    projectCost: "₹12.00 Cr",
    magnertiaBid: "₹9.80 Cr",
    website: "https://smartcitybhubaneswar.gov.in",
  },
  {
    id: "SCM-2026-0004",
    name: "Surat Smart City IoT Microgrid Charging Infrastructure",
    category: "IoT & Digital Infrastructure",
    city: "Surat",
    state: "Gujarat",
    location: "BRTS Terminals & Diamond Bourse Complex",
    authority: "Surat Smart City Development Ltd (SSCDL)",
    rfpRef: "SSCDL/IOT-EV/2026/03",
    status: "Awarded",
    deadline: "2026-08-10",
    projectCost: "₹24.00 Cr",
    magnertiaBid: "₹19.50 Cr",
    website: "https://suratsmartcity.com",
  },
];

export function SmartCitiesMissionPage() {
  const [selectedProject, setSelectedProject] = useState(SAMPLE_PROJECTS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [projectId, setProjectId] = useState("SCM-2026-0001");
  const [projectName, setProjectName] = useState(SAMPLE_PROJECTS[0].name);
  const [category, setCategory] = useState(SAMPLE_PROJECTS[0].category);
  const [city, setCity] = useState(SAMPLE_PROJECTS[0].city);
  const [stateUt, setStateUt] = useState(SAMPLE_PROJECTS[0].state);
  const [location, setLocation] = useState(SAMPLE_PROJECTS[0].location);
  const [authority, setAuthority] = useState(SAMPLE_PROJECTS[0].authority);
  const [rfpRef, setRfpRef] = useState(SAMPLE_PROJECTS[0].rfpRef);
  const [projectStatus, setProjectStatus] = useState("Bid Preparation");
  const [deadline, setDeadline] = useState(SAMPLE_PROJECTS[0].deadline);
  const [projectCost, setProjectCost] = useState("18,50,00,000");
  const [magnertiaBid, setMagnertiaBid] = useState("14,20,00,000");
  const [revenueModel, setRevenueModel] = useState("PPP Concession (Capex Subsidy + User Fee Sharing)");
  const [subsidiesStatus, setSubsidiesStatus] = useState("Central Smart City Grant 50% + State ULB Equity");
  const [website, setWebsite] = useState(SAMPLE_PROJECTS[0].website);
  const [contactPerson, setContactPerson] = useState("Chief Technology Officer, Smart City SPV");

  // Deliverables Checklist
  const [deliverables, setDeliverables] = useState({
    publicEvStations: true,
    roboticWireless: true,
    fleetChargingHubs: true,
    solarIntegration: true,
    iotTelematics: true,
    gridLoadBalancing: true,
    softwarePlatform: true,
    omServices: true,
    oemSupply: false,
    pppConcession: true,
  });

  // Due Diligence Checklist
  const [dueDiligence, setDueDiligence] = useState({
    rfpDocumentStudied: true,
    siteFeasibilityCompleted: true,
    discomSubstationNOC: true,
    emdBankGuaranteeReady: true,
    consortiumMOUExecuted: true,
    technicalBidPrepared: false,
    financialModelApproved: true,
    cybersecurityAuditDone: true,
  });

  const toggleDeliverable = (k: keyof typeof deliverables) => {
    setDeliverables((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const toggleDueDiligence = (k: keyof typeof dueDiligence) => {
    setDueDiligence((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_PROJECTS[0]) => {
    setSelectedProject(item);
    setProjectId(item.id);
    setProjectName(item.name);
    setCategory(item.category);
    setCity(item.city);
    setStateUt(item.state);
    setLocation(item.location);
    setAuthority(item.authority);
    setRfpRef(item.rfpRef);
    setProjectStatus(item.status);
    setDeadline(item.deadline);
    setProjectCost(item.projectCost.replace(/[^0-9.]/g, "") + "0000000");
    setMagnertiaBid(item.magnertiaBid.replace(/[^0-9.]/g, "") + "0000000");
    setWebsite(item.website);
    toast.info(`Loaded Smart City project: ${item.city}`);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Smart Cities Mission",
      projectId,
      projectName,
      category,
      city,
      stateUt,
      location,
      authority,
      rfpRef,
      projectStatus,
      deadline,
      projectCost,
      magnertiaBid,
      revenueModel,
      subsidiesStatus,
      deliverables,
      dueDiligence,
      website,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Smart City project record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save smart Cities Mission project record");
  };

  const filteredProjects = SAMPLE_PROJECTS.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Smart Cities Mission"
      description="Register, evaluate, and manage Smart Cities Mission opportunities for Magnertia Private Limited, covering municipal EV charging infrastructure, smart mobility, IoT grid integration, and PPP urban concessions."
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
                Smart Cities Mission
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {projectStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; Smart Cities Mission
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
              Copy Project Record
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Save Record
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Smart Cities Tracked</span>
              <Building2 className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100 Cities</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">12 RFP Opportunities Live</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Magnertia Pipeline Value</span>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹70.00 Cr</div>
            <div className="mt-1 text-xs text-muted-foreground">Active Bids across 4 Municipalities</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Wireless EV Stations</span>
              <Zap className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">185 Nodes</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Integrated Command Center (ICCC) Ready</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Bid Readiness</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">88% Ready</div>
            <div className="mt-1 text-xs text-muted-foreground">Discom NOCs & EMDs Secured</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Project Identification & Location */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Project Identification & Urban Location
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{projectId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Project Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Project Category</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="EV Charging Infrastructure">EV Charging Infrastructure</option>
                  <option value="Smart Mobility & Transport">Smart Mobility & Transport</option>
                  <option value="Smart Energy Management">Smart Energy Management</option>
                  <option value="IoT & Digital Infrastructure">IoT & Digital Infrastructure</option>
                  <option value="Smart Street Lighting">Smart Street Lighting</option>
                  <option value="Urban Infrastructure">Urban Infrastructure</option>
                  <option value="Integrated Command & Control Centre">Integrated Command & Control Centre</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">City / Urban Local Body</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">State / Union Territory</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={stateUt}
                  onChange={(e) => setStateUt(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Project Location / Sites</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Project Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={projectStatus}
                  onChange={(e) => setProjectStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Identified">Identified</option>
                  <option value="Under Evaluation">Under Evaluation</option>
                  <option value="Stakeholder Discussion">Stakeholder Discussion</option>
                  <option value="Tender Published">Tender Published</option>
                  <option value="Bid Preparation">Bid Preparation</option>
                  <option value="Bid Submitted">Bid Submitted</option>
                  <option value="Awarded">Awarded</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Authority & Administration */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Authority, RFP Reference & Administration
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Smart City SPV / ULB Authority</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={authority}
                  onChange={(e) => setAuthority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">RFP / Tender Reference</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={rfpRef}
                  onChange={(e) => setRfpRef(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-semibold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Bid Submission Deadline</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-rose-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Official Website / Portal</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Magnertia Business Requirements */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Project Deliverables & Commercial Value
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-2">
                  Project Deliverables & Technical Scope
                </label>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { key: "publicEvStations", label: "Public EV Fast Chargers" },
                    { key: "roboticWireless", label: "Robotic Wireless Chargers" },
                    { key: "fleetChargingHubs", label: "Fleet Depots & Bus Hubs" },
                    { key: "solarIntegration", label: "Solar Canopies & Storage" },
                    { key: "iotTelematics", label: "IoT Telematics & OCPI 2.2" },
                    { key: "gridLoadBalancing", label: "Dynamic Grid Load Balancing" },
                    { key: "softwarePlatform", label: "ICCC Central Cloud CMS" },
                    { key: "omServices", label: "10-Year O&M SLA" },
                    { key: "oemSupply", label: "Hardware OEM Supply" },
                    { key: "pppConcession", label: "PPP Urban Concession" },
                  ].map(({ key, label }) => (
                    <label
                      key={key}
                      onClick={() => toggleDeliverable(key as keyof typeof deliverables)}
                      className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                    >
                      <input
                        type="checkbox"
                        checked={deliverables[key as keyof typeof deliverables]}
                        onChange={() => {}}
                        className="h-3.5 w-3.5 rounded text-primary"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Estimated Total Project Cost (₹)</label>
                    <MAICWBadge code="I" />
                  </div>
                  <input
                    type="text"
                    value={projectCost}
                    onChange={(e) => setProjectCost(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Magnertia Bid Value (₹)</label>
                    <MAICWBadge code="I" />
                  </div>
                  <input
                    type="text"
                    value={magnertiaBid}
                    onChange={(e) => setMagnertiaBid(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Revenue Model</label>
                    <MAICWBadge code="M" />
                  </div>
                  <input
                    type="text"
                    value={revenueModel}
                    onChange={(e) => setRevenueModel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                RFP Due Diligence & Technical Readiness Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(dueDiligence).filter(Boolean).length} / {Object.keys(dueDiligence).length} Cleared
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "rfpDocumentStudied", label: "RFP Specifications & BOQ Verified" },
                { key: "siteFeasibilityCompleted", label: "Physical Geo-tagged Site Survey Done" },
                { key: "discomSubstationNOC", label: "State Discom Grid NOC Feasibility" },
                { key: "emdBankGuaranteeReady", label: "EMD & Bid Security BG Secured" },
                { key: "consortiumMOUExecuted", label: "Lead EPC Partner MOU Executed" },
                { key: "technicalBidPrepared", label: "OCPP 2.0.1 Compliance Certification" },
                { key: "financialModelApproved", label: "IRR & Debt-Equity Model Approved" },
                { key: "cybersecurityAuditDone", label: "CERT-In Cloud Data Hosting Compliance" },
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

        {/* Smart Cities Opportunity Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">5</span>
                Smart Cities Mission Opportunity Pipeline
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Evaluated municipal EV charging networks, smart mobility tenders, and urban digital projects
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search smart cities, RFPs..."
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
                  <th className="py-2.5 px-3">Project ID</th>
                  <th className="py-2.5 px-3">Project & City</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Authority</th>
                  <th className="py-2.5 px-3">Bid Value</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredProjects.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedProject.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.city}, {item.state}</div>
                    </td>
                    <td className="py-2.5 px-3">{item.category}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.authority}</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-600 font-semibold">{item.magnertiaBid}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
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
                        SPV <ExternalLink className="h-3 w-3" />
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
            ERP Submodule Cross-Functional Workflow
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Tenders & Procurement", desc: "GeM & eProcurement Bid" },
              { module: "Power Connection", desc: "HT Discom Energization" },
              { module: "Single Window Clearance", desc: "Municipal Right of Way" },
              { module: "IoT Telematics", desc: "OCPP 2.0.1 Cloud Protocol" },
              { module: "Asset Management", desc: "EVSE Charger Telemetry" },
              { module: "Billing & Concessions", desc: "Escrow Tariff Settlement" },
              { module: "Legal & Contracts", desc: "SPV Concession Agreement" },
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

