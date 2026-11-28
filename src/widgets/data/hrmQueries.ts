import { queryOptions } from "@tanstack/react-query";

export interface HrmOverviewData {
  kpis: {
    totalEmployees: number;
    activeWorkforce: number;
    monthlyPayroll: number;
    openRequisitions: number;
    attendanceRate: number;
    onboardingInProgress: number;
    pendingLeaves: number;
    trainingHoursMonth: number;
    retentionRate: number;
    performanceScoreAvg: number;
    welfareClaims: number;
    exitsQuarter: number;
  };
  recruitmentFunnel: Array<{
    stage: string;
    count: number;
    conversionRate: number;
  }>;
  departmentDistribution: Array<{
    department: string;
    count: number;
    percentage: number;
    color: string;
  }>;
  payrollTrend: Array<{
    month: string;
    baseSalaries: number;
    incentives: number;
    overtime: number;
    total: number;
  }>;
  attendanceBreakdown: Array<{
    status: string;
    count: number;
    percentage: number;
    color: string;
  }>;
  upcomingReviewsAndExits: Array<{
    id: string;
    employeeName: string;
    department: string;
    role: string;
    type: "Probation Review" | "Exit Clearance" | "Appraisal Due" | "Contract Renewal";
    dueDate: string;
    status: "Pending" | "In Review" | "Scheduled";
    avatar: string;
  }>;
}

const MOCK_HRM_DATA: HrmOverviewData = {
  kpis: {
    totalEmployees: 0,
    activeWorkforce: 0,
    monthlyPayroll: 0,
    openRequisitions: 0,
    attendanceRate: 0,
    onboardingInProgress: 0,
    pendingLeaves: 0,
    trainingHoursMonth: 0,
    retentionRate: 0,
    performanceScoreAvg: 0,
    welfareClaims: 0,
    exitsQuarter: 0,
  },
  recruitmentFunnel: [],
  departmentDistribution: [],
  payrollTrend: [],
  attendanceBreakdown: [],
  upcomingReviewsAndExits: [],
};

export function hrmOverviewOptions() {
  return queryOptions<HrmOverviewData>({
    queryKey: ["hrm-management", "overview"],
    queryFn: async () => {
      return MOCK_HRM_DATA;
    },
  });
}
