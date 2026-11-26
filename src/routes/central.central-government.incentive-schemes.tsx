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
  Percent,
  TrendingUp,
  Search,
  Sparkles,
  DollarSign,
  Factory,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/incentive-schemes")({
  head: () => ({
    meta: [
      { title: "Incentive Schemes · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage government incentives for EV manufacturing, Production Linked Incentives (PLI), SPECS capital incentives, electricity duty concessions, and incremental sales subsidies for Magnertia Private Limited.",
      },
    ],
  }),
  component: IncentiveSchemesPage,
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

const SAMPLE_INCENTIVES = [
  {
    id: "INC-2026-0001",
    name: "Production Linked Incentive (PLI) for Advanced Auto Components",
    category: "Production-Linked Incentive (PLI)",
    ministry: "Ministry of Heavy Industries (MHI)",
    rate: "8% to 13% on Incremental Net Sales",
    investmentThreshold: "₹25.00 Cr (3-Year Cumulative)",
    sanctioned: "₹18.50 Cr Incentive Ceiling",
    refNo: "PLI-AUTO/2026/CMP-881",
    status: "Approved & Enrolled",
    website: "https://heavyindustries.gov.in",
  },
  {
    id: "INC-2026-0002",
    name: "Scheme for Promotion of Manufacturing of Electronic Components (SPECS)",
    category: "Manufacturing / Investment Incentive",
    ministry: "Ministry of Electronics & IT (MeitY)",
    rate: "25% Capital Subsidy on Plant & Machinery",
    investmentThreshold: "₹5.00 Cr Capex",
    sanctioned: "₹6.25 Cr Approved",
    refNo: "MEITY/SPECS/EV/412",
    status: "Under Review / Pre-Audit",
    website: "https://www.meity.gov.in/esdm/specs",
  },
  {
    id: "INC-2026-0003",
    name: "Tamil Nadu EV Policy 2023 Special Manufacturing Package",
    category: "Clean Mobility / State Policy",
    ministry: "Guidance Tamil Nadu / Industries Department",
    rate: "100% Stamp Duty Exemption + Electricity Tax Relief for 5 Yrs",
    investmentThreshold: "₹20.00 Cr",
    sanctioned: "₹3.80 Cr Fiscal Exemption",
    refNo: "TN-EV/2026/INCENTIVE-09",
    status: "Active & Operating",
    website: "https://invest-tamilnadu.com",
  },
];

