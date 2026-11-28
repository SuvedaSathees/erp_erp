import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "competitive-analysis";

const DEFAULT_RECORD = {
  caId: "",
  formCode: "",
  analysisProject: "",
  analysisNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  productService: "",
  competitor: "",
  analysisOwner: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  industry: "",
  marketCategory: "",
  geographicMarket: [],
  analysisType: "",
  competitiveScope: "",
  lifecycleStage: "",
  priority: "Medium",
  competitorName: "",
  headquarters: "",
  marketPresence: [],
  productPortfolio: "",
  businessModel: "",
  revenueEstimate: "",
  employeeStrength: "",
  marketShare: 0,
  competitorScore: 0,
  productFeatures: "",
  technologyStack: "",
  qualityComparison: "",
  innovationLevel: "",
  certifications: [],
  patentPortfolio: "",
  technologyLeadershipScore: 0,
  pricingStrategy: "",
  productPricing: "",
  distributionChannels: [],
  salesStrategy: "",
  marketingStrategy: "",
  customerSupportModel: "",
  commercialCompetitivenessScore: 0,
  strengths: "",
  weaknesses: "",
  opportunities: "",
  threats: "",
  competitiveRisks: "",
  strategicPosition: "",
  swotScore: 0,
  marketPositionRanking: 0,
  innovationRanking: 0,
  customerSatisfactionRanking: 0,
  digitalMaturity: "",
  esgPerformance: "",
  benchmarkReportFile: "",
  benchmarkScore: 0,
  aiCompetitorAnalysis: "",
  aiPricingIntelligence: "",
  aiMarketTrendAnalysis: "",
  aiOpportunityMapping: "",
  aiThreatPrediction: "",
  aiStrategicRecommendations: "",
  aiIntelligenceScore: 0,
  recommendation: "",
  approvals: [{ role: "Analysis Owner", person: "", decision: "Pending", date: "", comments: "" }, { role: "Strategy Director", person: "", decision: "Pending", date: "", comments: "" }, { role: "VP Product", person: "", decision: "Pending", date: "", comments: "" }],
  userDecision: "",
  userReviewComments: "",
  userApprovalDate: "",
  attachments: [],
  activityHistory: [],
} as any;

async function getOrDefault() {
  const result = await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } });
  return (withDefaults(DEFAULT_RECORD, result) as any) ?? DEFAULT_RECORD;
}

async function saveRecord(record: any) {
  const r = {
    ...record,
    projectName: record.analysisProject ?? "",
    ownerName: record.analysisOwner ?? "",
    recordCode: record.caId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getCompetitiveAnalysisFn = createServerFn({ method: "GET" }).handler(async () => {
  const data = await getOrDefault();
  return { success: true, data };
});

export const saveCompetitiveAnalysisDraftFn = createServerFn({ method: "POST" })
  .validator((d: { id?: string; input: any }) => d)
  .handler(async ({ data: { id, input } }) => {
    const existing = await getOrDefault();
    const updated = { ...existing, ...input, updatedAt: new Date().toISOString() };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const submitCompetitiveAnalysisFn = createServerFn({ method: "POST" })
  .validator((d: string) => d)
  .handler(async () => {
    const existing: any = await getOrDefault();
    const updated = {
      ...existing,
      workflowStatus: "Submitted",
      workflowStage: "Executive Review",
      updatedAt: new Date().toISOString(),
    };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const reviewCompetitiveAnalysisFn = createServerFn({ method: "POST" })
  .validator((d: { id: string; decision: string; comments?: string }) => d)
  .handler(async ({ data: { decision, comments } }) => {
    const existing: any = await getOrDefault();
    const updated = {
      ...existing,
      userDecision: decision,
      userReviewComments: comments || "",
      userApprovalDate: new Date().toISOString().substring(0, 10),
      workflowStatus: decision === "Approved" ? "Approved" : decision === "Rejected" ? "Rejected" : "Revision Required",
      updatedAt: new Date().toISOString(),
    };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const generateCompetitiveAnalysisReportFn = createServerFn({ method: "POST" })
  .validator((d: string) => d)
  .handler(async () => {
    const existing: any = await getOrDefault();
    return { success: true, data: { ...existing, reportGeneratedAt: new Date().toISOString() } };
  });
