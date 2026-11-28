import { createServerFn } from "@tanstack/react-start";
import type {
  ProductReleaseApprovalDecision,
  ProductReleaseFormInput,
  ProductReleaseRecord,
  ProductReleaseStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "product-release";

export function calculateReleaseScores(record: Partial<ProductReleaseRecord>) {
  const engScore = record.engineeringScore ?? 92;
  const mfgScore = record.manufacturingScore ?? 90;
  const comScore = record.commercialScore ?? 88;
  const riskScore = record.riskScore ?? 80;
  const depScore = record.deploymentScore ?? 89;
  const aiScore = record.aiReleaseScore ?? 91;
  const overallScore = Math.round(engScore * 0.25 + mfgScore * 0.25 + comScore * 0.20 + riskScore * 0.15 + depScore * 0.15);
  return { engineeringScore: engScore, manufacturingScore: mfgScore, commercialScore: comScore, riskScore, deploymentScore: depScore, aiReleaseScore: aiScore, overallReleaseScore: overallScore };
}

export const DEFAULT_PRODUCT_RELEASE_RECORD: ProductReleaseRecord = {
  id: "",
  releaseId: "",
  formCode: "",
  releaseProjectName: "",
  releaseVersion: "",
  workflowStatus: "Draft",
  stage: 1,
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProduct: {
    id: "",
    name: "",
  },
  linkedDocumentation: {
    id: "",
    code: "",
  },
  releaseManager: {
    name: "",
    avatar: "",
    email: "",
  },
  plannedReleaseDate: "",
  releaseType: "",
  releasePriority: "",
  productName: "",
  productCategory: "",
  releaseName: "",
  releaseObjective: "",
  targetMarkets: [],
  engineeringChecklist: [],
  engineeringScore: 0,
  manufacturingChecklist: [],
  manufacturingScore: 0,
  commercialChecklist: [],
  productPricing: "",
  commercialScore: 0,
  releaseChannels: [],
  deploymentRegions: [],
  distributionPartner: "",
  inventoryAvailable: 0,
  inventoryUnits: "",
  rolloutStrategy: "",
  deploymentScore: 0,
  openRisksCount: 0,
  criticalRisksCount: 0,
  capaClosed: false,
  regulatoryApproval: false,
  warrantyPolicyApproved: false,
  riskScore: 0,
  aiReleaseReadinessReview: "",
  aiDeploymentRiskAnalysis: "",
  aiCommercialReadiness: "",
  aiLaunchRecommendation: "",
  aiImprovementSuggestions: "",
  aiReleaseScore: 0,
  overallReleaseScore: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Release Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-2", role: "Engineering Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-3", role: "Manufacturing Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-4", role: "Quality Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-5", role: "Sales & Marketing Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-6", role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-7", role: "CEO", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }],
  approvalDecision: "",
  reviewComments: "",
  approvalDate: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  commercialDate: "",
  workflowStageLabel: "",
  releaseTimeline: [],
  auditTrail: [],
} as any;

export const getProductReleaseFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(DEFAULT_PRODUCT_RELEASE_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: DEFAULT_PRODUCT_RELEASE_RECORD };
});

export const saveProductReleaseDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<ProductReleaseFormInput> }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      id: data.id,
      projectName: (data.input as any).releaseProjectName ?? "",
      ownerName: (data.input as any).releaseManager?.name ?? "",
    };
    const result = (withDefaults(DEFAULT_PRODUCT_RELEASE_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitProductReleaseFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async ({ data }) => {
    const id = data || DEFAULT_PRODUCT_RELEASE_RECORD.id;
    const result = (withDefaults(DEFAULT_PRODUCT_RELEASE_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id } })) as any);
    return { success: true, data: result };
  });

export const reviewProductReleaseFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: ProductReleaseApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }) => {
    const result = (withDefaults(DEFAULT_PRODUCT_RELEASE_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Executive Board",
        reviewerName: "Sankaran R.",
      },
    })) as any);
    return { success: true, data: result };
  });

export const advanceReleaseStageFn = createServerFn({ method: "POST" })
  .validator((data: { targetStage: 1 | 2 | 3 }) => data)
  .handler(async ({ data }) => {
    return { success: true, data: DEFAULT_PRODUCT_RELEASE_RECORD };
  });

export const toggleChecklistItemFn = createServerFn({ method: "POST" })
  .validator((data: { section: "engineering" | "manufacturing" | "commercial"; itemId: string }) => data)
  .handler(async ({ data }) => {
    return { success: true, data: DEFAULT_PRODUCT_RELEASE_RECORD };
  });
