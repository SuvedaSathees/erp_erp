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
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/councils")({
  head: () => ({
    meta: [
      { title: "Central Councils Master · Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of Government of India councils, intergovernmental coordination, constitution, chairpersons, members, secretariats, and policy recommendations.",
      },
    ],
  }),
  component: CouncilsPage,
});

function MAICWBadge(props: { type?: string; code?: string; tooltip?: string; className?: string }) {
  return (props.type ?? props.code) === "M" ? <RequiredMark /> : null;
}

export function CouncilsPage() {
  const [councilName, setCouncilName] = useState("");
  const [councilCode, setCouncilCode] = useState("");
  const [councilType, setCouncilType] = useState("Constitutional council");
  const [constitutionalStatus, setConstitutionalStatus] = useState("");
  const [parentMinistry, setParentMinistry] = useState("");
  const [parentDept, setParentDept] = useState("");
  const [functionalDomain, setFunctionalDomain] = useState("");
  const [website, setWebsite] = useState("https://gstcouncil.gov.in");
  const [sourceUrl, setSourceUrl] = useState("https://financialservices.gov.in");
  const [headquarters, setHeadquarters] = useState("");
  const [recordOwner, setRecordOwner] = useState("");
  const [recordStatus, setRecordStatus] = useState("Draft");
  const [objectives, setObjectives] = useState(
    "",
  );

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Councils Master",
      councilName,
      councilCode,
      councilType,
      constitutionalStatus,
      parentMinistry,
      parentDept,
      functionalDomain,
      website,
      sourceUrl,
      headquarters,
      recordOwner,
      recordStatus,
      objectives,
      lastVerified: new Date().toISOString().split("T")[0],
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Council record copied to clipboard!");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Councils"
      description="Government Affairs · Master of Government of India councils, constitution, members & recommendations"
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
                Councils Master
              </span>
              
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {recordStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Govt Affairs &rarr; Central Government &rarr; Councils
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
              Council Master Information
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                <label className="text-xs font-semibold text-foreground">Council Code</label>
                <MAICWBadge code="A" />
              </div>
              <input
                type="text"
                value={councilCode}
                onChange={(e) => setCouncilCode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Council Type</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={councilType}
                onChange={(e) => setCouncilType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Constitutional / Legal Status</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={constitutionalStatus}
                onChange={(e) => setConstitutionalStatus(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-semibold text-primary"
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
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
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
                <label className="text-xs font-semibold text-foreground">Mandate, Objectives & Functions</label>
                <MAICWBadge code="M" />
              </div>
              <textarea
                rows={2}
                value={objectives}
                onChange={(e) => setObjectives(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

