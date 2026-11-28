import { queryOptions } from "@tanstack/react-query";

export interface SalesOverviewData {
  kpis: {
    totalRevenue: string;
    targetRevenue: string;
    revenueGrowth: string;
    pipelineValue: string;
    pipelineCoverage: string;
    confirmedOrders: number;
    billedOrderValue: string;
    grossMargin: string;
    marginTarget: string;
    forecastAccuracy: string;
    newCustomers: number;
    newCustomerGrowth: string;
    channelPartners: number;
    territoriesGoverned: number;
    avgDealSize: string;
    winRate: string;
  };
  revenueTrend: Array<{
    month: string;
    actual: number;
    target: number;
    forecast: number;
  }>;
  pipelineFunnel: Array<{
    stage: string;
    count: number;
    value: string;
    conversion: string;
  }>;
  productDistribution: Array<{
    name: string;
    value: number;
    share: string;
    color: string;
  }>;
  territoryPerformance: Array<{
    territory: string;
    region: string;
    revenue: string;
    target: string;
    ach: string;
    growth: string;
  }>;
  channelPerformance: Array<{
    channel: string;
    orders: number;
    revenue: string;
    share: string;
    margin: string;
  }>;
  submodules: Array<{
    id: string;
    name: string;
    route: string;
    badge: string;
    badgeColor: string;
    metric: string;
    metricLabel: string;
    status: string;
  }>;
  recentOrders: Array<{
    soNumber: string;
    customer: string;
    date: string;
    amount: string;
    items: string;
    status: string;
    route: string;
  }>;
  scorecard: {
    overallScore: number;
    grade: string;
    quotaAchieved: string;
    pipelineCoverage: string;
    marginIndex: string;
    velocity: string;
    retention: string;
  };
  aiInsights: Array<{
    id: string;
    title: string;
    detail: string;
    impact: string;
    type: "positive" | "warning" | "opportunity";
    route: string;
  }>;
}

export const mockSalesOverviewData: SalesOverviewData = {
  kpis: {
    totalRevenue: "",
    targetRevenue: "",
    revenueGrowth: "",
    pipelineValue: "",
    pipelineCoverage: "",
    confirmedOrders: 0,
    billedOrderValue: "",
    grossMargin: "",
    marginTarget: "",
    forecastAccuracy: "",
    newCustomers: 0,
    newCustomerGrowth: "",
    channelPartners: 0,
    territoriesGoverned: 0,
    avgDealSize: "",
    winRate: "",
  },
  revenueTrend: [],
  pipelineFunnel: [],
  productDistribution: [],
  territoryPerformance: [],
  channelPerformance: [],
  submodules: [],
  recentOrders: [],
  scorecard: {
    overallScore: 0,
    grade: "",
    quotaAchieved: "",
    pipelineCoverage: "",
    marginIndex: "",
    velocity: "",
    retention: "",
  },
  aiInsights: [],
};

export const salesOverviewOptions = queryOptions({
  queryKey: ["sales-overview"],
  queryFn: async (): Promise<SalesOverviewData> => {
    return mockSalesOverviewData;
  },
  staleTime: 60_000,
});
