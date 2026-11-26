import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart3,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Layers,
  PieChart,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  AlertTriangle,
  Award,
  IndianRupee,
  Briefcase,
  FileText,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";
import { refreshPageData, logPageAction } from "@/lib/pageActions";

export const Route = createFileRoute("/professionals/professional-firms/reports")({
  head: () => ({
    meta: [
      { title: "Professional Firms Reports & Analytics · Magnertia ERP" },
      {
        name: "description",
        content:
          "Comprehensive partner analytics, spend breakdown, compliance verification and contract renewals across all 13 external professional firm categories for Magnertia Private Limited.",
      },
    ],
  }),
  component: ProfessionalFirmsReportsPage,
});

const CATEGORY_STATS = [
  { name: "Professional Firms (CA, CS, Law)", count: 18, active: 6, spend: "₹5.4 L/mo", compliance: "100%", rating: "4.8" },
  { name: "Consultant Firms (Business, ESG, IT)", count: 14, active: 4, spend: "₹6.8 L/mo", compliance: "98%", rating: "4.7" },
  { name: "Advisors Firms (Technical, Board)", count: 12, active: 5, spend: "₹4.5 L/mo", compliance: "100%", rating: "4.9" },
  { name: "Agencies (Recruitment, Marketing)", count: 16, active: 6, spend: "₹5.2 L/mo", compliance: "96%", rating: "4.6" },
  { name: "Service Providers (Facility, Logistics)", count: 22, active: 8, spend: "₹7.8 L/mo", compliance: "99%", rating: "4.7" },
  { name: "Certification Bodies (ISO, BIS, NABL)", count: 9, active: 3, spend: "₹3.2 L/mo", compliance: "100%", rating: "4.9" },
  { name: "Technology Partners (SiC/GaN, WPT)", count: 15, active: 5, spend: "₹9.5 L/mo", compliance: "98%", rating: "4.9" },
  { name: "Financial Partners (Banks, VCs, Grants)", count: 11, active: 4, spend: "Facility Limit ₹7.5 Cr", compliance: "100%", rating: "4.8" },
  { name: "Research Partners (IITs, CSIR Labs)", count: 8, active: 3, spend: "₹3.6 L/mo", compliance: "100%", rating: "5.0" },
  { name: "Training Partners (NSDC, Tech Skill)", count: 7, active: 2, spend: "₹1.8 L/mo", compliance: "97%", rating: "4.6" },
  { name: "Outsourcing Partners (24x7 NOC, EMS)", count: 8, active: 3, spend: "₹6.2 L/mo", compliance: "99%", rating: "4.8" },
  { name: "Media Partners (Autocar, Tech Press)", count: 10, active: 3, spend: "₹1.5 L/mo", compliance: "95%", rating: "4.7" },
  { name: "Market Research Partners (BNEF, S&P)", count: 6, active: 2, spend: "₹2.2 L/mo", compliance: "100%", rating: "4.9" },
];

const UPCOMING_RENEWALS = [
  {
    partner: "Infineon Technologies AG",
    category: "Technology Partners",
    type: "Component Supply & Co-Design",
    expiresIn: "24 days",
    date: "04 Dec 2026",
    value: "₹75,00,000",
    priority: "High",
    status: "Review Triggered",
  },
  {
    partner: "Trident Integrated Facility Services",
    category: "Service Providers",
    type: "Annual Facility AMC",
    expiresIn: "38 days",
    date: "18 Dec 2026",
    value: "₹36,00,000",
    priority: "Medium",
    status: "Pending SLA Audit",
  },
  {
    partner: "Vortex Creative Studios Pvt Ltd",
    category: "Agencies",
    type: "Marketing Retainer",
    expiresIn: "51 days",
    date: "31 Dec 2026",
    value: "₹2,50,000 / mo",
    priority: "Medium",
    status: "Proposal Received",
  },
  {
    partner: "IIT Madras (C-BEEV)",
    category: "Research Partners",
    type: "Joint R&D Project Milestone",
    expiresIn: "65 days",
    date: "14 Jan 2027",
    value: "₹28,00,000",
    priority: "High",
    status: "Deliverable Review",
  },
];

