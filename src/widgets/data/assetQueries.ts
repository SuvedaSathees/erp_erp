import { queryOptions } from "@tanstack/react-query";

export interface AssetOverviewData {
  kpis: {
    totalAssets: number;
    grossValue: string;
    activeAssets: number;
    operationalRate: string;
    netBookValue: string;
    carryingValueRate: string;
    monthlyDepreciation: string;
    ytdDepreciation: string;
    equipmentCount: number;
    equipmentOee: string;
    toolsCount: number;
    toolsInCribRate: string;
    gaugesCount: number;
    calibrationCompliance: string;
    openMaintenanceWos: number;
    mtbfHours: number;
    pmPlansCount: number;
    pmComplianceRate: string;
    aiModelsCount: number;
    trackedAssetsCount: number;
  };
  portfolioTrend: Array<{
    month: string;
    grossValue: number;
    netBookValue: number;
    accumDep: number;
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
    health: string;
  }>;
  depreciationSchedule: Array<{
    month: string;
    straightLine: number;
    wdv: number;
    total: number;
  }>;
  alerts: Array<{
    id: string;
    title: string;
    subtitle: string;
    severity: "critical" | "warning" | "info" | "success";
    route: string;
    time: string;
  }>;
  aiInsights: Array<{
    id: string;
    title: string;
    detail: string;
    impact: string;
    type: "positive" | "warning" | "opportunity";
    route: string;
  }>;
}

export const mockAssetOverviewData: AssetOverviewData = {
  kpis: {
    totalAssets: 0,
    grossValue: "",
    activeAssets: 0,
    operationalRate: "",
    netBookValue: "",
    carryingValueRate: "",
    monthlyDepreciation: "",
    ytdDepreciation: "",
    equipmentCount: 0,
    equipmentOee: "",
    toolsCount: 0,
    toolsInCribRate: "",
    gaugesCount: 0,
    calibrationCompliance: "",
    openMaintenanceWos: 0,
    mtbfHours: 0,
    pmPlansCount: 0,
    pmComplianceRate: "",
    aiModelsCount: 0,
    trackedAssetsCount: 0,
  },
  portfolioTrend: [],
  submodules: [],
  depreciationSchedule: [],
  alerts: [],
  aiInsights: [],
};

export const assetOverviewOptions = queryOptions({
  queryKey: ["asset-overview"],
  queryFn: async (): Promise<AssetOverviewData> => {
    return mockAssetOverviewData;
  },
  staleTime: 60_000,
});
