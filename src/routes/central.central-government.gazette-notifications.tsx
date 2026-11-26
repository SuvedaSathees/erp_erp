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
  FileCheck,
  TrendingUp,
  Search,
  BookOpen,
  Stamp,
  Award,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/gazette-notifications")({
  head: () => ({
    meta: [
      { title: "Gazette Notifications · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, verify, classify, track, and assess notifications published in the Gazette of India relating to EVSE standards, electrical safety, manufacturing rules, and subsidies for Magnertia Private Limited.",
      },
    ],
  }),
  component: GazetteNotificationsPage,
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

const SAMPLE_GAZETTES = [
  {
    id: "GAZ-2026-0001",
    gsrNo: "G.S.R. 412(E)",
    title: "Central Electricity Authority (Measures relating to Safety & Electric Supply) Amendment Regulations 2026",
    partSection: "Part II, Section 3, Sub-section (i) — Extraordinary",
    ministry: "Ministry of Power / Central Electricity Authority",
    pubDate: "2026-06-18",
    effectiveDate: "2026-07-01",
    applicability: "Applicable — Direct Technical Standard for Wireless EVSE",
    impact: "High",
    status: "Verified & Complied",
    website: "https://egazette.gov.in",
  },
  {
    id: "GAZ-2026-0002",
    gsrNo: "S.O. 1892(E)",
    title: "Notification of PM E-DRIVE Capital Subsidy Operating Guidelines & Testing Centers",
    partSection: "Part II, Section 3, Sub-section (ii) — Extraordinary",
    ministry: "Ministry of Heavy Industries",
    pubDate: "2026-03-31",
    effectiveDate: "2026-04-01",
    applicability: "Applicable — Eligibility Criteria for Fast-Charger Subsidy",
    impact: "High",
    status: "Active & Enrolled",
    website: "https://egazette.gov.in",
  },
  {
    id: "GAZ-2026-0003",
    gsrNo: "Notification No. 04/2026-CT",
    title: "Central Tax (Rate) Notification — 5% Concessional GST on EVSE Chargers & Wireless Power Assemblies",
    partSection: "Part II, Section 3, Sub-section (i)",
    ministry: "Ministry of Finance / CBIC",
    pubDate: "2026-02-01",
    effectiveDate: "2026-02-01",
    applicability: "Applicable — Accounting & Tax Invoicing Concession",
    impact: "High",
    status: "Fully Implemented in ERP",
    website: "https://egazette.gov.in",
  },
];