export function ProfessionalFirmsReportsPage() {
  const [filterCategory, setFilterCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = CATEGORY_STATS.filter((cat) => {
    const matchesCategory = filterCategory === "All" || cat.name.toLowerCase().includes(filterCategory.toLowerCase());
    const matchesSearch = cat.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleExportCSV = () => {
    const headers = "Category,Total Registered,Active Engagements,Monthly Spend,Compliance Rate,Avg Rating\n";
    const rows = CATEGORY_STATS.map(
      (c) => `"${c.name}",${c.count},${c.active},"${c.spend}","${c.compliance}","${c.rating}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Magnertia_Professional_Firms_Report_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CSV report exported successfully!");
  };

  return (
    <AppShell
      title="Professional Firms Reports & Analytics"
      breadcrumb="Professionals > Professionals Firms"
      description="Comprehensive reports, spend analytics, empanelment statuses, performance evaluations and compliance audits across all external partner firms."
      topbarActions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => void refreshPageData("Partner analytics")}
            className="p-2 text-xs font-medium rounded-lg border bg-background hover:bg-muted transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5 text-muted-foreground" />
            Refresh
          </button>
          <button
            onClick={handleExportCSV}
            className="px-3 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      }
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
        {/* 6 High-Level KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-card border rounded-xl p-4 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Total Partners</span>
              <Building2 className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-foreground">156</div>
            <div className="text-[11px] text-emerald-600 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>+14 this quarter</span>
            </div>
          </div>

          <div className="bg-card border rounded-xl p-4 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Active Engagements</span>
              <Briefcase className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-foreground">54</div>
            <div className="text-[11px] text-muted-foreground">34.6% active run rate</div>
          </div>

          <div className="bg-card border rounded-xl p-4 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Monthly Retainers</span>
              <IndianRupee className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-foreground">₹57.8 L</div>
            <div className="text-[11px] text-muted-foreground">Across 13 categories</div>
          </div>

          <div className="bg-card border rounded-xl p-4 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Due Diligence Rate</span>
              <ShieldCheck className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-emerald-600">98.4%</div>
            <div className="text-[11px] text-muted-foreground">154 verified profiles</div>
          </div>

          <div className="bg-card border rounded-xl p-4 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Upcoming Renewals</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-bold text-amber-600">14</div>
            <div className="text-[11px] text-muted-foreground">Within next 60 days</div>
          </div>

          <div className="bg-card border rounded-xl p-4 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span>Avg Quality Rating</span>
              <Award className="w-4 h-4 text-yellow-500" />
            </div>
            <div className="text-2xl font-bold text-foreground">4.8 / 5.0</div>
            <div className="text-[11px] text-emerald-600">High SLA adherence</div>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-card border rounded-xl p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex flex-1 items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search category or firm type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border bg-background text-xs outline-none"
              >
                <option value="All">All Categories (13)</option>
                <option value="Professional">Professional Firms</option>
                <option value="Consultant">Consultant Firms</option>
                <option value="Advisors">Advisors Firms</option>
                <option value="Agencies">Agencies</option>
                <option value="Service">Service Providers</option>
                <option value="Certification">Certification Bodies</option>
                <option value="Technology">Technology Partners</option>
                <option value="Financial">Financial Partners</option>
                <option value="Research">Research Partners</option>
                <option value="Training">Training Partners</option>
                <option value="Outsourcing">Outsourcing Partners</option>
                <option value="Media">Media Partners</option>
                <option value="Market">Market Research</option>
              </select>
            </div>
          </div>

          <div className="text-xs text-muted-foreground">
            Showing <strong className="text-foreground">{filteredCategories.length}</strong> of 13 modules
          </div>
        </div>

        {/* 13 Categories Overview Table */}
        <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-semibold">13 Partner Submodules Overview</h2>
            </div>
            <span className="text-xs text-muted-foreground">Updated in real-time</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                <tr>
                  <th className="p-2.5">Category Submodule</th>
                  <th className="p-2.5 text-center">Empaneled Firms</th>
                  <th className="p-2.5 text-center">Active Engagements</th>
                  <th className="p-2.5">Monthly Spend / Limit</th>
                  <th className="p-2.5 text-center">Due Diligence</th>
                  <th className="p-2.5 text-center">Avg Rating</th>
                  <th className="p-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredCategories.map((c, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="p-2.5 font-semibold text-foreground flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-600" />
                      {c.name}
                    </td>
                    <td className="p-2.5 text-center font-mono font-medium">{c.count}</td>
                    <td className="p-2.5 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                        {c.active} active
                      </span>
                    </td>
                    <td className="p-2.5 font-mono text-foreground">{c.spend}</td>
                    <td className="p-2.5 text-center">
                      <span className="text-emerald-600 font-semibold">{c.compliance}</span>
                    </td>
                    <td className="p-2.5 text-center font-mono">{c.rating} / 5.0</td>
                    <td className="p-2.5 text-right">
                      <button
                        onClick={() => toast.info(`Viewing analytics for ${c.name}`)}
                        className="p-1 text-muted-foreground hover:text-blue-600 rounded transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2-Column Analytics Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Governance & Compliance Verification Matrix */}
          <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b pb-3">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-semibold">Governance & Compliance Audit Matrix</h2>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Executed Mutual NDA / IP Protection</span>
                  <span className="font-semibold text-emerald-600">100% (156 / 156)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-emerald-600 h-2 rounded-full" style={{ width: "100%" }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Statutory Registration, CIN & GSTIN Verified</span>
                  <span className="font-semibold text-blue-600">98.4% (154 / 156)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "98.4%" }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Conflict of Interest & Independence Clearance</span>
                  <span className="font-semibold text-emerald-600">99.1% (155 / 156)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-emerald-600 h-2 rounded-full" style={{ width: "99.1%" }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Labour Compliance & PF/ESI Audit (Contractors)</span>
                  <span className="font-semibold text-amber-600">96.8% (30 / 31)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-amber-600 h-2 rounded-full" style={{ width: "96.8%" }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Annual Vendor SLA & CSAT Evaluation Completed</span>
                  <span className="font-semibold text-blue-600">92.5% (50 / 54)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "92.5%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Spend Breakdown by Engagement Model */}
          <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b pb-3">
              <PieChart className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-semibold">Commercial Model Spend Distribution</h2>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-lg border bg-muted/30 space-y-1">
                <span className="text-[11px] text-muted-foreground">Monthly Retainers & AMCs</span>
                <div className="text-lg font-bold text-foreground">45%</div>
                <div className="text-[11px] text-muted-foreground font-mono">₹26.0 L / mo (Agencies & Ops)</div>
              </div>

              <div className="p-3 rounded-lg border bg-muted/30 space-y-1">
                <span className="text-[11px] text-muted-foreground">Project & Milestones</span>
                <div className="text-lg font-bold text-foreground">30%</div>
                <div className="text-[11px] text-muted-foreground font-mono">₹17.3 L / mo (Tech Co-Design)</div>
              </div>

              <div className="p-3 rounded-lg border bg-muted/30 space-y-1">
                <span className="text-[11px] text-muted-foreground">FTE & Dedicated Seats</span>
                <div className="text-lg font-bold text-foreground">15%</div>
                <div className="text-[11px] text-muted-foreground font-mono">₹8.7 L / mo (NOC Desk & Staff)</div>
              </div>

              <div className="p-3 rounded-lg border bg-muted/30 space-y-1">
                <span className="text-[11px] text-muted-foreground">Success Fee & Grants</span>
                <div className="text-lg font-bold text-foreground">10%</div>
                <div className="text-[11px] text-muted-foreground font-mono">₹5.8 L / mo (Govt & Hiring)</div>
              </div>
            </div>

            <div className="rounded-lg bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 p-3 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                All commercial payments require valid Purchase Orders matched against approved work delivery sign-offs.
              </span>
            </div>
          </div>
        </div>

        {/* Upcoming Renewals & Expiry Pipeline */}
        <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-600" />
              <h2 className="text-base font-semibold">Upcoming Contract Renewals & Expiries (Next 90 Days)</h2>
            </div>
            <span className="text-xs text-amber-700 dark:text-amber-300 font-medium">14 pending renewals</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                <tr>
                  <th className="p-2.5">Partner Name</th>
                  <th className="p-2.5">Category</th>
                  <th className="p-2.5">Contract Type</th>
                  <th className="p-2.5">Value</th>
                  <th className="p-2.5">Expiry Date</th>
                  <th className="p-2.5">Days Left</th>
                  <th className="p-2.5">Status</th>
                  <th className="p-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {UPCOMING_RENEWALS.map((r, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="p-2.5 font-semibold text-foreground">{r.partner}</td>
                    <td className="p-2.5 text-muted-foreground">{r.category}</td>
                    <td className="p-2.5">{r.type}</td>
                    <td className="p-2.5 font-mono text-foreground">{r.value}</td>
                    <td className="p-2.5 font-mono text-muted-foreground">{r.date}</td>
                    <td className="p-2.5">
                      <span className="font-semibold text-amber-600">{r.expiresIn}</span>
                    </td>
                    <td className="p-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300">
                        {r.status}
                      </span>
                    </td>
                    <td className="p-2.5 text-right">
                      <button
                        onClick={() => void logPageAction(`Start renewal for ${r.partner}`, { kind: "request" })}
                        className="px-2.5 py-1 text-xs font-semibold rounded bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                      >
                        Initiate Renewal
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

