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
  MessageSquare,
  FileText,
  TrendingUp,
  Search,
  Scale,
  Send,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/public-consultation")({
  head: () => ({
    meta: [
      { title: "Public Consultation · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Discover, assess, participate in, and track public consultations issued by central ministries, regulatory authorities, and public agencies for Magnertia Private Limited.",
      },
    ],
  }),
  component: PublicConsultationPage,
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

const SAMPLE_CONSULTATIONS = [
  {
    id: "CON-2026-0001",
    refNo: "CEA/GRID/WPT-CONSULT/2026/08",
    title: "Draft Guidelines for Wireless EV Power Transfer & Grid Harmonic Limits",
    authority: "Central Electricity Authority (CEA)",
    ministry: "Ministry of Power",
    category: "EV / Clean Mobility Technical Standards",
    impact: "High (Direct Impact on Wireless Hardware Architecture)",
    deadline: "2026-11-25",
    status: "Drafting Submission",
    website: "https://cea.nic.in",
  },
  {
    id: "CON-2026-0002",
    refNo: "MHI/EVSE-OPEN-PROTOCOL/2026/19",
    title: "Mandating Open Charging Protocols (OCPP 2.0.1 & OCPI) for Public EVSE",
    authority: "Ministry of Heavy Industries (MHI)",
    ministry: "Ministry of Heavy Industries",
    category: "Software & Interoperability Standards",
    impact: "Medium (Positive Advantage for Magnertia CMS)",
    deadline: "2026-12-05",
    status: "Submitted & Acknowledged",
    website: "https://heavyindustries.gov.in",
  },
  {
    id: "CON-2026-0003",
    refNo: "TRAI/CP/M2M-SPECTRUM/2026",
    title: "Spectrum Allocation for Autonomous Robotic Telematics and V2G Communications",
    authority: "Telecom Regulatory Authority of India (TRAI)",
    ministry: "Ministry of Communications",
    category: "Wireless & Spectrum Allocation",
    impact: "High (Robotic Charger Cellular/Private 5G Bands)",
    deadline: "2026-12-20",
    status: "Under Technical Review",
    website: "https://trai.gov.in",
  },
];

