import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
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
  Calendar,
  ShieldCheck,
  Plus,
  FileText,
  Copy,
  Info,
  Check,
  AlertTriangle,
  Globe,
  Search,
  Workflow,
  Eye,
  MousePointerClick,
  Sliders,
  ChevronRight,
} from "lucide-react";
import { AppShell } from "@/components/erp/AppShell";
import { MarketingManagementTabBar } from "@/components/erp/MarketingManagementTabBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { savePageState, logPageAction } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute(
  "/management/marketing-management/digital-marketing"
)({
  head: () => ({
    meta: [
      { title: "Digital Marketing · Marketing Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Enterprise Digital Marketing Workspace for SEO keyword rankings, Google Ads SEM campaigns, display retargeting, and landing page CRO conversion pipelines.",
      },
    ],
  }),
  component: DigitalMarketingManagementPage,
});

type MAICW = "M" | "A" | "I" | "C" | "W";

function MAICWBadge(props: { type?: string; code?: string; tooltip?: string; className?: string }) {
  return (props.type ?? props.code) === "M" ? <RequiredMark /> : null;
}

const DIGITAL_TABS = [
  { id: "seo", label: "SEO & Keywords" },
  { id: "sem", label: "SEM / PPC Ads" },
  { id: "display", label: "Display & Retargeting" },
  { id: "cro", label: "Landing Pages & CRO" },
];

