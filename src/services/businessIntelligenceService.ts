// Magnertia ERP - Business Intelligence Service
// Enterprise Executive Analytics, KPI Monitoring Engine, and Controlled Reports Suite

export interface BiExecutiveKpi {
  id: string;
  name: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
  category: "financial" | "commercial" | "operational" | "security" | "risk";
  sparkline?: number[];
}

export interface BiRevenueByProduct {
  name: string;
  percentage: number;
  revenue: string;
  color: string;
}

export interface BiSalesPipelineStage {
  stage: string;
  value: number;
  count: number;
  color: string;
}

export interface BiTopManagementAction {
  id: string;
  action: string;
  owner: string;
  dueDate: string;
  status: "In Progress" | "Overdue" | "On Track" | "Completed";
  priority: "High" | "Medium" | "Critical";
}

export interface BiUpcomingMeeting {
  id: string;
  date: string;
  time: string;
  title: string;
  location: string;
  type: "Executive" | "Project" | "Security" | "Management";
}

export interface BiKpiMonitoringRecord {
  id: string;
  name: string;
  category: "Financial" | "Commercial" | "Operational" | "Quality" | "People" | "Compliance" | "Sustainability" | "Innovation";
  actual: number;
  target: number;
  achievement: number;
  unit: string;
  trend: "up" | "down" | "flat";
  status: "On Target" | "Warning" | "Critical" | "Under Review";
  baseline: number;
  stretchTarget: number;
  warningThreshold: number;
  criticalThreshold: number;
  owner: string;
  frequency: "Monthly" | "Weekly" | "Quarterly" | "Daily";
  dataSource: string;
  calculationMethod: string;
  description: string;
}

export interface BiReportItem {
  id: string;
  code: string;
  name: string;
  category: string;
  frequency: "Monthly" | "Weekly" | "Daily" | "Quarterly";
  lastGenerated: string;
  status: "Active" | "Scheduled" | "Draft";
  owner: string;
  format: "PDF" | "XLSX" | "CSV";
  summary: string;
}

// ==========================================
// MOCK DATA STORE
// ==========================================

export const BI_EXECUTIVE_KPIS: BiExecutiveKpi[] = [
  {
    id: "kpi-rev",
    name: "Total Revenue",
    value: "₹12.8 Cr",
    change: "↑ 18.4%",
    isPositive: true,
    subtext: "vs. last month",
    category: "financial",
    sparkline: [8.5, 9.2, 10.1, 10.8, 11.5, 12.8],
  },
  {
    id: "kpi-cash",
    name: "Cash Balance",
    value: "₹4.2 Cr",
    change: "↑ 22.1%",
    isPositive: true,
    subtext: "vs. last month",
    category: "financial",
    sparkline: [3.1, 3.4, 3.6, 3.8, 4.0, 4.2],
  },
  {
    id: "kpi-margin",
    name: "Gross Margin",
    value: "32.6%",
    change: "↑ 3.2%",
    isPositive: true,
    subtext: "vs. last quarter",
    category: "financial",
    sparkline: [29, 30.2, 31, 31.8, 32.2, 32.6],
  },
  {
    id: "kpi-pipe",
    name: "Sales Pipeline",
    value: "₹18.6 Cr",
    change: "↑ 14.7%",
    isPositive: true,
    subtext: "vs. last month",
    category: "commercial",
    sparkline: [14.2, 15.0, 16.1, 17.0, 17.8, 18.6],
  },
  {
    id: "kpi-cust",
    name: "Active Customers",
    value: "146",
    change: "↑ 8.2%",
    isPositive: true,
    subtext: "vs. last quarter",
    category: "commercial",
    sparkline: [120, 126, 131, 137, 142, 146],
  },
  {
    id: "kpi-oee",
    name: "Production OEE",
    value: "82.7%",
    change: "↑ 5.6%",
    isPositive: true,
    subtext: "vs. last month",
    category: "operational",
    sparkline: [76, 78, 79.5, 80.2, 81.5, 82.7],
  },
  {
    id: "kpi-sec",
    name: "Open Security Incidents",
    value: "4",
    change: "↓ 33%",
    isPositive: true,
    subtext: "vs. last month",
    category: "security",
    sparkline: [9, 8, 7, 6, 5, 4],
  },
  {
    id: "kpi-risk",
    name: "Open Critical Risks",
    value: "7",
    change: "↓ 40%",
    isPositive: true,
    subtext: "vs. last month",
    category: "risk",
    sparkline: [14, 12, 11, 10, 8, 7],
  },
];

