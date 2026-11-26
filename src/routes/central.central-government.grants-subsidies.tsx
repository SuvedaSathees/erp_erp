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
  DollarSign,
  Gift,
  Award,
  TrendingUp,
  Search,
  FileText,
  PieChart,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/grants-subsidies")({
  head: () => ({
    meta: [
      { title: "Grants & Subsidies · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Identify, apply for, track and manage government financial assistance, capital subsidies, PM E-DRIVE incentives, R&D grants, and milestone disbursements for Magnertia Private Limited.",
      },
    ],
  }),
  component: GrantsSubsidiesPage,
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

const SAMPLE_GRANTS = [
  {
    id: "GNT-2026-0001",
    name: "PM E-DRIVE Capital Subsidy for EV Charging Infra",
    category: "Clean Mobility / EV Capital Subsidy",
    ministry: "Ministry of Heavy Industries (MHI)",
    instrument: "Capital Subsidy (Up to 70% of EVSE Capex)",
    totalBudget: "₹12.00 Cr",
    sanctioned: "₹8.40 Cr",
    disbursed: "₹4.20 Cr",
    refNo: "MHI/PM-EDRIVE/EVSE/2026/049",
    status: "Tranche 1 Disbursed",
    website: "https://heavyindustries.gov.in",
  },
  {
    id: "GNT-2026-0002",
    name: "Technology Development Board (TDB) Commercialization Grant",
    category: "Technology Demonstration Fund",
    ministry: "Department of Science and Technology (DST)",
    instrument: "Grant-in-Aid & Soft Loan (5% Interest)",
    totalBudget: "₹6.50 Cr",
    sanctioned: "₹3.25 Cr",
    disbursed: "₹1.60 Cr",
    refNo: "TDB/COMM/WPT/2025/11",
    status: "Milestone Review Scheduled",
    website: "https://tdb.gov.in",
  },
  {
    id: "GNT-2026-0003",
    name: "MeitY Electronics Development Fund (EDF) Scale-up Support",
    category: "Innovation / R&D Grant",
    ministry: "Ministry of Electronics & IT (MeitY)",
    instrument: "Venture Debt & Innovation Grant",
    totalBudget: "₹4.00 Cr",
    sanctioned: "₹2.00 Cr",
    disbursed: "₹2.00 Cr",
    refNo: "MEITY/EDF/MAGN/89",
    status: "Fully Disbursed / UC Filed",
    website: "https://meity.gov.in",
  },
];