function DigitalMarketingManagementPage() {
  const [activeTab, setActiveTab] = useState("seo");
  const [showMaicwLegend, setShowMaicwLegend] = useState(false);

  // Live UTM Builder State
  const [utmUrl, setUtmUrl] = useState("https://magnertia.com/ev-solutions");
  const [utmSource, setUtmSource] = useState("google");
  const [utmMedium, setUtmMedium] = useState("cpc");
  const [utmCampaign, setUtmCampaign] = useState("autonomous-charging-fy26");

  const handleSave = () => { void savePageState("Digital Marketing Strategy saved", { message: "Digital Marketing Strategy saved." }); };

  const handleSubmitApproval = () => { void savePageState("Submitted for Management Review", { kind: "request", message: "Submitted for Management Review. Recorded in the activity log." }); };

  const handleLaunch = () => { void logPageAction("Digital campaign launch approved", { message: "Campaign launch recorded. Publishing to ad channels isn't connected yet." }); };

  return (
    <AppShell
      title="Digital Marketing"
      breadcrumb="Management > Marketing Management > Digital Marketing > SEO, Ads & Conversion"
      description="Drive Digital. Generate Leads. Power Growth."
      tabs={<MarketingManagementTabBar />}
    >
      <div className="space-y-4 pb-12">
        {/* Top Header Card Matching Reference Pattern */}
        

        {/* TAB 1: SEO & KEYWORDS (Default Operational View) */}
        {activeTab === "seo" && (
          <div className="space-y-4">
            {/* SEO Performance Scorecards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Organic Traffic</div>
                <div className="text-lg font-black text-foreground mt-1">—</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">↑ 22% MoM</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Organic Leads</div>
                <div className="text-lg font-black text-foreground mt-1">—</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">₹667 CPL</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Top 3 Rankings</div>
                <div className="text-lg font-black text-foreground mt-1">18 Keywords</div>
                <div className="text-[10px] text-primary font-semibold mt-0.5">84% Visibility</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Search Clicks</div>
                <div className="text-lg font-black text-foreground mt-1">—</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">8.36% CTR</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Indexed Pages</div>
                <div className="text-lg font-black text-foreground mt-1">420 Pages</div>
                <div className="text-[10px] text-muted-foreground font-semibold mt-0.5">100% Healthy</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Domain Authority</div>
                <div className="text-lg font-black text-foreground mt-1">DA 58</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">1,850 Backlinks</div>
              </div>
            </div>

            {/* Target SEO Keywords & Ranking Position Tracker */}
            <div className="card-soft p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-border/70">
                <div>
                  <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <Search className="h-5 w-5 text-teal-600" />
                    Target SEO Keywords & Ranking Position Tracker
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    High-intent commercial keywords tracked daily against SERP positions and competitors.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" className="h-8 gap-1 text-xs">
                    <Sparkles className="h-3.5 w-3.5 text-primary" /> Suggest Keywords
                  </Button>
                  <Button size="sm" className="h-8 gap-1 text-xs">
                    <Plus className="h-3.5 w-3.5" /> Track New Keyword
                  </Button>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/70 text-muted-foreground font-semibold">
                      <th className="pb-2.5">Keyword</th>
                      <th className="pb-2.5">Search Intent</th>
                      <th className="pb-2.5 text-right">Volume / Mo</th>
                      <th className="pb-2.5 text-right">Difficulty</th>
                      <th className="pb-2.5 text-right">Current Rank</th>
                      <th className="pb-2.5 text-right">Target</th>
                      <th className="pb-2.5">Mapped Landing Page</th>
                      <th className="pb-2.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono">
                    <tr>
                      <td colSpan={8} className="py-6 text-center text-xs text-muted-foreground">
                        Nothing recorded yet
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SEM / PPC ADS */}
        {activeTab === "sem" && (
          <div className="space-y-4">
            {/* SEM KPI Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Daily Ad Budget</div>
                <div className="text-lg font-black text-foreground mt-1">₹15,000 / day</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">₹4,50,000 / mo</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Blended CPC</div>
                <div className="text-lg font-black text-emerald-600 mt-1">—</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Average CTR</div>
                <div className="text-lg font-black text-primary mt-1">—</div>
                <div className="text-[10px] text-emerald-600 mt-0.5">Industry Avg: 3.2%</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">MQL Conversions</div>
                <div className="text-lg font-black text-foreground mt-1">—</div>
                <div className="text-[10px] text-primary mt-0.5">₹1,184 Cost/MQL</div>
              </div>
              <div className="card-soft p-3 text-xs">
                <div className="text-muted-foreground font-medium">Campaign ROAS</div>
                <div className="text-lg font-black text-cyan-600 mt-1">—</div>
                <div className="text-[10px] text-emerald-600 mt-0.5">₹78.7L Pipeline Value</div>
              </div>
            </div>

            {/* Google Ads Campaigns Table */}
            <div className="card-soft p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-border/70">
                <div>
                  <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    Google Ads & SEM Search Campaigns
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Active paid search ad groups, match types, spend velocity, and lead attribution.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" className="h-8 gap-1 text-xs">
                    <Sliders className="h-3.5 w-3.5" /> Adjust Bids
                  </Button>
                  <Button size="sm" className="h-8 gap-1 text-xs">
                    <Plus className="h-3.5 w-3.5" /> New Ad Group
                  </Button>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/70 text-muted-foreground font-semibold">
                      <th className="pb-2.5">Ad Group</th>
                      <th className="pb-2.5">Target Keyword</th>
                      <th className="pb-2.5">Match Type</th>
                      <th className="pb-2.5 text-right">Budget / Day</th>
                      <th className="pb-2.5 text-right">Avg CPC</th>
                      <th className="pb-2.5 text-right">CTR</th>
                      <th className="pb-2.5 text-right">Leads</th>
                      <th className="pb-2.5 text-right">Spend</th>
                      <th className="pb-2.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono">
                    <tr>
                      <td colSpan={9} className="py-6 text-center text-xs text-muted-foreground">
                        Nothing recorded yet
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DISPLAY & RETARGETING */}
        {activeTab === "display" && (
          <div className="space-y-4">
            <div className="card-soft p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-border/70">
                <div>
                  <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <Layers className="h-5 w-5 text-primary" />
                    Display Ad Sets & Audience Retargeting Pools
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Programmatic banner campaigns, LinkedIn sponsored updates, and 30-day website retargeting audiences.
                  </p>
                </div>
                <Button size="sm" className="h-8 gap-1 text-xs">
                  <Plus className="h-3.5 w-3.5" /> New Retargeting Campaign
                </Button>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/70 text-muted-foreground font-semibold">
                      <th className="pb-2.5">Ad Creative Name</th>
                      <th className="pb-2.5">Dimensions</th>
                      <th className="pb-2.5">Ad Network</th>
                      <th className="pb-2.5">Audience Segment</th>
                      <th className="pb-2.5 text-right">Impressions</th>
                      <th className="pb-2.5 text-right">Clicks</th>
                      <th className="pb-2.5 text-right">CTR</th>
                      <th className="pb-2.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono">
                    <tr>
                      <td colSpan={8} className="py-6 text-center text-xs text-muted-foreground">
                        Nothing recorded yet
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LANDING PAGES & CRO */}
        {activeTab === "cro" && (
          <div className="space-y-4">
            {/* Landing Page Performance Table */}
            <div className="card-soft p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-border/70">
                <div>
                  <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <Globe className="h-5 w-5 text-primary" />
                    Landing Page Management & Conversion Pipeline
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Dedicated campaign landing pages with conversion rates, form submissions, and A/B status.
                  </p>
                </div>
                <Button size="sm" className="h-8 gap-1 text-xs">
                  <Plus className="h-3.5 w-3.5" /> New Landing Page
                </Button>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/70 text-muted-foreground font-semibold">
                      <th className="pb-2.5">Page URL</th>
                      <th className="pb-2.5">Headline</th>
                      <th className="pb-2.5">Primary CTA</th>
                      <th className="pb-2.5 text-right">Visits</th>
                      <th className="pb-2.5 text-right">Submissions</th>
                      <th className="pb-2.5 text-right">Leads</th>
                      <th className="pb-2.5 text-right">Conv. %</th>
                      <th className="pb-2.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono">
                    <tr>
                      <td colSpan={8} className="py-6 text-center text-xs text-muted-foreground">
                        Nothing recorded yet
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Live Campaign UTM Builder */}
            <div className="card-soft p-5">
              <h3 className="font-display text-sm font-bold text-foreground mb-3 flex items-center gap-1.5">
                <Workflow className="h-4 w-4 text-primary" /> Live Campaign UTM Builder & Parameter Validator
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="text-[11px] text-muted-foreground font-medium">Target URL</label>
                  <input
                    type="text"
                    value={utmUrl}
                    onChange={(e) => setUtmUrl(e.target.value)}
                    className="mt-1 w-full rounded-md border border-border bg-background/80 px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground font-medium">UTM Source</label>
                  <input
                    type="text"
                    value={utmSource}
                    onChange={(e) => setUtmSource(e.target.value)}
                    className="mt-1 w-full rounded-md border border-border bg-background/80 px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground font-medium">UTM Medium</label>
                  <input
                    type="text"
                    value={utmMedium}
                    onChange={(e) => setUtmMedium(e.target.value)}
                    className="mt-1 w-full rounded-md border border-border bg-background/80 px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground font-medium">UTM Campaign</label>
                  <input
                    type="text"
                    value={utmCampaign}
                    onChange={(e) => setUtmCampaign(e.target.value)}
                    className="mt-1 w-full rounded-md border border-border bg-background/80 px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-3 p-2.5 rounded-md bg-muted/40 border border-border flex items-center justify-between text-xs font-mono">
                <span className="text-primary truncate mr-2">
                  {`${utmUrl}?utm_source=${utmSource}&utm_medium=${utmMedium}&utm_campaign=${utmCampaign}&cid=DM-2026-001`}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      `${utmUrl}?utm_source=${utmSource}&utm_medium=${utmMedium}&utm_campaign=${utmCampaign}&cid=DM-2026-001`
                    );
                    toast.success("UTM Link copied to clipboard!");
                  }}
                  className="h-7 text-xs px-2 shrink-0"
                >
                  <Copy className="h-3.5 w-3.5 mr-1" /> Copy Link
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

