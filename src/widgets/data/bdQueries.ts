import { queryOptions } from "@tanstack/react-query";

export interface CommercialDealItem {
  id: string;
  name: string;
  stage: string;
  value: string;
  numericValue: number;
  partner: string;
  probability: string;
  status: string;
  targetQuarter: string;
}

export interface StrategicAllianceItem {
  id: string;
  name: string;
  type: string;
  partner: string;
  scope: string;
  status: string;
  value: string;
}

export interface DistributionAgreementItem {
  id: string;
  distributor: string;
  territory: string;
  tier: string;
  annualQuota: string;
  fulfillmentRate: string;
  status: string;
}

export interface RfpProposalItem {
  id: string;
  title: string;
  issuer: string;
  value: string;
  submissionDeadline: string;
  winProbability: string;
  status: string;
}

export interface ExpansionTerritoryItem {
  region: string;
  targetLaunch: string;
  distributorCount: number;
  regulatoryScore: number;
  status: string;
  estimatedTAM: string;
}

export interface BdOverviewData {
  kpis: {
    pipelineValue: string;
    activeDeals: number;
    closedYtd: string;
    winRate: string;
    partnerEcosystem: number;
    highPriorityDeals: number;
    avgDealSize: string;
    expansionMarkets: number;
    openRfps: number;
    dealVelocity: string;
  };
  pipelineTrend: Array<{
    month: string;
    pipeline: number;
    closed: number;
    target: number;
    winRate: number;
  }>;
  funnel: Array<{
    label: string;
    count: number;
    val: string;
    percentage: number;
  }>;
  partnerDistribution: Array<{
    channel: string;
    count: number;
    sharePct: number;
    color: string;
  }>;
  revenueGrowthCurve: Array<{
    month: string;
    enterprise: number;
    channelSales: number;
    licensing: number;
    target: number;
  }>;
  deals: CommercialDealItem[];
  strategicAlliances: StrategicAllianceItem[];
  distributionAgreements: DistributionAgreementItem[];
  rfpProposals: RfpProposalItem[];
  expansionMarketsList: ExpansionTerritoryItem[];
  alerts: Array<{
    type: "warning" | "info" | "success";
    title: string;
    desc: string;
  }>;
  forecast: Array<{
    period: string;
    amount: number;
    flow: "positive" | "negative";
  }>;
  aiIntelligence: {
    dealVelocityScore: number;
    pipelineHealthScore: number;
    winPredictabilityScore: number;
    ecosystemRiskScore: number;
    expansionReadinessScore: number;
    recommendations: string[];
  };
}

const MOCK_BD_DATA: BdOverviewData = {
  kpis: {
    pipelineValue: "",
    activeDeals: 0,
    closedYtd: "",
    winRate: "",
    partnerEcosystem: 0,
    highPriorityDeals: 0,
    avgDealSize: "",
    expansionMarkets: 0,
    openRfps: 0,
    dealVelocity: "",
  },
  pipelineTrend: [],
  funnel: [],
  partnerDistribution: [],
  revenueGrowthCurve: [],
  deals: [],
  strategicAlliances: [],
  distributionAgreements: [],
  rfpProposals: [],
  expansionMarketsList: [],
  alerts: [],
  forecast: [],
  aiIntelligence: {
    dealVelocityScore: 0,
    pipelineHealthScore: 0,
    winPredictabilityScore: 0,
    ecosystemRiskScore: 0,
    expansionReadinessScore: 0,
    recommendations: [],
  },
};

export function bdOverviewOptions() {
  return queryOptions({
    queryKey: ["business-development", "overview"] as const,
    queryFn: async (): Promise<BdOverviewData> => {
      return MOCK_BD_DATA;
    },
    staleTime: 1000 * 60 * 5,
  });
}
