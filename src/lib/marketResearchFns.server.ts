import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "market-research";

const DEFAULT_RECORD = {
  mrId: "",
  formCode: "",
  researchProject: "",
  researchNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  productService: "",
  researchOwner: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  researchObjective: "",
  industry: "",
  marketCategory: "",
  geographicScope: [],
  researchMethodology: "",
  lifecycleStage: "",
  priority: "Medium",
  tam: 0,
  sam: 0,
  som: 0,
  marketGrowthRate: 0,
  marketSize: "",
  industryMaturity: "",
  marketAttractivenessScore: 0,
  targetCustomerSegments: [],
  customerPersonas: "",
  customerNeeds: "",
  customerPainPoints: "",
  buyingBehaviour: "",
  customerExpectations: "",
  customerResearchScore: 0,
  competitorCount: 0,
  marketShare: 0,
  productComparisonFile: "",
  pricingComparisonFile: "",
  swotAnalysisFile: "",
  competitiveAdvantages: "",
  competitiveIntelligenceScore: 0,
  emergingTechnologies: "",
  industryTrends: "",
  regulatoryEnvironment: "",
  governmentPolicies: "",
  standardsCertifications: [],
  technologyReadinessScore: 0,
  innovationScore: 0,
  pricingBenchmark: "",
  revenueOpportunity: 0,
  expectedMarketShare: 0,
  entryBarriers: "",
  distributionChannels: [],
  commercialViabilityScore: 0,
  aiTrendAnalysis: "",
  aiDemandForecast: "",
  aiCompetitorInsights: "",
  aiOpportunityMapping: "",
  aiRiskAssessment: "",
  aiRecommendations: "",
  aiIntelligenceScore: 0,
  recommendation: "",
  approvals: [{ role: "Research Lead", person: "", decision: "Pending", date: "", comments: "" }, { role: "Strategy Director", person: "", decision: "Pending", date: "", comments: "" }, { role: "VP Innovation", person: "", decision: "Pending", date: "", comments: "" }],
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
    projectName: record.researchProject ?? "",
    ownerName: record.researchOwner ?? "",
    recordCode: record.mrId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getMarketResearchFn = createServerFn({ method: "GET" }).handler(async () => {
  const data = await getOrDefault();
  return { success: true, data };
});

export const saveMarketResearchDraftFn = createServerFn({ method: "POST" })
  .validator((d: { id?: string; input: any }) => d)
  .handler(async ({ data: { id, input } }) => {
    const existing = await getOrDefault();
    const updated = { ...existing, ...input, updatedAt: new Date().toISOString() };
    const result = await saveRecord(updated);
    return { success: true, data: result };
  });

export const submitMarketResearchFn = createServerFn({ method: "POST" })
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

export const reviewMarketResearchFn = createServerFn({ method: "POST" })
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

export const generateMarketResearchReportFn = createServerFn({ method: "POST" })
  .validator((d: string) => d)
  .handler(async () => {
    const existing: any = await getOrDefault();
    return { success: true, data: { ...existing, reportGeneratedAt: new Date().toISOString() } };
  });