export const BI_REVENUE_BY_PRODUCT: BiRevenueByProduct[] = [
  { name: "Autonomous W-EVSE", percentage: 38, revenue: "₹4.86 Cr", color: "#3B82F6" },
  { name: "DC Fast Chargers", percentage: 22, revenue: "₹2.81 Cr", color: "#EC4899" },
  { name: "AC Wall Chargers", percentage: 15, revenue: "₹1.92 Cr", color: "#10B981" },
  { name: "CaaS Services", percentage: 12, revenue: "₹1.53 Cr", color: "#F59E0B" },
  { name: "AMC Maintenance", percentage: 8, revenue: "₹1.02 Cr", color: "#0EA5E9" },
  { name: "Royalty & Software", percentage: 4, revenue: "₹0.51 Cr", color: "#6366F1" },
  { name: "Advertising", percentage: 1, revenue: "₹0.15 Cr", color: "#14B8A6" },
];

export const BI_SALES_PIPELINE: BiSalesPipelineStage[] = [
  { stage: "Leads", value: 420, count: 420, color: "#3B82F6" },
  { stage: "Qualified", value: 310, count: 310, color: "#06B6D4" },
  { stage: "Proposal", value: 180, count: 180, color: "#10B981" },
  { stage: "Negotiation", value: 92, count: 92, color: "#F59E0B" },
  { stage: "Won", value: 64, count: 64, color: "#EF4444" },
];

export const BI_TOP_MANAGEMENT_ACTIONS: BiTopManagementAction[] = [
  {
    id: "ACT-01",
    action: "Close critical security audit findings",
    owner: "Security Head",
    dueDate: "30 Sep 2026",
    status: "In Progress",
    priority: "Critical",
  },
  {
    id: "ACT-02",
    action: "Resolve material shortage for power modules",
    owner: "SCM Head",
    dueDate: "28 Sep 2026",
    status: "Overdue",
    priority: "High",
  },
  {
    id: "ACT-03",
    action: "Complete product certification for CE mark",
    owner: "Product Head",
    dueDate: "15 Oct 2026",
    status: "On Track",
    priority: "High",
  },
  {
    id: "ACT-04",
    action: "Reduce production downtime on Assembly Line 2",
    owner: "Plant Head",
    dueDate: "10 Oct 2026",
    status: "In Progress",
    priority: "Medium",
  },
  {
    id: "ACT-05",
    action: "Finalize investor deck for Series-B expansion",
    owner: "CEO / Founder",
    dueDate: "05 Oct 2026",
    status: "On Track",
    priority: "High",
  },
];

export const BI_UPCOMING_MEETINGS: BiUpcomingMeeting[] = [
  {
    id: "MTG-01",
    date: "28 SEP",
    time: "10:00 AM - 12:00 PM",
    title: "Management Review",
    location: "Board Room",
    type: "Executive",
  },
  {
    id: "MTG-02",
    date: "30 SEP",
    time: "02:00 PM - 03:30 PM",
    title: "Project Portfolio Review",
    location: "Online (Teams)",
    type: "Project",
  },
  {
    id: "MTG-03",
    date: "03 OCT",
    time: "11:00 AM - 12:30 PM",
    title: "Security & Risk Review",
    location: "HQ - Namakkal",
    type: "Security",
  },
  {
    id: "MTG-04",
    date: "05 OCT",
    time: "10:00 AM - 01:00 PM",
    title: "Monthly Business Review",
    location: "Board Room",
    type: "Management",
  },
];

// ==========================================
// KPI MONITORING RECORDS
// ==========================================

