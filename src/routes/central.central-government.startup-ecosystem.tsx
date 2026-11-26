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
  Rocket,
  Award,
  TrendingUp,
  Search,
  Sparkles,
  DollarSign,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/startup-ecosystem")({
  head: () => ({
    meta: [
      { title: "Startup Ecosystem · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, evaluate, and manage startup ecosystem opportunities for Magnertia Private Limited, covering Startup India, DPIIT Recognition, Seed Fund Scheme (SISFS), incubators, and innovation grants.",
      },
    ],
  }),
  component: StartupEcosystemPage,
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

const SAMPLE_PROGRAMS = [
  {
    id: "STP-2026-0001",
    name: "DPIIT Startup India Recognition",
    category: "DPIIT Recognition",
    nodalAuthority: "Department for Promotion of Industry and Internal Trade (DPIIT)",
    incubator: "Startup India Hub, Invest India",
    refNo: "DIPP142891",
    status: "Approved",
    fundingType: "Tax Exemption (Sec 80-IAC) & Patent Fast-Track",
    grantValue: "₹0 (Statutory Exemption)",
    website: "https://www.startupindia.gov.in",
  },
  {
    id: "STP-2026-0002",
    name: "Startup India Seed Fund Scheme (SISFS)",
    category: "Seed Fund",
    nodalAuthority: "DPIIT / National Startup Advisory Council",
    incubator: "IIT Madras Incubation Cell (IITMIC)",
    refNo: "SISFS/IITM/EV-042",
    status: "Approved",
    fundingType: "Convertible Debenture / Seed Grant",
    grantValue: "₹50.00 Lakhs",
    website: "https://seedfund.startupindia.gov.in",
  },
  {
    id: "STP-2026-0003",
    name: "MeitY TIDE 2.0 Scale-up Grant",
    category: "Innovation Program",
    nodalAuthority: "Ministry of Electronics & Information Technology (MeitY)",
    incubator: "Atal Incubation Centre (AIC-PECF)",
    refNo: "MEITY/TIDE2/MAG-88",
    status: "Application Submitted",
    fundingType: "Product Commercialization Grant",
    grantValue: "₹30.00 Lakhs",
    website: "https://meitystartuphub.in",
  },
  {
    id: "STP-2026-0004",
    name: "Tamil Nadu Startup Seed Grant Fund (TANSEED 5.0)",
    category: "Incubator",
    nodalAuthority: "StartupTN / Tamil Nadu Startup and Innovation Mission (TANSIM)",
    incubator: "TANSIM Regional Hub (Coimbatore)",
    refNo: "TNSEED-2026-EV-19",
    status: "Eligibility Verification",
    fundingType: "Green Tech Seed Grant",
    grantValue: "₹15.00 Lakhs",
    website: "https://startuptn.in",
  },
];