export function PublicConsultationPage() {
  const [selectedCon, setSelectedCon] = useState(SAMPLE_CONSULTATIONS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [consultationId, setConsultationId] = useState("CON-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [govtLevel, setGovtLevel] = useState("Central Government");
  const [consultationTitle, setConsultationTitle] = useState(SAMPLE_CONSULTATIONS[0].title);
  const [issuingAuthority, setIssuingAuthority] = useState(SAMPLE_CONSULTATIONS[0].authority);
  const [ministryDept, setMinistryDept] = useState(SAMPLE_CONSULTATIONS[0].ministry);
  const [category, setCategory] = useState(SAMPLE_CONSULTATIONS[0].category);
  const [consultationType, setConsultationType] = useState("Draft Policy / Technical Guidelines");
  const [refNumber, setRefNumber] = useState(SAMPLE_CONSULTATIONS[0].refNo);
  const [officialUrl, setOfficialUrl] = useState(SAMPLE_CONSULTATIONS[0].website);
  const [affectedProduct, setAffectedProduct] = useState("Autonomous Robotic Wireless EV Charging Systems");
  const [pubDate, setPubDate] = useState("2026-10-15");
  const [deadline, setDeadline] = useState(SAMPLE_CONSULTATIONS[0].deadline);
  const [status, setStatus] = useState("Drafting Submission");
  const [priority, setPriority] = useState("High");
  const [impact, setImpact] = useState("High");
  const [companyPosition, setCompanyPosition] = useState(
    "Magnertia strongly endorses harmonizing wireless power transfer frequencies at 85 kHz (SAE J2954 standard) while recommending flexible power limits up to 50 kW for heavy fleet applications without requiring cumbersome substations."
  );
  const [technicalRationale, setTechnicalRationale] = useState(
    "Empirical test results from our Namakkal testing bench show 92.4% coil-to-coil efficiency under foreign object detection (FOD) conditions, proving zero thermal risks to municipal infrastructure."
  );

  // Review & Submission Checklist
  const [checklist, setChecklist] = useState({
    consultationReadFull: true,
    crossFunctionalReview: true,
    rndLabDataAttached: true,
    legalImpactAssessed: true,
    formalCoverLetterDrafted: true,
    signOffByManagement: false,
    portalUploadDone: false,
    industryBodyEndorsed: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_CONSULTATIONS[0]) => {
    setSelectedCon(item);
    setConsultationId(item.id);
    setConsultationTitle(item.title);
    setIssuingAuthority(item.authority);
    setMinistryDept(item.ministry);
    setCategory(item.category);
    setRefNumber(item.refNo);
    setDeadline(item.deadline);
    setStatus(item.status);
    setOfficialUrl(item.website);
    toast.info("Loaded Consultation: " + item.refNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Public Consultation",
      consultationId,
      companyName,
      govtLevel,
      consultationTitle,
      issuingAuthority,
      ministryDept,
      category,
      consultationType,
      refNumber,
      officialUrl,
      affectedProduct,
      pubDate,
      deadline,
      status,
      priority,
      impact,
      companyPosition,
      technicalRationale,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Public consultation record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save consultation response");
  };

  const filteredConsultations = SAMPLE_CONSULTATIONS.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.authority.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.refNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Public Consultation"
      description="Discover, assess, participate in, and track public consultations issued by central ministries, regulatory authorities, and public agencies for Magnertia Private Limited."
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
                Public Consultation Management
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
                Government Affairs &rarr; Central Government &rarr; Public Consultation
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
              Copy Response Draft
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition"
            >
              <Send className="h-3.5 w-3.5" />
              Save Response
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Consultations Monitored</span>
              <MessageSquare className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">14 Active</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">CEA, MHI, MeitY, TRAI Notices</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Submissions Made</span>
              <FileText className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">8 Submissions</div>
            <div className="mt-1 text-xs text-muted-foreground">Formal Industry Positions Filed</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Upcoming Deadlines</span>
              <Clock className="h-4 w-4 text-rose-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">2 Deadlines</div>
            <div className="mt-1 text-xs text-rose-600 dark:text-rose-400">CEA WPT Draft closes in 15 days</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Policy Advocacy Impact</span>
              <Scale className="h-4 w-4 text-purple-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">75% Incorporated</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Suggestions accepted in Gazette</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Consultation Identification */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Consultation Paper & Authority Identification
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{consultationId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Consultation Title</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={consultationTitle}
                  onChange={(e) => setConsultationTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium font-semibold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Issuing Authority</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={issuingAuthority}
                  onChange={(e) => setIssuingAuthority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Ministry / Department</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={ministryDept}
                  onChange={(e) => setMinistryDept(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Notice / Reference Number</label>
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
                  <label className="text-xs font-semibold text-foreground">Official Consultation URL</label>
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
                  <label className="text-xs font-semibold text-foreground">Response Deadline</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-rose-600 font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Consultation Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Identified">Identified</option>
                  <option value="Under Technical Review">Under Technical Review</option>
                  <option value="Drafting Submission">Drafting Submission</option>
                  <option value="Management Sign-off">Management Sign-off</option>
                  <option value="Submitted & Acknowledged">Submitted & Acknowledged</option>
                  <option value="Policy Published / Closed">Policy Published / Closed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Position & Technical Arguments */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Magnertia Corporate Position & Technical Arguments
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Magnertia Strategic Position & Proposed Amendments
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={3}
                  value={companyPosition}
                  onChange={(e) => setCompanyPosition(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Technical Rationale, Empirical Lab Data & Evidence
                  </label>
                  <MAICWBadge code="I" />
                </div>
                <textarea
                  rows={2}
                  value={technicalRationale}
                  onChange={(e) => setTechnicalRationale(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-2.5 text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Review Checklist */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Consultation Review & Submission Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "consultationReadFull", label: "Consultation Paper Analyzed by Legal" },
                { key: "crossFunctionalReview", label: "R&D, Product & Regulatory Sync" },
                { key: "rndLabDataAttached", label: "Empirical Prototype Test Bench Data" },
                { key: "legalImpactAssessed", label: "Patent Freedom-to-Operate Confirmed" },
                { key: "formalCoverLetterDrafted", label: "Formal Company Letterhead Representation" },
                { key: "signOffByManagement", label: "Executive Leadership Sign-off" },
                { key: "portalUploadDone", label: "Online Portal / Email Submission Done" },
                { key: "industryBodyEndorsed", label: "FICCI / SIAM / IESA Joint Submission" },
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

        {/* Consultations Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Central Government Consultations Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Central tracking of draft policies, regulatory white papers, and stakeholder representations
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search consultations..."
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
                  <th className="py-2.5 px-3">Consultation ID</th>
                  <th className="py-2.5 px-3">Title & Notice No.</th>
                  <th className="py-2.5 px-3">Issuing Authority</th>
                  <th className="py-2.5 px-3">Deadline</th>
                  <th className="py-2.5 px-3">Impact</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Notice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredConsultations.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedCon.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.title}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.refNo}</div>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">{item.authority}</td>
                    <td className="py-2.5 px-3 font-mono text-rose-600 font-semibold">{item.deadline}</td>
                    <td className="py-2.5 px-3 font-medium text-purple-600">{item.impact}</td>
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
            Connected Regulatory & Affairs Modules
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Policy Monitoring", desc: "Policy Impact Pipeline" },
              { module: "Standards Bodies", desc: "BIS / CEA Committee Links" },
              { module: "R&D Innovation", desc: "Technical Data & Benchmarks" },
              { module: "Legal & Compliance", desc: "Statutory Law Assessment" },
              { module: "Parliamentary Affairs", desc: "Ministerial Q&A Tracking" },
              { module: "Gazette Notifications", desc: "Final Notified Instrument" },
              { module: "Executive Office", desc: "Board Policy Resolutions" },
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

