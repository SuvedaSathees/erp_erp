import { queryOptions } from "@tanstack/react-query";

export type PmOverviewData = {
  totalProjects: number;
  onSchedule: number;
  onSchedulePct: number;
  atRisk: number;
  atRiskPct: number;
  delayed: number;
  delayedPct: number;
  budgetUtilizationPct: number;
  budgetSpentFormatted: string;
  totalBudgetFormatted: string;
  resourcesAllocated: number;
  activeProjects: number;
  plannedProjects: number;
  completedProjects: number;
  criticalPathDays: number;
  scheduleFloatDays: number;
  overallReadinessPct: number;
  executionStatus: Array<{ phase: string; percent: number }>;
  departmentUtilization: Array<{ department: string; utilization: number }>;
  wbsTopBudgets: Array<{ name: string; code: string; budget: string; value: number }>;
  risks: Array<{ id: string; risk: string; probability: string; impact: string; score: number; status: string }>;
  milestones: Array<{ name: string; plannedDate: string; status: "Completed" | "In Progress" | "Planned" }>;
  aiInsights: string[];
};

export const MOCK_PM_OVERVIEW: PmOverviewData = {
  totalProjects: 0,
  onSchedule: 0,
  onSchedulePct: 0,
  atRisk: 0,
  atRiskPct: 0,
  delayed: 0,
  delayedPct: 0,
  budgetUtilizationPct: 0,
  budgetSpentFormatted: "",
  totalBudgetFormatted: "",
  resourcesAllocated: 0,
  activeProjects: 0,
  plannedProjects: 0,
  completedProjects: 0,
  criticalPathDays: 0,
  scheduleFloatDays: 0,
  overallReadinessPct: 0,
  executionStatus: [],
  departmentUtilization: [],
  wbsTopBudgets: [],
  risks: [],
  milestones: [],
  aiInsights: [],
};

export const pmOverviewOptions = queryOptions({
  queryKey: ["pmOverview"],
  queryFn: async (): Promise<PmOverviewData> => {
    return MOCK_PM_OVERVIEW;
  },
  staleTime: 1000 * 60 * 5,
});