export function IncentiveSchemesPage() {
  const [selectedInc, setSelectedInc] = useState(SAMPLE_INCENTIVES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [recordId, setRecordId] = useState("INC-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [category, setCategory] = useState("Production-Linked Incentive (PLI)");
  const [schemeName, setSchemeName] = useState(SAMPLE_INCENTIVES[0].name);
  const [govtLevel, setGovtLevel] = useState("Central Government");
  const [nodalMinistry, setNodalMinistry] = useState(SAMPLE_INCENTIVES[0].ministry);
  const [industrySector, setIndustrySector] = useState("EV Technology & Clean Mobility");
  const [businessStage, setBusinessStage] = useState("Product Launch Stage");
  const [projectLocation, setProjectLocation] = useState("Namakkal Manufacturing Plant, Tamil Nadu");
  const [businessActivity, setBusinessActivity] = useState(
    "Automated Robotic Wireless EV Charger & High-Voltage Power Electronics Manufacturing"
  );
  const [incentiveType, setIncentiveType] = useState("Incremental Sales Production Linked Incentive");
  const [plannedInvestment, setPlannedInvestment] = useState("35,00,00,000");
  const [eligibleCost, setEligibleCost] = useState("28,00,00,000");
  const [incentiveRate, setIncentiveRate] = useState(SAMPLE_INCENTIVES[0].rate);
  const [amountRequested, setAmountRequested] = useState("18,50,00,000");
  const [amountApproved, setAmountApproved] = useState("18,50,00,000");
  const [amountDisbursed, setAmountDisbursed] = useState("5,40,00,000");
  const [applicationStatus, setApplicationStatus] = useState("Approved & Enrolled");
  const [refNumber, setRefNumber] = useState(SAMPLE_INCENTIVES[0].refNo);
  const [website, setWebsite] = useState(SAMPLE_INCENTIVES[0].website);

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    detailedProjectReport: true,
    domesticValueAddition50Pct: true,
    statutoryAuditorSalesCertificate: true,
    investmentThresholdVerified: true,
    araiTestingComplianceCert: true,
    zeroTaxDefaultDeclaration: true,
    machineryCustomDutyExemption: true,
    escrowAccountLinked: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_INCENTIVES[0]) => {
    setSelectedInc(item);
    setRecordId(item.id);
    setSchemeName(item.name);
    setCategory(item.category);
    setNodalMinistry(item.ministry);
    setIncentiveRate(item.rate);
    setRefNumber(item.refNo);
    setApplicationStatus(item.status);
    setWebsite(item.website);
    toast.info("Loaded Incentive Scheme: " + item.name);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Incentive Schemes",
      recordId,
      companyName,
      category,
      schemeName,
      govtLevel,
      nodalMinistry,
      industrySector,
      businessStage,
      projectLocation,
      businessActivity,
      incentiveType,
      plannedInvestment,
      eligibleCost,
      incentiveRate,
      amountRequested,
      amountApproved,
      amountDisbursed,
      applicationStatus,
      refNumber,
      checklist,
      website,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Incentive scheme record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save incentive scheme master record");
  };

  const filteredIncentives = SAMPLE_INCENTIVES.filter(
    (i) =>
      i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.ministry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Incentive Schemes"
      description="Manage government incentives for EV manufacturing, Production Linked Incentives (PLI), SPECS capital incentives, electricity duty concessions, and incremental sales subsidies for Magnertia Private Limited."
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
                Incentive Schemes & PLI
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
                Government Affairs &rarr; Central Government &rarr; Incentive Schemes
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
              Copy Incentive Record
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
              <span>Approved Incentive Pool</span>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹28.55 Cr</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">PLI Auto + SPECS + State EV</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Domestic Value Addition (DVA)</span>
              <Percent className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">62% DVA</div>
            <div className="mt-1 text-xs text-muted-foreground">Exceeds 50% PLI Minimum Threshold</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>PLI Incremental Incentive Rate</span>
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">13% Max</div>
            <div className="mt-1 text-xs text-muted-foreground">Champion Component Manufacturer</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Disbursed Fiscal Benefit</span>
              <ShieldCheck className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹5.40 Cr</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Year 1 Tranche Realized</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Scheme Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Incentive Scheme Identification & Category
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{recordId}</span>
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
                  <label className="text-xs font-semibold text-foreground">Scheme Category</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Production-Linked Incentive (PLI)">Production-Linked Incentive (PLI)</option>
                  <option value="Manufacturing / Investment Incentive">Manufacturing / Investment Incentive</option>
                  <option value="Clean Mobility / State Policy">Clean Mobility / State Policy</option>
                  <option value="Capital Investment Subsidy">Capital Investment Subsidy</option>
                  <option value="Export Promotion Scheme">Export Promotion Scheme</option>
                  <option value="Green Energy / Sustainability Incentive">Green Energy / Sustainability Incentive</option>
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

          {/* Section 2: Project & Incentive Details */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Project Capex, DVA & Incentive Calculation
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Project / Business Activity</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={businessActivity}
                  onChange={(e) => setBusinessActivity(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Incentive Type</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={incentiveType}
                  onChange={(e) => setIncentiveType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Incentive Rate / Basis</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={incentiveRate}
                  onChange={(e) => setIncentiveRate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Planned Investment (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={plannedInvestment}
                  onChange={(e) => setPlannedInvestment(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Eligible Capex Cost (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={eligibleCost}
                  onChange={(e) => setEligibleCost(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Total Approved Incentive (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={amountApproved}
                  onChange={(e) => setAmountApproved(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-emerald-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Amount Disbursed (₹)</label>
                  <MAICWBadge code="C" />
                </div>
                <input
                  type="text"
                  value={amountDisbursed}
                  onChange={(e) => setAmountDisbursed(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Statutory Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                PLI & Incentive Due Diligence Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Verified
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "detailedProjectReport", label: "DPR & Capex Plan Approved by PMA" },
                { key: "domesticValueAddition50Pct", label: "Domestic Value Addition (DVA) > 50%" },
                { key: "statutoryAuditorSalesCertificate", label: "Statutory Auditor Net Sales Certificate" },
                { key: "investmentThresholdVerified", label: "PMA Physical Asset Verification Done" },
                { key: "araiTestingComplianceCert", label: "ARAI / ICAT Advanced Auto Tech Cert" },
                { key: "zeroTaxDefaultDeclaration", label: "Undertaking of No Disqualification / Tax Dues" },
                { key: "machineryCustomDutyExemption", label: "Zero Customs Duty Project Imports Claimed" },
                { key: "escrowAccountLinked", label: "Dedicated PLI Subsidy Escrow Account" },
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

        {/* Incentive Schemes Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Incentive Schemes & PLI Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized register of Production Linked Incentives (PLI), SPECS capex subsidies, and state EV exemptions
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search incentive schemes..."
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
                  <th className="py-2.5 px-3">Incentive ID</th>
                  <th className="py-2.5 px-3">Scheme Name</th>
                  <th className="py-2.5 px-3">Ministry / Category</th>
                  <th className="py-2.5 px-3">Rate / Formula</th>
                  <th className="py-2.5 px-3">Approved Pool</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredIncentives.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedInc.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.category}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.ministry}</td>
                    <td className="py-2.5 px-3 font-medium text-purple-600">{item.rate}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-emerald-600">{item.sanctioned}</td>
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
                        PMA Portal <ExternalLink className="h-3 w-3" />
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
            Incentive Schemes ERP Connected Modules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Finance & Tax", desc: "Incremental Sales Ledger" },
              { module: "Manufacturing & QA", desc: "DVA BOM Tracking" },
              { module: "Supply Chain", desc: "Domestic Component Sourcing" },
              { module: "PMA Audits", desc: "Quarterly Claim Filings" },
              { module: "Single Window", desc: "State EV Package NOCs" },
              { module: "Power & Utilities", desc: "Electricity Duty Exemption" },
              { module: "Revenue Recognition", desc: "PLI Accrual Accounting" },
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

