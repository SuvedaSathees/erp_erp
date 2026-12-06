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
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/boards")({
  head: () => ({
    meta: [
      { title: "Central Boards Master · Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain a centralized register of Government of India boards, legal constitution, members, leadership, meetings, resolutions, and sector development mandates.",
      },
    ],
  }),
  component: BoardsPage,
});

function MAICWBadge(props: { type?: string; code?: string; tooltip?: string; className?: string }) {
  return (props.type ?? props.code) === "M" ? <RequiredMark /> : null;
}

export function BoardsPage() {
  const [boardName, setBoardName] = useState("");
  const [boardCode, setBoardCode] = useState("");
  const [boardType, setBoardType] = useState("Statutory Board");
  const [enablingAct, setEnablingAct] = useState("");
  const [parentMinistry, setParentMinistry] = useState("");
  const [functionalDomain, setFunctionalDomain] = useState("");
  const [website, setWebsite] = useState("https://cpcb.nic.in");
  const [sourceUrl, setSourceUrl] = useState("https://moef.gov.in");
  const [headquarters, setHeadquarters] = useState("");
  const [recordOwner, setRecordOwner] = useState("");
  const [recordStatus, setRecordStatus] = useState("Draft");
  const [objectives, setObjectives] = useState(
    "",
  );

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Boards Master",
      boardName,
      boardCode,
      boardType,
      enablingAct,
      parentMinistry,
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
    toast.success("Board record copied to clipboard!");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Boards"
      description="Government Affairs · Master of Government of India boards, constitution, governance & meetings"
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
                Boards Master
              </span>
              
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {recordStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Govt Affairs &rarr; Central Government &rarr; Boards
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
              Board Master Information
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Official Board Name</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={boardName}
                onChange={(e) => setBoardName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Board Code</label>
                <MAICWBadge code="A" />
              </div>
              <input
                type="text"
                value={boardCode}
                onChange={(e) => setBoardCode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Board Type</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={boardType}
                onChange={(e) => setBoardType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Establishing Act / Resolution</label>
                <MAICWBadge code="M" />
              </div>
              <input
                type="text"
                value={enablingAct}
                onChange={(e) => setEnablingAct(e.target.value)}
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
                <label className="text-xs font-semibold text-foreground">Official Objectives & Functions</label>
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

