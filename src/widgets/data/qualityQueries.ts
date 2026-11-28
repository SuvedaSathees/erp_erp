import { queryOptions } from "@tanstack/react-query";

export type QualityOverviewData = {
  firstPassYield: number;
  targetFpy: number;
  defectPpm: number;
  ppmImprovement: number;
  iqcClearance: number;
  lotsTested: number;
  openNcrs: number;
  ncrsClosedThisWeek: number;
  capaResolutionRate: number;
  capasClosedOnTime: number;
  auditComplianceIndex: number;
  majorNcCount: number;
  monthlyQualityTrend: Array<{
    month: string;
    targetFpy: number;
    actualFpy: number;
    defectPpm: number;
  }>;
  lifecycleStages: Array<{
    step: string;
    title: string;
    path: string;
    badge: string;
    desc: string;
  }>;
  stageBreakdown: Array<{
    stage: string;
    targetYield: number;
    actualYield: number;
    status: "Normal" | "Attention" | "Optimal";
  }>;
  recentIncidents: Array<{
    id: string;
    title: string;
    severity: "Critical" | "Major" | "Minor";
    stage: string;
    containment: string;
    owner: string;
    status: "Open" | "Under Investigation" | "MRB Review" | "Containment Active";
  }>;
  aiInsights: string[];
};

export const MOCK_QUALITY_OVERVIEW: QualityOverviewData = {
  firstPassYield: 0,
  targetFpy: 0,
  defectPpm: 0,
  ppmImprovement: 0,
  iqcClearance: 0,
  lotsTested: 0,
  openNcrs: 0,
  ncrsClosedThisWeek: 0,
  capaResolutionRate: 0,
  capasClosedOnTime: 0,
  auditComplianceIndex: 0,
  majorNcCount: 0,
  monthlyQualityTrend: [],
  lifecycleStages: [],
  stageBreakdown: [],
  recentIncidents: [],
  aiInsights: [],
};

export const qualityOverviewOptions = queryOptions({
  queryKey: ["quality-overview"],
  queryFn: async (): Promise<QualityOverviewData> => {
    return MOCK_QUALITY_OVERVIEW;
  },
  staleTime: 60_000,
});
