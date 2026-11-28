import { createServerFn } from "@tanstack/react-start";
import type {
  ProductRoadmapApprovalDecision,
  ProductRoadmapFormInput,
  ProductRoadmapRecord,
  ProductRoadmapStage,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "product-roadmap";

export function calculateProductRoadmapScores(input: Partial<ProductRoadmapFormInput>) {
  const completedReleases = input.releases?.filter((r) => r.status === "completed").length || 0;
  const totalReleases = input.releases?.length || 4;
  const strategicProgress = Math.min(100, Math.round(55 + (completedReleases / totalReleases) * 35));
  const featuresCount = input.features?.length || 4;
  const productReadiness = Math.min(100, Math.round(60 + featuresCount * 6));
  const techHighCount = input.techInitiatives?.filter((t) => t.readiness === "High").length || 1;
  const innovationProgress = Math.min(100, Math.round(50 + techHighCount * 18));
  const utilPct = input.budgetUtilizationPct || 82;
  const budgetHealth = Math.min(100, Math.round(Math.max(40, 100 - Math.abs(utilPct - 85) * 2)));
  const overallScore = Math.round(strategicProgress * 0.3 + productReadiness * 0.25 + innovationProgress * 0.25 + budgetHealth * 0.2);
  const riskScore = input.risks?.overallScore || 32;
  const aiReleasePriorityScore = Math.min(98, Math.max(70, Math.round(overallScore * 0.95 + 6)));
  const aiRoadmapConfidenceScore = Math.min(99, Math.max(68, Math.round(overallScore * 0.96 + 5)));

  return {
    sidebarSummary: { overallScore, strategicProgress, productReadiness, innovationProgress, budgetHealth },
    businessImpact: {
      projectedRevenue: (input.devBudget || 45000000) * 15,
      revenueYoYDelta: "+34.5% vs FY24",
      grossMarginPct: 44.5,
      marginYoYDelta: "+2.8% expansion",
      marketSharePct: 28.5,
      marketShareYoYDelta: "+6.2% gain",
    },
    aiInsights: {
      aiReleasePriorityScore,
      aiRevenueForecast: (input.devBudget || 45000000) * 15,
      aiRoadmapConfidenceScore,
      aiRecommendations: ["Accelerate v2.2 DC Fast Charger beta deployment.", "Resource allocation on V2G is optimal.", "Grid interconnect regulatory approval risk."],
    },
  };
}

const initialCalculated = calculateProductRoadmapScores({});

const INITIAL_INPUT: ProductRoadmapFormInput = {
  roadmapName: "",
  linkedStrategyId: "",
  linkedStrategyName: "",
  linkedProductId: "",
  linkedProductName: "",
  productLine: "",
  businessUnit: "",
  productManagerId: "",
  productManagerName: "",
  roadmapPeriodStart: "",
  roadmapPeriodEnd: "",
  productVision: "",
  targetMarket: [],
  valueProposition: "",
  strategicAlignmentScore: 0,
  releases: [],
  features: [],
  techInitiatives: [],
  devBudget: 0,
  rdBudget: 0,
  plannedInvestment: 0,
  budgetUtilizationPct: 0,
  resourceBudgetHistory: [],
  milestones: [],
  risks: {
    strategicRisk: 0,
    technicalRisk: 0,
    marketRisk: 0,
    financialRisk: 0,
    overallScore: 0,
    mitigationStrategy: "",
  },
  attachments: [],
  reviewers: [{ id: "rev-01", role: "Product Manager", name: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-02", role: "Engineering Manager", name: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-03", role: "Marketing Director", name: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-04", role: "CTO", name: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-05", role: "CEO", name: "", decision: "Pending", status: "Pending", date: undefined }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

let DEFAULT_PRODUCT_ROADMAP_RECORD: ProductRoadmapRecord = {
  id: "",
  roadmapId: "",
  formCode: "",
  roadmapName: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  linkedStrategyId: "",
  linkedStrategyName: "",
  linkedProductId: "",
  linkedProductName: "",
  productLine: "",
  businessUnit: "",
  productManagerId: "",
  productManagerName: "",
  productManagerAvatar: "",
  roadmapPeriodStart: "",
  roadmapPeriodEnd: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    roadmapName: "",
    linkedStrategyId: "",
    linkedStrategyName: "",
    linkedProductId: "",
    linkedProductName: "",
    productLine: "",
    businessUnit: "",
    productManagerId: "",
    productManagerName: "",
    roadmapPeriodStart: "",
    roadmapPeriodEnd: "",
    productVision: "",
    targetMarket: [],
    valueProposition: "",
    strategicAlignmentScore: 0,
    releases: [],
    features: [],
    techInitiatives: [],
    devBudget: 0,
    rdBudget: 0,
    plannedInvestment: 0,
    budgetUtilizationPct: 0,
    resourceBudgetHistory: [],
    milestones: [],
    risks: {
      strategicRisk: 0,
      technicalRisk: 0,
      marketRisk: 0,
      financialRisk: 0,
      overallScore: 0,
      mitigationStrategy: "",
    },
    attachments: [],
    reviewers: [{ id: "rev-01", role: "Product Manager", name: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-02", role: "Engineering Manager", name: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-03", role: "Marketing Director", name: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-04", role: "CTO", name: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-05", role: "CEO", name: "", decision: "Pending", status: "Pending", date: undefined }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  aiInsights: initialCalculated.aiInsights,
  sidebarSummary: initialCalculated.sidebarSummary,
  businessImpact: initialCalculated.businessImpact,
  linkedReleasePlanId: null,
  approvalDecision: null,
  approvalDate: null,
  reviewComments: null,
  auditTrail: [],
} as any;

export const getProductRoadmapFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(DEFAULT_PRODUCT_ROADMAP_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: DEFAULT_PRODUCT_ROADMAP_RECORD };
});

export const saveProductRoadmapDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: ProductRoadmapFormInput }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      id: data.id,
      projectName: data.input.roadmapName ?? "",
      ownerName: data.input.productManagerName ?? "",
    };
    const result = (withDefaults(DEFAULT_PRODUCT_ROADMAP_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const advanceProductRoadmapStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: ProductRoadmapStage }) => data)
  .handler(async ({ data }) => {
    return { success: true, data: DEFAULT_PRODUCT_ROADMAP_RECORD };
  });

export const submitProductRoadmapFn = createServerFn({ method: "POST" })
  .validator((data: string) => data)
  .handler(async ({ data }) => {
    const id = data || DEFAULT_PRODUCT_ROADMAP_RECORD.id;
    const result = (withDefaults(DEFAULT_PRODUCT_ROADMAP_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id } })) as any);
    return { success: true, data: result };
  });

export const reviewProductRoadmapFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: ProductRoadmapApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }) => {
    const result = (withDefaults(DEFAULT_PRODUCT_ROADMAP_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Roadmap Review Committee",
        reviewerName: "Roadmap Review Committee",
      },
    })) as any);
    return { success: true, data: result };
  });
