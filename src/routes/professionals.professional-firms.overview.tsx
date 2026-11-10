import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileText,
  TrendingUp,
  Award,
  Zap,
  Landmark,
  Microscope,
  GraduationCap,
  Share2,
  Tv,
  BarChart3,
  Search,
  ExternalLink,
  ChevronRight,
  Filter,
} from "lucide-react";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professionals/professional-firms/overview")({
  head: () => ({
    meta: [
      { title: "Professional Firms Overview · Magnertia ERP" },
      {
        name: "description",
        content:
          "Centralized overview, empanelment status, verification metrics, and lifecycle governance across all 13 professional partner categories for Magnertia Private Limited.",
      },
    ],
  }),
  component: ProfessionalFirmsOverviewPage,
});

const SUBMODULES = [
  {
    title: "Professional Firms",
    to: "/professionals/professional-firms/professional-firms",
    icon: Briefcase,
    category: "CA, CS, Law, Cost Accountant, IPR, Architecture, Engineering, Audit & Valuation",
    count: 24,
    status: "Active Panel",
    color: "text-blue-600 bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800",
  },
  {
    title: "Consultant Firms",
    to: "/professionals/professional-firms/consultant-firms",
    icon: Users,
    category: "Business, Management, Finance, HR, IT & ERP, Manufacturing, ESG & Supply Chain",
    count: 18,
    status: "Active Panel",
    color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800",
  },
  {
    title: "Advisors Firms",
    to: "/professionals/professional-firms/advisors-firms",
    icon: Award,
    category: "Startup, Technical, Financial, Legal, Scientific, Innovation & Board Advisors",
    count: 12,
    status: "Strategic Advisory",
    color: "text-purple-600 bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-800",
  },
  {
    title: "Agencies",
    to: "/professionals/professional-firms/agencies",
    icon: Share2,
    category: "Recruitment, Marketing, Branding, Digital Ads, Software, Creative Design & PR",
    count: 15,
    status: "Execution Partners",
    color: "text-amber-600 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800",
  },
  {
    title: "Service Providers",
    to: "/professionals/professional-firms/service-providers",
    icon: Building2,
    category: "Facility Management, Logistics, Security, Utilities, Testing, Calibration & AMC",
    count: 29,
    status: "Operational Support",
    color: "text-cyan-600 bg-cyan-50 dark:bg-cyan-950/50 border-cyan-200 dark:border-cyan-800",
  },
  {
    title: "Certification Bodies",
    to: "/professionals/professional-firms/certification-bodies",
    icon: ShieldCheck,
    category: "ISO, BIS, NABL, NABCB, IAF, IEC, CE, UL, Quality & Safety Conformity",
    count: 8,
    status: "Accredited Bodies",
    color: "text-rose-600 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800",
  },
  {
    title: "Technology Partners",
    to: "/professionals/professional-firms/technology-partners",
    icon: Zap,
    category: "Software, Hardware, Embedded Systems, AI/ML, Cloud, IoT, Robotics & WPT",
    count: 16,
    status: "Joint Development",
    color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800",
  },
  {
    title: "Financial Partners",
    to: "/professionals/professional-firms/financial-partners",
    icon: Landmark,
    category: "Banks, NBFCs, Venture Capital, Angel Investors, Leasing, Fintech & Grants",
    count: 14,
    status: "Capital & Treasury",
    color: "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800",
  },
  {
    title: "Research Partners",
    to: "/professionals/professional-firms/research-partners",
    icon: Microscope,
    category: "Universities, R&D Labs, CSIR, DST, Innovation Centres & Academic PIs",
    count: 9,
    status: "R&D Collaboration",
    color: "text-teal-600 bg-teal-50 dark:bg-teal-950/50 border-teal-200 dark:border-teal-800",
  },
  {
    title: "Training Partners",
    to: "/professionals/professional-firms/training-partners",
    icon: GraduationCap,
    category: "Skill Institutes, Technical Training, NSDC, Safety & Corporate Development",
    count: 11,
    status: "Capability Building",
    color: "text-orange-600 bg-orange-50 dark:bg-orange-950/50 border-orange-200 dark:border-orange-800",
  },
  {
    title: "Outsourcing Partners",
    to: "/professionals/professional-firms/outsourcing-partners",
    icon: Users,
    category: "BPO, KPO, LPO, ITO, Manufacturing Outsourcing, HR & IT Operations",
    count: 13,
    status: "Managed Services",
    color: "text-blue-700 bg-blue-50 dark:bg-blue-950/50 border-blue-300 dark:border-blue-800",
  },
  {
    title: "Media Partners",
    to: "/professionals/professional-firms/media-partners",
    icon: Tv,
    category: "TV, Print, Digital, YouTube, OTT, Podcasts, Social Media & PR Agencies",
    count: 10,
    status: "Brand & Outreach",
    color: "text-pink-600 bg-pink-50 dark:bg-pink-950/50 border-pink-200 dark:border-pink-800",
  },
  {
    title: "Market Research Partners",
    to: "/professionals/professional-firms/market-research-partners",
    icon: BarChart3,
    category: "Consumer Research, EV & Automotive Intelligence, Sizing & Analytics",
    count: 7,
    status: "Market Intelligence",
    color: "text-violet-600 bg-violet-50 dark:bg-violet-950/50 border-violet-200 dark:border-violet-800",
  },
];