export function StartupEcosystemPage() {
  const [selectedProg, setSelectedProg] = useState(SAMPLE_PROGRAMS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [recordId, setRecordId] = useState("STP-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [cinNumber, setCinNumber] = useState("U29308TN2024PTC168921");
  const [sector, setSector] = useState("EV Technology & Clean Mobility");
  const [startupStage, setStartupStage] = useState("Product Launch Stage");
  const [stateUt, setStateUt] = useState("Tamil Nadu");
  const [cityDistrict, setCityDistrict] = useState("Namakkal / Chennai");
  const [programCategory, setProgramCategory] = useState("DPIIT Recognition");
  const [programName, setProgramName] = useState(SAMPLE_PROGRAMS[0].name);
  const [nodalAuthority, setNodalAuthority] = useState(SAMPLE_PROGRAMS[0].nodalAuthority);
  const [incubatorName, setIncubatorName] = useState(SAMPLE_PROGRAMS[0].incubator);
  const [appNumber, setAppNumber] = useState(SAMPLE_PROGRAMS[0].refNo);
  const [status, setStatus] = useState("Approved");
  const [fundingInstrument, setFundingInstrument] = useState("Seed Grant & Tax Exemption");
  const [requestedAmount, setRequestedAmount] = useState("50,00,000");
  const [approvedAmount, setApprovedAmount] = useState("50,00,000");
  const [amountUtilized, setAmountUtilized] = useState("32,00,000");
  const [deliverables, setDeliverables] = useState(
    "Field-validated prototype of 22kW bidirectional robotic wireless charger, complete with ARAI safety certification and BIS compliance."
  );
  const [website, setWebsite] = useState(SAMPLE_PROGRAMS[0].website);

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    dpitRecognized: true,
    sec80iacApplied: true,
    patentFastTrackFiled: true,
    gemExemptionClaimed: true,
    sisfsGrantSanctioned: true,
    esopSchemeFramed: true,
    angelTaxExemption: true,
    auditedFinancialsUploaded: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_PROGRAMS[0]) => {
    setSelectedProg(item);
    setRecordId(item.id);
    setProgramName(item.name);
    setProgramCategory(item.category);
    setNodalAuthority(item.nodalAuthority);
    setIncubatorName(item.incubator);
    setAppNumber(item.refNo);
    setStatus(item.status);
    setFundingInstrument(item.fundingType);
    setWebsite(item.website);
    toast.info(`Loaded program: ${item.name}`);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Startup Ecosystem",
      recordId,
      companyName,
      cinNumber,
      sector,
      startupStage,
      stateUt,
      cityDistrict,
      programCategory,
      programName,
      nodalAuthority,
      incubatorName,
      appNumber,
      status,
      fundingInstrument,
      requestedAmount,
      approvedAmount,
      amountUtilized,
      deliverables,
      checklist,
      website,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Startup ecosystem record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save startup ecosystem master record");
  };

  const filteredPrograms = SAMPLE_PROGRAMS.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.incubator.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Startup Ecosystem"
      description="Register, evaluate, and manage startup ecosystem opportunities for Magnertia Private Limited, covering Startup India, DPIIT Recognition, Seed Fund Scheme (SISFS), incubators, and innovation grants."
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
                Startup Ecosystem
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {status}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; Startup Ecosystem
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
              Copy Startup Record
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
              <span>DPIIT Recognition</span>
              <Rocket className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">DIPP142891</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Recognized Startup Entity</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Seed & Grant Capital</span>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹95.00 L</div>
            <div className="mt-1 text-xs text-muted-foreground">Sanctioned across SISFS & MeitY</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>GeM Startup Runway</span>
              <Award className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Eligible</div>
            <div className="mt-1 text-xs text-muted-foreground">Prior Turnover & Experience Exempt</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>IP & Patent Rebate</span>
              <Sparkles className="h-4 w-4 text-purple-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">80% Rebate</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Fast-Track Patent Examination</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Startup Identification & Profile */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Startup Identification & Entity Profile
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{recordId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Startup / Company Name</label>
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
                  <label className="text-xs font-semibold text-foreground">CIN / Registration Number</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={cinNumber}
                  onChange={(e) => setCinNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Industry / Sector</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Startup Stage</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={startupStage}
                  onChange={(e) => setStartupStage(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Idea Stage">Idea Stage</option>
                  <option value="Proof of Concept">Proof of Concept</option>
                  <option value="Prototype / MVP">Prototype / MVP</option>
                  <option value="Product Launch Stage">Product Launch Stage</option>
                  <option value="Revenue / Growth Stage">Revenue / Growth Stage</option>
                  <option value="Scale-up Stage">Scale-up Stage</option>
                </select>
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
                  <label className="text-xs font-semibold text-foreground">City / District</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={cityDistrict}
                  onChange={(e) => setCityDistrict(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Program & Authority Details */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Startup Program & Nodal Authority
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Program Category</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={programCategory}
                  onChange={(e) => setProgramCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Startup India">Startup India</option>
                  <option value="DPIIT Recognition">DPIIT Recognition</option>
                  <option value="Seed Fund">Seed Fund</option>
                  <option value="Incubator">Incubator</option>
                  <option value="Accelerator">Accelerator</option>
                  <option value="Innovation Program">Innovation Program</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Program / Scheme Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={programName}
                  onChange={(e) => setProgramName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Nodal Authority / Operator</label>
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
                  <label className="text-xs font-semibold text-foreground">Incubator / Accelerator Name</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={incubatorName}
                  onChange={(e) => setIncubatorName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Application / Recognition No.</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={appNumber}
                  onChange={(e) => setAppNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Application Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Identified">Identified</option>
                  <option value="Under Evaluation">Under Evaluation</option>
                  <option value="Eligibility Verification">Eligibility Verification</option>
                  <option value="Application in Progress">Application in Progress</option>
                  <option value="Application Submitted">Application Submitted</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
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

          {/* Section 3: Funding & Deliverables */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Funding, Grant Value & Milestone Deliverables
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Funding Instrument</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={fundingInstrument}
                  onChange={(e) => setFundingInstrument(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Requested Amount (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={requestedAmount}
                  onChange={(e) => setRequestedAmount(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Approved Amount (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={approvedAmount}
                  onChange={(e) => setApprovedAmount(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-emerald-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Amount Utilized (₹)</label>
                  <MAICWBadge code="C" />
                </div>
                <input
                  type="text"
                  value={amountUtilized}
                  onChange={(e) => setAmountUtilized(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="text-xs font-semibold text-foreground">Planned Milestones & Technical Deliverables</label>
              <textarea
                rows={2}
                value={deliverables}
                onChange={(e) => setDeliverables(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
              />
            </div>
          </div>

          {/* Section 4: Statutory Checklist */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Startup India Statutory & Eligibility Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "dpitRecognized", label: "DPIIT Recognition Certificate Active" },
                { key: "sec80iacApplied", label: "Section 80-IAC 3-Year Tax Exemption" },
                { key: "patentFastTrackFiled", label: "80% Patent / Trademark Rebate Claimed" },
                { key: "gemExemptionClaimed", label: "GeM Startup Runway Exemption Enrolled" },
                { key: "sisfsGrantSanctioned", label: "SISFS Milestone Agreement Executed" },
                { key: "esopSchemeFramed", label: "ESOP Guidelines & Registry Formulated" },
                { key: "angelTaxExemption", label: "Section 56(2)(viib) Angel Tax Exemption" },
                { key: "auditedFinancialsUploaded", label: "Annual Compliance Filings on Portal" },
              ].map(({ key, label }) => (
                <label
                  key={key}
                  onClick={() => toggleCheck(key as keyof typeof checklist)}
                  className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                >
                  <input
                    type="checkbox"
                    checked={checklist[key as keyof typeof checklist]}
                    onChange={() => {}}
                    className="h-3.5 w-3.5 rounded text-primary"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Startup Programs Register */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">5</span>
                Startup Programs & Recognition Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Central tracking of government incubation, innovation funds, and DPIIT statutory certifications
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search programs, incubators..."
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
                  <th className="py-2.5 px-3">Record ID</th>
                  <th className="py-2.5 px-3">Program Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Nodal Authority</th>
                  <th className="py-2.5 px-3">Ref / Grant No.</th>
                  <th className="py-2.5 px-3">Grant / Exemption</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPrograms.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedProg.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.incubator}</div>
                    </td>
                    <td className="py-2.5 px-3">{item.category}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.nodalAuthority}</td>
                    <td className="py-2.5 px-3 font-mono">{item.refNo}</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-600 font-semibold">{item.grantValue}</td>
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
            Startup Ecosystem Connected ERP Modules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Grants & Subsidies", desc: "Seed Grant Utilization" },
              { module: "IP & Patents", desc: "Fast-track Examination" },
              { module: "Tax & Compliance", desc: "Section 80-IAC Exemption" },
              { module: "GeM Procurement", desc: "Startup Runway Tenders" },
              { module: "R&D Innovation", desc: "TRL 7 Prototype Milestone" },
              { module: "Investor Relations", desc: "Cap Table & Dilution" },
              { module: "MSME Ecosystem", desc: "Udyam Registration Link" },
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

