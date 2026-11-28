import { queryOptions } from "@tanstack/react-query";

export type KnowledgeOverviewData = {
  kpis: {
    totalKnowledgeAssets: { value: string; delta: string; isPositive: boolean };
    activeSops: { value: string; delta: string; isPositive: boolean };
    documentVault: { value: string; delta: string; isPositive: boolean };
    bestPractices: { value: string; delta: string; isPositive: boolean };
    controlledTemplates: { value: string; caption: string };
    publishedWikis: { value: string; caption: string };
    techSpecs: { value: string; caption: string };
    pendingSopReviews: { value: string; caption: string };
    trainingCompliance: { value: string; caption: string };
    lessonsLearned: { value: string; delta: string; isPositive: boolean };
  };
  trendData: Array<{
    month: string;
    published: number;
    views: number;
    rate: number;
  }>;
  healthSummary: {
    verifiedSops: string;
    pendingAudits: string;
    archivedDocs: string;
    activeAuthors: string;
    trainingCompletion: string;
    iso9001Score: string;
    avgAccessLatency: string;
  };
  operationsLedger: Array<{
    id: string;
    documentNumber: string;
    title: string;
    type: string;
    version: string;
    department: string;
    author: string;
    status: "Published" | "Under Review" | "Approved" | "Revision";
    effectiveDate: string;
  }>;
  alerts: Array<{
    id: string;
    severity: "Critical" | "Warning" | "Info";
    title: string;
    description: string;
    timestamp: string;
    actionLabel: string;
  }>;
  aiInsights: Array<{
    id: string;
    tag: string;
    title: string;
    detail: string;
    impact: string;
  }>;
};

export const MOCK_KNOWLEDGE_OVERVIEW: KnowledgeOverviewData = {
  kpis: {
    totalKnowledgeAssets: {
      value: "",
      delta: "",
      isPositive: false,
    },
    activeSops: {
      value: "",
      delta: "",
      isPositive: false,
    },
    documentVault: {
      value: "",
      delta: "",
      isPositive: false,
    },
    bestPractices: {
      value: "",
      delta: "",
      isPositive: false,
    },
    controlledTemplates: {
      value: "",
      caption: "",
    },
    publishedWikis: {
      value: "",
      caption: "",
    },
    techSpecs: {
      value: "",
      caption: "",
    },
    pendingSopReviews: {
      value: "",
      caption: "",
    },
    trainingCompliance: {
      value: "",
      caption: "",
    },
    lessonsLearned: {
      value: "",
      delta: "",
      isPositive: false,
    },
  },
  trendData: [],
  healthSummary: {
    verifiedSops: "",
    pendingAudits: "",
    archivedDocs: "",
    activeAuthors: "",
    trainingCompletion: "",
    iso9001Score: "",
    avgAccessLatency: "",
  },
  operationsLedger: [],
  alerts: [],
  aiInsights: [],
};

export const knowledgeOverviewOptions = queryOptions({
  queryKey: ["knowledge-overview"],
  queryFn: async () => MOCK_KNOWLEDGE_OVERVIEW,
});
