// Query & Data Definitions for Business Intelligence Widgets
// Magnertia ERP - Business Intelligence Management

export type BiOverviewData = {
  kpis: {
    totalRevenue: { value: string; delta: string; neutral: string };
    cashBalance: { value: string; delta: string; neutral: string };
    grossMargin: { value: string; delta: string; neutral: string };
    salesPipeline: { value: string; delta: string; neutral: string };
    activeCustomers: { value: string; delta: string; neutral: string };
    productionOee: { value: string; delta: string; neutral: string };
    openIncidents: { value: string; delta: string; neutral: string };
    criticalRisks: { value: string; delta: string; neutral: string };
    // Reports KPIs
    totalReports: { value: string; delta: string; neutral: string };
    activeReports: { value: string; delta: string; neutral: string };
    scheduledReports: { value: string; delta: string; neutral: string };
    generatedToday: { value: string; delta: string; neutral: string };
    reportExceptions: { value: string; delta: string; neutral: string };
    pendingApprovals: { value: string; delta: string; neutral: string };
    dataQualityIssues: { value: string; delta: string; neutral: string };
    sharedReports: { value: string; delta: string; neutral: string };
    kpiAchievement: { value: string; delta: string; neutral: string };
  };
  revenueAndProfitTrend: Array<{
    month: string;
    revenue: number;
    grossProfit: number;
    ebitda: number;
  }>;
  revenueByProduct: Array<{
    name: string;
    share: number;
    amount: string;
    color: string;
  }>;
  salesPipeline: Array<{
    stage: string;
    valueCr: number;
    count: number;
    color: string;
  }>;
  manufacturingMetrics: {
    output: { value: string; delta: string };
    capacity: { value: string; delta: string };
    onTimeDelivery: { value: string; delta: string };
    rejectionRate: { value: string; delta: string };
  };
  supplyChainMetrics: {
    purchaseOrders: { value: string; delta: string };
    inventoryValue: { value: string; delta: string };
    supplierOtif: { value: string; delta: string };
    materialShortage: { value: string; delta: string };
  };
  projectPortfolio: {
    active: number;
    onTrack: number;
    atRisk: number;
    delayed: number;
    completed: number;
  };
  securityCompliance: {
    incidents: { value: string; delta: string };
    cctvOnline: { value: string; percentage: string };
    accessViolations: { value: string; delta: string };
    auditCompliance: { value: string; delta: string };
  };
  riskHeatmap: Array<{
    impact: "High" | "Medium" | "Low";
    low: number;
    medium: number;
    high: number;
    critical: number;
  }>;
  managementActions: Array<{
    id: number;
    action: string;
    owner: string;
    dueDate: string;
    status: "In Progress" | "Overdue" | "Not Started" | "On Track";
  }>;
  upcomingMeetings: Array<{
    id: string;
    date: string;
    month: string;
    title: string;
    time: string;
    location: string;
    type: "Executive" | "Project" | "Security" | "Management";
  }>;
  aiInsights: Array<{
    id: string;
    type: "positive" | "warning" | "danger" | "info";
    text: string;
  }>;
  enterpriseHealth: {
    score: number;
    status: string;
    breakdown: Array<{ name: string; score: number }>;
  };
};

export const BI_OVERVIEW_DATA: BiOverviewData = {
  kpis: {
    totalRevenue: {
      value: "",
      delta: "",
      neutral: "",
    },
    cashBalance: {
      value: "",
      delta: "",
      neutral: "",
    },
    grossMargin: {
      value: "",
      delta: "",
      neutral: "",
    },
    salesPipeline: {
      value: "",
      delta: "",
      neutral: "",
    },
    activeCustomers: {
      value: "",
      delta: "",
      neutral: "",
    },
    productionOee: {
      value: "",
      delta: "",
      neutral: "",
    },
    openIncidents: {
      value: "",
      delta: "",
      neutral: "",
    },
    criticalRisks: {
      value: "",
      delta: "",
      neutral: "",
    },
    totalReports: {
      value: "",
      delta: "",
      neutral: "",
    },
    activeReports: {
      value: "",
      delta: "",
      neutral: "",
    },
    scheduledReports: {
      value: "",
      delta: "",
      neutral: "",
    },
    generatedToday: {
      value: "",
      delta: "",
      neutral: "",
    },
    reportExceptions: {
      value: "",
      delta: "",
      neutral: "",
    },
    pendingApprovals: {
      value: "",
      delta: "",
      neutral: "",
    },
    dataQualityIssues: {
      value: "",
      delta: "",
      neutral: "",
    },
    sharedReports: {
      value: "",
      delta: "",
      neutral: "",
    },
    kpiAchievement: {
      value: "",
      delta: "",
      neutral: "",
    },
  },
  revenueAndProfitTrend: [],
  revenueByProduct: [],
  salesPipeline: [],
  manufacturingMetrics: {
    output: {
      value: "",
      delta: "",
    },
    capacity: {
      value: "",
      delta: "",
    },
    onTimeDelivery: {
      value: "",
      delta: "",
    },
    rejectionRate: {
      value: "",
      delta: "",
    },
  },
  supplyChainMetrics: {
    purchaseOrders: {
      value: "",
      delta: "",
    },
    inventoryValue: {
      value: "",
      delta: "",
    },
    supplierOtif: {
      value: "",
      delta: "",
    },
    materialShortage: {
      value: "",
      delta: "",
    },
  },
  projectPortfolio: {
    active: 0,
    onTrack: 0,
    atRisk: 0,
    delayed: 0,
    completed: 0,
  },
  securityCompliance: {
    incidents: {
      value: "",
      delta: "",
    },
    cctvOnline: {
      value: "",
      percentage: "",
    },
    accessViolations: {
      value: "",
      delta: "",
    },
    auditCompliance: {
      value: "",
      delta: "",
    },
  },
  riskHeatmap: [],
  managementActions: [],
  upcomingMeetings: [],
  aiInsights: [],
  enterpriseHealth: {
    score: 0,
    status: "",
    breakdown: [],
  },
};
