import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Building,
  Plus,
  Trash2,
  Globe,
  Briefcase,
  AlertCircle,
  FileCheck2,
  Tag,
  IndianRupee,
  UserCheck,
  Award,
  Layers,
  Search,
  BookOpen,
  Send,
  Sliders,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/ministries")({
  head: () => ({
    meta: [
      { title: "Central Ministries Master · Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized, verified master of Government of India ministries, departments, leadership, policy domains, schemes, notifications, tenders, and government engagements.",
      },
    ],
  }),
  component: MinistriesPage,
});

// MAICW Badge Component
function MAICWBadge(props: { type?: string; code?: string; tooltip?: string; className?: string }) {
  return (props.type ?? props.code) === "M" ? <RequiredMark /> : null;
}

// Ministry Policy Classifications (Taxonomy)
const POLICY_CLASSIFICATIONS = [
  { id: "Industry & Enterprise", desc: "MSME, heavy industries, manufacturing, steel, textiles" },
  { id: "Energy & Resources", desc: "Power, coal, mines, petroleum, renewable energy" },
  { id: "Infrastructure", desc: "Roads, railways, shipping, ports, civil aviation" },
  { id: "Science & Technology", desc: "Electronics, IT, semiconductors, scientific research" },
  { id: "Economic Affairs", desc: "Finance, revenue, expenditure, commerce, DPIIT" },
  { id: "Environment & Sustainability", desc: "Environment, forests, climate change, water resources" },
  { id: "Social Development", desc: "Health, family welfare, education, rural development" },
  { id: "Governance & Administration", desc: "Home affairs, personnel, law and justice, cabinet secretariat" },
  { id: "Human Capital", desc: "Labour, skill development, entrepreneurship, youth affairs" },
  { id: "External Relations", desc: "External affairs, overseas trade and strategic alliances" },
];

interface Official {
  id: string;
  position: string;
  name: string;
  designation: string;
  division: string;
  tenureStart: string;
  tenureEnd: string;
  status: string;
}

interface MappedDept {
  id: string;
  name: string;
  code: string;
  domain: string;
  website: string;
  head: string;
}

interface SchemeItem {
  id: string;
  name: string;
  code: string;
  type: string;
  beneficiaries: string;
  benefit: string;
  status: string;
}

interface ActionItem {
  id: string;
  title: string;
  owner: string;
  priority: "High" | "Medium" | "Urgent" | "Low";
  dueDate: string;
  progress: number;
  status: string;
}

