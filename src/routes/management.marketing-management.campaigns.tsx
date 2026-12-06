import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  Megaphone,
  Save,
  Rocket,
  Target,
  Users,
  BarChart3,
  IndianRupee,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  Plus,
  Info,
  Check,
  Workflow,
  Sliders,
} from "lucide-react";
import { AppShell } from "@/components/erp/AppShell";
import { MarketingManagementTabBar } from "@/components/erp/MarketingManagementTabBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { savePageState, logPageAction } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute(
  "/management/marketing-management/campaigns"
)({
  head: () => ({
    meta: [
      { title: "Campaigns Management · Marketing Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Enterprise Campaigns Workspace for campaign strategy, multi-channel media mix, budget allocation, and stage-gate launch workflows.",
      },
    ],
  }),
  component: CampaignsManagementPage,
});

type MAICW = "M" | "A" | "I" | "C" | "W";

function MAICWBadge(props: { type?: string; code?: string; tooltip?: string; className?: string }) {
  return (props.type ?? props.code) === "M" ? <RequiredMark /> : null;
}

const CAMPAIGN_TABS = [
  { id: "campaign-master", label: "Campaign Strategy" },
  { id: "channels-media", label: "Channels & Media Mix" },
  { id: "budget", label: "Budget & Spend" },
  { id: "workflow", label: "Launch Workflow" },
];