export function GazetteNotificationsPage() {
  const [selectedGazette, setSelectedGazette] = useState(SAMPLE_GAZETTES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [gazetteId, setGazetteId] = useState("GAZ-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [title, setTitle] = useState(SAMPLE_GAZETTES[0].title);
  const [gsrNumber, setGsrNumber] = useState(SAMPLE_GAZETTES[0].gsrNo);
  const [partSection, setPartSection] = useState(SAMPLE_GAZETTES[0].partSection);
  const [ministry, setMinistry] = useState(SAMPLE_GAZETTES[0].ministry);
  const [pubDate, setPubDate] = useState(SAMPLE_GAZETTES[0].pubDate);
  const [effectiveDate, setEffectiveDate] = useState(SAMPLE_GAZETTES[0].effectiveDate);
  const [applicability, setApplicability] = useState("Applicable — Direct Technical Standard for Wireless EVSE");
  const [impactRating, setImpactRating] = useState("High");
  const [status, setStatus] = useState("Verified & Complied");
  const [officialUrl, setOfficialUrl] = useState(SAMPLE_GAZETTES[0].website);
  const [summary, setSummary] = useState(
    "Statutory amendment officially notifying Chapter VII on Wireless Inductive Power Transfer Systems for Road Vehicles. Specifies permissible electromagnetic flux leakage thresholds and mandates dual emergency cutoff mechanisms."
  );
  const [actionNotes, setActionNotes] = useState(
    "1. Updated Namakkal test rig protocols to include automatic high-frequency cutoff within 20 milliseconds of foreign object detection. 2. Certified test reports archived under Compliance Register."
  );
  const [assignedOwner, setAssignedOwner] = useState("Chief Technology Officer & Lead Compliance Engineer");

  // Due Diligence Checklist
  const [checklist, setChecklist] = useState({
    egazetteOriginalPdfVerified: true,
    digitalSignatureOnGazetteChecked: true,
    effectiveDateCommencementConfirmed: true,
    statutoryAmendmentsMappedToBOM: true,
    legalCounselVettingSigned: true,
    erpTaxBillingRatesUpdated: true,
    complianceRegisterAutoUpdated: true,
    boardComplianceMemoDispatched: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_GAZETTES[0]) => {
    setSelectedGazette(item);
    setGazetteId(item.id);
    setTitle(item.title);
    setGsrNumber(item.gsrNo);
    setPartSection(item.partSection);
    setMinistry(item.ministry);
    setPubDate(item.pubDate);
    setEffectiveDate(item.effectiveDate);
    setStatus(item.status);
    setOfficialUrl(item.website);
    toast.info("Loaded Gazette: " + item.gsrNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Gazette Notifications",
      gazetteId,
      companyName,
      title,
      gsrNumber,
      partSection,
      ministry,
      pubDate,
      effectiveDate,
      applicability,
      impactRating,
      status,
      officialUrl,
      summary,
      actionNotes,
      assignedOwner,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Gazette notification record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save gazette notification record");
  };

  const filteredGazettes = SAMPLE_GAZETTES.filter(
    (g) =>
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.gsrNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.ministry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Gazette Notifications"
      description="Register, verify, classify, track, and assess notifications published in the Gazette of India relating to EVSE standards, electrical safety, manufacturing rules, and subsidies for Magnertia Private Limited."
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
                Gazette of India Notifications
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
                Government Affairs &rarr; Central Government &rarr; Gazette Notifications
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
              Copy Gazette Dossier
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
              <span>Gazettes Registered</span>
              <Stamp className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">34 Records</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Gazette of India Certified</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Direct Business Impact</span>
              <Award className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">12 Mandates</div>
            <div className="mt-1 text-xs text-muted-foreground">EVSE Safety, 5% GST & PM E-DRIVE</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Authenticity Verification</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100% Verified</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Digitally Signed by Govt Press</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Compliance Execution</span>
              <CheckCircle2 className="h-4 w-4 text-purple-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Zero Gaps</div>
            <div className="mt-1 text-xs text-muted-foreground">Mapped to ERP Manufacturing BOM</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Notification Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Gazette Notification Identification & Statutory Classification
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{gazetteId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Gazette Title / Statutory Instrument</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">G.S.R. / S.O. Number</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={gsrNumber}
                  onChange={(e) => setGsrNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-foreground"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Gazette Part & Section</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={partSection}
                  onChange={(e) => setPartSection(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Issuing Ministry / Department</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={ministry}
                  onChange={(e) => setMinistry(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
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
                  <label className="text-xs font-semibold text-foreground">Effective / Commencement Date</label>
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
                  <label className="text-xs font-semibold text-foreground">e-Gazette URL</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="url"
                  value={officialUrl}
                  onChange={(e) => setOfficialUrl(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-blue-600"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Direct Business Applicability</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={applicability}
                  onChange={(e) => setApplicability(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Impact Rating</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={impactRating}
                  onChange={(e) => setImpactRating(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="High">High (Direct Technical Obligation)</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Verification Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Verified & Complied">Verified & Complied</option>
                  <option value="Active & Enrolled">Active & Enrolled</option>
                  <option value="Fully Implemented in ERP">Fully Implemented in ERP</option>
                  <option value="Under Legal Vetting">Under Legal Vetting</option>
                  <option value="Superseded">Superseded</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Summary & Action Plan */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Gazette Provisions, Operational Impact & Assigned Owner
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Gazette Statutory Provisions Summary
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Action Plan, Engineering Modifications & Assigned Owner
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={actionNotes}
                  onChange={(e) => setActionNotes(e.target.value)}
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
                Gazette Authenticity & Regulatory Due Diligence Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "egazetteOriginalPdfVerified", label: "Official PDF Downloaded from egazette.gov.in" },
                { key: "digitalSignatureOnGazetteChecked", label: "Government Press Cryptographic Signature Verified" },
                { key: "effectiveDateCommencementConfirmed", label: "Commencement Clause vs Enactment Date Confirmed" },
                { key: "statutoryAmendmentsMappedToBOM", label: "Engineering Bill of Materials Updated" },
                { key: "legalCounselVettingSigned", label: "General Counsel Regulatory Sign-off" },
                { key: "erpTaxBillingRatesUpdated", label: "ERP GST HSN & Concession Rates Configured" },
                { key: "complianceRegisterAutoUpdated", label: "Compliance Monitoring Submodule Linked" },
                { key: "boardComplianceMemoDispatched", label: "Statutory Audit Committee Memorandum Filed" },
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

        {/* Gazette Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Gazette of India Notifications Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Centralized statutory registry of G.S.R. and S.O. gazettes, technical regulations, and GST tariff orders
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search gazettes, G.S.R..."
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
                  <th className="py-2.5 px-3">Gazette ID</th>
                  <th className="py-2.5 px-3">G.S.R. / Title</th>
                  <th className="py-2.5 px-3">Part & Section</th>
                  <th className="py-2.5 px-3">Effective Date</th>
                  <th className="py-2.5 px-3">Applicability</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">e-Gazette</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredGazettes.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedGazette.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.gsrNo}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.title}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.partSection}</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-600 font-bold">{item.effectiveDate}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">{item.applicability}</td>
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
            Gazette Notifications ERP Connected Modules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Compliance Monitoring", desc: "Statutory Obligation Link" },
              { module: "Manufacturing & QA", desc: "IS/IEC Production Standard" },
              { module: "Finance & Accounts", desc: "GST Concession Billing" },
              { module: "Power & Utilities", desc: "CEA Safety Regulations" },
              { module: "Policy Monitoring", desc: "Policy to Gazette Trace" },
              { module: "Corporate Legal", desc: "Statutory Reference Vault" },
              { module: "Audits & Risk", desc: "Annual Compliance Audit" },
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

