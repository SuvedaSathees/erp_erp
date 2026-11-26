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
  Factory,
  Award,
  TrendingUp,
  Search,
  FileText,
  DollarSign,
  Cpu,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/msme-ecosystem")({
  head: () => ({
    meta: [
      { title: "MSME Ecosystem · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, evaluate, and manage MSME schemes, Udyam registration, CGTMSE credit support, technology upgrades, ZED certification, and cluster development for Magnertia Private Limited.",
      },
    ],
  }),
  component: MSMEEcosystemPage,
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

const SAMPLE_MSME_SCHEMES = [
  {
    id: "MSME-2026-0001",
    name: "Udyam Registration Master",
    category: "Udyam Registration",
    authority: "Ministry of MSME, Govt of India",
    refNo: "UDYAM-TN-20-0084912",
    status: "Verified & Active",
    supportType: "Small Enterprise Statutory Recognition",
    amount: "Statutory",
    website: "https://udyamregistration.gov.in",
  },
  {
    id: "MSME-2026-0002",
    name: "CGTMSE Collateral-Free Credit Scheme",
    category: "Credit & Loan Support",
    authority: "Credit Guarantee Fund Trust for Micro & Small Enterprises",
    refNo: "CGTMSE/SIDBI/2026/891",
    status: "Sanctioned",
    supportType: "Working Capital & Term Loan Guarantee",
    amount: "₹5.00 Cr",
    website: "https://www.cgtmse.in",
  },
  {
    id: "MSME-2026-0003",
    name: "MSME Sustainable (ZED) Gold Certification",
    category: "Quality & Productivity",
    authority: "Quality Council of India (QCI) / MoMSME",
    refNo: "ZED-2026-GOLD-441",
    status: "Audit Scheduled",
    supportType: "80% Subsidy on Certification & Testing",
    amount: "₹10.00 Lakhs",
    website: "https://zed.msme.gov.in",
  },
  {
    id: "MSME-2026-0004",
    name: "RAMP Technology & Cluster Upgrade Program",
    category: "Technology Upgradation",
    authority: "World Bank / Ministry of MSME",
    refNo: "RAMP/TECH/TN/012",
    status: "Application Submitted",
    supportType: "Industry 4.0 Robotics & Assembly Grant",
    amount: "₹25.00 Lakhs",
    website: "https://ramp.msme.gov.in",
  },
];

