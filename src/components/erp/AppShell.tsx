import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect, useRef, useMemo, lazy, Suspense, memo, type ReactNode } from "react";
import { useIsFetching } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Landmark,
  Package,
  Building2,
  Settings,
  Menu,
  X,
  RefreshCw,
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
  Calendar,
  Home,
  Star,
  Lightbulb,
  FlaskConical,
  Zap,
  Compass,
  Palette,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Briefcase,
  Radar,
  Microscope,
  Terminal,
  Code,
  Smartphone,
  ClipboardCheck,
  CheckSquare,
  Beaker,
  Cpu,
  TestTubes,
  Gauge,
  ScrollText,
  FileText,
  FileCheck,
  Rocket,
  Stamp,
  Repeat,
  Target,
  ShoppingCart,
  Map,
  MapPin,
  Globe,
  Box,
  Cloud,
  Wifi,
  Activity,
  BookOpen,
  FolderTree,
  GitCommit,
  Users,
  FolderKanban,
  TrendingUp,
  Megaphone,
  Truck,
  Mail,
  Leaf,
  BarChart3,
  Binary,
  Receipt,
  Gift,
  LogOut,
  UserCog,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { openAssistant } from "@/lib/assistant";
import { refreshPageData } from "@/lib/pageActions";
import { company } from "@/lib/companyConfig";
import { canOpenPath, homeFor, type Viewer } from "@/lib/modules";
import { useViewer, initials } from "@/lib/viewer";
import { signOut } from "@/lib/authClient";
import { useGlobalFilters } from "@/hooks/useGlobalFilters";
import { useFavorites } from "@/hooks/useFavorites";
import { Logo } from "./Logo";
import { STATE_GOVERNMENT_TABS } from "@/components/erp/StateGovernmentTabBar";
import { CENTRAL_GOVERNMENT_TABS } from "@/components/erp/CentralGovernmentTabBar";
import { phaseOf } from "@/components/erp/GovernmentTabBar";
import { PROFESSIONAL_FIRMS_TABS } from "@/components/erp/ProfessionalFirmsTabBar";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";

const ProductScoreBanner = lazy(() =>
  import("@/components/erp/ProductScoreBanner").then((m) => ({
    default: m.ProductScoreBanner,
  }))
);

type Icon = React.ComponentType<{ className?: string }>;

type SubItem = {
  to: string;
  label: string;
  badge?: number;
  badgeType?: "error" | "warning" | "success" | "info" | "primary";
};

type LeafItem = {
  kind: "leaf";
  to: string;
  matchPrefix?: string;
  label: string;
  icon: Icon;
  badge?: number;
  badgeType?: "error" | "warning" | "success" | "info" | "primary";
  subItems?: SubItem[];
};

type InertItem = {
  kind: "inert";
  label: string;
  icon: Icon;
  badge?: number;
  badgeType?: "error" | "warning" | "success" | "info" | "primary";
};

type GroupItem = {
  kind: "group";
  label: string;
  icon: Icon;
  children: (LeafItem | InertItem | GroupItem)[];
};

type SearchTarget = {
  label: string;
  to: string;
  breadcrumbs: string[];
  icon: Icon;
  badge?: number;
  badgeType?: string;
};

function isLeafActive(child: LeafItem, pathname: string): boolean {
  const cleanPath = (pathname || "").replace(/\/+$/, "");
  if (child.subItems && child.subItems.length > 0) {
    return child.subItems.some((sub) => cleanPath === sub.to || cleanPath.startsWith(sub.to + "/"));
  }
  return cleanPath.startsWith(child.matchPrefix ?? child.to);
}

function groupContainsActive(group: GroupItem, pathname: string): boolean {
  return group.children.some((child) => {
    if (child.kind === "leaf") return isLeafActive(child, pathname);
    if (child.kind === "group") return groupContainsActive(child, pathname);
    return false;
  });
}

/** The sidebar as this person sees it: only modules they can open; empty groups disappear. */
function visibleChildren(
  children: (LeafItem | InertItem | GroupItem)[],
  viewer: Viewer | null,
): (LeafItem | InertItem | GroupItem)[] {
  const out: (LeafItem | InertItem | GroupItem)[] = [];
  for (const c of children) {
    if (c.kind === "leaf") {
      if (canOpenPath(viewer, c.matchPrefix ?? c.to)) out.push(c);
    } else if (c.kind === "group") {
      const kids = visibleChildren(c.children, viewer);
      if (kids.some((k) => k.kind !== "inert")) out.push({ ...c, children: kids });
    } else {
      out.push(c);
    }
  }
  return out;
}

const TOP_ITEMS: (LeafItem | InertItem)[] = [
  // Home: everyone's start page. Dashboard: the finance overview (shown to people with Finance access).
  { kind: "leaf", to: "/home", label: "Home", icon: Home },
  { kind: "leaf", to: "/", label: "Dashboard", icon: LayoutDashboard },
];

