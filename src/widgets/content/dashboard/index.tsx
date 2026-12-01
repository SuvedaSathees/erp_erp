import {
  IndianRupee,
  Briefcase,
  PieChart as PieChartIcon,
  Banknote,
  BarChart3,
  LineChart,
  Waves,
  ReceiptText,
  Users,
  Sparkles,
} from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { company } from "@/lib/companyConfig";
import type { WidgetDefinition } from "../../types";
import { dashboardDataOptions } from "../../data/queries";
import { makeStatCardWidget } from "../shared/StatCardWidget";
import type { StatDelta } from "@/components/erp/StatCard";
import {
  AgingPayableWidget,
  AgingReceivableWidget,
  CashFlowWidget,
  ExpenseDonutWidget,
  QuickInsightsWidget,
  RecentTransactionsWidget,
  RevenueTrendWidget,
} from "./panels";

/* ===========================================================================
   Dashboard widget definitions
   The five KPI entries match the Dashboard's StatCards;
   "vs. PY" deltas come from the same stretch of last fiscal year and are left
   out when last year has no postings.
   =========================================================================== */

/** "x% vs. PY" from last year's same stretch; nothing when last year had no postings or a zero base. */
function vsPriorYear(current: number, prior: number | undefined, higherIsBetter: boolean): StatDelta | undefined {
  if (prior === undefined || prior === 0) return undefined;
  const change = ((current - prior) / Math.abs(prior)) * 100;
  const up = change >= 0;
  return {
    label: `${Math.abs(change).toFixed(1)}% vs. PY`,
    direction: up ? "up" : "down",
    tone: up === higherIsBetter ? "positive" : "negative",
  };
}

/** "FY 2026-27 to date" for the running year, just the label for a finished one. */
const periodText = (fy: string) => (fy === company.fiscalYear ? `${fy} to date` : fy);

