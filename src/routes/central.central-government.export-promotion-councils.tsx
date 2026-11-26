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
  Award,
  TrendingUp,
  FileText,
  Ship,
  Briefcase,
  Users,
  Search,
  CheckSquare,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/export-promotion-councils")({
  head: () => ({
    meta: [
      { title: "Export Promotion Councils · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of Export Promotion Councils (EPCs), sectoral mandates, membership, RCMC tracking, export promotion schemes, trade events, and market intelligence.",
      },
    ],
  }),
  component: ExportPromotionCouncilsPage,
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

const SAMPLE_EPCS = [
  {
    id: "EPC-2026-0001",
    name: "Engineering Export Promotion Council (EEPC India)",
    acronym: "EEPC India",
    sector: "Engineering & Capital Goods",
    ministry: "Ministry of Commerce and Industry",
    dept: "Department of Commerce",
    rcmcAuthority: true,
    membershipStatus: "Active Member",
    membershipNo: "EEPC/MEM/2024/78219",
    rcmcExpiry: "2027-03-31",
    website: "https://www.eepcindia.org",
    headquarters: "Vandhna Building, Tolstoy Marg, New Delhi",
    coverage: "EV Charging Infrastructure, Electrical Equipment, Robotic Systems",
  },
  {
    id: "EPC-2026-0002",
    name: "Electronics and Computer Software EPC (ESC India)",
    acronym: "ESC India",
    sector: "Electronics, IoT & Software",
    ministry: "Ministry of Commerce and Industry",
    dept: "Department of Commerce",
    rcmcAuthority: true,
    membershipStatus: "Active Member",
    membershipNo: "ESC/IND/EV/90214",
    rcmcExpiry: "2026-12-31",
    website: "https://www.escindia.in",
    headquarters: "ESC House, Okhla Industrial Area, New Delhi",
    coverage: "Power Electronics, Embedded Wireless Chargers, IoT Telematics",
  },
  {
    id: "EPC-2026-0003",
    name: "Federation of Indian Export Organisations (FIEO)",
    acronym: "FIEO",
    sector: "Apex Multi-Sector Trade Facilitation",
    ministry: "Ministry of Commerce and Industry",
    dept: "Department of Commerce",
    rcmcAuthority: true,
    membershipStatus: "Associate Member",
    membershipNo: "FIEO/CORP/34120",
    rcmcExpiry: "2028-06-30",
    website: "https://www.fieo.org",
    headquarters: "Niryat Bhawan, Rao Tula Ram Marg, New Delhi",
    coverage: "Export Licences, Duty Drawback, Trade Delegations, Free Trade Agreements",
  },
  {
    id: "EPC-2026-0004",
    name: "Telecom Equipment & Services EPC (TEPC)",
    acronym: "TEPC",
    sector: "Telecom & Wireless Systems",
    ministry: "Ministry of Communications / Commerce",
    dept: "Department of Telecommunications",
    rcmcAuthority: true,
    membershipStatus: "Registered Exporter",
    membershipNo: "TEPC/WPT/11029",
    rcmcExpiry: "2027-09-30",
    website: "https://www.telecomepc.in",
    headquarters: "Khursheed Lal Bhawan, Janpath, New Delhi",
    coverage: "Wireless Power Transfer RF compliance, 5G/V2G Connected EV Chargers",
  },
];

