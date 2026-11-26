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
  FileText,
  TrendingUp,
  Search,
  BookOpen,
  Zap,
  Target,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/policy-monitoring")({
  head: () => ({
    meta: [
      { title: "Policy Monitoring · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Identify, track, assess, and respond to government policies, Ministry of Power EV guidelines, PM E-DRIVE mandates, and clean mobility schemes for Magnertia Private Limited.",
      },
    ],
  }),
  component: PolicyMonitoringPage,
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

const SAMPLE_POLICIES = [
  {
    id: "POL-2026-0001",
    refNo: "MOP/EVSE-GUIDELINES/2026",
    title: "Revised Charging Infrastructure for Electric Vehicles — Guidelines & Standards 2026",
    type: "National Policy Guidelines",
    ministry: "Ministry of Power (MoP) / Bureau of Energy Efficiency (BEE)",
    category: "EV & Clean Mobility Infrastructure",
    pubDate: "2026-01-15",
    effectiveDate: "2026-04-01",
    status: "Action Plan Active",
    priority: "High",
    impact: "High (Mandates Single-Window Power Connections & Time-of-Day Tariffs)",
    website: "https://powermin.gov.in",
  },
  {
    id: "POL-2026-0002",
    refNo: "MHI/PM-EDRIVE/POLICY/2026",
    title: "PM Electric Drive Revolution in Innovative Vehicle Enhancement (PM E-DRIVE)",
    type: "Central Sector Incentive Scheme",
    ministry: "Ministry of Heavy Industries (MHI)",
    category: "Manufacturing & Fast Charging Subsidies",
    pubDate: "2026-03-28",
    effectiveDate: "2026-04-01",
    status: "Fully Complied & Enrolled",
    priority: "High",
    impact: "High (₹2,000 Cr Public Fast Charging Capex Subsidies)",
    website: "https://heavyindustries.gov.in",
  },
  {
    id: "POL-2026-0003",
    refNo: "BEE/ENERGY-EFFICIENCY/EV/41",
    title: "Bureau of Energy Efficiency Star Rating for Commercial EVSE & Wireless Transmitters",
    type: "Regulatory Energy Standard",
    ministry: "Ministry of Power / BEE",
    category: "Energy Efficiency & Standards",
    pubDate: "2026-05-10",
    effectiveDate: "2027-01-01",
    status: "Under Technical Analysis",
    priority: "Medium",
    impact: "Medium (5-Star Rating Lab Certification Required by 2027)",
    website: "https://beeindia.gov.in",
  },
];