const RECENT_PARTNERS = [
  { id: "PF-2026-001", name: "K. R. Ramanathan & Associates", type: "CA & Statutory Audit", category: "Professional Firms", status: "Empaneled", verified: "8/8", rating: "4.8" },
  { id: "CF-2026-004", name: "Stratex Lean Operations Advisory", type: "Manufacturing & DFM", category: "Consultant Firms", status: "Active Retainer", verified: "8/8", rating: "4.9" },
  { id: "AF-2026-002", name: "Dr. K. S. Sundaram (Board Advisor)", type: "Power Electronics & WPT", category: "Advisors Firms", status: "Appointed", verified: "9/9", rating: "5.0" },
  { id: "TP-2026-007", name: "NexWave High-Frequency Magnetics", type: "Resonant Inverter Design", category: "Technology Partners", status: "Joint Dev MoU", verified: "10/10", rating: "4.7" },
  { id: "CB-2026-003", name: "TÜV SÜD South Asia Private Limited", type: "IS 17017 / IEC 61851 Testing", category: "Certification Bodies", status: "Accredited Lab", verified: "9/9", rating: "4.9" },
  { id: "RP-2026-005", name: "IIT Madras Research Park (IPT Lab)", type: "Wireless Power Transfer R&D", category: "Research Partners", status: "Active Project", verified: "10/10", rating: "5.0" },
];

export function ProfessionalFirmsOverviewPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSubmodules = SUBMODULES.filter(
    (s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppShell
      title="Professional Firms Overview"
      breadcrumb="Professionals > Professionals Firms"
      description="Centralized master register, credential verification, empanelment and lifecycle management across all 13 external firm categories."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* KPI Banner */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Registered Firms</span>
            <div className="text-2xl font-bold text-foreground mt-1">196</div>
            <div className="text-xs text-muted-foreground mt-1">Across 13 categories</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Approved / Empaneled</span>
            <div className="text-2xl font-bold text-emerald-600 mt-1">142</div>
            <div className="text-xs text-muted-foreground mt-1">Due diligence cleared</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Active Engagements</span>
            <div className="text-2xl font-bold text-primary mt-1">64</div>
            <div className="text-xs text-muted-foreground mt-1">Work orders & retainers</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Verification Rate</span>
            <div className="text-2xl font-bold text-foreground mt-1">94.2%</div>
            <div className="text-xs text-muted-foreground mt-1">Checklist compliance</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pending Due Diligence</span>
            <div className="text-2xl font-bold text-amber-600 mt-1">18</div>
            <div className="text-xs text-muted-foreground mt-1">Under review</div>
          </div>
        </div>

        {/* Governance Principle Banner */}
        <div className="p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 rounded-xl text-xs text-blue-900 dark:text-blue-200 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-sm block mb-0.5">Four-Tier ERP Governance Principle</span>
            <strong>Firm Registration ≠ Credential Due Diligence ≠ Empanelment Approval ≠ Engagement / Work Order Approval.</strong>{" "}
            A firm added to the database does not automatically become an approved vendor or receive purchase orders. Separate, auditable approvals are enforced for credential verification, panel empanelment, and commercial engagement.
          </div>
        </div>

        {/* Submodules Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-foreground">13 Professional Partner Submodules</h3>
              <p className="text-xs text-muted-foreground">Select a category to manage firm profiles, due diligence, and contracts.</p>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search submodules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-background border border-border rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSubmodules.map((sub) => {
              const Icon = sub.icon;
              return (
                <Link
                  key={sub.to}
                  to={sub.to}
                  className="bg-card border border-border/80 rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className={cn("p-2 rounded-lg border", sub.color)}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        {sub.count} Firms
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-foreground mt-3 group-hover:text-primary transition-colors flex items-center justify-between">
                      {sub.title}
                      <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {sub.category}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">{sub.status}</span>
                    <span className="group-hover:underline">Manage Form →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Empaneled Firms Table */}
        <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-foreground">Recently Empaneled Professional Partners</h3>
              <p className="text-xs text-muted-foreground">Firms with completed due diligence and verified credentials.</p>
            </div>
            <Link
              to="/professionals/professional-firms/reports"
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
            >
              View Full Analytics Report →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-muted/40 text-muted-foreground font-semibold border-b border-border">
                <tr>
                  <th className="py-2.5 px-3">Firm ID</th>
                  <th className="py-2.5 px-3">Organisation Name</th>
                  <th className="py-2.5 px-3">Specialisation / Domain</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Verification</th>
                  <th className="py-2.5 px-3">Rating</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {RECENT_PARTNERS.map((partner) => (
                  <tr key={partner.id} className="hover:bg-muted/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-medium text-muted-foreground">{partner.id}</td>
                    <td className="py-2.5 px-3 font-semibold text-foreground">{partner.name}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{partner.type}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{partner.category}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                        <CheckCircle2 className="h-3 w-3" /> {partner.verified}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-bold text-foreground">⭐ {partner.rating}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {partner.status}
                      </span>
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