const NAV_GROUPS: GroupItem[] = [
  {
    kind: "group",
    label: "Administration",
    icon: Building2,
    children: [
      // Sibling groups are alphabetized (Development before Management).
      {
        kind: "group",
        label: "Development",
        icon: Package,
        children: [
          {
            kind: "leaf",
            to: "/development/business-development/overview",
            matchPrefix: "/development/business-development",
            label: "Business",
            icon: Briefcase,
            subItems: [
              { to: "/development/business-development/overview", label: "Overview" },
              { to: "/development/business-development/business-model-development", label: "Business Model Development" },
              { to: "/development/business-development/value-proposition-development", label: "Value Proposition Development" },
              { to: "/development/business-development/customer-discovery", label: "Customer Discovery" },
              { to: "/development/business-development/customer-validation", label: "Customer Validation" },
              { to: "/development/business-development/market-research", label: "Market Research" },
              { to: "/development/business-development/competitive-analysis", label: "Competitive Analysis" },
              { to: "/development/business-development/go-to-market-development", label: "GTM" },
              { to: "/development/business-development/pricing-strategy-development", label: "Pricing Strategy Development" },
              { to: "/development/business-development/revenue-model-development", label: "Revenue Model Development" },
              { to: "/development/business-development/sales-channel-development", label: "Sales Channel Development" },
              { to: "/development/business-development/franchise-development", label: "Franchise Development" },
              { to: "/development/business-development/partnership-development", label: "Partnership Development" },
              { to: "/development/business-development/dealer-network-development", label: "Dealer Network Development" },
              { to: "/development/business-development/distributor-development", label: "Distributor Development" },
              { to: "/development/business-development/vendor-ecosystem-development", label: "Vendor Ecosystem Development" },
              { to: "/development/business-development/investor-relations-development", label: "Investor Relations Development" },
              { to: "/development/business-development/fundraising-development", label: "Fundraising Development" },
              { to: "/development/business-development/international-expansion-development", label: "International Expansion Development" },
              { to: "/development/business-development/export-development", label: "Export Development" },
              { to: "/development/business-development/business-scaling-development", label: "Business Scaling Development" },
              { to: "/development/business-development/corporate-strategy-development", label: "Corporate Strategy Development" },
              { to: "/development/business-development/business-transformation-development", label: "Business Transformation Development" },
              { to: "/development/business-development/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/development/product-development/overview",
            matchPrefix: "/development/product-development",
            label: "Product",
            icon: Package,
            subItems: [
              { to: "/development/product-development/overview", label: "Overview" },
              { to: "/development/product-development/product-strategy", label: "Strategy" },
              { to: "/development/product-development/product-roadmap", label: "Roadmap" },
              { to: "/development/product-development/prd", label: "Requirements" },
              { to: "/development/product-development/product-architecture", label: "Architecture" },
              { to: "/development/product-development/industrial-design", label: "Industrial" },
              { to: "/development/product-development/mechanical-design", label: "Mechanical" },
              { to: "/development/product-development/electrical-design", label: "Electrical" },
              { to: "/development/product-development/electronics-design", label: "Electronics" },
              { to: "/development/product-development/embedded-systems-development", label: "Embedded" },
              { to: "/development/product-development/firmware-development", label: "Firmware" },
              { to: "/development/product-development/software-development", label: "Software" },
              { to: "/development/product-development/mobile-app-development", label: "Mobile" },
              { to: "/development/product-development/cloud-platform-development", label: "Cloud" },
              { to: "/development/product-development/api-development", label: "APIs" },
              { to: "/development/product-development/ai-model-development", label: "AI Models" },
              { to: "/development/product-development/iot-development", label: "IoT" },
              { to: "/development/product-development/ui-ux-development", label: "UI/UX" },
              { to: "/development/product-development/cybersecurity-engineering", label: "Security" },
              { to: "/development/product-development/simulation-analysis", label: "Simulation" },
              { to: "/development/product-development/testing-validation", label: "Testing" },
              { to: "/development/product-development/certification-readiness", label: "Certification" },
              { to: "/development/product-development/product-documentation", label: "Documentation" },
              { to: "/development/product-development/product-release-management", label: "Release" },
              { to: "/development/product-development/product-lifecycle-management", label: "Lifecycle" },
              { to: "/development/product-development/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/development/manufacturing-development/overview",
            matchPrefix: "/development/manufacturing-development",
            label: "Manufacturing",
            icon: Settings,
            subItems: [
              { to: "/development/manufacturing-development/overview", label: "Overview" },
              { to: "/development/manufacturing-development/quality-planning-apqp", label: "APQP" },
              { to: "/development/manufacturing-development/production-engineering", label: "Process" },
              { to: "/development/manufacturing-development/control-plan", label: "Control Plan" },
              { to: "/development/manufacturing-development/pfmea-development", label: "PFMEA" },
              { to: "/development/manufacturing-development/process-validation", label: "PPAP" },
              { to: "/development/manufacturing-development/six-sigma-projects", label: "Six Sigma" },
              { to: "/development/manufacturing-development/assembly-line-development", label: "Assembly Line" },
              { to: "/development/manufacturing-development/fixture-development", label: "Fixture" },
              { to: "/development/manufacturing-development/tooling-development", label: "Tooling" },
              { to: "/development/manufacturing-development/jig-development", label: "Jig" },
              { to: "/development/manufacturing-development/factory-layout-design", label: "Factory Layout" },
              { to: "/development/manufacturing-development/smart-factory-development", label: "Smart Factory" },
              { to: "/development/manufacturing-development/manufacturing-excellence", label: "Excellence" },
              { to: "/development/manufacturing-development/capacity-planning", label: "Capacity" },
              { to: "/development/manufacturing-development/work-instruction-development", label: "Work Instruction" },
              { to: "/development/manufacturing-development/sop-development", label: "SOP" },
              { to: "/development/manufacturing-development/bom-engineering", label: "BOM" },
              { to: "/development/manufacturing-development/routing-development", label: "Routing" },
              { to: "/development/manufacturing-development/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/development/research-innovation/overview",
            matchPrefix: "/development/research-innovation",
            label: "Research & Innovation",
            icon: FlaskConical,
            subItems: [
              // Overview pinned first (default landing tab); the rest are A→Z.
              { to: "/development/research-innovation/overview", label: "Overview" },
              { to: "/development/research-innovation/simulation-analysis/new", label: "Simulation & Analysis" },
              { to: "/development/research-innovation/cybersecurity-engineering/new", label: "Cybersecurity Engineering" },
              { to: "/development/research-innovation/cloud-platform-development/new", label: "Cloud Platform Development" },
              { to: "/development/research-innovation/ai-model-development/new", label: "AI Model Development" },
              { to: "/development/research-innovation/api-development/new", label: "API Development" },
              { to: "/development/research-innovation/industrial-design/new", label: "Industrial Design" },
              { to: "/development/research-innovation/product-architecture/new", label: "Product Architecture" },
              { to: "/development/research-innovation/ui-ux-development/new", label: "UI/UX Development" },
              { to: "/development/research-innovation/reports", label: "Report" },
            ],
          },
        ],
      },
      {
        kind: "group",
        label: "Management",
        icon: Landmark,
        children: [
          {
            kind: "leaf",
            to: "/management/strategy-management/overview",
            matchPrefix: "/management/strategy-management",
            label: "Strategy",
            icon: Compass,
            subItems: [
              { to: "/management/strategy-management/overview", label: "Overview" },
              { to: "/management/strategy-management/vision-mission", label: "Vision & Mission" },
              { to: "/management/strategy-management/okr-management", label: "OKR Management" },
              { to: "/management/strategy-management/kpi-management", label: "KPI Management" },
              { to: "/management/strategy-management/balanced-scorecard", label: "Balanced Scorecard" },
              { to: "/management/strategy-management/strategic-initiatives", label: "Strategic Initiatives" },
              { to: "/management/strategy-management/business-planning", label: "Business Planning" },
              { to: "/management/strategy-management/portfolio-management", label: "Portfolio Management" },
              { to: "/management/strategy-management/corporate-governance", label: "Corporate Governance" },
              { to: "/management/strategy-management/reports", label: "Reports" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/executive-management/overview",
            matchPrefix: "/management/executive-management",
            label: "Executive",
            icon: Briefcase,
            subItems: [
              { to: "/management/executive-management/overview", label: "Overview" },
              { to: "/management/executive-management/executive-review", label: "Executive Review" },
              { to: "/management/executive-management/reports", label: "Reports" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/administration-management/overview",
            matchPrefix: "/management/administration-management",
            label: "Organization",
            icon: Building2,
            subItems: [
              { to: "/management/administration-management/overview", label: "Overview" },
              { to: "/management/administration-management/organization-structure", label: "Organization Structure" },
              { to: "/management/administration-management/branch-management", label: "Branch Management" },
              { to: "/management/administration-management/department-management", label: "Department Management" },
              { to: "/management/administration-management/user-role-management", label: "User & Role Management" },
              { to: "/management/administration-management/approval-matrix-management", label: "Approval Matrix Management" },
              { to: "/management/administration-management/document-control-management", label: "Document Control Management" },
              { to: "/management/administration-management/policy-management", label: "Policy Management" },
              { to: "/management/administration-management/master-data-management", label: "Master Data Management" },
              { to: "/management/administration-management/notifications-management", label: "Notifications Management" },
              { to: "/management/administration-management/audit-management", label: "Audit Management" },
              { to: "/management/administration-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/sales-management/overview",
            matchPrefix: "/management/sales-management",
            label: "Sales",
            icon: TrendingUp,
            subItems: [
              { to: "/management/sales-management/overview", label: "Overview" },
              { to: "/management/sales-management/sales-planning", label: "Sales Planning" },
              { to: "/management/sales-management/sales-forecasting", label: "Sales Forecasting" },
              { to: "/management/sales-management/sales-analytics", label: "Sales Analytics" },
              { to: "/management/sales-management/sales-orders", label: "Sales Orders" },
              { to: "/management/sales-management/pricing", label: "Pricing" },
              { to: "/management/sales-management/discounts", label: "Discounts" },
              { to: "/management/sales-management/contracts", label: "Contracts" },
              { to: "/management/sales-management/channel-partners", label: "Channel Partners" },
              { to: "/management/sales-management/territory-management", label: "Territory Management" },
              { to: "/management/sales-management/sales-commission", label: "Sales Commission" },
              { to: "/management/sales-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/marketing-management/overview",
            matchPrefix: "/management/marketing-management",
            label: "Marketing",
            icon: Megaphone,
            subItems: [
              { to: "/management/marketing-management/overview", label: "Overview" },
              { to: "/management/marketing-management/campaigns", label: "Campaigns" },
              { to: "/management/marketing-management/digital-marketing", label: "Digital Marketing" },
              { to: "/management/marketing-management/email-marketing", label: "Email Marketing" },
              { to: "/management/marketing-management/social-media", label: "Social Media" },
              { to: "/management/marketing-management/events", label: "Events" },
              { to: "/management/marketing-management/brand-management", label: "Brand Management" },
              { to: "/management/marketing-management/market-research", label: "Market Research" },
              { to: "/management/marketing-management/leads-management", label: "Lead Generation" },
              { to: "/management/marketing-management/competitor-analysis", label: "Competitor Analysis" },
              { to: "/management/marketing-management/marketing-analytics", label: "Marketing Analytics" },
              { to: "/management/marketing-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/crm-management/overview",
            matchPrefix: "/management/crm-management",
            label: "CRM",
            icon: Target,
            subItems: [
              { to: "/management/crm-management/overview", label: "Overview" },
              { to: "/management/crm-management/lead-management", label: "Lead Management" },
              { to: "/management/crm-management/contact-management", label: "Contact Management" },
              { to: "/management/crm-management/account-management", label: "Account Management" },
              { to: "/management/crm-management/opportunity-management", label: "Opportunity Management" },
              { to: "/management/crm-management/sales-pipeline-management", label: "Sales Pipeline Management" },
              { to: "/management/crm-management/quotations-management", label: "Quotations Management" },
              { to: "/management/crm-management/customer-orders-management", label: "Customer Orders Management" },
              { to: "/management/crm-management/customer-support", label: "Customer Support" },
              { to: "/management/crm-management/complaint-management", label: "Complaint Management" },
              { to: "/management/crm-management/customer-feedback", label: "Customer Feedback" },
              { to: "/management/crm-management/customer-success", label: "Customer Success" },
              { to: "/management/crm-management/loyalty-management", label: "Loyalty Management" },
              { to: "/management/crm-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/hrm-management/overview",
            matchPrefix: "/management/hrm-management",
            label: "HRM",
            icon: Users,
            subItems: [
              { to: "/management/hrm-management/overview", label: "Overview" },
              { to: "/management/hrm-management/workforce-planning", label: "Workforce Planning" },
              { to: "/management/hrm-management/recruitment-management", label: "Recruitment Management" },
              { to: "/management/hrm-management/onboarding-management", label: "Onboarding Management" },
              { to: "/management/hrm-management/employee-management", label: "Employee Management" },
              { to: "/management/hrm-management/attendance-management", label: "Attendance Management" },
              { to: "/management/hrm-management/leave-management", label: "Leave Management" },
              { to: "/management/hrm-management/payroll-management", label: "Payroll Management" },
              { to: "/management/hrm-management/performance-management", label: "Performance Management" },
              { to: "/management/hrm-management/learning-development", label: "Training & Development" },
              { to: "/management/hrm-management/competency-form", label: "Competency Form" },
              { to: "/management/hrm-management/career-development", label: "Career Development" },
              { to: "/management/hrm-management/travel-expense", label: "Travel & Expense" },
              { to: "/management/hrm-management/expense-claims", label: "Expense Claims" },
              { to: "/management/hrm-management/employee-welfare", label: "Employee Welfare" },
              { to: "/management/hrm-management/exit-management", label: "Exit Management" },
              { to: "/management/hrm-management/hr-analytics", label: "HR Analytics" },
              { to: "/management/hrm-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/finance/overview",
            matchPrefix: "/management/finance",
            label: "Finance",
            icon: Landmark,
            subItems: [
              { to: "/management/finance/overview", label: "Overview" },
              { to: "/management/finance/payables", label: "Accounts Payable" },
              { to: "/management/finance/receivables", label: "Accounts Receivable" },
              { to: "/management/finance/audit", label: "Audit Trail" },
              { to: "/management/finance/budgeting", label: "Budgeting" },
              { to: "/management/finance/cash-bank", label: "Cash & Bank" },
              { to: "/management/finance/consolidation", label: "Consolidation" },
              { to: "/management/finance/cost-centers", label: "Cost Centers" },
              { to: "/management/finance/assets", label: "Fixed Assets" },
              { to: "/management/finance/ledger", label: "General Ledger" },
              { to: "/management/finance/profitability", label: "Profitability" },
              { to: "/management/finance/setup", label: "Setup & Integrations" },
              { to: "/management/finance/tax", label: "Tax Management" },
              { to: "/management/finance/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/procurement-management/overview",
            matchPrefix: "/management/procurement-management",
            label: "Procurement",
            icon: ShoppingCart,
            subItems: [
              { to: "/management/procurement-management/overview", label: "Overview" },
              { to: "/management/procurement-management/purchase-requisition", label: "Purchase Requisition" },
              { to: "/management/procurement-management/rfq-quotation", label: "RFQ / Quotation" },
              { to: "/management/procurement-management/tender-management", label: "Tender Management" },
              { to: "/management/procurement-management/vendor-quotation", label: "Vendor Quotation" },
              { to: "/management/procurement-management/vendor-comparison", label: "Vendor Comparison" },
              { to: "/management/procurement-management/purchase-order", label: "Purchase Order" },
              { to: "/management/procurement-management/goods-receipt", label: "Goods Receipt" },
              { to: "/management/procurement-management/invoice-verification", label: "Invoice Verification" },
              { to: "/management/procurement-management/vendor-payment", label: "Vendor Payment" },
              { to: "/management/procurement-management/contract-management", label: "Contract Management" },
              { to: "/management/procurement-management/vendor-evaluation", label: "Vendor Evaluation" },
              { to: "/management/procurement-management/supplier-portal", label: "Supplier Portal" },
              { to: "/management/procurement-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/project-management/overview",
            matchPrefix: "/management/project-management",
            label: "Project",
            icon: FolderKanban,
            subItems: [
              { to: "/management/project-management/overview", label: "Overview" },
              { to: "/management/project-management/project-planning", label: "Project Planning" },
              { to: "/management/project-management/wbs", label: "WBS" },
              { to: "/management/project-management/milestones", label: "Milestones" },
              { to: "/management/project-management/task-management", label: "Task Management" },
              { to: "/management/project-management/time-tracking", label: "Time Tracking" },
              { to: "/management/project-management/resource-allocation", label: "Resource Allocation" },
              { to: "/management/project-management/budget-control", label: "Budget Control" },
              { to: "/management/project-management/risk-management", label: "Risk Management" },
              { to: "/management/project-management/issue-management", label: "Issue Management" },
              { to: "/management/project-management/project-billing", label: "Project Billing" },
              { to: "/management/project-management/project-analytics", label: "Project Analytics" },
              { to: "/management/project-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/risk-management/overview",
            label: "Risk",
            icon: ShieldAlert,
            subItems: [
              { to: "/management/risk-management/overview", label: "Overview" },
              { to: "/management/risk-management/enterprise-risk", label: "Enterprise Risk" },
              { to: "/management/risk-management/operational-risk", label: "Operational Risk" },
              { to: "/management/risk-management/financial-risk", label: "Financial Risk" },
              { to: "/management/risk-management/vendor-risk", label: "Vendor Risk" },
              { to: "/management/risk-management/project-risk", label: "Project Risk" },
              { to: "/management/risk-management/compliance-risk", label: "Compliance Risk" },
              { to: "/management/risk-management/incident-management", label: "Incident Management" },
              { to: "/management/risk-management/business-continuity", label: "Business Continuity" },
              { to: "/management/risk-management/disaster-recovery", label: "Disaster Recovery" },
              { to: "/management/risk-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/risk-management/compliance-overview",
            label: "Compliance",
            icon: ShieldCheck,
            subItems: [
              { to: "/management/risk-management/compliance-overview", label: "Overview" },
              { to: "/management/risk-management/regulatory-compliance", label: "Regulatory Compliance" },
              { to: "/management/risk-management/internal-compliance", label: "Internal Compliance" },
              { to: "/management/risk-management/licenses", label: "Licenses" },
              { to: "/management/risk-management/certifications", label: "Certifications" },
              { to: "/management/risk-management/iso-compliance", label: "ISO Compliance" },
              { to: "/management/risk-management/legal-register", label: "Legal Register" },
              { to: "/management/risk-management/audit-compliance", label: "Audit Compliance" },
              { to: "/management/risk-management/compliance-reporting", label: "Statutory Filings" },
              { to: "/grc/internal-audit/audit-management", label: "Internal Audit" },
              { to: "/grc/license-permit-management/registration-renewal", label: "License & Permit Management" },
              { to: "/management/risk-management/compliance-reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/asset-management/overview",
            matchPrefix: "/management/asset-management",
            label: "Asset",
            icon: Package,
            subItems: [
              { to: "/management/asset-management/overview", label: "Overview" },
              { to: "/management/asset-management/fixed-assets", label: "Fixed Assets" },
              { to: "/management/asset-management/equipment", label: "Equipment" },
              { to: "/management/asset-management/tool-management", label: "Tool Management" },
              { to: "/management/asset-management/calibration", label: "Calibration" },
              { to: "/management/asset-management/maintenance", label: "Maintenance" },
              { to: "/management/asset-management/preventive-maintenance", label: "Preventive Maintenance" },
              { to: "/management/asset-management/predictive-maintenance", label: "Predictive Maintenance" },
              { to: "/management/asset-management/asset-lifecycle", label: "Asset Lifecycle" },
              { to: "/management/asset-management/asset-depreciation", label: "Asset Depreciation" },
              { to: "/management/asset-management/asset-tracking", label: "Asset Tracking" },
              { to: "/management/asset-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/quality-management/overview",
            matchPrefix: "/management/quality-management",
            label: "Quality",
            icon: ShieldCheck,
            subItems: [
              { to: "/management/quality-management/overview", label: "Overview" },
              { to: "/management/quality-management/quality-planning", label: "Quality Planning" },
              { to: "/management/quality-management/incoming-inspection", label: "Incoming Inspection" },
              { to: "/operations/quality-management/inspection-management", label: "Inspection Management" },
              { to: "/management/quality-management/in-process-inspection", label: "In-Process Inspection" },
              { to: "/management/quality-management/final-inspection", label: "Final Inspection" },
              { to: "/management/quality-management/ncr-management", label: "NCR Management" },
              { to: "/management/quality-management/capa", label: "CAPA Management" },
              { to: "/management/quality-management/root-cause-analysis", label: "Root Cause Analysis" },
              { to: "/management/quality-management/audit-management", label: "Audit Management" },
              { to: "/management/quality-management/calibration", label: "Calibration" },
              { to: "/management/quality-management/quality-analytics", label: "Quality Analytics" },
              { to: "/management/quality-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/knowledge-management/overview",
            matchPrefix: "/management/knowledge-management",
            label: "Knowledge",
            icon: BookOpen,
            subItems: [
              { to: "/management/knowledge-management/overview", label: "Overview" },
              { to: "/management/knowledge-management/sop-library", label: "SOP Library" },
              { to: "/management/knowledge-management/document-repository", label: "Document Repository" },
              { to: "/management/knowledge-management/templates", label: "Templates" },
              { to: "/management/knowledge-management/lessons-learned", label: "Lessons Learned" },
              { to: "/management/knowledge-management/best-practices", label: "Best Practices" },
              { to: "/management/knowledge-management/technical-library", label: "Technical Library" },
              { to: "/management/knowledge-management/wiki", label: "Wiki" },
              { to: "/management/knowledge-management/training-materials", label: "Training Materials" },
              { to: "/management/knowledge-management/reports", label: "Reports" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/communication-management/overview",
            matchPrefix: "/management/communication-management",
            label: "Communication",
            icon: Mail,
            subItems: [
              { to: "/management/communication-management/overview", label: "Overview" },
              { to: "/management/communication-management/email", label: "Email" },
              { to: "/management/communication-management/chat", label: "Chat" },
              { to: "/management/communication-management/video-meetings", label: "Video Meetings" },
              { to: "/management/communication-management/notifications", label: "Notifications" },
              { to: "/management/communication-management/announcements", label: "Announcements" },
              { to: "/management/communication-management/collaboration-workspace", label: "Collaboration Workspace" },
              { to: "/management/communication-management/internal-social-network", label: "Internal Social Network" },
              { to: "/management/communication-management/reports", label: "Reports" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/supply-chain-management/overview",
            matchPrefix: "/management/supply-chain-management",
            label: "Supply Chain",
            icon: Truck,
            subItems: [
              { to: "/management/supply-chain-management/overview", label: "Overview" },
              { to: "/management/supply-chain-management/demand-planning", label: "Demand Planning" },
              { to: "/management/supply-chain-management/supply-planning", label: "Supply Planning" },
              { to: "/management/supply-chain-management/inventory", label: "Inventory" },
              { to: "/management/supply-chain-management/warehouse", label: "Warehouse" },
              { to: "/management/supply-chain-management/material-planning", label: "Material Planning" },
              { to: "/management/supply-chain-management/logistics", label: "Logistics & Distribution" },
              { to: "/management/supply-chain-management/fleet-management", label: "Fleet Management" },
              { to: "/management/supply-chain-management/packaging-management", label: "Packaging Management" },
              { to: "/management/supply-chain-management/reverse-logistics", label: "Reverse Logistics Management" },
              { to: "/management/supply-chain-management/supply-analytics", label: "Supply Analytics" },
              { to: "/management/supply-chain-management/reports", label: "Report" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/sustainability-management/overview",
            matchPrefix: "/management/sustainability-management",
            label: "Sustainability",
            icon: Leaf,
            subItems: [
              { to: "/management/sustainability-management/overview", label: "Overview" },
              { to: "/management/sustainability-management/esg", label: "ESG" },
              { to: "/management/sustainability-management/carbon-footprint", label: "Carbon Footprint" },
              { to: "/management/sustainability-management/energy-monitoring", label: "Energy Monitoring" },
              { to: "/management/sustainability-management/water-management", label: "Water Management" },
              { to: "/management/sustainability-management/waste-management", label: "Waste Management" },
              { to: "/management/sustainability-management/recycling-management", label: "Recycling Management" },
              { to: "/management/sustainability-management/environmental-compliance", label: "Environmental Compliance" },
              { to: "/management/sustainability-management/sustainability-reporting", label: "Sustainability Reporting" },
              { to: "/management/sustainability-management/reports", label: "Reports" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/security-management/overview",
            matchPrefix: "/management/security-management",
            label: "Security",
            icon: Lock,
            subItems: [
              { to: "/management/security-management/overview", label: "Overview" },
              { to: "/management/security-management/access-control", label: "Access Control" },
              { to: "/management/security-management/identity-management", label: "Identity Management" },
              { to: "/management/security-management/cybersecurity", label: "Cybersecurity" },
              { to: "/management/security-management/information-security", label: "Information Security" },
              { to: "/management/security-management/physical-security", label: "Physical Security" },
              { to: "/management/security-management/visitor-management", label: "Visitor Management" },
              { to: "/management/security-management/surveillance", label: "Surveillance" },
              { to: "/management/security-management/security-audit", label: "Security Audit" },
              { to: "/management/security-management/reports", label: "Reports" },
            ],
          },
          {
            kind: "leaf",
            to: "/management/business-intelligence/overview",
            matchPrefix: "/management/business-intelligence",
            label: "Business Intelligence",
            icon: BarChart3,
            subItems: [
              { to: "/management/business-intelligence/overview", label: "Overview" },
              { to: "/management/business-intelligence/executive-dashboard", label: "Executive Dashboard" },
              { to: "/management/business-intelligence/kpi-monitoring", label: "KPI Monitoring" },
              { to: "/management/business-intelligence/decision-support", label: "Decision Support" },
              { to: "/management/business-intelligence/data-warehouse-development", label: "Data Warehouse" },
              { to: "/management/business-intelligence/etl-pipelines", label: "ETL Pipelines" },
              { to: "/management/business-intelligence/predictive-analytics", label: "Predictive Analytics" },
              { to: "/management/business-intelligence/ai-insights", label: "AI Insights" },
              { to: "/management/business-intelligence/data-visualization", label: "Data Visualization" },
              { to: "/management/business-intelligence/reports", label: "Reports" },
            ],
          },
        ],
      },
      {
        kind: "group",
        label: "Professionals",
        icon: Briefcase,
        children: [
          {
            kind: "leaf",
            to: "/professionals/professional-firms/overview",
            matchPrefix: "/professionals",
            label: "Professional Firms",
            icon: Users,
          },
        ],
      },
    ],
  },
  {
    // Government Affairs: State and Central. Each one's pages are split into Phase 1 / 2 / 3 on its tab bar.
    kind: "group",
    label: "Government Affairs",
    icon: Landmark,
    children: [
      {
        kind: "group",
        label: "State",
        icon: MapPin,
        children: [
          {
            kind: "leaf",
            to: "/state/state-government/secretariat",
            matchPrefix: "/state",
            label: "State Government",
            icon: Landmark,
          },
        ],
      },
      {
        kind: "group",
        label: "Central",
        icon: Globe,
        children: [
          {
            kind: "leaf",
            to: "/central/central-government/ministries",
            matchPrefix: "/central",
            label: "Central Government",
            icon: Building2,
          },
        ],
      },
    ],
  },
];

function Brand({ isCollapsed }: { isCollapsed: boolean }) {
  const viewer = useViewer();
  return (
    <Link
      to={viewer ? homeFor(viewer) : "/"}
      className={cn(
        "flex items-center transition-all duration-250 ease-in-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none rounded-lg",
        isCollapsed ? "justify-center px-0 gap-0" : "px-2 gap-3",
      )}
    >
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-primary bg-white shadow-[0_2px_8px_-2px_rgba(10,60,117,0.35)]">
        <Logo className="h-7 w-7" showShadow={false} />
      </div>
      <span
        className={cn(
          "font-display text-[20px] font-bold tracking-tight leading-none transition-all duration-250 ease-in-out origin-left truncate",
          isCollapsed ? "w-0 opacity-0 scale-95 ml-0" : "w-auto opacity-100 scale-100",
        )}
      >
        <span className="text-primary">Magnertia</span>{" "}
        <span className="font-semibold text-slate-400">Suite</span>
      </span>
    </Link>
  );
}

const INDENT_CLASS: Record<number, string> = { 0: "", 1: "pl-4", 2: "pl-7", 3: "pl-10" };

function BadgeOverlay({ value, type = "error" }: { value: number | string; type?: string }) {
  if (!value) return null;
  return (
    <span
      className={cn(
        "absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white ring-2 ring-[#06101e] leading-none animate-in scale-in duration-200",
        type === "error"
          ? "bg-destructive"
          : type === "warning"
            ? "bg-amber-500"
            : type === "success"
              ? "bg-emerald-500"
              : "bg-primary",
      )}
    >
      {value}
    </span>
  );
}

function renderFlyoutChildren(
  children: (LeafItem | InertItem | GroupItem)[],
  pathname: string,
  onNavigate?: () => void,
): React.ReactNode {
  if (children.length === 0) {
    return (
      <li className="px-2.5 py-1.5 text-xs text-white/40 italic">
        No sub-modules added yet
      </li>
    );
  }
  return children.map((child) => {
    if (child.kind === "group") {
      return (
        <div key={child.label} className="py-1">
          <div className="flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-bold text-white/40 uppercase tracking-wider">
            <child.icon className="h-3.5 w-3.5" />
            <span className="ml-1">{child.label}</span>
          </div>
          <ul className="pl-2.5 mt-0.5 space-y-1">
            {child.children.length === 0 ? (
              <li className="px-2.5 py-1 text-xs text-white/40 italic">
                No sub-modules added yet
              </li>
            ) : (
              renderFlyoutChildren(child.children, pathname, onNavigate)
            )}
          </ul>
        </div>
      );
    }
    if (child.kind === "leaf") {
      const isActive = isLeafActive(child, pathname);
      return (
        <li key={child.to}>
          <Link
            to={child.to}
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isActive
                ? "bg-primary text-white shadow-sm"
                : "text-white/70 hover:bg-white/[0.06] hover:text-white",
            )}
          >
            <div className="flex items-center gap-2.5 truncate">
              <child.icon className="h-[15px] w-[15px] shrink-0" />
              <span className="truncate">{child.label}</span>
            </div>
            {child.badge && (
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none shrink-0",
                  child.badgeType === "error"
                    ? "bg-destructive text-white"
                    : child.badgeType === "warning"
                      ? "bg-amber-500 text-white"
                      : "bg-primary text-white",
                )}
              >
                {child.badge}
              </span>
            )}
          </Link>
          {child.subItems && child.subItems.length > 0 && (
            <div className="relative mt-1">
              {child.subItems.length > 8 && (
                <div className="flex items-center justify-between px-3 py-1 text-[10px] font-semibold text-white/50 uppercase tracking-wider">
                  <span>Submodules ({child.subItems.length})</span>
                  <span className="flex items-center gap-0.5 text-[9.5px] text-white/40 lowercase font-normal">
                    scroll <ChevronDown className="h-3 w-3" />
                  </span>
                </div>
              )}
              <ul
                className={cn(
                  "pl-3 space-y-0.5",
                  child.subItems.length > 8
                    ? "max-h-[380px] overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent hover:scrollbar-thumb-white/40 overscroll-contain"
                    : ""
                )}
              >
                {child.subItems.map((sub, sIdx) => {
                  const isSubActive = pathname === sub.to || pathname.startsWith(sub.to + "/");
                  return (
                    <li key={sub.to + sIdx}>
                      <Link
                        to={sub.to}
                        onClick={onNavigate}
                        className={cn(
                          "flex items-center justify-between rounded-md px-2 py-1 text-[11.5px] font-medium transition-colors focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none",
                          isSubActive
                            ? "bg-primary/25 text-white font-bold border-l-2 border-primary pl-2"
                            : "text-white/60 hover:text-white hover:bg-white/5",
                        )}
                      >
                        <span className="truncate">{sub.label}</span>
                        {sub.badge && (
                          <span
                            className={cn(
                              "text-[9px] px-1 py-0.5 rounded-full font-bold leading-none shrink-0",
                              sub.badgeType === "error"
                                ? "bg-destructive text-white"
                                : sub.badgeType === "warning"
                                  ? "bg-amber-500 text-white"
                                  : "bg-primary text-white",
                            )}
                          >
                            {sub.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </li>
      );
    }
    // Inert item
    return (
      <li key={child.label}>
        <div
          className="flex cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-white/30"
          title="Coming soon"
        >
          <child.icon className="h-[15px] w-[15px] shrink-0" />
          <span className="truncate">{child.label}</span>
        </div>
      </li>
    );
  });
}

function NavLeaf({
  item,
  active,
  isCollapsed,
  onNavigate,
  depth = 0,
}: {
  item: LeafItem;
  active: boolean;
  isCollapsed: boolean;
  onNavigate?: () => void;
  depth?: number;
}) {
  const Icon = item.icon;
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [popoverOpen, setPopoverOpen] = useState(false);
  const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
  const [isExpanded, setIsExpanded] = useState(active);

  useEffect(() => {
    if (active) {
      setIsExpanded(true);
    }
  }, [active]);

  if (isCollapsed) {
    const hasSubItems = item.subItems && item.subItems.length > 0;

    if (hasSubItems) {
      return (
        <li className="list-none flex justify-center py-0.5">
          <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
            <Tooltip open={popoverOpen ? false : undefined}>
              <TooltipTrigger asChild>
                <PopoverTrigger asChild>
                  <button
                    className={cn(
                      "group relative flex h-10 w-10 items-center justify-center rounded-lg text-white/70 hover:bg-white/[0.06] hover:text-white transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none cursor-pointer",
                      active
                        ? "bg-primary text-white shadow-[0_4px_12px_-2px_rgba(10,60,117,0.4)] animate-scale-in"
                        : "",
                    )}
                    aria-label={item.label}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    {item.badge && <BadgeOverlay value={item.badge} type={item.badgeType} />}
                  </button>
                </PopoverTrigger>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
            <PopoverContent
              side="right"
              align="start"
              className="w-64 bg-[#06101e] border border-white/10 text-white p-3 rounded-xl shadow-2xl z-50 animate-in fade-in slide-in-from-left-2 duration-150"
            >
              <div className="text-[11px] font-bold text-white/40 uppercase tracking-wider mb-2 px-2.5 pb-1.5 border-b border-white/5 flex items-center justify-between">
                <span>{item.label}</span>
                {item.subItems!.length > 8 && (
                  <span className="text-[10px] text-white/40 font-normal lowercase">
                    {item.subItems!.length} items (scroll)
                  </span>
                )}
              </div>
              <ul
                className={cn(
                  "space-y-1",
                  item.subItems!.length > 8 && "max-h-[380px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent"
                )}
              >
                {item.subItems!.map((sub) => {
                  const isSubActive = pathname.startsWith(sub.to);
                  return (
                    <li key={sub.to}>
                      <Link
                        to={sub.to}
                        onClick={() => {
                          setPopoverOpen(false);
                          onNavigate?.();
                        }}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                          isSubActive
                            ? "bg-primary text-white shadow-sm"
                            : "text-white/70 hover:bg-white/[0.06] hover:text-white",
                        )}
                      >
                        <span className="truncate">{sub.label}</span>
                        {sub.badge && (
                          <span
                            className={cn(
                              "text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none shrink-0",
                              sub.badgeType === "error"
                                ? "bg-destructive text-white"
                                : sub.badgeType === "warning"
                                  ? "bg-amber-500 text-white"
                                  : "bg-primary text-white",
                            )}
                          >
                            {sub.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </PopoverContent>
          </Popover>
        </li>
      );
    }

    return (
      <li className="list-none flex justify-center py-0.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              to={item.to}
              onClick={onNavigate}
              className={cn(
                "group relative flex h-10 w-10 items-center justify-center rounded-lg text-white/70 hover:bg-white/[0.06] hover:text-white transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                active ? "bg-primary text-white shadow-[0_4px_12px_-2px_rgba(10,60,117,0.4)]" : "",
              )}
              aria-label={item.label}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {item.badge && <BadgeOverlay value={item.badge} type={item.badgeType} />}
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">{item.label}</TooltipContent>
        </Tooltip>
      </li>
    );
  }

  return (
    <li>
      <div className="flex items-center">
        <Link
          to={item.to}
          onClick={onNavigate}
          className={cn(
            "group flex flex-1 items-center justify-between rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            INDENT_CLASS[depth],
            active
              ? "bg-primary text-white shadow-[0_4px_12px_-2px_rgba(10,60,117,0.4)]"
              : "text-white/70 hover:bg-white/[0.06] hover:text-white",
          )}
        >
          <div className="flex items-center gap-3 truncate">
            <Icon className="h-[18px] w-[18px] shrink-0" />
            <span className="truncate">{item.label}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {item.badge && (
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none shrink-0",
                  item.badgeType === "error"
                    ? "bg-destructive text-white"
                    : item.badgeType === "warning"
                      ? "bg-amber-500 text-white"
                      : "bg-primary text-white",
                )}
              >
                {item.badge}
              </span>
            )}
            {hasSubItems && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsExpanded((v) => !v);
                }}
                className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                aria-label="Toggle submodules"
              >
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    isExpanded ? "rotate-180" : ""
                  )}
                />
              </button>
            )}
          </div>
        </Link>
      </div>

      {hasSubItems && isExpanded && (
        <div className="relative mt-1">
          {item.subItems!.length > 8 && (
            <div className="flex items-center justify-between px-3 py-1 text-[10px] font-semibold text-white/50 uppercase tracking-wider pl-8">
              <span>Submodules ({item.subItems!.length})</span>
              <span className="flex items-center gap-0.5 text-[9.5px] text-white/40 lowercase font-normal">
                scroll <ChevronDown className="h-3 w-3" />
              </span>
            </div>
          )}
          <ul
            className={cn(
              "pl-8 space-y-0.5",
              item.subItems!.length > 8
                ? "max-h-[360px] overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent hover:scrollbar-thumb-white/40 overscroll-contain"
                : ""
            )}
          >
            {item.subItems!.map((sub, sIdx) => {
              const cleanSubTo = sub.to.replace(/\/+$/, "");
              const isSubActive = pathname === cleanSubTo || pathname.startsWith(cleanSubTo + "/");
              return (
                <li key={sub.to + sIdx}>
                  <Link
                    to={sub.to}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center justify-between rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none",
                      isSubActive
                        ? "bg-primary/25 text-white font-bold border-l-2 border-primary pl-2"
                        : "text-white/60 hover:text-white hover:bg-white/5",
                    )}
                  >
                    <span className="truncate">{sub.label}</span>
                    {sub.badge && (
                      <span
                        className={cn(
                          "text-[9px] px-1 py-0.5 rounded-full font-bold leading-none shrink-0",
                          sub.badgeType === "error"
                            ? "bg-destructive text-white"
                            : sub.badgeType === "warning"
                              ? "bg-amber-500 text-white"
                              : "bg-primary text-white",
                        )}
                      >
                        {sub.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
}

function NavInert({
  item,
  isCollapsed,
  depth = 0,
}: {
  item: InertItem;
  isCollapsed: boolean;
  depth?: number;
}) {
  const Icon = item.icon;

  if (isCollapsed) {
    return (
      <li className="list-none flex justify-center py-0.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-lg text-white/30 transition-all"
              aria-disabled="true"
              title="Coming soon"
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
            </div>
          </TooltipTrigger>
          <TooltipContent side="right">{item.label} (Coming soon)</TooltipContent>
        </Tooltip>
      </li>
    );
  }

  return (
    <li>
      <div
        className={cn(
          "flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-white/30",
          INDENT_CLASS[depth],
        )}
        aria-disabled="true"
        title="Coming soon"
      >
        <Icon className="h-[18px] w-[18px] shrink-0" />
        <span className="truncate">{item.label}</span>
      </div>
    </li>
  );
}

let cachedOpenGroups: string[] | null = null;
function getCachedOpenGroups(): string[] {
  if (cachedOpenGroups !== null) return cachedOpenGroups;
  if (typeof window !== "undefined") {
    try {
      const saved = localStorage.getItem("magnertia_sidebar_open_groups");
      if (saved) {
        cachedOpenGroups = JSON.parse(saved);
        return cachedOpenGroups!;
      }
    } catch {
      // ignore
    }
  }
  cachedOpenGroups = [];
  return cachedOpenGroups;
}

function setCachedOpenGroups(groups: string[]) {
  cachedOpenGroups = groups;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("magnertia_sidebar_open_groups", JSON.stringify(groups));
    } catch {
      // ignore
    }
  }
}

function NavGroup({
  group,
  pathname,
  isCollapsed,
  onNavigate,
  depth = 0,
}: {
  group: GroupItem;
  pathname: string;
  isCollapsed: boolean;
  onNavigate?: () => void;
  depth?: number;
}) {
  const containsActive = groupContainsActive(group, pathname);
  const Icon = group.icon;

  const [openGroups, setOpenGroups] = useState<string[]>(getCachedOpenGroups);

  const handleOpenChange = (open: boolean) => {
    setOpenGroups((prev) => {
      const next = open
        ? prev.includes(group.label)
          ? prev
          : [...prev, group.label]
        : prev.filter((g) => g !== group.label);
      setCachedOpenGroups(next);
      return next;
    });
  };

  const [popoverOpen, setPopoverOpen] = useState(false);

  // Total badge sum to display on parent
  const badgeSum = useMemo(() => {
    const sumBadges = (children: (LeafItem | InertItem | GroupItem)[]): number => {
      return children.reduce(
        (sum, c) =>
          sum + ("badge" in c ? c.badge || 0 : 0) + ("children" in c ? sumBadges(c.children) : 0),
        0,
      );
    };
    return sumBadges(group.children);
  }, [group.children]);

  if (isCollapsed) {
    return (
      <li className="list-none flex justify-center py-0.5">
        <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
          <Tooltip open={popoverOpen ? false : undefined}>
            <TooltipTrigger asChild>
              <PopoverTrigger asChild>
                <button
                  className={cn(
                    "group relative flex h-10 w-10 items-center justify-center rounded-lg text-white/70 hover:bg-white/[0.06] hover:text-white transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none cursor-pointer",
                    containsActive ? "bg-white/10 text-white font-semibold" : "",
                  )}
                  aria-label={group.label}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  {badgeSum > 0 && <BadgeOverlay value={badgeSum} type="error" />}
                </button>
              </PopoverTrigger>
            </TooltipTrigger>
            <TooltipContent side="right">{group.label}</TooltipContent>
          </Tooltip>
          <PopoverContent
            side="right"
            align="start"
            className="w-64 bg-[#06101e] border border-white/10 text-white p-3 rounded-xl shadow-2xl z-50 animate-in fade-in slide-in-from-left-2 duration-150"
          >
            <div className="text-[11px] font-bold text-white/40 uppercase tracking-wider mb-2 px-2.5 pb-1.5 border-b border-white/5">
              {group.label}
            </div>
            <ul className="space-y-1">
              {renderFlyoutChildren(group.children, pathname, () => {
                setPopoverOpen(false);
                onNavigate?.();
              })}
            </ul>
          </PopoverContent>
        </Popover>
      </li>
    );
  }

  const isOpen = openGroups.includes(group.label) || containsActive;

  return (
    <li>
      <Collapsible open={isOpen} onOpenChange={handleOpenChange}>
        <CollapsibleTrigger
          className={cn(
            "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all hover:bg-white/[0.06] hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none text-left",
            INDENT_CLASS[depth],
            containsActive ? "text-white font-semibold" : "text-white/70",
          )}
        >
          <Icon className="h-[18px] w-[18px] shrink-0" />
          <span className="flex-1 truncate">{group.label}</span>
          {badgeSum > 0 && (
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded-full font-bold text-white shrink-0 mr-1">
              {badgeSum}
            </span>
          )}
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 transition-transform duration-200 text-white/45 group-hover:text-white/85",
              isOpen ? "rotate-180" : "",
            )}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="transition-all duration-200 overflow-hidden">
          <ul className="mt-1 space-y-1">
            {group.children.length === 0 ? (
              <li
                className={cn(
                  "px-3 py-1.5 text-xs text-white/40 italic",
                  INDENT_CLASS[depth + 1],
                )}
              >
                No sub-modules added yet
              </li>
            ) : (
              group.children.map((child) => {
              if (child.kind === "group") {
                return (
                  <NavGroup
                    key={child.label}
                    group={child}
                    pathname={pathname}
                    isCollapsed={isCollapsed}
                    onNavigate={onNavigate}
                    depth={depth + 1}
                  />
                );
              }
              if (child.kind === "leaf") {
                return (
                  <NavLeaf
                    key={child.to}
                    item={child}
                    active={isLeafActive(child, pathname)}
                    isCollapsed={isCollapsed}
                    onNavigate={onNavigate}
                    depth={depth + 1}
                  />
                );
              }
              return (
                <NavInert
                  key={child.label}
                  item={child}
                  isCollapsed={isCollapsed}
                  depth={depth + 1}
                />
              );
            }))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
}

// Build flat array of searchable targets once at module scope
let staticSearchTargets: SearchTarget[] | null = null;
function getSearchTargets(): SearchTarget[] {
  if (staticSearchTargets) return staticSearchTargets;
  const list: SearchTarget[] = [];
  TOP_ITEMS.forEach((item) => {
    if (item.kind === "leaf") {
      list.push({
        label: item.label,
        to: item.to,
        breadcrumbs: [],
        icon: item.icon,
        badge: item.badge,
        badgeType: item.badgeType,
      });
      if (item.subItems) {
        item.subItems.forEach((sub) => {
          list.push({
            label: sub.label,
            to: sub.to,
            breadcrumbs: [item.label],
            icon: item.icon,
            badge: sub.badge,
            badgeType: sub.badgeType,
          });
        });
      }
    }
  });

  const traverseGroup = (group: GroupItem, parentBreadcrumbs: string[]) => {
    const currentBreadcrumbs = [...parentBreadcrumbs, group.label];
    group.children.forEach((child) => {
      if (child.kind === "leaf") {
        list.push({
          label: child.label,
          to: child.to,
          breadcrumbs: currentBreadcrumbs,
          icon: child.icon,
          badge: child.badge,
          badgeType: child.badgeType,
        });
        if (child.subItems) {
          child.subItems.forEach((sub) => {
            list.push({
              label: sub.label,
              to: sub.to,
              breadcrumbs: [...currentBreadcrumbs, child.label],
              icon: child.icon,
              badge: sub.badge,
              badgeType: sub.badgeType,
            });
          });
        }
      } else if (child.kind === "group") {
        traverseGroup(child, currentBreadcrumbs);
      } else if (child.kind === "inert") {
        list.push({
          label: child.label,
          to: "#",
          breadcrumbs: currentBreadcrumbs,
          icon: child.icon,
          badge: child.badge,
          badgeType: child.badgeType,
        });
      }
    });
  };

  NAV_GROUPS.forEach((group) => {
    traverseGroup(group, []);
  });

  // Include Central Government submodules in global search
  CENTRAL_GOVERNMENT_TABS.forEach((tab) => {
    list.push({
      label: tab.label,
      to: tab.to,
      breadcrumbs: ["Government Affairs", "Central", `Phase ${phaseOf(CENTRAL_GOVERNMENT_TABS, tab.to)}`],
      icon: Building2,
    });
  });

  // Include State Government submodules in global search
  STATE_GOVERNMENT_TABS.forEach((tab) => {
    list.push({
      label: tab.label,
      to: tab.to,
      breadcrumbs: ["Government Affairs", "State", `Phase ${phaseOf(STATE_GOVERNMENT_TABS, tab.to)}`],
      icon: Landmark,
    });
  });

  // Include Professional Firms submodules in global search
  PROFESSIONAL_FIRMS_TABS.forEach((tab) => {
    list.push({
      label: tab.label,
      to: tab.to,
      breadcrumbs: ["Professionals", "Professional Firms"],
      icon: Briefcase,
    });
  });

  list.push({
    label: "Settings",
    to: "/settings",
    breadcrumbs: [],
    icon: Settings,
  });

  staticSearchTargets = list;
  return list;
}

function SidebarNav({
  isCollapsed,
  searchQuery,
  setSearchQuery,
  onNavigate,
}: {
  isCollapsed: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onNavigate?: () => void;
}) {
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const navRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("magnertia_sidebar_scroll_top", String(scrollTop));
      } catch (err) {
        console.error(err);
      }
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedScroll = localStorage.getItem("magnertia_sidebar_scroll_top");
        if (savedScroll && navRef.current) {
          const parsed = parseFloat(savedScroll);
          if (!isNaN(parsed)) {
            const timer = setTimeout(() => {
              if (navRef.current) {
                navRef.current.scrollTop = parsed;
              }
            }, 100);
            return () => clearTimeout(timer);
          }
        }
      } catch (err) {
        console.error(err);
      }
    }
  }, [isCollapsed]);

  // Arrow keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const focusable = navRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), input, [tabindex="0"]',
    );
    if (!focusable) return;
    const active = document.activeElement;
    const idx = Array.from(focusable).indexOf(active as Element);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % focusable.length;
      (focusable[next] as HTMLElement).focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + focusable.length) % focusable.length;
      (focusable[prev] as HTMLElement).focus();
    }
  };

  const viewer = useViewer();
  const navGroups = useMemo(
    () => visibleChildren(NAV_GROUPS, viewer).filter((g): g is GroupItem => g.kind === "group"),
    [viewer],
  );
  const topItems = useMemo(
    () => TOP_ITEMS.filter((i) => i.kind !== "leaf" || canOpenPath(viewer, i.to)),
    [viewer],
  );

  const filteredSearchTargets = useMemo(() => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase().trim();
    return getSearchTargets().filter(
      (t) =>
        canOpenPath(viewer, t.to) &&
        (t.label.toLowerCase().includes(query) ||
          t.breadcrumbs.some((b) => b.toLowerCase().includes(query))),
    );
  }, [searchQuery, viewer]);

  const { favorites: allFavorites } = useFavorites();
  const favorites = allFavorites.filter((f) => canOpenPath(viewer, f.to));

  if (searchQuery) {
    return (
      <nav
        ref={navRef}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        className="flex-1 overflow-y-auto px-3 pb-4 sidebar-scrollbar"
      >
        {filteredSearchTargets.length === 0 ? (
          <div className="text-center py-8 text-white/40 text-xs">No navigation items found</div>
        ) : (
          <ul className="space-y-1 pt-2">
            {filteredSearchTargets.map((target) => {
              const Icon = target.icon;
              const isCurrent = pathname.startsWith(target.to);
              return (
                <li key={target.to + "-" + target.label}>
                  {target.to === "#" ? (
                    <div
                      className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-white/30"
                      title="Coming soon"
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      <div className="min-w-0 flex-1 text-left">
                        <div className="truncate text-white/40">{target.label}</div>
                        {target.breadcrumbs.length > 0 && (
                          <div className="truncate text-[10px] text-white/20">
                            {target.breadcrumbs.join(" › ")}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={target.to}
                      onClick={() => {
                        setSearchQuery("");
                        onNavigate?.();
                      }}
                      className={cn(
                        "group flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        isCurrent
                          ? "bg-primary text-white shadow-[0_4px_12px_-2px_rgba(10,60,117,0.4)]"
                          : "text-white/70 hover:bg-white/[0.06] hover:text-white",
                      )}
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      <div className="min-w-0 flex-1 text-left">
                        <div className="truncate">{target.label}</div>
                        {target.breadcrumbs.length > 0 && (
                          <div className="truncate text-[10px] text-white/40 group-hover:text-white/60 transition-colors">
                            {target.breadcrumbs.join(" › ")}
                          </div>
                        )}
                      </div>
                      {target.badge && (
                        <span
                          className={cn(
                            "text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none shrink-0",
                            target.badgeType === "error"
                              ? "bg-destructive text-white animate-pulse"
                              : target.badgeType === "warning"
                                ? "bg-amber-500 text-white animate-pulse"
                                : "bg-primary text-white",
                          )}
                        >
                          {target.badge}
                        </span>
                      )}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    );
  }

  return (
    <nav
      ref={navRef}
      onScroll={handleScroll}
      onKeyDown={handleKeyDown}
      className={cn(
        "flex-1 overflow-y-auto pb-4 sidebar-scrollbar mt-2",
        isCollapsed ? "px-2" : "px-3",
      )}
    >
      <ul className="space-y-1">
        {topItems.map((item) =>
          item.kind === "leaf" ? (
            <NavLeaf
              key={item.to + item.label}
              item={item}
              active={pathname === item.to}
              isCollapsed={isCollapsed}
              onNavigate={onNavigate}
            />
          ) : (
            <NavInert key={item.label} item={item} isCollapsed={isCollapsed} />
          ),
        )}
      </ul>

      {/* Favorites section */}
      {favorites.length > 0 && (
        <>
          <Separator className="my-3 bg-white/10" />
          {!isCollapsed && (
            <div className="px-3 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/30">
                Favorites
              </span>
            </div>
          )}
          <ul className={cn("space-y-0.5", isCollapsed ? "px-2" : "px-3")}>
            {favorites.map((fav) => (
              <li key={fav.to}>
                {isCollapsed ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link
                        to={fav.to}
                        onClick={onNavigate}
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-lg text-white/70 hover:bg-white/[0.06] hover:text-white transition-all",
                          pathname.startsWith(fav.to) && "bg-primary text-white shadow-[0_4px_12px_-2px_rgba(10,60,117,0.4)]",
                        )}
                      >
                        <Star className="h-4 w-4" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right">{fav.label}</TooltipContent>
                  </Tooltip>
                ) : (
                  <Link
                    to={fav.to}
                    onClick={onNavigate}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-all",
                      pathname.startsWith(fav.to)
                        ? "bg-primary text-white shadow-[0_4px_12px_-2px_rgba(10,60,117,0.4)]"
                        : "text-white/70 hover:bg-white/[0.06] hover:text-white",
                    )}
                  >
                    <Star className="h-4 w-4 shrink-0 fill-current" />
                    <span className="truncate">{fav.label}</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      <Separator className="my-3 bg-white/10" />
      <ul className="space-y-1">
        {navGroups.map((group) => (
          <NavGroup
            key={group.label}
            group={group}
            pathname={pathname}
            isCollapsed={isCollapsed}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </nav>
  );
}

function SidebarFooter({ isCollapsed }: { isCollapsed: boolean }) {
  const viewer = useViewer();
  const name = viewer?.name ?? "Signed out";
  const role = viewer ? (viewer.isAdmin ? "Admin" : `${viewer.modules.length} module${viewer.modules.length === 1 ? "" : "s"}`) : "";
  const avatar = (size: string) => (
    <Avatar className={cn(size, "shrink-0 border border-white/10 bg-white/10 text-white")}>
      {viewer?.image && <AvatarImage src={viewer.image} alt="" referrerPolicy="no-referrer" />}
      <AvatarFallback className="font-bold text-[13px] bg-primary text-white">{initials(name)}</AvatarFallback>
    </Avatar>
  );
  const linkClass =
    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-white/70 transition-all hover:bg-white/[0.06] hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";
  const iconLinkClass =
    "flex h-10 w-10 items-center justify-center rounded-lg text-white/70 transition-all hover:bg-white/[0.06] hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

  if (isCollapsed) {
    return (
      <div className="border-t border-white/10 px-2 py-3 flex flex-col gap-3 items-center">
        {viewer?.isAdmin && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Link to="/access" className={iconLinkClass} aria-label="Users & Access">
                <UserCog className="h-[18px] w-[18px]" />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Users &amp; Access</TooltipContent>
          </Tooltip>
        )}
        {viewer?.isAdmin && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Link to="/activity-log" className={iconLinkClass} aria-label="Activity Log">
                <ScrollText className="h-[18px] w-[18px]" />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Activity Log</TooltipContent>
          </Tooltip>
        )}
        <Tooltip>
          <TooltipTrigger asChild>
            <Link to="/settings" className={iconLinkClass} aria-label="Settings">
              <Settings className="h-[18px] w-[18px]" />
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">Settings</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <button type="button" className={iconLinkClass} aria-label="Sign out" onClick={() => void signOut()}>
              <LogOut className="h-[18px] w-[18px]" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Sign out</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-default">{avatar("h-9 w-9")}</span>
          </TooltipTrigger>
          <TooltipContent side="right" className="bg-sidebar border border-white/10 text-white p-3 rounded-xl shadow-xl z-[60]">
            <div className="font-semibold text-xs text-white">{name}</div>
            <div className="text-[10px] text-white/60 mt-0.5">{role}</div>
            <div className="text-[10px] text-white/40 mt-1">{viewer?.email}</div>
          </TooltipContent>
        </Tooltip>
      </div>
    );
  }

  return (
    <div className="border-t border-white/10 px-3 py-3 flex flex-col gap-1">
      {viewer?.isAdmin && (
        <Link to="/access" className={linkClass}>
          <UserCog className="h-[18px] w-[18px]" />
          <span>Users &amp; Access</span>
        </Link>
      )}
      {viewer?.isAdmin && (
        <Link to="/activity-log" className={linkClass}>
          <ScrollText className="h-[18px] w-[18px]" />
          <span>Activity Log</span>
        </Link>
      )}
      <Link to="/settings" className={linkClass}>
        <Settings className="h-[18px] w-[18px]" />
        <span>Settings</span>
      </Link>

      <div className="flex items-center gap-3 rounded-lg px-2.5 py-2 bg-white/[0.03] border border-white/5 text-white/90 mt-1">
        {avatar("h-9 w-9")}
        <div className="min-w-0 flex-1 leading-normal">
          <div className="truncate text-xs font-semibold text-white">{name}</div>
          <div className="truncate text-[10px] text-white/50" title={viewer?.email}>
            {role}
            {viewer ? ` · ${viewer.email}` : ""}
          </div>
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => void signOut()}
              aria-label="Sign out"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/60 hover:bg-white/[0.08] hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="top">Sign out</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}

/** Pages whose figures follow the top-bar fiscal year (the finance dashboard and overview). */
const FISCAL_YEAR_PAGES = new Set(["/", "/overview", "/management/finance/overview"]);

/** When this page's data last finished loading (shown after the first load, in the viewer's time zone). */
function LastUpdated() {
  const fetching = useIsFetching();
  const [at, setAt] = useState<Date | null>(null);
  useEffect(() => {
    if (fetching === 0) setAt(new Date());
  }, [fetching]);
  if (!at) return null;
  return (
    <div className="mt-2 hidden justify-end text-[11px] text-muted-foreground md:flex">
      <span className="inline-flex items-center gap-1.5 tabular">
        {fetching > 0 ? "Updating…" : `Last updated: ${at.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`}
        <RefreshCw className={cn("h-3 w-3", fetching > 0 && "animate-spin")} />
      </span>
    </div>
  );
}

function TopbarFilterDropdown({
  icon: Icon,
  label,
  options,
  value,
  onChange,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const display = options.find((o) => o.value === value)?.label ?? label;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-[13px] font-medium text-foreground shadow-sm hover:bg-muted/50 cursor-pointer">
          <Icon className="h-4 w-4 text-muted-foreground" />
          {display}
          <ChevronDown className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform", open && "rotate-180")} />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-48 p-1.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => { onChange(opt.value); setOpen(false); }}
            className={cn(
              "flex w-full items-center rounded-md px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer",
              opt.value === value
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-muted",
            )}
          >
            {opt.label}
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
}

function Topbar({
  onMenuClick,
  title,
  breadcrumb,
  description,
  actions,
  tabs,
}: {
  onMenuClick: () => void;
  title?: string;
  breadcrumb?: string;
  description?: string;
  actions?: ReactNode;
  tabs?: ReactNode;
}) {
  const { fiscalYear, setFiscalYear, fiscalYears } = useGlobalFilters();
  const { isFavorite, toggleFavorite } = useFavorites();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const starred = isFavorite(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 px-4 pt-4 pb-5 backdrop-blur-md lg:px-8 lg:pt-6">
      <div className="flex items-start gap-3">
        <button
          onClick={onMenuClick}
          className="-ml-1 rounded-lg p-2 text-foreground hover:bg-muted lg:hidden cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1">
          {breadcrumb && (
            <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[13px]">
              {(() => {
                const rawSegments = breadcrumb.split(/\s*[>›→·]\s*/).filter(Boolean);
                const cleaned = rawSegments.map((s) => s.replace(/\s+Form$/i, "").trim()).filter(Boolean);
                const segments = cleaned.filter((s, i) => i === 0 || s.toLowerCase() !== cleaned[i - 1].toLowerCase());
                if (segments.length < 3 && title) {
                  const cleanTitle = title.replace(/\s+Form$/i, "").trim();
                  if (
                    !segments.some(
                      (s) => s.toLowerCase() === cleanTitle.toLowerCase()
                    )
                  ) {
                    segments.push(cleanTitle);
                  }
                }
                return segments.map((seg, idx) => {
                  const isLast = idx === segments.length - 1;
                  return (
                    <span key={idx} className="flex items-center gap-1.5">
                      {idx > 0 && <span className="text-muted-foreground/60">›</span>}
                      <span
                        className={
                          isLast
                            ? "text-muted-foreground font-medium"
                            : "font-medium text-primary"
                        }
                      >
                        {seg}
                      </span>
                    </span>
                  );
                });
              })()}
            </div>
          )}
          {title && (
            <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-foreground sm:text-[28px]">
              {title}
            </h1>
          )}
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          {FISCAL_YEAR_PAGES.has(pathname) && (
            <TopbarFilterDropdown
              icon={Calendar}
              label="Fiscal Year"
              options={fiscalYears}
              value={fiscalYear}
              onChange={setFiscalYear}
            />
          )}
          {actions}
          <button
            type="button"
            onClick={() => openAssistant()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 cursor-pointer"
            aria-label="Ask AI"
          >
            <Sparkles className="h-4 w-4" /> Ask AI
          </button>
          {title && pathname !== "/" && (
            <button
              onClick={() => toggleFavorite({ to: pathname, label: title, section: breadcrumb ?? "" })}
              className={cn(
                "grid h-9 w-9 place-items-center rounded-lg border border-border shadow-sm cursor-pointer transition-colors",
                starred
                  ? "bg-amber-50 border-amber-200 text-amber-500 hover:bg-amber-100"
                  : "bg-card text-muted-foreground hover:bg-muted/50",
              )}
              aria-label={starred ? "Remove from favorites" : "Add to favorites"}
              title={starred ? "Remove from favorites" : "Add to favorites"}
            >
              <Star className={cn("h-4 w-4", starred && "fill-current")} />
            </button>
          )}
          <button
            className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground shadow-sm hover:bg-muted/50 cursor-pointer"
            onClick={() => void refreshPageData()}
            aria-label="Refresh"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

      </div>

      <LastUpdated />

      {tabs && <div className="mt-4 -mb-5">{tabs}</div>}
    </header>
  );
}

export function AppShell({
  children,
  title,
  breadcrumb,
  breadcrumbs,
  description,
  topbarActions,
  tabs,
  hideScoreBanner,
  scoreBannerKey,
}: {
  children: ReactNode;
  title?: string;
  breadcrumb?: string;
  breadcrumbs?: Array<{ label: string; href?: string }> | string;
  description?: string;
  topbarActions?: ReactNode;
  tabs?: ReactNode;
  hideScoreBanner?: boolean;
  scoreBannerKey?: string;
}) {
  const routerState = useRouterState();
  const rawPathname = (routerState?.location?.pathname ?? "").replace(/\/+$/, "");

  const resolvedBreadcrumb =
    breadcrumb ||
    (Array.isArray(breadcrumbs)
      ? breadcrumbs.map((b) => (typeof b === "string" ? b : b.label)).join(" > ")
      : typeof breadcrumbs === "string"
      ? breadcrumbs
      : undefined);

  // Check if current route belongs to one of the 9 Management modules from the user's list:
  // 1. Organization (/management/administration-management)
  // 2. Sales (/management/sales-management)
  // 3. CRM (/management/crm-management)
  // 4. HRM (/management/hrm-management)
  // 5. Finance (/management/finance)
  // 6. Procurement (/management/procurement-management)
  // 7. Project (/management/project-management)
  // 8. Asset (/management/asset-management)
  // 9. Quality (/management/quality-management)
  // 10. Supply Chain (/management/supply-chain-management)
  // 11. Sustainability (/management/sustainability-management)
  // 12. Communication (/management/communication-management)
  const isManagementModule =
    rawPathname.startsWith("/management/administration-management/") ||
    rawPathname.startsWith("/management/sales-management/") ||
    rawPathname.startsWith("/management/crm-management/") ||
    rawPathname.startsWith("/management/hrm-management/") ||
    rawPathname.startsWith("/management/finance/") ||
    rawPathname.startsWith("/management/procurement-management/") ||
    rawPathname.startsWith("/management/project-management/") ||
    rawPathname.startsWith("/management/asset-management/") ||
    rawPathname.startsWith("/management/quality-management/") ||
    rawPathname.startsWith("/management/risk-management/") ||
    rawPathname.startsWith("/management/knowledge-management/") ||
    rawPathname.startsWith("/management/sustainability-management/") ||
    rawPathname.startsWith("/management/communication-management/") ||
    rawPathname.startsWith("/management/supply-chain-management/");

  // Extract path segments
  const pathSegments = rawPathname.split("/").filter(Boolean);

  // Per user request:
  // "dont keeep the score in overview and report( 3rd img)"
  // "i need this for all the sub moduel"
  // Score banner is enabled on ALL submodules, and cleanly excluded on overview & report registers.
  const isExcluded =
    rawPathname.includes("overview") ||
    rawPathname.includes("compliance-reports") ||
    rawPathname.endsWith("/reports") ||
    rawPathname.endsWith("/report") ||
    (rawPathname.includes("report") && !rawPathname.includes("compliance-reporting") && !rawPathname.includes("sustainability-reporting")) ||
    rawPathname.endsWith("/index") ||
    rawPathname === "/management" ||
    pathSegments.length < 3; // Must be at least /management/<module>/<submodule>

  const showScoreBanner = !hideScoreBanner && isManagementModule && !isExcluded;

  // Extract submodule key intelligently (handles subactions like /new, /edit, or IDs)
  let detectedSubmoduleKey = scoreBannerKey || "";
  if (!detectedSubmoduleKey && pathSegments.length >= 3) {
    const last = pathSegments[pathSegments.length - 1];
    const secondLast = pathSegments[pathSegments.length - 2];
    if (
      (last === "new" ||
        last === "edit" ||
        last === "create" ||
        last === "details" ||
        last === "view" ||
        /^\$?[0-9a-fA-F-]+$/.test(last)) &&
      secondLast &&
      secondLast !== "management"
    ) {
      detectedSubmoduleKey = secondLast;
    } else {
      detectedSubmoduleKey = last;
    }
  }

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCollapsed, setIsCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("magnertia_sidebar_expanded");
        return saved === "false";
      } catch (err) {
        console.error(err);
      }
    }
    return false;
  });

  const toggleCollapsed = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("magnertia_sidebar_expanded", String(!next));
        } catch (err) {
          console.error(err);
        }
      }
      return next;
    });
  };

  return (
    <TooltipProvider delayDuration={150}>
      <div className="min-h-screen w-full bg-background">
        {/* Desktop sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 hidden flex-col bg-sidebar border-r border-white/5 lg:flex transition-[width] duration-250 ease-in-out",
            isCollapsed ? "w-[72px]" : "w-[280px]",
          )}
        >
          <div
            className={cn(
              "bg-white border-b border-black/10 px-4 py-4 flex items-center transition-all duration-250 ease-in-out",
              isCollapsed ? "flex-col gap-3 justify-center" : "flex-row justify-between",
            )}
          >
            <Brand isCollapsed={isCollapsed} />
            <button
              onClick={toggleCollapsed}
              className="hidden lg:flex text-slate-400 hover:text-primary rounded-lg p-1.5 hover:bg-black/5 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? (
                <ChevronsRight className="h-4 w-4" />
              ) : (
                <ChevronsLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Search bar inside expanded sidebar or search icon button in collapsed */}
          {!isCollapsed ? (
            <div className="px-3 pt-3 mb-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg bg-white/5 pl-9 pr-3 py-2 text-xs text-white placeholder-white/30 border border-white/10 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-2.5 text-white/40 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="px-3 pt-3 mb-1 flex justify-center">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => {
                      setIsCollapsed(false);
                      localStorage.setItem("magnertia_sidebar_expanded", "true");
                      setTimeout(() => {
                        const input = document.querySelector(
                          'input[placeholder="Search..."]',
                        );
                        if (input) (input as HTMLInputElement).focus();
                      }, 100);
                    }}
                    className="w-10 h-10 flex items-center justify-center rounded-lg text-white/70 hover:bg-white/[0.06] hover:text-white transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <Search className="h-[18px] w-[18px]" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">Search navigation</TooltipContent>
              </Tooltip>
            </div>
          )}

          <SidebarNav
            isCollapsed={isCollapsed}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          <SidebarFooter isCollapsed={isCollapsed} />
        </aside>

        {/* Mobile sidebar */}
        {mobileOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-sidebar shadow-2xl lg:hidden animate-in slide-in-from-left duration-200 border-r border-white/5">
              <div className="flex items-center justify-between bg-white border-b border-black/10 px-5 pt-5 pb-3">
                <Brand isCollapsed={false} />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-2 text-slate-400 hover:text-primary hover:bg-black/5 cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SidebarNav
                isCollapsed={false}
                searchQuery=""
                setSearchQuery={() => {}}
                onNavigate={() => setMobileOpen(false)}
              />
              <SidebarFooter isCollapsed={false} />
            </aside>
          </>
        )}

        {/* Main Content Area */}
        <div
          className={cn(
            "transition-[padding-left] duration-250 ease-in-out min-h-screen flex flex-col min-w-0 max-w-full overflow-x-hidden",
            isCollapsed ? "lg:pl-[72px]" : "lg:pl-[280px]",
          )}
        >
          {(title || resolvedBreadcrumb || tabs) && (
            <Topbar
              onMenuClick={() => setMobileOpen(true)}
              title={title}
              breadcrumb={resolvedBreadcrumb}
              description={description}
              actions={topbarActions}
              tabs={tabs}
            />
          )}
          <main className="flex-1 px-4 py-6 lg:px-8 lg:py-7 min-w-0 max-w-full overflow-x-hidden">
            {showScoreBanner && (
              // Form completion of this page; renders nothing on pages without a form.
              <Suspense fallback={null}>
                <ProductScoreBanner submoduleKey={detectedSubmoduleKey} className="mb-6" />
              </Suspense>
            )}
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="truncate font-display text-2xl font-bold text-foreground sm:text-[28px]">
          {title}
        </h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