export const DASHBOARD_WIDGETS: WidgetDefinition[] = [
  makeStatCardWidget({
    id: "kpi.total-revenue",
    title: "Total Revenue",
    description: "Year-to-date revenue across all stations and channels.",
    category: "kpi",
    tags: ["finance", "analytics"],
    icon: IndianRupee,
    keywords: ["revenue", "sales", "income", "turnover"],
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    options: dashboardDataOptions,
    map: (d) => ({
      value: formatCurrency(d.totalRevenue, true),
      delta: vsPriorYear(d.totalRevenue, d.priorPeriod?.totalRevenue, true),
      neutralText: d.priorPeriod?.totalRevenue ? undefined : periodText(d.fiscalYear),
    }),
  }),
  makeStatCardWidget({
    id: "kpi.net-profit",
    title: "Net Profit",
    description: "Revenue less all expenses, year to date.",
    category: "kpi",
    tags: ["finance", "analytics"],
    icon: Briefcase,
    keywords: ["profit", "margin", "bottom line", "earnings"],
    iconBg: "bg-[#22C55E]/10",
    iconColor: "text-[#22C55E]",
    options: dashboardDataOptions,
    map: (d) => ({
      value: formatCurrency(d.netProfit, true),
      delta: vsPriorYear(d.netProfit, d.priorPeriod?.netProfit, true),
      neutralText: d.priorPeriod?.netProfit ? undefined : periodText(d.fiscalYear),
    }),
  }),
  makeStatCardWidget({
    id: "kpi.total-expenses",
    title: "Total Expenses",
    description: "Total operating and non-operating expenses, year to date.",
    category: "kpi",
    tags: ["finance", "analytics"],
    icon: PieChartIcon,
    keywords: ["expenses", "costs", "spend", "opex"],
    iconBg: "bg-[#3B82F6]/10",
    iconColor: "text-[#3B82F6]",
    options: dashboardDataOptions,
    map: (d) => ({
      value: formatCurrency(d.totalExpenses, true),
      delta: vsPriorYear(d.totalExpenses, d.priorPeriod?.totalExpenses, false),
      neutralText: d.priorPeriod?.totalExpenses ? undefined : periodText(d.fiscalYear),
    }),
  }),
  makeStatCardWidget({
    id: "kpi.cash-balance",
    title: "Cash Balance",
    description: "Consolidated cash position across all bank accounts.",
    category: "kpi",
    tags: ["banking", "finance"],
    icon: Banknote,
    keywords: ["cash", "bank", "liquidity", "balance"],
    iconBg: "bg-[#F59E0B]/10",
    iconColor: "text-[#F59E0B]",
    sourceRoute: "/management/finance/cash-bank",
    options: dashboardDataOptions,
    map: (d) => ({
      value: formatCurrency(d.cashPosition.cashBalance, true),
      neutralText: "Current bank balances",
    }),
  }),
  makeStatCardWidget({
    id: "kpi.current-ratio",
    title: "Current Ratio",
    description: "Current assets divided by current liabilities.",
    category: "kpi",
    tags: ["analytics", "finance"],
    icon: BarChart3,
    keywords: ["ratio", "liquidity", "solvency", "working capital"],
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    options: dashboardDataOptions,
    map: (d) => ({
      value: d.currentRatio.currentRatio === null ? "—" : d.currentRatio.currentRatio.toFixed(2),
      neutralText:
        d.currentRatio.currentRatioPY !== null
          ? `vs. PY ${d.currentRatio.currentRatioPY.toFixed(2)}`
          : d.currentRatio.currentRatio === null
            ? "No current liabilities posted"
            : "No prior-year figure yet",
    }),
  }),

  {
    id: "chart.revenue-expense-trend",
    title: "Revenue vs. Expenses Trend",
    description: "Monthly revenue and expense bars with a net profit trend line.",
    category: "chart",
    tags: ["finance", "analytics"],
    icon: LineChart,
    keywords: ["trend", "revenue", "expenses", "profit", "monthly", "chart"],
    defaultSize: "lg",
    allowedSizes: ["md", "lg", "xl", "full"],
    roles: "all",
    dataKey: dashboardDataOptions().queryKey,
    component: RevenueTrendWidget,
  },
  {
    id: "list.cash-flow-summary",
    title: "Cash Flow Summary",
    description: "Operating, investing and financing cash flows with the net position.",
    category: "list",
    tags: ["banking", "finance"],
    icon: Waves,
    keywords: ["cash flow", "operating", "investing", "financing"],
    defaultSize: "md",
    allowedSizes: ["md", "lg", "xl", "full"],
    roles: "all",
    dataKey: dashboardDataOptions().queryKey,
    component: CashFlowWidget,
  },
  {
    id: "chart.expense-donut",
    title: "Expense Distribution",
    description: "Share of total expenses by category.",
    category: "chart",
    tags: ["analytics", "finance"],
    icon: PieChartIcon,
    keywords: ["expenses", "distribution", "donut", "breakdown", "categories"],
    defaultSize: "md",
    allowedSizes: ["md", "lg", "xl", "full"],
    roles: "all",
    dataKey: dashboardDataOptions().queryKey,
    component: ExpenseDonutWidget,
  },
  {
    id: "chart.aging-receivable",
    title: "Aging of Accounts Receivable",
    description: "Receivables split across aging buckets with totals.",
    category: "receivables",
    tags: ["chart", "finance"],
    icon: Users,
    keywords: ["aging", "receivable", "ar", "overdue", "customers"],
    defaultSize: "md",
    allowedSizes: ["md", "lg", "xl", "full"],
    roles: "all",
    sourceRoute: "/management/finance/receivables",
    dataKey: dashboardDataOptions().queryKey,
    component: AgingReceivableWidget,
  },
  {
    id: "chart.aging-payable",
    title: "Aging of Accounts Payable",
    description: "Payables split across aging buckets with totals.",
    category: "payables",
    tags: ["chart", "finance"],
    icon: ReceiptText,
    keywords: ["aging", "payable", "ap", "overdue", "vendors"],
    defaultSize: "md",
    allowedSizes: ["md", "lg", "xl", "full"],
    roles: "all",
    sourceRoute: "/management/finance/payables",
    dataKey: dashboardDataOptions().queryKey,
    component: AgingPayableWidget,
  },
  {
    id: "table.recent-transactions",
    title: "Recent Transactions",
    description: "The latest posted transactions across the ledger.",
    category: "table",
    tags: ["finance", "ledger"],
    icon: ReceiptText,
    keywords: ["transactions", "recent", "activity", "ledger"],
    defaultSize: "md",
    allowedSizes: ["md", "lg", "xl", "full"],
    roles: "all",
    sourceRoute: "/transactions",
    dataKey: dashboardDataOptions().queryKey,
    component: RecentTransactionsWidget,
  },
  {
    id: "insight.quick-financial",
    title: "Quick Financial Insights",
    description: "Margins, expense ratio, DSO, DPO and the cash conversion cycle.",
    category: "insight",
    tags: ["analytics", "finance"],
    icon: Sparkles,
    keywords: ["insights", "margin", "dso", "dpo", "ratio", "cash conversion"],
    defaultSize: "full",
    allowedSizes: ["lg", "xl", "full"],
    roles: "all",
    dataKey: dashboardDataOptions().queryKey,
    component: QuickInsightsWidget,
  },
];