function MinistriesPage() {
  // Form Master State
  const [ministryName, setMinistryName] = useState("");
  const [ministryCode, setMinistryCode] = useState("");
  const [acronym, setAcronym] = useState("");
  const [orgType, setOrgType] = useState("Ministry");
  const [parentGov] = useState("");
  const [adminClassification, setAdminClassification] = useState("Union Cabinet Ministry");
  const [officialWebsite, setOfficialWebsite] = useState("https://heavyindustries.gov.in");
  const [officialSourceUrl, setOfficialSourceUrl] = useState("https://www.india.gov.in/directory/ministries");
  const [mainAddress, setMainAddress] = useState("");
  const [city] = useState("");
  const [stateUt] = useState("Delhi");
  const [pinCode, setPinCode] = useState("");
  const [establishmentDate, setEstablishmentDate] = useState("");
  const [portfolio, setPortfolio] = useState(
    "",
  );
  const [dataSource, setDataSource] = useState("");
  const [recordOwner, setRecordOwner] = useState("");
  const [recordStatus, setRecordStatus] = useState("Draft");
  const [policyClass, setPolicyClass] = useState("");

  // Contact Directory
  const [generalPhone, setGeneralPhone] = useState("");
  const [officialEmail, setOfficialEmail] = useState("sec-mhi@gov.in");
  const [publicContactPage, setPublicContactPage] = useState("https://heavyindustries.gov.in/contact-us");
  const [rtiNodalOfficer, setRtiNodalOfficer] = useState("");

  // Officials State
  const [officials, setOfficials] = useState<Official[]>([]);

  // Departments State
  const [departments, setDepartments] = useState<MappedDept[]>([]);

  // Schemes State
  const [schemes, setSchemes] = useState<SchemeItem[]>([]);

  // Action Tracker State
  const [actions, setActions] = useState<ActionItem[]>([]);

  // New Official Modal State
  const [showAddOfficial, setShowAddOfficial] = useState(false);
  const [newOffName, setNewOffName] = useState("");
  const [newOffPos, setNewOffPos] = useState("Joint Secretary");
  const [newOffDesig, setNewOffDesig] = useState("");
  const [newOffDiv, setNewOffDiv] = useState("");

  const handleAddOfficial = () => {
    if (!newOffName.trim() || !newOffDesig.trim()) {
      toast.error("Please enter official's name and designation.");
      return;
    }
    const newOff: Official = {
      id: `OFF-00${officials.length + 1}`,
      position: newOffPos,
      name: newOffName.trim(),
      designation: newOffDesig.trim(),
      division: newOffDiv,
      tenureStart: new Date().toISOString().split("T")[0],
      tenureEnd: "Present",
      status: "Active / Verified",
    };
    setOfficials([...officials, newOff]);
    setNewOffName("");
    setNewOffDesig("");
    setShowAddOfficial(false);
    toast.success("Ministry official added to directory!");
  };

  const handleDeleteOfficial = (id: string) => {
    setOfficials(officials.filter((o) => o.id !== id));
    toast.info("Official removed from current record");
  };

  const handleCopyDraft = () => {
    const draftPayload = {
      module: "Central Government — Ministries Master",
      ministryId: "MIN-GOI-001",
      ministryName,
      ministryCode,
      acronym,
      orgType,
      parentGovernment: parentGov,
      policyClassification: policyClass,
      administrativeClassification: adminClassification,
      officialWebsite,
      officialSourceUrl,
      mainAddress: `${mainAddress}, ${city}, ${stateUt} - ${pinCode}`,
      establishmentDate,
      portfolio,
      dataSource,
      recordOwner,
      recordStatus,
      contacts: {
        phone: generalPhone,
        email: officialEmail,
        website: publicContactPage,
        rtiNodal: rtiNodalOfficer,
      },
      officialsCount: officials.length,
      departmentsCount: departments.length,
      schemesCount: schemes.length,
      openActionsCount: actions.length,
      lastVerifiedDate: new Date().toISOString().split("T")[0],
    };

    navigator.clipboard.writeText(JSON.stringify(draftPayload, null, 2));
    toast.success("Ministry Master record copied to clipboard (JSON draft)!");
  };

  const handleReset = () => {
    setMinistryName("Ministry of Heavy Industries");
    setMinistryCode("MHI");
    setAcronym("MHI");
    setOrgType("Ministry");
    setAdminClassification("Union Cabinet Ministry");
    setOfficialWebsite("https://heavyindustries.gov.in");
    setMainAddress("Udyog Bhawan, Rafi Marg");
    setPinCode("110011");
    setPortfolio("Administration of engineering, automotive sector, capital goods, electrical equipment, EV charging standards.");
    setPolicyClass("Industry & Enterprise");
    toast.info("Form reset to default master values");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Ministries"
      description="Government Affairs · Master of Government of India ministries, departments, leadership, policies & schemes"
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 pb-12">
        {/* Top Badges & Path Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Central Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                GoI Master Directory
              </span>
              
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {recordStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Govt Affairs &rarr; Central Government &rarr; Ministries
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
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-muted transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* MAICW Quick Reference Guide Alert */}
        

        {/* KPI & Summary Dashboard Panel */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold">Ministries in Master</span>
              <Building2 className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-foreground">—</span>
              <span className="text-[11px] text-muted-foreground">GoI Directory Ref</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">Union Cabinet & Independent Ministries</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold">Mapped Departments</span>
              <Layers className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-foreground">{departments.length}</span>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Active Mapping</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">Subordinate divisions & wings</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold">Active Schemes & PLI</span>
              <Award className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-foreground">{schemes.length}</span>
              <span className="text-[11px] text-muted-foreground">EVSE & Auto Schemes</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">PM E-DRIVE, PLI Auto, PLI ACC</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold">Govt Affairs Actions</span>
              <CheckCircle2 className="h-4 w-4 text-sky-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-foreground">{actions.length}</span>
              <span className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold">1 Urgent</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">Representations & compliance items</p>
          </div>
        </div>

        {/* Section 1: Ministry Master Registration */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
              Ministry Master Identification & Classification
            </h3>
            <span className="text-xs text-muted-foreground">Canonical Display: Official GoI Title</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Ministry Name</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={ministryName}
                onChange={(e) => setMinistryName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                placeholder="e.g. Ministry of Heavy Industries"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Ministry Code / Alias</label>
                <MAICWBadge code="A" />
              </div>
              <input
                type="text"
                value={ministryCode}
                onChange={(e) => setMinistryCode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-semibold"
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
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Organization Type</label>
                <MAICWBadge code="M" />
              </div>
              <select
                value={orgType}
                onChange={(e) => setOrgType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              >
                <option value="Ministry">Ministry</option>
                <option value="Department">Department</option>
                <option value="Independent Department">Independent Department</option>
                <option value="Attached Office">Attached Office</option>
                <option value="Subordinate Office">Subordinate Office</option>
                <option value="Statutory Body">Statutory Body</option>
                <option value="Autonomous Body">Autonomous Body</option>
                <option value="Commission">Commission</option>
                <option value="Mission">Mission</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Parent Government</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                disabled
                value={parentGov}
                className="mt-1 w-full rounded-lg border border-input bg-muted/60 px-3 py-2 text-xs text-muted-foreground"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Administrative Classification</label>
                <MAICWBadge code="M" />
              </div>
              <select
                value={adminClassification}
                onChange={(e) => setAdminClassification(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              >
                <option value="Union Cabinet Ministry">Union Cabinet Ministry</option>
                <option value="Minister of State (Independent Charge)">Minister of State (Independent Charge)</option>
                <option value="Departmental Ministry">Departmental Ministry</option>
                <option value="Apex Secretariat Ministry">Apex Secretariat Ministry</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Website URL</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="url"
                value={officialWebsite}
                onChange={(e) => setOfficialWebsite(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-blue-600 dark:text-blue-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Source Reference URL</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="url"
                value={officialSourceUrl}
                onChange={(e) => setOfficialSourceUrl(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Establishment Date</label>
                <MAICWBadge code="I" />
              </div>
              <input
                type="date"
                value={establishmentDate}
                onChange={(e) => setEstablishmentDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div className="sm:col-span-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Main Office Address</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={mainAddress}
                onChange={(e) => setMainAddress(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">City & State / PIN Code</label>
                <MAICWBadge code="C" />
              </div>
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  disabled
                  value={`${city}, ${stateUt}`}
                  className="w-2/3 rounded-lg border border-input bg-muted/60 px-3 py-2 text-xs text-muted-foreground"
                />
                <input
                  type="text"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  className="w-1/3 rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  placeholder="PIN"
                />
              </div>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Ministry Portfolio & Allocation of Business</label>
                <MAICWBadge code="M" />
              </div>
              <textarea
                rows={2}
                value={portfolio}
                onChange={(e) => setPortfolio(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Policy & Administrative Classification */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
              Primary Policy & Administrative Classification Taxonomy
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Internal ERP taxonomy for search, cross-module analysis, and opportunity routing. Select the primary policy cluster.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {POLICY_CLASSIFICATIONS.map((c) => {
              const isSelected = policyClass === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setPolicyClass(c.id)}
                  className={cn(
                    "cursor-pointer rounded-lg border p-3 transition-all",
                    isSelected
                      ? "border-primary bg-primary/5 text-primary shadow-sm ring-1 ring-primary"
                      : "border-border bg-background hover:bg-muted/50 text-foreground",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{c.id}</span>
                    {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />}
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground leading-snug">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: Hierarchy & Government Structure */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
              Ministry Structural Hierarchy
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Version-controlled administrative linkage. Structural reorganizations are maintained as dated records.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-muted/30 p-4 font-mono text-xs text-foreground space-y-1">
            <div className="flex items-center gap-2 font-bold text-primary">
              <Building2 className="h-4 w-4" />
              CENTRAL GOVERNMENT OF INDIA
            </div>
            <div className="pl-6 border-l-2 border-border/80 ml-2 py-1 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-foreground">
                <ChevronRight className="h-3.5 w-3.5 text-primary" />
                {ministryName} ({ministryCode})
              </div>
              <div className="pl-6 border-l-2 border-border/60 ml-2 space-y-1 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="text-foreground font-medium">&bull; Department of Heavy Industry</span> (Administrative Head: Secretary)
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-foreground font-medium">&bull; Automobile & EVSE Wing</span> (Joint Secretary Level)
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-foreground font-medium">&bull; Attached / Autonomous Bodies:</span> ARAI, ICAT, NATRAX
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-foreground font-medium">&bull; Active Missions:</span> PM E-DRIVE, Capital Goods Development Scheme
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Leadership & Officials Register */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Ministry Leadership & Key Officials Register
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Track ministerial leadership, secretary-level leadership, and joint secretaries with public source validation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddOfficial(!showAddOfficial)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/90 transition"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Official
            </button>
          </div>

          {showAddOfficial && (
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 space-y-3">
              <div className="text-xs font-bold text-foreground">Add Leadership / Official Record</div>
              <div className="grid gap-3 sm:grid-cols-4">
                <div>
                  <label className="text-[11px] font-semibold text-muted-foreground">Position / Office<RequiredMark /></label>
                  <select
                    value={newOffPos}
                    onChange={(e) => setNewOffPos(e.target.value)}
                    className="mt-1 w-full rounded border border-input bg-background px-2.5 py-1.5 text-xs"
                  >
                    <option value="Union Cabinet Minister">Union Cabinet Minister</option>
                    <option value="Minister of State">Minister of State</option>
                    <option value="Secretary">Secretary</option>
                    <option value="Special Secretary">Special Secretary</option>
                    <option value="Additional Secretary">Additional Secretary</option>
                    <option value="Joint Secretary">Joint Secretary</option>
                    <option value="Director / Deputy Secretary">Director / Deputy Secretary</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-muted-foreground">Official Name<RequiredMark /></label>
                  <input
                    type="text"
                    value={newOffName}
                    onChange={(e) => setNewOffName(e.target.value)}
                    placeholder="e.g. Shri Rajesh Kumar, IAS"
                    className="mt-1 w-full rounded border border-input bg-background px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-muted-foreground">Designation<RequiredMark /></label>
                  <input
                    type="text"
                    value={newOffDesig}
                    onChange={(e) => setNewOffDesig(e.target.value)}
                    placeholder="e.g. Joint Secretary (EVSE)"
                    className="mt-1 w-full rounded border border-input bg-background px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-muted-foreground">Office / Division</label>
                  <input
                    type="text"
                    value={newOffDiv}
                    onChange={(e) => setNewOffDiv(e.target.value)}
                    placeholder="e.g. Automobile Division"
                    className="mt-1 w-full rounded border border-input bg-background px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddOfficial(false)}
                  className="rounded px-3 py-1 text-xs text-muted-foreground hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddOfficial}
                  className="rounded bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/90"
                >
                  Save Official Record
                </button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground">
                <tr>
                  <th className="p-3 font-semibold">ID</th>
                  <th className="p-3 font-semibold">Office / Position</th>
                  <th className="p-3 font-semibold">Official Name</th>
                  <th className="p-3 font-semibold">Designation</th>
                  <th className="p-3 font-semibold">Division</th>
                  <th className="p-3 font-semibold">Tenure</th>
                  <th className="p-3 font-semibold">Status</th>
                  <th className="p-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {officials.map((off) => (
                  <tr key={off.id} className="hover:bg-muted/30 transition">
                    <td className="p-3 font-mono font-bold text-primary">{off.id}</td>
                    <td className="p-3 font-medium text-foreground">{off.position}</td>
                    <td className="p-3 font-semibold text-foreground">{off.name}</td>
                    <td className="p-3 text-muted-foreground">{off.designation}</td>
                    <td className="p-3 text-muted-foreground">{off.division}</td>
                    <td className="p-3 font-mono text-[11px] text-muted-foreground">
                      {off.tenureStart} &rarr; {off.tenureEnd}
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 text-[11px] font-semibold">
                        <CheckCircle2 className="h-3 w-3" />
                        {off.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteOfficial(off.id)}
                        className="text-muted-foreground hover:text-rose-600 transition"
                        title="Remove official"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 5: Official Contact Directory */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">5</span>
              Ministry Contact Directory & Public Grievance / RTI Contacts
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Publicly listed contact references verified against India.gov.in and Integrated Government Online Directory (iGOD).
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="text-xs font-semibold text-foreground">General Enquiry Telephone</label>
              <div className="mt-1 flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-xs">
                <Phone className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  value={generalPhone}
                  onChange={(e) => setGeneralPhone(e.target.value)}
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">Official Email Address</label>
              <div className="mt-1 flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-xs">
                <Mail className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <input
                  type="email"
                  value={officialEmail}
                  onChange={(e) => setOfficialEmail(e.target.value)}
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">Public Directory / Contact Page</label>
              <div className="mt-1 flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-xs">
                <Globe className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <input
                  type="url"
                  value={publicContactPage}
                  onChange={(e) => setPublicContactPage(e.target.value)}
                  className="w-full bg-transparent outline-none text-blue-600 dark:text-blue-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">RTI / Public Grievance Nodal Officer</label>
              <div className="mt-1 flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-xs">
                <UserCheck className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  value={rtiNodalOfficer}
                  onChange={(e) => setRtiNodalOfficer(e.target.value)}
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 6 & 8: Mapped Departments & Active Government Schemes */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Mapped Departments */}
          <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">6</span>
                Department Mapping
              </h3>
              <span className="text-xs text-muted-foreground">{departments.length} mapped</span>
            </div>

            <div className="space-y-3">
              {departments.map((dept) => (
                <div key={dept.id} className="rounded-lg border border-border bg-background p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-foreground">{dept.name}</span>
                    <span className="font-mono text-[11px] font-bold text-primary">{dept.code}</span>
                  </div>
                  <div className="text-[11.5px] text-muted-foreground">Domain: {dept.domain}</div>
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/50">
                    <span>Head: {dept.head}</span>
                    <a href={dept.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                      Portal <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Schemes & Subsidies */}
          <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">8</span>
                Government Scheme & PLI Master
              </h3>
              <span className="text-xs text-muted-foreground">{schemes.length} schemes</span>
            </div>

            <div className="space-y-3">
              {schemes.map((sch) => (
                <div key={sch.id} className="rounded-lg border border-border bg-background p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-foreground">{sch.name}</span>
                    <span className="rounded bg-primary/10 text-primary font-mono text-[10px] font-bold px-2 py-0.5">
                      {sch.type}
                    </span>
                  </div>
                  <div className="text-[11.5px] text-foreground font-medium">{sch.benefit}</div>
                  <div className="text-[11px] text-muted-foreground">Target: {sch.beneficiaries}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 15: Government Affairs Action & Follow-up Tracker */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">—</span>
                Government Action & Representation Tracker
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Track time-sensitive representations, PLI reporting deadlines, and policy consultation submissions with accountable owners.
              </p>
            </div>
            <span className="font-mono text-xs text-primary font-bold">{actions.length} Tracked Actions</span>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground">
                <tr>
                  <th className="p-3 font-semibold">Action ID</th>
                  <th className="p-3 font-semibold">Action Description</th>
                  <th className="p-3 font-semibold">Internal Owner</th>
                  <th className="p-3 font-semibold">Priority</th>
                  <th className="p-3 font-semibold">Due Date</th>
                  <th className="p-3 font-semibold">Progress</th>
                  <th className="p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {actions.map((act) => (
                  <tr key={act.id} className="hover:bg-muted/30 transition">
                    <td className="p-3 font-mono font-bold text-primary">{act.id}</td>
                    <td className="p-3 font-semibold text-foreground max-w-md">{act.title}</td>
                    <td className="p-3 text-muted-foreground">{act.owner}</td>
                    <td className="p-3">
                      <span
                        className={cn(
                          "rounded px-2 py-0.5 text-[10.5px] font-bold uppercase",
                          act.priority === "Urgent" && "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
                          act.priority === "High" && "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
                          act.priority === "Medium" && "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
                          act.priority === "Low" && "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
                        )}
                      >
                        {act.priority}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-muted-foreground">{act.dueDate}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${act.progress}%` }} />
                        </div>
                        <span className="font-mono text-[11px] font-bold text-foreground">{act.progress}%</span>
                      </div>
                    </td>
                    <td className="p-3 font-medium text-foreground">{act.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 27 & 30: Governance Controls & Chain Overview */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-3 shadow-sm">
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">
            Enterprise Government Affairs Architecture & Governance
          </h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong>Full Reference Chain:</strong> CENTRAL GOVERNMENT &rarr; MINISTRIES &rarr; DEPARTMENTS &rarr; OFFICIALS & CONTACTS &rarr; PORTFOLIOS &rarr; SCHEMES &rarr; POLICIES &rarr; NOTIFICATIONS &rarr; TENDERS &rarr; STAKEHOLDERS &rarr; ENGAGEMENTS &rarr; CORRESPONDENCE &rarr; ACTIONS &rarr; COMPLIANCE &rarr; REPORTS &rarr; CONTINUOUS UPDATE.
          </p>
          <div className="grid gap-2 sm:grid-cols-3 pt-2 text-[11.5px] text-muted-foreground">
            <div className="rounded border border-border/80 bg-muted/20 p-2.5">
              <span className="font-semibold text-foreground">&bull; Canonical Master:</span> Official ministry names are authoritative; acronyms act as searchable aliases.
            </div>
            <div className="rounded border border-border/80 bg-muted/20 p-2.5">
              <span className="font-semibold text-foreground">&bull; Source Verification:</span> Every material fact links to official Gazette, Cabinet Secretariat, or portal URL.
            </div>
            <div className="rounded border border-border/80 bg-muted/20 p-2.5">
              <span className="font-semibold text-foreground">&bull; Historical Integrity:</span> Prior leadership and portfolio assignments are preserved with effective dates.
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