export function PolicyMonitoringPage() {
  const [selectedPolicy, setSelectedPolicy] = useState(SAMPLE_POLICIES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [policyId, setPolicyId] = useState("POL-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [policyType, setPolicyType] = useState("National Policy Guidelines");
  const [jurisdiction, setJurisdiction] = useState("Central Government");
  const [category, setCategory] = useState("EV & Clean Mobility Infrastructure");
  const [policyTitle, setPolicyTitle] = useState(SAMPLE_POLICIES[0].title);
  const [issuingAuthority, setIssuingAuthority] = useState(SAMPLE_POLICIES[0].ministry);
  const [refNumber, setRefNumber] = useState(SAMPLE_POLICIES[0].refNo);
  const [pubDate, setPubDate] = useState(SAMPLE_POLICIES[0].pubDate);
  const [effectiveDate, setEffectiveDate] = useState(SAMPLE_POLICIES[0].effectiveDate);
  const [status, setStatus] = useState("Action Plan Active");
  const [priority, setPriority] = useState("High");
  const [impactLevel, setImpactLevel] = useState("High");
  const [officialUrl, setOfficialUrl] = useState(SAMPLE_POLICIES[0].website);
  const [policySummary, setPolicySummary] = useState(
    "Ministry of Power mandates that state Discoms must provide electrical connections for public and private EV charging stations within 7 days in metro areas and 15 days in municipal areas, with dedicated single-window portals."
  );
  const [businessImplications, setBusinessImplications] = useState(
    "Eliminates Discom delays for Magnertia charging hub energization. Confirms non-commercial tariff rate for EV power supply and guarantees open access for fast-charging depots."
  );
  const [actionItems, setActionItems] = useState(
    "1. Update our single window site application tracker to enforce the statutory 15-day SLA against state Discoms. 2. Verify all upcoming charging hub designs conform to the mandated time-of-day (ToD) metering standards."
  );
  const [internalOwner, setInternalOwner] = useState("Director — Regulatory Affairs & Government Relations");

  // Monitoring Checklist
  const [checklist, setChecklist] = useState({
    gazettePdfArchived: true,
    officialMinistrySourceVerified: true,
    technicalArchitectureVetted: true,
    discomSlaEnforced: true,
    businessModelAdapted: true,
    productRoadmapUpdated: true,
    boardComplianceNoteCirculated: true,
    periodicReviewScheduled: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_POLICIES[0]) => {
    setSelectedPolicy(item);
    setPolicyId(item.id);
    setPolicyTitle(item.title);
    setPolicyType(item.type);
    setIssuingAuthority(item.ministry);
    setRefNumber(item.refNo);
    setPubDate(item.pubDate);
    setEffectiveDate(item.effectiveDate);
    setStatus(item.status);
    setPriority(item.priority);
    setOfficialUrl(item.website);
    toast.info("Loaded Policy: " + item.refNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Policy Monitoring",
      policyId,
      companyName,
      policyType,
      jurisdiction,
      category,
      policyTitle,
      issuingAuthority,
      refNumber,
      pubDate,
      effectiveDate,
      status,
      priority,
      impactLevel,
      officialUrl,
      policySummary,
      businessImplications,
      actionItems,
      internalOwner,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Policy monitoring record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save policy assessment record");
  };

  const filteredPolicies = SAMPLE_POLICIES.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.ministry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.refNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Policy Monitoring"
      description="Identify, track, assess, and respond to government policies, Ministry of Power EV guidelines, PM E-DRIVE mandates, and clean mobility schemes for Magnertia Private Limited."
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
                Policy Monitoring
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
                Government Affairs &rarr; Central Government &rarr; Policy Monitoring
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
              Copy Policy Dossier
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
              <span>Monitored Policies</span>
              <BookOpen className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">19 Frameworks</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">MoP, MHI, BEE & State EV Policies</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>High Strategic Impact</span>
              <Target className="h-4 w-4 text-rose-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">8 Priority Items</div>
            <div className="mt-1 text-xs text-rose-600 dark:text-rose-400">Directly Driving Product Roadmap</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Operational Alignment</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100% Aligned</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">PMP & ARAI Standards Incorporated</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Policy Advocacy Wins</span>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">4 Guidelines</div>
            <div className="mt-1 text-xs text-muted-foreground">Recognized Wireless EVSE Standards</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Policy Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Government Policy Identification & Authority
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{policyId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Policy Type</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={policyType}
                  onChange={(e) => setPolicyType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="National Policy Guidelines">National Policy Guidelines</option>
                  <option value="Central Sector Incentive Scheme">Central Sector Incentive Scheme</option>
                  <option value="Regulatory Energy Standard">Regulatory Energy Standard</option>
                  <option value="State EV Industrial Policy">State EV Industrial Policy</option>
                  <option value="Tariff Order / Framework">Tariff Order / Framework</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Jurisdiction</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Policy Category</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Nodal Ministry / Authority</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={issuingAuthority}
                  onChange={(e) => setIssuingAuthority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Official Policy Title</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={policyTitle}
                  onChange={(e) => setPolicyTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Notice / Ref Number</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={refNumber}
                  onChange={(e) => setRefNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Official Portal URL</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="url"
                  value={officialUrl}
                  onChange={(e) => setOfficialUrl(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-blue-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Publication Date</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={pubDate}
                  onChange={(e) => setPubDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Effective Date</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-emerald-600 font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Monitoring Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Identified">Identified</option>
                  <option value="Under Technical Analysis">Under Technical Analysis</option>
                  <option value="Action Plan Active">Action Plan Active</option>
                  <option value="Fully Complied & Enrolled">Fully Complied & Enrolled</option>
                  <option value="Superseded">Superseded</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Business Impact Priority</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="High">High (Direct Commercial Impact)</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Policy Summary & Action Plan */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Policy Summary, Commercial Impact & Action Items
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Policy Core Provisions & Regulatory Mandates
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={policySummary}
                  onChange={(e) => setPolicySummary(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Strategic & Commercial Implications for Magnertia
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={businessImplications}
                  onChange={(e) => setBusinessImplications(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Action Plan, Required Modifications & Internal Owner
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={actionItems}
                  onChange={(e) => setActionItems(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Policy Monitoring Due Diligence Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "gazettePdfArchived", label: "Official Gazette Notification PDF Archived" },
                { key: "officialMinistrySourceVerified", label: "Ministry Portal URL & Authenticity Verified" },
                { key: "technicalArchitectureVetted", label: "R&D Architecture Vetted against Mandates" },
                { key: "discomSlaEnforced", label: "Discom 15-Day SLA Standard Enforced" },
                { key: "businessModelAdapted", label: "Pricing & Concession Financial Model Adapted" },
                { key: "productRoadmapUpdated", label: "Hardware Product Roadmap Updated" },
                { key: "boardComplianceNoteCirculated", label: "Executive Leadership Note Circulated" },
                { key: "periodicReviewScheduled", label: "Quarterly Policy Re-Verification Scheduled" },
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

        {/* Policy Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Central Government Policy Monitoring Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized registry of electric mobility policies, Ministry of Power guidelines, and green tariff roadmaps
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search policies..."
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
                  <th className="py-2.5 px-3">Policy ID</th>
                  <th className="py-2.5 px-3">Policy Title & Notice No.</th>
                  <th className="py-2.5 px-3">Ministry</th>
                  <th className="py-2.5 px-3">Effective Date</th>
                  <th className="py-2.5 px-3">Impact</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPolicies.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedPolicy.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.title}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.refNo}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.ministry}</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-600 font-bold">{item.effectiveDate}</td>
                    <td className="py-2.5 px-3 font-medium text-purple-600">{item.impact}</td>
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
            Policy Monitoring ERP Cross-Functional Workflows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Gazette Notifications", desc: "Statutory Law Tracing" },
              { module: "Incentive Schemes", desc: "Subsidy Claim Windows" },
              { module: "Power & Grid", desc: "Discom Energization Rules" },
              { module: "Product Development", desc: "Technical Spec Compliance" },
              { module: "Compliance Monitoring", desc: "Statutory Obligation Mapping" },
              { module: "Public Consultation", desc: "Pre-Policy Advocacy" },
              { module: "Corporate Strategy", desc: "Market Expansion Planning" },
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