export function MSMEEcosystemPage() {
  const [selectedScheme, setSelectedScheme] = useState(SAMPLE_MSME_SCHEMES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [recordId, setRecordId] = useState("MSME-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [cinNumber, setCinNumber] = useState("U29308TN2024PTC168921");
  const [udyamNumber, setUdyamNumber] = useState("UDYAM-TN-20-0084912");
  const [industrySector, setIndustrySector] = useState("EV Technology & Clean Mobility");
  const [businessStage, setBusinessStage] = useState("Product Launch Stage");
  const [stateUt, setStateUt] = useState("Tamil Nadu");
  const [cityDistrict, setCityDistrict] = useState("Namakkal");
  const [plantMachineryInvestment, setPlantMachineryInvestment] = useState("8,50,00,000");
  const [annualTurnover, setAnnualTurnover] = useState("18,20,00,000");
  const [programCategory, setProgramCategory] = useState("Credit & Loan Support");
  const [schemeName, setSchemeName] = useState(SAMPLE_MSME_SCHEMES[0].name);
  const [nodalAuthority, setNodalAuthority] = useState(SAMPLE_MSME_SCHEMES[0].authority);
  const [applicationNumber, setApplicationNumber] = useState(SAMPLE_MSME_SCHEMES[0].refNo);
  const [applicationStatus, setApplicationStatus] = useState("Verified & Active");
  const [fundingInstrument, setFundingInstrument] = useState("Subsidy / Grant");
  const [amountRequested, setAmountRequested] = useState("5,00,00,000");
  const [website, setWebsite] = useState(SAMPLE_MSME_SCHEMES[0].website);
  const [notes, setNotes] = useState(
    "Small Enterprise classification verified on Udyam Portal. Investment in SMT line, robotic wireless testing rig and automated coil winding machine qualified under Credit Linked Capital Subsidy."
  );

  // Pursued Opportunities Checklist
  const [opportunities, setOpportunities] = useState({
    udyamRegistration: true,
    creditGuarantee: true,
    termLoanWorkingCapital: true,
    subsidyGrant: true,
    technologyUpgradation: true,
    zedCertification: true,
    leanManufacturing: true,
    rdPrototype: true,
    iprPatentSupport: true,
    clusterDevelopment: false,
    tradeFairs: true,
    exportCooperation: true,
    gemProcurement: true,
    skillDevelopment: true,
    sustainabilityEnergy: true,
  });

  // Due Diligence Checklist
  const [docsChecklist, setDocsChecklist] = useState({
    incorporationCert: true,
    panCard: true,
    udyamCert: true,
    kycDocuments: true,
    gstRegistration: true,
    bankStatements: true,
    auditedFinancials: true,
    itrRecords: true,
    projectReportDPR: true,
    machineryQuotes: true,
    financialProjections: true,
    zedSelfAssessment: true,
  });

  const toggleOpportunity = (k: keyof typeof opportunities) => {
    setOpportunities((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const toggleDoc = (k: keyof typeof docsChecklist) => {
    setDocsChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_MSME_SCHEMES[0]) => {
    setSelectedScheme(item);
    setRecordId(item.id);
    setSchemeName(item.name);
    setProgramCategory(item.category);
    setNodalAuthority(item.authority);
    setApplicationNumber(item.refNo);
    setApplicationStatus(item.status);
    setWebsite(item.website);
    toast.info("Loaded MSME Scheme: " + item.name);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — MSME Ecosystem",
      recordId,
      companyName,
      cinNumber,
      udyamNumber,
      industrySector,
      businessStage,
      stateUt,
      cityDistrict,
      plantMachineryInvestment,
      annualTurnover,
      programCategory,
      schemeName,
      nodalAuthority,
      applicationNumber,
      applicationStatus,
      fundingInstrument,
      amountRequested,
      opportunities,
      docsChecklist,
      notes,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("MSME ecosystem record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save mSME record");
  };

  const filteredSchemes = SAMPLE_MSME_SCHEMES.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.authority.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="MSME Ecosystem"
      description="Register, evaluate, and manage MSME schemes, Udyam registration, CGTMSE credit support, technology upgrades, ZED certification, and cluster development for Magnertia Private Limited."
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
                MSME Ecosystem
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
                Government Affairs &rarr; Central Government &rarr; MSME Ecosystem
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
              Copy MSME Record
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
              <span>Enterprise Classification</span>
              <Building2 className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Small Enterprise</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Plant &lt; ₹10 Cr | Turnover &lt; ₹50 Cr</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>CGTMSE Credit Line</span>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹5.00 Cr</div>
            <div className="mt-1 text-xs text-muted-foreground">Collateral-Free Facility</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>ZED Quality Rating</span>
              <Award className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Gold Certification</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Zero Defect Zero Effect</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>GeM Public Procurement</span>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">25% Mandate</div>
            <div className="mt-1 text-xs text-muted-foreground">Central Ministries MSME Quota</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: MSME Identification & Profile */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                MSME Identification & Enterprise Profile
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
                  <label className="text-xs font-semibold text-foreground">CIN Number</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={cinNumber}
                  onChange={(e) => setCinNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Udyam Registration Number</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={udyamNumber}
                  onChange={(e) => setUdyamNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Industry / Sector</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={industrySector}
                  onChange={(e) => setIndustrySector(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">State / UT</label>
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

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Investment in Plant (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={plantMachineryInvestment}
                  onChange={(e) => setPlantMachineryInvestment(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Annual Turnover (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={annualTurnover}
                  onChange={(e) => setAnnualTurnover(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Scheme & Authority */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                MSME Scheme & Government Program Tracking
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
                  <option value="Udyam Registration">Udyam Registration</option>
                  <option value="Credit & Loan Support">Credit & Loan Support</option>
                  <option value="Subsidy / Grant">Subsidy / Grant</option>
                  <option value="Technology Upgradation">Technology Upgradation</option>
                  <option value="Quality & Productivity">Quality & Productivity</option>
                  <option value="Marketing & Export Support">Marketing & Export Support</option>
                  <option value="Government Procurement">Government Procurement</option>
                  <option value="Cluster Development">Cluster Development</option>
                  <option value="Skill Development / Other">Skill Development / Other</option>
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
                  <label className="text-xs font-semibold text-foreground">Application / Ref Number</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={applicationNumber}
                  onChange={(e) => setApplicationNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-semibold"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Pursued Support */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Funding Instruments & Support Areas Pursued
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-2">
                  Select Applicable Support Areas
                </label>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { key: "udyamRegistration", label: "Udyam Registration" },
                    { key: "creditGuarantee", label: "CGTMSE Credit Guarantee" },
                    { key: "termLoanWorkingCapital", label: "Term Loan / Working Capital" },
                    { key: "subsidyGrant", label: "Capital Subsidy / Grant" },
                    { key: "technologyUpgradation", label: "Tech Upgradation (RAMP)" },
                    { key: "zedCertification", label: "ZED Gold Quality Cert" },
                    { key: "leanManufacturing", label: "Lean Manufacturing" },
                    { key: "rdPrototype", label: "R&D Prototype Grant" },
                    { key: "iprPatentSupport", label: "IPR / Patent Reimbursement" },
                    { key: "tradeFairs", label: "Trade Fairs & Expos" },
                    { key: "exportCooperation", label: "Export Market Support" },
                    { key: "gemProcurement", label: "GeM 25% Procurement" },
                    { key: "skillDevelopment", label: "MSME Skill Programs" },
                    { key: "sustainabilityEnergy", label: "Energy Efficiency Subsidy" },
                    { key: "clusterDevelopment", label: "EV Cluster Development" },
                  ].map(({ key, label }) => (
                    <label
                      key={key}
                      onClick={() => toggleOpportunity(key as keyof typeof opportunities)}
                      className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                    >
                      <input
                        type="checkbox"
                        checked={opportunities[key as keyof typeof opportunities]}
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
                    <label className="text-xs font-semibold text-foreground">Amount Requested (₹)</label>
                    <MAICWBadge code="I" />
                  </div>
                  <input
                    type="text"
                    value={amountRequested}
                    onChange={(e) => setAmountRequested(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-emerald-600"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Official Scheme Portal</label>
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
          </div>

          {/* Section 4: Due Diligence */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                MSME Due Diligence & Statutory Documentation
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(docsChecklist).filter(Boolean).length} / {Object.keys(docsChecklist).length} Verified
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "incorporationCert", label: "Certificate of Incorporation" },
                { key: "panCard", label: "Company Permanent Account Number" },
                { key: "udyamCert", label: "Udyam Registration Certificate" },
                { key: "kycDocuments", label: "Founder / Director KYC Verified" },
                { key: "gstRegistration", label: "GST Registration Certificate" },
                { key: "bankStatements", label: "Bank Account & Cancelled Cheque" },
                { key: "auditedFinancials", label: "Audited Balance Sheets (3 Yrs)" },
                { key: "itrRecords", label: "Income Tax Returns & Acknowledgement" },
                { key: "projectReportDPR", label: "Detailed Project Report (DPR)" },
                { key: "machineryQuotes", label: "Machinery OEM Quotations & Invoices" },
                { key: "financialProjections", label: "CMA Data & Financial Projections" },
                { key: "zedSelfAssessment", label: "ZED Self-Assessment & Audit Score" },
              ].map(({ key, label }) => (
                <label
                  key={key}
                  onClick={() => toggleDoc(key as keyof typeof docsChecklist)}
                  className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                >
                  <input
                    type="checkbox"
                    checked={docsChecklist[key as keyof typeof docsChecklist]}
                    onChange={() => {}}
                    className="h-3.5 w-3.5 rounded text-primary"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* MSME Schemes Register */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">5</span>
                MSME Schemes & Credit Guarantee Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized registry of applicable MSME Ministry schemes, loans, and statutory benefits
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search MSME schemes..."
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
                  <th className="py-2.5 px-3">Scheme ID</th>
                  <th className="py-2.5 px-3">Scheme Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Ref Number</th>
                  <th className="py-2.5 px-3">Sanctioned Amount</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredSchemes.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedScheme.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.authority}</div>
                    </td>
                    <td className="py-2.5 px-3">{item.category}</td>
                    <td className="py-2.5 px-3 font-mono">{item.refNo}</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-600 font-semibold">{item.amount}</td>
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
            MSME Connected ERP Modules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Company Admin", desc: "Udyam & CIN Master" },
              { module: "Finance Management", desc: "CGTMSE Loan Accounting" },
              { module: "Procurement & GeM", desc: "25% Public Procurement" },
              { module: "Skill Development", desc: "NSDC & Apprenticeships" },
              { module: "Quality Management", desc: "ZED Gold Audit Compliance" },
              { module: "Grants & Subsidies", desc: "Capital Subsidy Claims" },
              { module: "Tax & Compliance", desc: "MSME 45-Day Payment Rule" },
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

