import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building,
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
  Trash2,
  UserCheck,
  ChevronRight,
  Briefcase,
  Award,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/central/central-government/departments")({
  head: () => ({
    meta: [
      { title: "Central Departments Master · Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized, verified master of Government of India departments, parent ministries, administrative hierarchy, officials, portfolios, schemes, and procurement activities.",
      },
    ],
  }),
  component: DepartmentsPage,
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

const FUNCTIONAL_DOMAINS = [
  "Industry & Enterprise",
  "Economic Affairs",
  "Infrastructure",
  "Energy & Resources",
  "Science & Technology",
  "Environment & Sustainability",
  "Social Development",
  "Governance & Administration",
  "Human Capital",
  "External Relations",
];

export function DepartmentsPage() {
  const [deptName, setDeptName] = useState("Department of Heavy Industry");
  const [deptCode, setDeptCode] = useState("DHI");
  const [acronym, setAcronym] = useState("DHI");
  const [parentMinistry, setParentMinistry] = useState("Ministry of Heavy Industries");
  const [orgType, setOrgType] = useState("Department");
  const [functionalDomain, setFunctionalDomain] = useState("Industry & Enterprise");
  const [website, setWebsite] = useState("https://heavyindustries.gov.in");
  const [sourceUrl, setSourceUrl] = useState("https://igod.gov.in/ug/E002/organizations");
  const [adminHead, setAdminHead] = useState("Secretary to Government of India");
  const [recordOwner, setRecordOwner] = useState("Govt Affairs Lead — Magnertia ERP");
  const [recordStatus, setRecordStatus] = useState("Active / Verified");
  const [portfolio, setPortfolio] = useState(
    "Policy formulation, industrial development, and promotion of automotive, capital goods, electrical engineering equipment, and EVSE standards.",
  );

  const [phone, setPhone] = useState("+91 11 2306 1234");
  const [email, setEmail] = useState("sec-dhi@gov.in");

  const [subUnits] = useState([
    { id: "DIV-01", name: "Automobile & EVSE Wing", head: "Joint Secretary (Auto)", status: "Active" },
    { id: "DIV-02", name: "Heavy Electrical Industry Section", head: "Director (HEI)", status: "Active" },
    { id: "DIV-03", name: "Capital Goods & Machinery Division", head: "Deputy Secretary (CG)", status: "Active" },
  ]);

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Department Master",
      deptName,
      deptCode,
      acronym,
      parentMinistry,
      orgType,
      functionalDomain,
      website,
      sourceUrl,
      adminHead,
      recordOwner,
      recordStatus,
      portfolio,
      phone,
      email,
      lastVerified: new Date().toISOString().split("T")[0],
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Department Master record copied to clipboard!");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Departments"
      description="Government Affairs · Master of Government of India departments, parent ministries, officials & portfolios"
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 pb-12">
        {/* Top Badges & Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Central Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Department Master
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
                Govt Affairs &rarr; Central Government &rarr; Ministries &rarr; Departments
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
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold">Tracked Departments</span>
              <Building className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">93</div>
            <p className="mt-1 text-[11px] text-muted-foreground">GoI Department Directory</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold">Subordinate Divisions</span>
              <Layers className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">{subUnits.length}</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Wings, Directorates, Units</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold">Verification Status</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-emerald-600">100%</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Source URL Validated</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold">Allocated Portfolios</span>
              <Briefcase className="h-4 w-4 text-purple-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">12</div>
            <p className="mt-1 text-[11px] text-muted-foreground">Allocation of Business 1961</p>
          </div>
        </div>

        {/* Section 1: Department Master */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
              Department Master Information
            </h3>
            <span className="text-xs text-muted-foreground">MAICW Controlled</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Department Name</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={deptName}
                onChange={(e) => setDeptName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Department Code</label>
                <MAICWBadge code="A" />
              </div>
              <input
                type="text"
                value={deptCode}
                onChange={(e) => setDeptCode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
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
                <label className="text-xs font-semibold text-foreground">Organization Type</label>
                <MAICWBadge code="M" />
              </div>
              <select
                value={orgType}
                onChange={(e) => setOrgType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              >
                <option value="Department">Department</option>
                <option value="Independent Department">Independent Department</option>
                <option value="Division / Wing">Division / Wing</option>
                <option value="Directorate">Directorate</option>
                <option value="Attached Office">Attached Office</option>
                <option value="Subordinate Office">Subordinate Office</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Functional Domain</label>
                <MAICWBadge code="M" />
              </div>
              <select
                value={functionalDomain}
                onChange={(e) => setFunctionalDomain(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              >
                {FUNCTIONAL_DOMAINS.map((fd) => (
                  <option key={fd} value={fd}>{fd}</option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Administrative Head</label>
                <MAICWBadge code="I" />
              </div>
              <input
                type="text"
                value={adminHead}
                onChange={(e) => setAdminHead(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Website</label>
                <MAICWBadge code="I" />
              </div>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-blue-600 dark:text-blue-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Source URL</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Record Owner</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={recordOwner}
                onChange={(e) => setRecordOwner(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Portfolio & Responsibilities</label>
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

        {/* Section 2: Subordinate Divisions */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
              Mapped Divisions, Wings & Sections
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Internal organizational divisions reporting directly to the Department Secretary.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {subUnits.map((u) => (
              <div key={u.id} className="rounded-lg border border-border bg-background p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-primary">{u.id}</span>
                  <span className="rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-semibold">
                    {u.status}
                  </span>
                </div>
                <div className="font-semibold text-xs text-foreground">{u.name}</div>
                <div className="text-[11px] text-muted-foreground">Leadership: {u.head}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

