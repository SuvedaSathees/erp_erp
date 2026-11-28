import { queryOptions } from "@tanstack/react-query";

export type SustainabilityOverviewData = {
  kpis: {
    ghgEmissions: { value: string; delta: string; isPositive: boolean; subtext: string };
    esgScorecard: { value: string; delta: string; isPositive: boolean; subtext: string };
    energyConsumption: { value: string; delta: string; isPositive: boolean; subtext: string };
    waterConsumption: { value: string; delta: string; isPositive: boolean; subtext: string };
    wasteGenerated: { value: string; caption: string; subtext: string };
    recyclingRecovery: { value: string; caption: string; subtext: string };
    carbonIntensity: { value: string; caption: string; subtext: string };
    environmentalCompliance: { value: string; caption: string; subtext: string };
    openEsgInitiatives: { value: string; caption: string; subtext: string };
    statutoryReporting: { value: string; caption: string; subtext: string };
  };
  trendData: Array<{
    month: string;
    scope12: number;
    gridEnergy: number;
    renewablePct: number;
  }>;
  healthSummary: Array<{
    label: string;
    value: string;
    target: string;
    status: "Good" | "On Track" | "Needs Attention";
  }>;
  facilityEmissions: Array<{
    facility: string;
    ghg: string;
    energy: string;
    renewable: string;
    water: string;
    compliance: string;
  }>;
  permitsStatus: Array<{
    id: string;
    permitName: string;
    agency: string;
    facility: string;
    expiryDate: string;
    status: "Valid" | "Renewal In Progress" | "Audit Due";
  }>;
  aiAdvisor: {
    status: "ACTIVE";
    subtitle: "Real-time GHG abatement & tariff optimization";
    insights: Array<{
      id: string;
      title: string;
      detail: string;
      savingEstimate: string;
      priority: "high" | "medium" | "low";
    }>;
  };
  initiativesLedger: Array<{
    id: string;
    code: string;
    title: string;
    pillar: "Environmental" | "Social" | "Governance";
    owner: string;
    targetCompletion: string;
    progress: number;
    status: "In Progress" | "Under Audit" | "Completed";
  }>;
};

export const SUSTAINABILITY_OVERVIEW_DATA: SustainabilityOverviewData = {
  kpis: {
    ghgEmissions: {
      value: "",
      delta: "",
      isPositive: false,
      subtext: "",
    },
    esgScorecard: {
      value: "",
      delta: "",
      isPositive: false,
      subtext: "",
    },
    energyConsumption: {
      value: "",
      delta: "",
      isPositive: false,
      subtext: "",
    },
    waterConsumption: {
      value: "",
      delta: "",
      isPositive: false,
      subtext: "",
    },
    wasteGenerated: {
      value: "",
      caption: "",
      subtext: "",
    },
    recyclingRecovery: {
      value: "",
      caption: "",
      subtext: "",
    },
    carbonIntensity: {
      value: "",
      caption: "",
      subtext: "",
    },
    environmentalCompliance: {
      value: "",
      caption: "",
      subtext: "",
    },
    openEsgInitiatives: {
      value: "",
      caption: "",
      subtext: "",
    },
    statutoryReporting: {
      value: "",
      caption: "",
      subtext: "",
    },
  },
  trendData: [],
  healthSummary: [],
  facilityEmissions: [],
  permitsStatus: [],
  aiAdvisor: {
    status: "",
    subtitle: "",
    insights: [],
  },
  initiativesLedger: [],
};

export const sustainabilityOverviewOptions = queryOptions({
  queryKey: ["widgets", "sustainability-overview"],
  queryFn: async (): Promise<SustainabilityOverviewData> => {
    return SUSTAINABILITY_OVERVIEW_DATA;
  },
  staleTime: 60_000,
});
