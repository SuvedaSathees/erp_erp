import { queryOptions } from "@tanstack/react-query";

export interface MarketingOverviewData {
  kpis: {
    activeCampaigns: number;
    campaignReach: string;
    reachGrowth: string;
    websiteVisits: string;
    visitsGrowth: string;
    leadsGenerated: number;
    leadsGrowth: string;
    mql: number;
    mqlGrowth: string;
    sql: number;
    sqlGrowth: string;
    opportunities: number;
    opportunitiesGrowth: string;
    campaignRevenue: string;
    revenueGrowth: string;
    marketingRoi: string;
    roiGrowth: string;
    costPerLead: string;
    costPerMql: string;
    costPerSql: string;
    cac: string;
    roas: string;
    approvedBudget: string;
    actualSpend: string;
    budgetUtilization: string;
    availableBudget: string;
    campaignProgressDays: string;
    campaignProgressPercent: number;
  };
  funnel: Array<{
    stage: string;
    count: number;
    percentage: string;
    color: string;
  }>;
  channels: Array<{
    channel: string;
    iconKey: "linkedin" | "google" | "email" | "event" | "partner";
    impressions: number;
    clicks: number;
    leads: number;
    cost: number;
    cpl: number;
    status: "Active" | "Paused" | "Completed";
  }>;
  leadsBySource: Array<{
    name: string;
    value: number;
    percentage: string;
    color: string;
  }>;
  locations: Array<{
    location: string;
    percentage: number;
    color: string;
  }>;
  submodules: Array<{
    id: string;
    name: string;
    route: string;
    badge: string;
    badgeColor: string;
    description: string;
    metric: string;
  }>;
  recentActivities: Array<{
    id: string;
    date: string;
    activity: string;
    user: string;
    status: "Completed" | "In Progress" | "Pending";
  }>;
  aiInsights: Array<{
    id: string;
    title: string;
    detail: string;
    type: "positive" | "info" | "warning" | "action";
  }>;
  activeCampaigns: Array<{
    id: string;
    code: string;
    name: string;
    type: string;
    manager: string;
    dates: string;
    budget: string;
    spend: string;
    leads: number;
    revenue: string;
    roi: string;
    status: "Active" | "Scheduled" | "Review";
  }>;
}

export const mockMarketingOverviewData: MarketingOverviewData = {
  kpis: {
    activeCampaigns: 0,
    campaignReach: "",
    reachGrowth: "",
    websiteVisits: "",
    visitsGrowth: "",
    leadsGenerated: 0,
    leadsGrowth: "",
    mql: 0,
    mqlGrowth: "",
    sql: 0,
    sqlGrowth: "",
    opportunities: 0,
    opportunitiesGrowth: "",
    campaignRevenue: "",
    revenueGrowth: "",
    marketingRoi: "",
    roiGrowth: "",
    costPerLead: "",
    costPerMql: "",
    costPerSql: "",
    cac: "",
    roas: "",
    approvedBudget: "",
    actualSpend: "",
    budgetUtilization: "",
    availableBudget: "",
    campaignProgressDays: "",
    campaignProgressPercent: 0,
  },
  funnel: [],
  channels: [],
  leadsBySource: [],
  locations: [],
  submodules: [],
  recentActivities: [],
  aiInsights: [],
  activeCampaigns: [],
};

export const marketingOverviewOptions = queryOptions({
  queryKey: ["marketing-overview"],
  queryFn: async (): Promise<MarketingOverviewData> => {
    return mockMarketingOverviewData;
  },
  staleTime: 60_000,
});