export function GrantsSubsidiesPage() {
  const [selectedGrant, setSelectedGrant] = useState(SAMPLE_GRANTS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [grantId, setGrantId] = useState("GNT-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [programCategory, setProgramCategory] = useState("Clean Mobility / EV Capital Subsidy");
  const [schemeName, setSchemeName] = useState(SAMPLE_GRANTS[0].name);
  const [nodalMinistry, setNodalMinistry] = useState(SAMPLE_GRANTS[0].ministry);
  const [projectName, setProjectName] = useState("Deployment of 120 Robotic High-Power Wireless EV Fast Chargers");
  const [purposeFunding, setPurposeFunding] = useState("Prototype Development, Testing & Commercial Pilot Deployment");
  const [fundingInstrument, setFundingInstrument] = useState("Capital Subsidy");
  const [totalBudget, setTotalBudget] = useState("12,00,00,000");
  const [grantRequested, setGrantRequested] = useState("8,40,00,000");
  const [amountSanctioned, setAmountSanctioned] = useState("8,40,00,000");
  const [promoterContribution, setPromoterContribution] = useState("3,60,00,000");
  const [amountUtilized, setAmountUtilized] = useState("4,20,00,000");
  const [applicationStatus, setApplicationStatus] = useState("Tranche 1 Disbursed");
  const [refNumber, setRefNumber] = useState(SAMPLE_GRANTS[0].refNo);
  const [submissionDate, setSubmissionDate] = useState("2026-01-10");
  const [sanctionDate, setSanctionDate] = useState("2026-04-18");
  const [website, setWebsite] = useState(SAMPLE_GRANTS[0].website);
  const [milestones, setMilestones] = useState(
    "Milestone 1: Prototype validation & BIS compliance testing (Complete - ₹4.20 Cr Disbursed). Milestone 2: 60 Commercial chargers installed across Tamil Nadu highway corridors (In Progress)."
  );

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    detailedProjectReport: true,
    caCertificateExpenditure: true,
    bankEscrowDedicated: true,
    milestoneVerificationReport: true,
    utilizationCertificateForm12A: true,
    discomEnergizationCertificates: true,
    indigenousContentDeclaration: true,
    geoTaggedPhotosChargers: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_GRANTS[0]) => {
    setSelectedGrant(item);
    setGrantId(item.id);
    setSchemeName(item.name);
    setProgramCategory(item.category);
    setNodalMinistry(item.ministry);
    setFundingInstrument(item.instrument);
    setRefNumber(item.refNo);
    setApplicationStatus(item.status);
    setWebsite(item.website);
    toast.info("Loaded Grant Scheme: " + item.name);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Grants & Subsidies",
      grantId,
      companyName,
      programCategory,
      schemeName,
      nodalMinistry,
      projectName,
      purposeFunding,
      fundingInstrument,
      totalBudget,
      grantRequested,
      amountSanctioned,
      promoterContribution,
      amountUtilized,
      applicationStatus,
      refNumber,
      submissionDate,
      sanctionDate,
      milestones,
      checklist,
      website,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Grant & subsidy record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save grant & subsidy master record");
  };

  const filteredGrants = SAMPLE_GRANTS.filter(
    (g) =>
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.ministry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Grants & Subsidies"
      description="Identify, apply for, track and manage government financial assistance, capital subsidies, PM E-DRIVE incentives, R&D grants, and milestone disbursements for Magnertia Private Limited."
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
                Grants & Subsidies
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {applicationStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; Grants & Subsidies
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
              Copy Grant Record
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
              <span>Total Sanctioned Grants</span>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹13.65 Cr</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Across 3 Central Programs</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Actual Disbursed to Bank</span>
              <Gift className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹7.80 Cr</div>
            <div className="mt-1 text-xs text-muted-foreground">Milestones 1 & 2 Approved</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Capex Subsidy Ratio</span>
              <PieChart className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">70% Grant</div>
            <div className="mt-1 text-xs text-muted-foreground">PM E-DRIVE Capital Support</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Utilization (UC) Audit</span>
              <ShieldCheck className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100% Compliant</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Statutory Auditor Certified</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Scheme Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Grant & Subsidy Scheme Identification
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{grantId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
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
                  value={programCategory}
                  onChange={(e) => setProgramCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Clean Mobility / EV Capital Subsidy">Clean Mobility / EV Capital Subsidy</option>
                  <option value="Technology Demonstration Fund">Technology Demonstration Fund</option>
                  <option value="Innovation / R&D Grant">Innovation / R&D Grant</option>
                  <option value="Interest Subvention Subsidy">Interest Subvention Subsidy</option>
                  <option value="Export Promotion Grant (MAI)">Export Promotion Grant (MAI)</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Scheme / Program Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={schemeName}
                  onChange={(e) => setSchemeName(e.target.value)}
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
                  value={nodalMinistry}
                  onChange={(e) => setNodalMinistry(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Project & Financial Proposal */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Project Proposal & Financial Budget Tracking
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Project / Activity Title</label>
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
                  <label className="text-xs font-semibold text-foreground">Total Project Budget (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Grant Requested (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={grantRequested}
                  onChange={(e) => setGrantRequested(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Amount Sanctioned (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={amountSanctioned}
                  onChange={(e) => setAmountSanctioned(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-emerald-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Promoter Contribution (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={promoterContribution}
                  onChange={(e) => setPromoterContribution(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Amount Utilized to Date (₹)</label>
                  <MAICWBadge code="C" />
                </div>
                <input
                  type="text"
                  value={amountUtilized}
                  onChange={(e) => setAmountUtilized(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="text-xs font-semibold text-foreground">Milestones & Tranche Deliverables</label>
              <textarea
                rows={2}
                value={milestones}
                onChange={(e) => setMilestones(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
              />
            </div>
          </div>

          {/* Section 3: Statutory Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Grant Sanction Due Diligence & Statutory Audit Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "detailedProjectReport", label: "Techno-Economic DPR Approved" },
                { key: "caCertificateExpenditure", label: "CA Expenditure Audit Certificate" },
                { key: "bankEscrowDedicated", label: "Zero-Balance Escrow Bank Account" },
                { key: "milestoneVerificationReport", label: "Third-Party Physical Verification" },
                { key: "utilizationCertificateForm12A", label: "GFR-12A Utilization Certificate" },
                { key: "discomEnergizationCertificates", label: "Discom Grid Energization NOCs" },
                { key: "indigenousContentDeclaration", label: "Phased Manufacturing (PMP) Compliance" },
                { key: "geoTaggedPhotosChargers", label: "Geo-Tagged & OCPI Connected Chargers" },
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

        {/* Grants Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Grants & Subsidies Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized registry of capital subsidies, PM E-DRIVE claims, and R&D grants
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search grants, subsidies..."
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
                  <th className="py-2.5 px-3">Grant ID</th>
                  <th className="py-2.5 px-3">Scheme Name</th>
                  <th className="py-2.5 px-3">Ministry / Instrument</th>
                  <th className="py-2.5 px-3">Sanctioned</th>
                  <th className="py-2.5 px-3">Disbursed</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredGrants.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedGrant.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.category}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.ministry}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-emerald-600">{item.sanctioned}</td>
                    <td className="py-2.5 px-3 font-mono text-primary font-semibold">{item.disbursed}</td>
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
                        MHI Portal <ExternalLink className="h-3 w-3" />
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
            Grants & Subsidies Connected ERP Modules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Finance & Accounts", desc: "Escrow Grant Ledger" },
              { module: "Project Costing", desc: "CAPEX Milestone Tracking" },
              { module: "R&D Innovation", desc: "Prototype TRL Proofs" },
              { module: "Single Window Clearance", desc: "MHI PM E-DRIVE Dossier" },
              { module: "Audits & Compliance", desc: "GFR-12A UC Certification" },
              { module: "Supply Chain", desc: "Domestic Value Add (DVA)" },
              { module: "Tax & Incentives", desc: "Capital Subsidy Tax Relief" },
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

