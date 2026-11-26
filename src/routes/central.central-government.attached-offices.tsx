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
  Trash2,
  Briefcase,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/central/central-government/attached-offices")({
  head: () => ({
    meta: [
      { title: "Central Attached Offices Master · Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of Government of India attached offices, administrative relationships, functions, leadership, official contacts, and delegated mandates.",
      },
    ],
  }),
  component: AttachedOfficesPage,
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

export function AttachedOfficesPage() {
  const [officeName, setOfficeName] = useState("Directorate General of Foreign Trade (DGFT)");
  const [officeCode, setOfficeCode] = useState("DGFT");
  const [orgType, setOrgType] = useState("Attached Office");
  const [parentMinistry, setParentMinistry] = useState("Ministry of Commerce and Industry");
  const [parentDept, setParentDept] = useState("Department of Commerce");
  const [functionalDomain, setFunctionalDomain] = useState("Industry & Enterprise");
  const [website, setWebsite] = useState("https://www.dgft.gov.in");
  const [sourceUrl, setSourceUrl] = useState("https://igod.gov.in");
  const [headquarters, setHeadquarters] = useState("Vanijya Bhawan, New Delhi");
  const [recordOwner, setRecordOwner] = useState("Govt Affairs Lead — Magnertia ERP");
  const [recordStatus, setRecordStatus] = useState("Active / Verified");
  const [mandate, setMandate] = useState(
    "Formulation and implementation of foreign trade policy, import/export licensing for advanced electronics & capital goods.",
  );

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Attached Offices Master",
      officeName,
      officeCode,
      orgType,
      parentMinistry,
      parentDept,
      functionalDomain,
      website,
      sourceUrl,
      headquarters,
      recordOwner,
      recordStatus,
      mandate,
      lastVerified: new Date().toISOString().split("T")[0],
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Attached Office record copied to clipboard!");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Attached Offices"
      description="Government Affairs · Master of Government of India attached offices, mandates, leadership & jurisdiction"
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
                Attached Offices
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
                Govt Affairs &rarr; Central Government &rarr; Ministries &rarr; Departments &rarr; Attached Offices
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

        {/* Master Form Card */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
              Attached Office Master Registration
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Office Name</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={officeName}
                onChange={(e) => setOfficeName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Office Code</label>
                <MAICWBadge code="A" />
              </div>
              <input
                type="text"
                value={officeCode}
                onChange={(e) => setOfficeCode(e.target.value)}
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
                <option value="Attached Office">Attached Office</option>
                <option value="Directorate General">Directorate General</option>
                <option value="Inspectorate">Inspectorate</option>
                <option value="Technical Office">Technical Office</option>
              </select>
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
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={parentDept}
                onChange={(e) => setParentDept(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Functional Domain</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={functionalDomain}
                onChange={(e) => setFunctionalDomain(e.target.value)}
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

            <div className="sm:col-span-2 lg:col-span-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Administrative Mandate & Functions</label>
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

