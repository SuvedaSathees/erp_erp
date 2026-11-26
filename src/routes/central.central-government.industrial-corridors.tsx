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
  Compass,
  Factory,
  Zap,
  TrendingUp,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/industrial-corridors")({
  head: () => ({
    meta: [
      { title: "Industrial Corridors · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, track, evaluate, and manage industrial corridor opportunities for Magnertia Private Limited, including manufacturing facilities, EV charging infrastructure, industrial land, incentives, and investment opportunities.",
      },
    ],
  }),
  component: IndustrialCorridorsPage,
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

const SAMPLE_CORRIDORS = [
  {
    id: "COR-2026-0001",
    name: "Chennai-Bengaluru Industrial Corridor (CBIC)",
    type: "Industrial Corridor",
    state: "Tamil Nadu",
    district: "Tiruvallur",
    node: "Ponneri Industrial Node",
    authority: "National Industrial Corridor Development Corporation (NICDC) / TIDCO",
    status: "Land / Site Shortlisted",
    investment: "₹45.00 Cr",
    landArea: "15 Acres",
    website: "https://www.nicdc.in",
  },
  {
    id: "COR-2026-0002",
    name: "Delhi-Mumbai Industrial Corridor (DMIC)",
    type: "Special Investment Region (SIR)",
    state: "Gujarat",
    district: "Ahmedabad",
    node: "Dholera Special Investment Region (DSIR)",
    authority: "Dholera Industrial City Development Limited (DICDL)",
    status: "Under Evaluation",
    investment: "₹65.00 Cr",
    landArea: "25 Acres",
    website: "https://dholera.gujarat.gov.in",
  },
  {
    id: "COR-2026-0003",
    name: "Bengaluru-Mumbai Industrial Corridor (BMIC)",
    type: "Industrial Node",
    state: "Karnataka",
    district: "Tumakuru",
    node: "Vasanthanarasapura Industrial Area",
    authority: "Karnataka Industrial Areas Development Board (KIADB) / NICDC",
    status: "Identified",
    investment: "₹30.00 Cr",
    landArea: "10 Acres",
    website: "https://kiadb.karnataka.gov.in",
  },
  {
    id: "COR-2026-0004",
    name: "Amritsar-Kolkata Industrial Corridor (AKIC)",
    type: "Integrated Manufacturing Cluster (IMC)",
    state: "Punjab",
    district: "Fatehgarh Sahib",
    node: "Rajpura Integrated Manufacturing Cluster",
    authority: "Punjab Information & Communication Technology Corp (PICTC) / NICDC",
    status: "On Hold",
    investment: "₹20.00 Cr",
    landArea: "8 Acres",
    website: "https://www.nicdc.in",
  },
];

