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
  TrendingUp,
  Briefcase,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/central/central-government/development-corporations")({
  head: () => ({
    meta: [
      { title: "Central Development Corporations Master · Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of Central Government development corporations, industrial infrastructure mandates, project funding, and economic development outcomes.",
      },
    ],
  }),
  component: DevelopmentCorporationsPage,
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

export function DevelopmentCorporationsPage() {
  const [corpName, setCorpName] = useState("National Industrial Corridor Development Corporation (NICDC)");
  const [corpCode, setCorpCode] = useState("NICDC");
  const [corpType, setCorpType] = useState("Special Purpose Development Company");
  const [parentMinistry, setParentMinistry] = useState("Ministry of Commerce and Industry");
  const [parentDept, setParentDept] = useState("Department for Promotion of Industry and Internal Trade (DPIIT)");
  const [primarySector, setPrimarySector] = useState("Industrial Corridors & Smart City Node Development");
  const [headquarters, setHeadquarters] = useState("8th Floor, Tower-1, LIC Jeevan Bharti Building, New Delhi");
  const [website, setWebsite] = useState("https://www.nicdc.in");
  const [recordOwner, setRecordOwner] = useState("Govt Affairs Lead — Magnertia ERP");
  const [recordStatus, setRecordStatus] = useState("Active / Verified");
  const [mandate, setMandate] = useState(
    "Development of futuristic industrial smart cities, multimodal logistics hubs, EV manufacturing cluster infrastructure, and plug-and-play land allotment.",
  );

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Development Corporations Master",
      corpName,
      corpCode,
      corpType,
      parentMinistry,
      parentDept,
      primarySector,
      headquarters,
      website,
      recordOwner,
      recordStatus,
      mandate,
      lastVerified: new Date().toISOString().split("T")[0],
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Development Corporation record copied to clipboard!");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Development Corporations"
      description="Government Affairs · Master of Government of India development corporations, industrial corridors & projects"
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 pb-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Central Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Development Corporations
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
                Govt Affairs &rarr; Central Government &rarr; Development Corporations
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm hover:bg-muted transition"
          >
            <Copy className="h-3.5 w-3.5 text-primary" />
            Copy Registration Draft
          </button>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
              Development Corporation Master Registration
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Corporation Name</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={corpName}
                onChange={(e) => setCorpName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Corporation Code</label>
                <MAICWBadge code="A" />
              </div>
              <input
                type="text"
                value={corpCode}
                onChange={(e) => setCorpCode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Corporation Type</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={corpType}
                onChange={(e) => setCorpType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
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
                <label className="text-xs font-semibold text-foreground">Parent Department</label>
                <MAICWBadge code="I" />
              </div>
              <input
                type="text"
                value={parentDept}
                onChange={(e) => setParentDept(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Primary Development Sector</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={primarySector}
                onChange={(e) => setPrimarySector(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Headquarters Address</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={headquarters}
                onChange={(e) => setHeadquarters(e.target.value)}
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
                <label className="text-xs font-semibold text-foreground">Strategic Development Mandate & Projects</label>
                <MAICWBadge code="M" />
              </div>
              <textarea
                rows={2}
                value={mandate}
                onChange={(e) => setMandate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