function CampaignsManagementPage() {
  const [activeTab, setActiveTab] = useState("campaign-master");
  const [showMaicwLegend, setShowMaicwLegend] = useState(false);
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    chk1: false,
    chk2: false,
    chk3: false,
    chk4: false,
    chk5: false,
    chk6: false,
    chk7: false,
    chk8: false,
    chk9: false,
    chk10: false,
    chk11: false,
    chk12: false,
  });

  const toggleChecklist = (key: string) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveDraft = () => { void savePageState("Campaign draft saved", { message: "Campaign draft saved." }); };

  const handleSubmitApproval = () => { void savePageState("Submitted for Management Review", { kind: "request", message: "Submitted for Management Review. Recorded in the activity log." }); };

  const handleLaunchCampaign = () => { void logPageAction("Campaign launch approved (CMP-2026-001)", { message: "Campaign launch recorded. Publishing to ad channels isn't connected yet." }); };

  return (
    <AppShell
      title="Campaigns"
      breadcrumb="Management > Marketing Management > Campaigns > Strategy & Launch"
      description="Create. Engage. Convert. Grow."
      tabs={<MarketingManagementTabBar />}
    >
      <div className="space-y-4 pb-12">
        {/* Top Header Card */}
        

        {/* TAB 1: CAMPAIGN STRATEGY (Default Operational View) */}
        {activeTab === "campaign-master" && (
          <div className="space-y-4">
            {/* Strategy Overview & Master Brief */}
            <div className="card-soft p-5 border-border/80">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border/60">
                <div>
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Master Campaign Strategic Brief & Positioning
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Core value proposition, persona alignment, and overarching conversion goals.
                  </p>
                </div>
                <Badge variant="outline" className="text-xs">Strategic Tier 1</Badge>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl border border-border/80 bg-background/60 space-y-2">
                  <span className="font-bold text-foreground block text-sm">Core Value Proposition</span>
                  <p className="text-muted-foreground leading-relaxed">
                    Eliminate 100% of fleet depot charging bottlenecks with automated 150 kW - 350 kW hands-free inductive ground pads. Zero cable wear, zero plug damage.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border/80 bg-background/60 space-y-2">
                  <span className="font-bold text-foreground block text-sm">Primary Buyer Persona</span>
                  <p className="text-muted-foreground leading-relaxed">
                    VP of Fleet Operations, Chief Technology Officers (Bus & Logistics), and Commercial Real Estate Developers managing &gt;50 commercial EV charging slots.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border/80 bg-background/60 space-y-2">
                  <span className="font-bold text-foreground block text-sm">Primary Conversion Target</span>
                  <p className="text-muted-foreground leading-relaxed">
                    Generate 630 Total Inquiries, 275 Marketing Qualified Leads (MQL), and 130 Sales Qualified Leads (SQL) leading to ₹1.60 Cr in closed pipeline.
                  </p>
                </div>
              </div>
            </div>

            {/* Campaign Parameters & Execution Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="card-soft p-3.5">
                <div className="text-muted-foreground">Campaign Manager</div>
                <div className="text-base font-bold text-foreground mt-1">—</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">Senior Growth Lead</div>
              </div>
              <div className="card-soft p-3.5">
                <div className="text-muted-foreground">Business Unit</div>
                <div className="text-base font-bold text-foreground mt-1">Charging Solutions</div>
                <div className="text-[10px] text-primary mt-0.5">BU-CHG-994</div>
              </div>
              <div className="card-soft p-3.5">
                <div className="text-muted-foreground">Execution Window</div>
                <div className="text-base font-bold text-foreground mt-1">01 Sep - 31 Oct 2026</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">60 Days Duration</div>
              </div>
              <div className="card-soft p-3.5">
                <div className="text-muted-foreground">Approved Budget</div>
                <div className="text-base font-bold text-foreground mt-1">—</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">77.5% Utilized</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CHANNELS & MEDIA MIX */}
        {activeTab === "channels-media" && (
          <div className="space-y-4">
            <div className="card-soft p-5 border-border/80">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <div>
                  <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <Layers className="h-5 w-5 text-primary" />
                    Channel Plan & Commercial Quota Allocation
                  </h3>
                  <p className="text-xs text-muted-foreground">Detailed allocation of spend, reach, MQL, SQL, and pipeline value.</p>
                </div>
                <Button size="sm" className="h-8 gap-1 text-xs">
                  <Plus className="h-3.5 w-3.5" /> Add Channel
                </Button>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/80 text-muted-foreground font-semibold">
                      <th className="pb-2.5 font-semibold">Channel</th>
                      <th className="pb-2.5 font-semibold text-right">Budget</th>
                      <th className="pb-2.5 font-semibold text-right">Planned Reach</th>
                      <th className="pb-2.5 font-semibold text-right">Leads</th>
                      <th className="pb-2.5 font-semibold text-right">MQL</th>
                      <th className="pb-2.5 font-semibold text-right">SQL</th>
                      <th className="pb-2.5 font-semibold text-right">Revenue Plan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono">
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-xs text-muted-foreground">
                        Nothing recorded yet
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BUDGET & SPEND */}
        {activeTab === "budget" && (
          <div className="space-y-4">
            <div className="card-soft p-5 border-border/80">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <div>
                  <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <IndianRupee className="h-5 w-5 text-emerald-600" />
                    Campaign Budget Heads & Financial Control
                  </h3>
                  <p className="text-xs text-muted-foreground">Approved spending controls, actuals, commitments, and utilization.</p>
                </div>
                <Badge variant="outline" className="text-xs">77.5% Utilized</Badge>
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="card-soft p-3 text-center border-border/70">
                  <div className="text-base font-extrabold text-foreground font-mono">—</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">Approved Budget</div>
                </div>
                <div className="card-soft p-3 text-center border-border/70">
                  <div className="text-base font-extrabold text-foreground font-mono">—</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">Planned Spend</div>
                </div>
                <div className="card-soft p-3 text-center border-border/70 bg-primary/5">
                  <div className="text-base font-extrabold text-primary font-mono">—</div>
                  <div className="text-[11px] text-primary font-semibold mt-0.5">Actual Spend</div>
                </div>
                <div className="card-soft p-3 text-center border-border/70">
                  <div className="text-base font-extrabold text-foreground font-mono">—</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">Committed Spend</div>
                </div>
                <div className="card-soft p-3 text-center border-border/70 bg-emerald-500/5">
                  <div className="text-base font-extrabold text-emerald-600 font-mono">—</div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">Available Budget</div>
                </div>
                <div className="card-soft p-3 text-center border-border/70 bg-blue-500/5">
                  <div className="text-base font-extrabold text-blue-600 font-mono">—</div>
                  <div className="text-[11px] text-blue-600 font-semibold mt-0.5">Budget Utilization</div>
                </div>
              </div>

              {/* Unit Economics */}
              <div className="mt-5">
                <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider mb-2.5">
                  Cost per Outcome Metrics
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-lg border border-border/70 bg-background/60">
                    <span className="text-muted-foreground block text-[11px]">Cost per Lead (CPL)</span>
                    <span className="text-base font-bold text-foreground font-mono">—</span>
                    <span className="text-[10px] text-emerald-600 block mt-0.5">Spend ÷ 630 Leads</span>
                  </div>
                  <div className="p-3 rounded-lg border border-border/70 bg-background/60">
                    <span className="text-muted-foreground block text-[11px]">Cost per MQL</span>
                    <span className="text-base font-bold text-foreground font-mono">—</span>
                    <span className="text-[10px] text-emerald-600 block mt-0.5">Spend ÷ 275 MQLs</span>
                  </div>
                  <div className="p-3 rounded-lg border border-border/70 bg-background/60">
                    <span className="text-muted-foreground block text-[11px]">Customer Acquisition (CAC)</span>
                    <span className="text-base font-bold text-foreground font-mono">—</span>
                    <span className="text-[10px] text-muted-foreground block mt-0.5">Spend ÷ New Clients</span>
                  </div>
                  <div className="p-3 rounded-lg border border-border/70 bg-background/60">
                    <span className="text-muted-foreground block text-[11px]">Return on Ad Spend (ROAS)</span>
                    <span className="text-base font-bold text-emerald-600 font-mono">—</span>
                    <span className="text-[10px] text-emerald-600 block mt-0.5">Attributed Rev ÷ Spend</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LAUNCH WORKFLOW */}
        {activeTab === "workflow" && (
          <div className="space-y-4">
            {/* Approval Levels & Governance Matrix */}
            <div className="card-soft p-5 border-border/80">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <div>
                  <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <Workflow className="h-5 w-5 text-primary" />
                    Approval Levels & Governance Matrix
                  </h3>
                  <p className="text-xs text-muted-foreground">Multi-tier authorization before campaign budget commitment and public go-live.</p>
                </div>
                <Badge variant="outline" className="text-xs">All 5 Tiers Cleared</Badge>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/80 text-muted-foreground font-semibold">
                      <th className="pb-2.5">Level</th>
                      <th className="pb-2.5">Approver Role</th>
                      <th className="pb-2.5">Name</th>
                      <th className="pb-2.5">Date</th>
                      <th className="pb-2.5 text-right">Decision</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-xs text-muted-foreground">
                        Nothing recorded yet
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Go-Live Checklist */}
            <div className="card-soft p-5 border-border/80">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <h3 className="font-display text-base font-bold text-foreground">
                  Go-Live Execution & Compliance Checklist
                </h3>
                <span className="text-xs text-muted-foreground">
                  {Object.values(checklist).filter(Boolean).length}/12 Verified
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                {[
                  { id: "chk1", label: "Target Audience Identified & Persona Built" },
                  { id: "chk2", label: "Value Proposition & Key Messages Cleared" },
                  { id: "chk3", label: "Creative Assets Produced & Brand Approved" },
                  { id: "chk4", label: "Landing Pages Built with Responsive CRO" },
                  { id: "chk5", label: "UTM Tracking Parameters Configured" },
                  { id: "chk6", label: "CRM Routing & Lead Scoring Active" },
                  { id: "chk7", label: "Multi-Tier Approval Gates Signed Off" },
                  { id: "chk8", label: "Ad Accounts Funded & Limits Set" },
                  { id: "chk9", label: "Privacy & GDPR Compliance Certified" },
                  { id: "chk10", label: "Customer Journey Flow Rehearsed" },
                  { id: "chk11", label: "Sales Enablement Deck Distributed" },
                  { id: "chk12", label: "Real-Time Attribution Dashboard Live" },
                ].map((item) => (
                  <label
                    key={item.id}
                    className={cn(
                      "flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer select-none transition-all",
                      checklist[item.id]
                        ? "border-emerald-500/40 bg-emerald-500/5 text-foreground font-medium"
                        : "border-border/60 bg-muted/20 text-muted-foreground"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checklist[item.id] || false}
                      onChange={() => toggleChecklist(item.id)}
                      className="rounded border-border text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

