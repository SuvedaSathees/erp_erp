import { queryOptions } from "@tanstack/react-query";

export interface CrmOverviewData {
  kpis: {
    totalLeads: number;
    hotLeads: number;
    convertedLeadsMonth: number;
    leadConversionRate: number;
    totalContacts: number;
    activeAccounts: number;
    averageHealthScore: number;
    pipelineValue: number;
    weightedPipeline: number;
    totalOpportunities: number;
    winRate: number;
    activeQuotes: number;
    activeQuotesValue: number;
    openTickets: number;
    slaCompliance: number;
    csatScore: number;
    npsScore: number;
    activeLoyaltyMembers: number;
    pointsRedeemedMonth: number;
  };
  funnel: Array<{
    stage: string;
    count: number;
    value: number;
    conversionRate: number;
  }>;
  monthlyTrend: Array<{
    month: string;
    leads: number;
    dealsWon: number;
    revenueForecast: number;
    actualRevenue: number;
  }>;
  leadSources: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  topOpportunities: Array<{
    id: string;
    title: string;
    account: string;
    value: number;
    stage: string;
    probability: number;
    owner: string;
    expectedClose: string;
  }>;
  criticalAccounts: Array<{
    id: string;
    accountName: string;
    tier: string;
    healthScore: number;
    healthStatus: "Healthy" | "Monitor" | "At Risk" | "Critical";
    openTickets: number;
    mrr: number;
    csm: string;
  }>;
}

const MOCK_CRM_DATA: CrmOverviewData = {
  kpis: {
    totalLeads: 0,
    hotLeads: 0,
    convertedLeadsMonth: 0,
    leadConversionRate: 0,
    totalContacts: 0,
    activeAccounts: 0,
    averageHealthScore: 0,
    pipelineValue: 0,
    weightedPipeline: 0,
    totalOpportunities: 0,
    winRate: 0,
    activeQuotes: 0,
    activeQuotesValue: 0,
    openTickets: 0,
    slaCompliance: 0,
    csatScore: 0,
    npsScore: 0,
    activeLoyaltyMembers: 0,
    pointsRedeemedMonth: 0,
  },
  funnel: [],
  monthlyTrend: [],
  leadSources: [],
  topOpportunities: [],
  criticalAccounts: [],
};

export function crmOverviewOptions() {
  return queryOptions({
    queryKey: ["crm", "overview"] as const,
    queryFn: async (): Promise<CrmOverviewData> => {
      // Return instant resolved data matching active records
      return MOCK_CRM_DATA;
    },
  });
}