export function IndustrialCorridorsPage() {
  const [selectedCorridor, setSelectedCorridor] = useState(SAMPLE_CORRIDORS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [corridorId, setCorridorId] = useState("COR-2026-0001");
  const [corridorName, setCorridorName] = useState(SAMPLE_CORRIDORS[0].name);
  const [zoneType, setZoneType] = useState(SAMPLE_CORRIDORS[0].type);
  const [country, setCountry] = useState("India");
  const [stateUt, setStateUt] = useState(SAMPLE_CORRIDORS[0].state);
  const [district, setDistrict] = useState(SAMPLE_CORRIDORS[0].district);
  const [nodeName, setNodeName] = useState(SAMPLE_CORRIDORS[0].node);
  const [nodalAuthority, setNodalAuthority] = useState(SAMPLE_CORRIDORS[0].authority);
  const [website, setWebsite] = useState(SAMPLE_CORRIDORS[0].website);
  const [contactPerson, setContactPerson] = useState("General Manager — Project Allotment");
  const [opportunityStatus, setOpportunityStatus] = useState("Land / Site Shortlisted");
  const [requiredLandArea, setRequiredLandArea] = useState("15 Acres");
  const [estimatedInvestment, setEstimatedInvestment] = useState("45,00,00,000");
  const [incentivesStatus, setIncentivesStatus] = useState("Potential Schemes Identified");
  const [notes, setNotes] = useState(
    "Targeted for high-power DC fast-charger robotic assembly facility and automated wireless transmitter coil manufacturing. Subsidized power tariff eligible under state EV policy."
  );

  // Objectives checklist
  const [objectives, setObjectives] = useState({
    manufacturing: true,
    rdCentre: true,
    evChargingInfra: true,
    roboticsAutomation: true,
    powerElectronics: true,
    warehouseLogistics: true,
    corporateOffice: false,
    exportOperations: true,
    supplierEcosystem: true,
    futureExpansion: true,
  });

  const toggleObjective = (k: keyof typeof objectives) => {
    setObjectives((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_CORRIDORS[0]) => {
    setSelectedCorridor(item);
    setCorridorId(item.id);
    setCorridorName(item.name);
    setZoneType(item.type);
    setStateUt(item.state);
    setDistrict(item.district);
    setNodeName(item.node);
    setNodalAuthority(item.authority);
    setOpportunityStatus(item.status);
    setEstimatedInvestment(item.investment.replace(/[^0-9.]/g, "") + "0000000");
    setRequiredLandArea(item.landArea);
    setWebsite(item.website);
    toast.info(`Loaded corridor: ${item.name}`);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Industrial Corridors",
      corridorId,
      corridorName,
      zoneType,
      country,
      stateUt,
      district,
      nodeName,
      nodalAuthority,
      website,
      contactPerson,
      opportunityStatus,
      requiredLandArea,
      estimatedInvestment,
      incentivesStatus,
      objectives,
      notes,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Industrial corridor record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save corridor opportunity record");
  };

  const filteredCorridors = SAMPLE_CORRIDORS.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.node.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Industrial Corridors"
      description="Register, track, evaluate, and manage industrial corridor opportunities for Magnertia Private Limited, covering manufacturing facilities, land allocation, incentives, and infrastructure readiness."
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
                Industrial Corridors
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {opportunityStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; Industrial Corridors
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
              Copy Completed Record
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
              <span>National Corridors Tracked</span>
              <Compass className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">11 Corridors</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">32 Industrial Nodes Active</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Required Land Pipeline</span>
              <Building2 className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">58 Acres</div>
            <div className="mt-1 text-xs text-muted-foreground">Shortlisted across 3 States</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Planned Capex</span>
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹160.00 Cr</div>
            <div className="mt-1 text-xs text-muted-foreground">EVSE Gigafactory & R&D Hub</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Incentive Eligibility</span>
              <Zap className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Up to 35%</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Capital Subsidy + Stamp Duty Waiver</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Corridor Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Corridor Identification & Location
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{corridorId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Industrial Corridor Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={corridorName}
                  onChange={(e) => setCorridorName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Corridor / Zone Type</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={zoneType}
                  onChange={(e) => setZoneType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Industrial Corridor">Industrial Corridor</option>
                  <option value="Industrial Park">Industrial Park</option>
                  <option value="Industrial Node">Industrial Node</option>
                  <option value="Special Economic Zone (SEZ)">Special Economic Zone (SEZ)</option>
                  <option value="Industrial Area">Industrial Area</option>
                  <option value="Logistics Park">Logistics Park</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Country</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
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
                  <label className="text-xs font-semibold text-foreground">District / Region</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Industrial Node / Park Name</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={nodeName}
                  onChange={(e) => setNodeName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Government Authority & Administration */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Government Authority & Administration
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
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

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Contact Person / Department</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Opportunity Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={opportunityStatus}
                  onChange={(e) => setOpportunityStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Identified">Identified</option>
                  <option value="Under Evaluation">Under Evaluation</option>
                  <option value="Application in Progress">Application in Progress</option>
                  <option value="Land / Site Shortlisted">Land / Site Shortlisted</option>
                  <option value="Approval Pending">Approval Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Magnertia Business Requirements */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Magnertia Business Requirements & Scope
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-2">
                  Target Objectives for Facility
                </label>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { key: "manufacturing", label: "Manufacturing Facility" },
                    { key: "rdCentre", label: "R&D Centre" },
                    { key: "evChargingInfra", label: "EV Charging Infrastructure" },
                    { key: "roboticsAutomation", label: "Robotics & Automation" },
                    { key: "powerElectronics", label: "Power Electronics" },
                    { key: "warehouseLogistics", label: "Warehouse & Logistics" },
                    { key: "corporateOffice", label: "Office / Corporate Facility" },
                    { key: "exportOperations", label: "Export Operations" },
                    { key: "supplierEcosystem", label: "Supplier Ecosystem" },
                    { key: "futureExpansion", label: "Land for Future Expansion" },
                  ].map(({ key, label }) => (
                    <label
                      key={key}
                      onClick={() => toggleObjective(key as keyof typeof objectives)}
                      className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                    >
                      <input
                        type="checkbox"
                        checked={objectives[key as keyof typeof objectives]}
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
                    <label className="text-xs font-semibold text-foreground">Required Land Area</label>
                    <MAICWBadge code="I" />
                  </div>
                  <input
                    type="text"
                    value={requiredLandArea}
                    onChange={(e) => setRequiredLandArea(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Estimated Investment (₹)</label>
                    <MAICWBadge code="I" />
                  </div>
                  <input
                    type="text"
                    value={estimatedInvestment}
                    onChange={(e) => setEstimatedInvestment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Incentives / Subsidies Status</label>
                    <MAICWBadge code="W" />
                  </div>
                  <select
                    value={incentivesStatus}
                    onChange={(e) => setIncentivesStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                  >
                    <option value="To Be Verified">To Be Verified</option>
                    <option value="Potential Schemes Identified">Potential Schemes Identified</option>
                    <option value="Eligibility Under Review">Eligibility Under Review</option>
                    <option value="Application Submitted">Application Submitted</option>
                    <option value="Approved">Approved</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Notes / Required Clearances & Action Items</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Industrial Corridors Register */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Industrial Corridors Opportunity Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Evaluated manufacturing nodes and industrial corridors under the National Industrial Corridor Programme
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search corridors, states, nodes..."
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
                  <th className="py-2.5 px-3">Corridor ID</th>
                  <th className="py-2.5 px-3">Corridor Name</th>
                  <th className="py-2.5 px-3">State / Node</th>
                  <th className="py-2.5 px-3">Authority</th>
                  <th className="py-2.5 px-3">Land Pipeline</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredCorridors.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedCorridor.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.type}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div>{item.state}</div>
                      <div className="text-[11px] text-muted-foreground">{item.node}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.authority}</td>
                    <td className="py-2.5 px-3 font-mono">{item.landArea}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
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
                        NICDC <ExternalLink className="h-3 w-3" />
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
            Recommended ERP Cross-Module Integrations
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Land Allotment", desc: "Plot Allotment & Lease" },
              { module: "Incentive Schemes", desc: "Capex & Stamp Subsidy" },
              { module: "Single Window Clearance", desc: "State Single Window" },
              { module: "Power Connection", desc: "HT/EHT Substation" },
              { module: "Environmental Clearance", desc: "Consent to Establish" },
              { module: "Factory Approval", desc: "Inspector of Factories" },
              { module: "Supply Chain", desc: "Vendor Sourcing Hub" },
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