export function ExportPromotionCouncilsPage() {
  const [selectedEpc, setSelectedEpc] = useState(SAMPLE_EPCS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Master Form State
  const [councilId, setCouncilId] = useState("EPC-2026-0001");
  const [recordStatus, setRecordStatus] = useState("Active");
  const [councilName, setCouncilName] = useState(SAMPLE_EPCS[0].name);
  const [acronym, setAcronym] = useState(SAMPLE_EPCS[0].acronym);
  const [orgType, setOrgType] = useState("Export Promotion Council");
  const [primarySector, setPrimarySector] = useState(SAMPLE_EPCS[0].sector);
  const [govtRelationship, setGovtRelationship] = useState("Autonomous / Ministry Sponsored");
  const [legalEntityType, setLegalEntityType] = useState("Section 8 / Non-Profit Company under Companies Act");
  const [parentMinistry, setParentMinistry] = useState(SAMPLE_EPCS[0].ministry);
  const [adminDept, setAdminDept] = useState(SAMPLE_EPCS[0].dept);
  const [headquarters, setHeadquarters] = useState(SAMPLE_EPCS[0].headquarters);
  const [website, setWebsite] = useState(SAMPLE_EPCS[0].website);
  const [relationshipOwner, setRelationshipOwner] = useState("Head of International Business & Regulatory Affairs");
  const [rcmcNumber, setRcmcNumber] = useState(SAMPLE_EPCS[0].membershipNo);
  const [rcmcExpiry, setRcmcExpiry] = useState(SAMPLE_EPCS[0].rcmcExpiry);
  const [targetMarkets, setTargetMarkets] = useState("European Union, GCC / Middle East, ASEAN, North America, UK");
  const [productScope, setProductScope] = useState("Commercial & Fleet EV Charging Stations, Wireless EV Power Receivers, Ultra-Fast DC Chargers");

  // Checklist state
  const [checklist, setChecklist] = useState({
    dgftVerified: true,
    rcmcActive: true,
    iecLinked: true,
    maiSchemeEnrolled: true,
    tradeFairApproved: false,
    rodtepMapped: true,
    gstLutFiled: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelectEpc = (item: typeof SAMPLE_EPCS[0]) => {
    setSelectedEpc(item);
    setCouncilId(item.id);
    setCouncilName(item.name);
    setAcronym(item.acronym);
    setPrimarySector(item.sector);
    setParentMinistry(item.ministry);
    setAdminDept(item.dept);
    setHeadquarters(item.headquarters);
    setWebsite(item.website);
    setRcmcNumber(item.membershipNo);
    setRcmcExpiry(item.rcmcExpiry);
    toast.info(`Loaded record: ${item.acronym}`);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Export Promotion Councils",
      councilId,
      recordStatus,
      councilName,
      acronym,
      orgType,
      primarySector,
      govtRelationship,
      legalEntityType,
      parentMinistry,
      adminDept,
      headquarters,
      website,
      rcmcNumber,
      rcmcExpiry,
      targetMarkets,
      productScope,
      checklist,
      lastUpdated: new Date().toISOString().split("T")[0],
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("EPC registration draft copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save export Promotion Council master record");
  };

  const filteredEpcs = SAMPLE_EPCS.filter(
    (e) =>
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.acronym.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Export Promotion Councils"
      description="Maintain a centralized register of Export Promotion Councils (EPCs), sectoral mandates, membership, RCMC tracking, export promotion schemes, trade events, and market intelligence."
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
                Export Promotion Councils (EPCs)
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {recordStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Govt Affairs &rarr; Central Government &rarr; Export Promotion Councils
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
              Copy Registration Draft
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
              <span>Registered EPCs</span>
              <Building2 className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">37</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">4 Enrolled for Magnertia</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Active RCMC Certificates</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">4 Active</div>
            <div className="mt-1 text-xs text-muted-foreground">DGFT e-RCMC Validated</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Target Global Markets</span>
              <Globe className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">45+ Countries</div>
            <div className="mt-1 text-xs text-muted-foreground">EU, GCC, ASEAN, USA</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Incentives & MAI Grants</span>
              <Award className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹2.85 Cr</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">RoDTEP & MAI Support Tracked</div>
          </div>
        </div>

        {/* Interactive Master Registration Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          <div className="border-b border-border pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
              Export Promotion Council Master Registration Form
            </h3>
            <span className="text-xs font-mono text-muted-foreground">{councilId}</span>
          </div>

          {/* Section A: Basic Information */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              A. Basic Information
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Council ID</label>
                  <MAICWBadge code="A" />
                </div>
                <input
                  type="text"
                  value={councilId}
                  onChange={(e) => setCouncilId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Record Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={recordStatus}
                  onChange={(e) => setRecordStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Draft">Draft</option>
                  <option value="Under Verification">Under Verification</option>
                  <option value="Verified">Verified</option>
                  <option value="Active">Active</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Official Council Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={councilName}
                  onChange={(e) => setCouncilName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Short Name / Acronym</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={acronym}
                  onChange={(e) => setAcronym(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Organisation Type</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={orgType}
                  onChange={(e) => setOrgType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Export Promotion Council">Export Promotion Council</option>
                  <option value="Commodity Board">Commodity Board</option>
                  <option value="Trade Association">Trade Association</option>
                  <option value="Export Development Authority">Export Development Authority</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Primary Export Sector</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={primarySector}
                  onChange={(e) => setPrimarySector(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section B: Legal & Government Constitution */}
          <div className="space-y-3 pt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              B. Legal & Government Constitution
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Legal Entity Type</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={legalEntityType}
                  onChange={(e) => setLegalEntityType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Parent Ministry</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={parentMinistry}
                  onChange={(e) => setParentMinistry(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Administrative Department</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={adminDept}
                  onChange={(e) => setAdminDept(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section C: Export Sector & Mandate */}
          <div className="space-y-3 pt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              C. Export Sector & Mandate
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Target Global Markets</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={targetMarkets}
                  onChange={(e) => setTargetMarkets(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Covered Product Scope / HS Codes</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={productScope}
                  onChange={(e) => setProductScope(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section D: Office, Helpdesk & Relationship */}
          <div className="space-y-3 pt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              D. Office, Membership & Relationship Profile
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Head Office Address</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={headquarters}
                  onChange={(e) => setHeadquarters(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Official Website</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-blue-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Internal Relationship Owner</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={relationshipOwner}
                  onChange={(e) => setRelationshipOwner(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Magnertia RCMC Registration No.</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={rcmcNumber}
                  onChange={(e) => setRcmcNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-foreground"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">RCMC Validity Expiry Date</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="date"
                  value={rcmcExpiry}
                  onChange={(e) => setRcmcExpiry(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Verification & Activation Checklist */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="border-b border-border pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
              EPC Activation & Exporter Readiness Checklist
            </h3>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { key: "dgftVerified", label: "DGFT e-RCMC Portal Link Established" },
              { key: "rcmcActive", label: "RCMC Certificate Active & Renewed" },
              { key: "iecLinked", label: "IEC Code Linked to EPC Profile" },
              { key: "maiSchemeEnrolled", label: "Market Access Initiative (MAI) Enrolled" },
              { key: "tradeFairApproved", label: "Overseas Trade Expo Delegation Subsidies Approved" },
              { key: "rodtepMapped", label: "RoDTEP Schedule Rates Mapped to HS Codes" },
              { key: "gstLutFiled", label: "GST Letter of Undertaking (LUT) Filed for Zero-Rated Exports" },
            ].map(({ key, label }) => (
              <label
                key={key}
                onClick={() => toggleCheck(key as keyof typeof checklist)}
                className="flex items-center gap-2.5 p-2.5 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer transition select-none text-xs font-medium text-foreground"
              >
                <input
                  type="checkbox"
                  checked={checklist[key as keyof typeof checklist]}
                  onChange={() => {}}
                  className="h-4 w-4 rounded border-input text-primary focus:ring-primary"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Registered Councils Directory & Selector */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Export Promotion Councils Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized register of verified EPCs relevant to EV hardware, electronics, and technology exports
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search councils, sectors..."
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
                  <th className="py-2.5 px-3">EPC ID</th>
                  <th className="py-2.5 px-3">Council Name</th>
                  <th className="py-2.5 px-3">Sector</th>
                  <th className="py-2.5 px-3">Parent Ministry</th>
                  <th className="py-2.5 px-3">Membership Status</th>
                  <th className="py-2.5 px-3">RCMC Number</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredEpcs.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelectEpc(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedEpc.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.coverage}</div>
                    </td>
                    <td className="py-2.5 px-3">{item.sector}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.ministry}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.membershipStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">{item.membershipNo}</td>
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

        {/* Core Workflow & Process Chain */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-3 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Core Workflow: End-to-End Export Promotion Lifecycle
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { step: "1. Identify", desc: "Discover Sector EPC" },
              { step: "2. Register", desc: "DGFT e-RCMC Filing" },
              { step: "3. Classify", desc: "HS Code Mapping" },
              { step: "4. Verify", desc: "Statutory Approval" },
              { step: "5. Membership", desc: "Certificate Issue" },
              { step: "6. Schemes", desc: "MAI & Incentives" },
              { step: "7. Events", desc: "Expos & Buyer Meets" },
              { step: "8. Archive", desc: "Annual Compliance" },
            ].map(({ step, desc }) => (
              <div key={step} className="rounded-lg border border-border bg-background p-2.5">
                <div className="text-primary font-bold">{step}</div>
                <div className="text-muted-foreground text-[10px] mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

