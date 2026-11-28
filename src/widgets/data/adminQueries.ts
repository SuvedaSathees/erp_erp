import { queryOptions } from "@tanstack/react-query";

export interface AdminOverviewData {
  kpis: {
    totalBranches: number;
    activeDepartments: number;
    activeUsers: number;
    rolesAndPermissions: number;
    pendingApprovals: number;
    controlledDocuments: number;
    activePolicies: number;
    masterDataEntities: number;
    systemAuditScore: number;
    unreadNotifications: number;
  };
  branchDistribution: Array<{
    branch: string;
    code: string;
    city: string;
    headcount: number;
    departmentsCount: number;
    status: "Active" | "Expanding";
  }>;
  approvalMatrixPipeline: Array<{
    matrixType: string;
    pendingCount: number;
    avgApprovalHours: number;
    slaMetPercentage: number;
  }>;
  documentLifecycle: Array<{
    status: string;
    count: number;
    color: string;
  }>;
  pendingApprovalsList: Array<{
    id: string;
    requestType: string;
    reference: string;
    requestedBy: string;
    department: string;
    submissionDate: string;
    amount?: number;
    priority: "High" | "Medium" | "Urgent";
  }>;
  recentAuditLogs: Array<{
    id: string;
    event: string;
    module: string;
    actor: string;
    timestamp: string;
    severity: "Info" | "Warning" | "Critical";
  }>;
}

const MOCK_ADMIN_DATA: AdminOverviewData = {
  kpis: {
    totalBranches: 0,
    activeDepartments: 0,
    activeUsers: 0,
    rolesAndPermissions: 0,
    pendingApprovals: 0,
    controlledDocuments: 0,
    activePolicies: 0,
    masterDataEntities: 0,
    systemAuditScore: 0,
    unreadNotifications: 0,
  },
  branchDistribution: [],
  approvalMatrixPipeline: [],
  documentLifecycle: [],
  pendingApprovalsList: [],
  recentAuditLogs: [],
};

export function adminOverviewOptions() {
  return queryOptions<AdminOverviewData>({
    queryKey: ["administration-management", "overview"],
    queryFn: async () => {
      return MOCK_ADMIN_DATA;
    },
  });
}