export const BI_KPI_MONITORING_RECORDS: BiKpiMonitoringRecord[] = [
  {
    id: "KPI-FIN-001",
    name: "Revenue (₹ Cr)",
    category: "Financial",
    actual: 0,
    target: 12.0,
    achievement: 0,
    unit: "₹ Crore",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Total monthly recognized revenue across all business units.",
  },
  {
    id: "KPI-FIN-002",
    name: "Gross Margin (%)",
    category: "Financial",
    actual: 0,
    target: 30.0,
    achievement: 0,
    unit: "%",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Overall gross profit percentage across hardware and software products.",
  },
  {
    id: "KPI-COM-001",
    name: "Customer Acquisition",
    category: "Commercial",
    actual: 0,
    target: 120,
    achievement: 0,
    unit: "Accounts",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Net active enterprise accounts onboarded in the period.",
  },
  {
    id: "KPI-OPS-001",
    name: "Production OEE (%)",
    category: "Operational",
    actual: 0,
    target: 80.0,
    achievement: 0,
    unit: "%",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Overall Equipment Effectiveness across robotic assembly cells.",
  },
  {
    id: "KPI-OPS-002",
    name: "On-Time Delivery (%)",
    category: "Operational",
    actual: 0,
    target: 90.0,
    achievement: 0,
    unit: "%",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Percentage of EVSE orders delivered within customer SLA timeline.",
  },
  {
    id: "KPI-FIN-003",
    name: "Cash Balance (₹ Cr)",
    category: "Financial",
    actual: 0,
    target: 6.0,
    achievement: 0,
    unit: "₹ Crore",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Unencumbered cash runway available for operations.",
  },
  {
    id: "KPI-SCM-001",
    name: "Material Shortage (Days)",
    category: "Operational",
    actual: 0,
    target: 3,
    achievement: 0,
    unit: "Days",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Semiconductor and power electronics delivery backlog.",
  },
  {
    id: "KPI-SEC-001",
    name: "Security Incidents",
    category: "Quality",
    actual: 0,
    target: 1,
    achievement: 0,
    unit: "Incidents",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Verified cyber and physical intrusion attempts.",
  },
  {
    id: "KPI-PRJ-001",
    name: "Projects Delayed",
    category: "Operational",
    actual: 0,
    target: 2,
    achievement: 0,
    unit: "Projects",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Active development projects exceeding approved milestone deadlines.",
  },
  {
    id: "KPI-QMS-001",
    name: "Quality NCR (Nos)",
    category: "Quality",
    actual: 0,
    target: 8,
    achievement: 0,
    unit: "NCRs",
    trend: "flat",
    status: "",
    baseline: 0,
    stretchTarget: 0,
    warningThreshold: 0,
    criticalThreshold: 0,
    owner: "",
    frequency: "",
    dataSource: "",
    calculationMethod: "",
    description: "Open internal and supplier non-conformance records requiring CAPA.",
  },
];

export const BI_KPI_RECORDS = BI_KPI_MONITORING_RECORDS;

// ==========================================
// CONTROLLED REPORTS MOCK
// ==========================================

export const BI_CONTROLLED_REPORTS: BiReportItem[] = [
  {
    id: "REP-EXEC-01",
    code: "MBR-2026-09",
    name: "Monthly Business Review",
    category: "Executive",
    frequency: "Monthly",
    lastGenerated: "30 Sep 2026 08:00 AM",
    status: "Active",
    owner: "CEO Office",
    format: "PDF",
    summary: "Consolidated enterprise-wide performance, revenue by product, sales funnel, and risk matrix.",
  },
  {
    id: "REP-EXEC-02",
    code: "EDB-2026-09",
    name: "Executive Daily Brief",
    category: "Executive",
    frequency: "Daily",
    lastGenerated: "30 Sep 2026 06:00 AM",
    status: "Active",
    owner: "Operations Head",
    format: "PDF",
    summary: "Morning operational briefing with production units, yesterday's sales, and open exceptions.",
  },
  {
    id: "REP-FIN-01",
    code: "P&L-2026-Q3",
    name: "Quarterly Financial Dossier",
    category: "Financial",
    frequency: "Quarterly",
    lastGenerated: "25 Sep 2026",
    status: "Active",
    owner: "CFO",
    format: "XLSX",
    summary: "Balance sheet, EBITDA reconciliation, gross margin trends, and runway analysis.",
  },
  {
    id: "REP-SALES-01",
    code: "SALES-PIPE-09",
    name: "Commercial Pipeline & Win/Loss Report",
    category: "Sales",
    frequency: "Weekly",
    lastGenerated: "29 Sep 2026",
    status: "Active",
    owner: "VP Sales",
    format: "XLSX",
    summary: "Lead conversion ratios, territory performance, deal sizes, and weighted pipeline forecast.",
  },
  {
    id: "REP-OPS-01",
    code: "OEE-PLANT-09",
    name: "Manufacturing OEE & Quality Audit",
    category: "Manufacturing",
    frequency: "Weekly",
    lastGenerated: "28 Sep 2026",
    status: "Active",
    owner: "Plant Head",
    format: "PDF",
    summary: "Stage-gate inspection yield, scrap rates, machine downtime, and first-pass yield metrics.",
  },
  {
    id: "REP-SCM-01",
    code: "SCM-OTIF-09",
    name: "Supply Chain OTIF & Vendor Evaluation",
    category: "Supply Chain",
    frequency: "Monthly",
    lastGenerated: "27 Sep 2026",
    status: "Active",
    owner: "SCM Head",
    format: "CSV",
    summary: "Supplier delivery punctuality, buffer stock safety levels, and critical parts shortages.",
  },
];
