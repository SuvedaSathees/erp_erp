import { queryOptions } from "@tanstack/react-query";

export interface ComplianceObligationSummary {
  id: string;
  actTitle: string;
  section: string;
  category: "Regulatory" | "Statutory" | "ISO" | "EHS" | "Labor";
  frequency: "Annual" | "Quarterly" | "Monthly" | "Continuous";
  status: "Compliant" | "In Review" | "Action Required" | "Overdue";
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  owner: string;
  nextDueDate: string;
}

export interface UpcomingFilingItem {
  id: string;
  filingName: string;
  authority: string;
  dueDate: string;
  status: "Submitted" | "In Preparation" | "Pending Review" | "Upcoming";
  owner: string;
}

export interface ComplianceRemediationItem {
  id: string;
  title: string;
  source: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  owner: string;
  dueDate: string;
  status: "Open" | "In Progress" | "Resolved";
}

export interface ComplianceOverviewData {
  complianceIndex: number;
  complianceIndexDelta: string;
  activeLicenses: number;
  activeLicensesDelta: string;
  isoStandardsReadiness: number;
  isoStandardsDelta: string;
  obligationsFulfilled: number;
  obligationsTotal: number;
  obligationsDelta: string;
  filingsOnTimeRate: number;
  filingsDelta: string;
  openGapsCount: number;
  openGapsDelta: string;
  auditCapasCount: number;
  auditCapasDelta: string;
  legalUpdatesCount: number;
  legalUpdatesDelta: string;
  trendData: Array<{ month: string; complianceScore: number; target: number; filingsCount: number }>;
  domainDistribution: Array<{ name: string; percentage: number; count: number; color: string }>;
  keyObligations: ComplianceObligationSummary[];
  upcomingFilings: UpcomingFilingItem[];
  remediationActions: ComplianceRemediationItem[];
  aiInsights: Array<{ id: number; title: string; text: string; category: string; impact: "High" | "Medium" | "Low"; date: string }>;
}

export const MOCK_COMPLIANCE_OVERVIEW: ComplianceOverviewData = {
  complianceIndex: 0,
  complianceIndexDelta: "",
  activeLicenses: 0,
  activeLicensesDelta: "",
  isoStandardsReadiness: 0,
  isoStandardsDelta: "",
  obligationsFulfilled: 0,
  obligationsTotal: 0,
  obligationsDelta: "",
  filingsOnTimeRate: 0,
  filingsDelta: "",
  openGapsCount: 0,
  openGapsDelta: "",
  auditCapasCount: 0,
  auditCapasDelta: "",
  legalUpdatesCount: 0,
  legalUpdatesDelta: "",
  trendData: [],
  domainDistribution: [],
  keyObligations: [],
  upcomingFilings: [],
  remediationActions: [],
  aiInsights: [],
};

export const complianceOverviewOptions = queryOptions({
  queryKey: ["compliance", "overview"],
  queryFn: async (): Promise<ComplianceOverviewData> => {
    return MOCK_COMPLIANCE_OVERVIEW;
  },
  staleTime: 60 * 1000,
});
