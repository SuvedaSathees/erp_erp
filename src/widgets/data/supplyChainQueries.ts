/* eslint-disable @typescript-eslint/no-explicit-any */
import { queryOptions } from "@tanstack/react-query";

export interface SupplyChainOverviewData {
  kpis: {
    totalForecastDemand: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
    forecastAccuracy: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
    totalForecastValue: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
    demandSignalsCount: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
    pendingAdjustments: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
    openSalesOrders: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
    projectedStockouts: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
    serviceLevel: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
    inventoryImpact: { value: string; num: number; change: string; isPositive: boolean; subtext: string };
  };
  monthlyDemandTrend: Array<{
    month: string;
    actualDemand: number;
    finalForecast: number;
    baseForecast: number;
  }>;
  accuracyDistribution: Array<{
    name: string;
    value: number;
    count: number;
    color: string;
    rating: string;
  }>;
  topDemandDrivers: Array<{
    name: string;
    impact: "High" | "Medium" | "Low";
    source: string;
    weight: number;
  }>;
  recentAdjustments: Array<{
    id: string;
    product: string;
    period: string;
    originalForecast: number;
    adjustment: number;
    revisedForecast: number;
    reason: string;
    status: "Pending" | "Approved" | "Rejected";
  }>;
  upcomingActions: Array<{
    id: string;
    title: string;
    subtitle: string;
    badgeCount?: number;
    dueDate: string;
    priority: "high" | "medium" | "low";
  }>;
  sopConsensusPipeline: Array<{
    stage: string;
    department: string;
    status: "Completed" | "In Review" | "Pending" | "Approved";
    variance: string;
    reviewer: string;
  }>;
}

export const mockSupplyChainOverviewData: SupplyChainOverviewData = {
  kpis: {
    totalForecastDemand: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
    forecastAccuracy: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
    totalForecastValue: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
    demandSignalsCount: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
    pendingAdjustments: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
    openSalesOrders: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
    projectedStockouts: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
    serviceLevel: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
    inventoryImpact: {
      value: "",
      num: 0,
      change: "",
      isPositive: false,
      subtext: "",
    },
  },
  monthlyDemandTrend: [],
  accuracyDistribution: [],
  topDemandDrivers: [],
  recentAdjustments: [],
  upcomingActions: [],
  sopConsensusPipeline: [],
};

export const supplyChainOverviewOptions = queryOptions({
  queryKey: ["supply-chain", "overview"],
  queryFn: async (): Promise<SupplyChainOverviewData> => {
    return Promise.resolve(mockSupplyChainOverviewData);
  },
  staleTime: 60_000,
});
