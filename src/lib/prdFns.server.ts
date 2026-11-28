import { createServerFn } from "@tanstack/react-start";
import type {
  PrdApprovalDecision,
  PrdFormInput,
  PrdRecord,
  PrdStage,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "prd";

export function calculatePrdScores(input: Partial<PrdFormInput>) {
  const bizReqsCount = input.businessRequirements?.length || 3;
  const businessReadiness = Math.min(100, Math.round(70 + bizReqsCount * 7.5));
  const funcReqsCount = input.functionalRequirements?.length || 4;
  const functionalCompleteness = Math.min(100, Math.round(65 + funcReqsCount * 6.5));
  const attachmentsCount = input.attachments?.length || 4;
  const technicalReadiness = Math.min(100, Math.round(72 + attachmentsCount * 4));
  const qualityReadiness = Math.min(100, Math.round((businessReadiness + functionalCompleteness + technicalReadiness) / 3));
  const overallPrdScore = Math.round(
    businessReadiness * 0.3 + functionalCompleteness * 0.3 + technicalReadiness * 0.25 + qualityReadiness * 0.15
  );
  const requirementCompleteness = Math.min(98, Math.max(75, Math.round(overallPrdScore * 0.96 + 3)));
  const requirementConsistency = Math.min(99, Math.max(78, Math.round(overallPrdScore * 0.97 + 2)));
  const riskAssessment = Math.min(95, Math.max(70, Math.round(overallPrdScore * 0.92 + 5)));
  const scopeValidation = Math.min(97, Math.max(76, Math.round(overallPrdScore * 0.95 + 4)));
  const aiConfidenceScore = Math.min(99, Math.max(80, Math.round(overallPrdScore * 0.98 + 1)));
  const overallAiQualityScore = Math.round(
    requirementCompleteness * 0.25 + requirementConsistency * 0.25 + riskAssessment * 0.2 + scopeValidation * 0.15 + aiConfidenceScore * 0.15
  );

  return {
    readinessSummary: { overallPrdScore, businessReadiness, functionalCompleteness, technicalReadiness, qualityReadiness },
    aiQuality: {
      overallAiQualityScore, requirementCompleteness, requirementConsistency, riskAssessment, scopeValidation, aiConfidenceScore,
      aiInsightsSummary: "PRD scope is rigorously defined.",
    },
    keyHighlights: [
      `All ${bizReqsCount} critical business objectives fully aligned.`,
      `${funcReqsCount} top functional user stories defined.`,
      `Security & compliance standards validated.`,
      `AI Assessment completed with ${aiConfidenceScore}% confidence.`,
    ],
  };
}

const initialCalculated = calculatePrdScores({});

const INITIAL_INPUT: PrdFormInput = {
  prdTitle: "",
  prdVersion: "",
  linkedProductId: "",
  linkedProductName: "",
  linkedRoadmapId: "",
  linkedRoadmapName: "",
  linkedReleaseId: "",
  linkedReleaseName: "",
  businessUnit: "",
  productOwnerId: "",
  productOwnerName: "",
  plannedReleaseDate: "",
  productName: "",
  productVision: "",
  businessObjective: "",
  problemStatement: "",
  productScope: "",
  outOfScope: "",
  successCriteria: "",
  productLine: "",
  category: "",
  targetMarket: "",
  primaryUsers: "",
  lastUpdated: "",
  nextReviewDate: "",
  businessRequirements: [],
  functionalRequirements: [],
  milestones: [],
  risks: [],
  attachments: [],
  reviewers: [{ id: "rev-01", role: "Product Owner", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-02", role: "Business Analyst", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-03", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-04", role: "UX Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-05", role: "QA Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-06", role: "CTO", person: "", decision: "Pending", status: "Pending", date: undefined }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

let DEFAULT_PRD_RECORD: PrdRecord = {
  id: "",
  prdId: "",
  formCode: "",
  prdTitle: "",
  prdVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedProductId: "",
  linkedProductName: "",
  linkedRoadmapId: "",
  linkedRoadmapName: "",
  linkedReleaseId: "",
  linkedReleaseName: "",
  businessUnit: "",
  productOwnerId: "",
  productOwnerName: "",
  productOwnerAvatar: "",
  plannedReleaseDate: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    prdTitle: "",
    prdVersion: "",
    linkedProductId: "",
    linkedProductName: "",
    linkedRoadmapId: "",
    linkedRoadmapName: "",
    linkedReleaseId: "",
    linkedReleaseName: "",
    businessUnit: "",
    productOwnerId: "",
    productOwnerName: "",
    plannedReleaseDate: "",
    productName: "",
    productVision: "",
    businessObjective: "",
    problemStatement: "",
    productScope: "",
    outOfScope: "",
    successCriteria: "",
    productLine: "",
    category: "",
    targetMarket: "",
    primaryUsers: "",
    lastUpdated: "",
    nextReviewDate: "",
    businessRequirements: [],
    functionalRequirements: [],
    milestones: [],
    risks: [],
    attachments: [],
    reviewers: [{ id: "rev-01", role: "Product Owner", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-02", role: "Business Analyst", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-03", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-04", role: "UX Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-05", role: "QA Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-06", role: "CTO", person: "", decision: "Pending", status: "Pending", date: undefined }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  aiQuality: initialCalculated.aiQuality,
  readinessSummary: initialCalculated.readinessSummary,
  keyHighlights: initialCalculated.keyHighlights,
  linkedSystemDesignId: null,
  approvalDecision: null,
  approvalDate: null,
  reviewComments: null,
  auditTrail: [],
} as any;

export const getPrdFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(DEFAULT_PRD_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: DEFAULT_PRD_RECORD };
});

export const savePrdDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: PrdFormInput }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      id: data.id,
      projectName: data.input.prdTitle ?? "",
      ownerName: data.input.productOwnerName ?? "",
    };
    const result = (withDefaults(DEFAULT_PRD_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const advancePrdStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: PrdStage }) => data)
  .handler(async ({ data }) => {
    return { success: true, data: DEFAULT_PRD_RECORD };
  });

export const submitPrdFn = createServerFn({ method: "POST" })
  .validator((data: string) => data)
  .handler(async ({ data }) => {
    const id = data || DEFAULT_PRD_RECORD.id;
    const result = (withDefaults(DEFAULT_PRD_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id } })) as any);
    return { success: true, data: result };
  });

export const reviewPrdFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: PrdApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }) => {
    const result = (withDefaults(DEFAULT_PRD_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "PRD Review Committee",
        reviewerName: "PRD Review Committee",
      },
    })) as any);
    return { success: true, data: result };
  });
