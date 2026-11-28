import { createServerFn } from "@tanstack/react-start";
import type {
  ProductDocumentationApprovalDecision,
  ProductDocumentationFormInput,
  ProductDocumentationRecord,
  ProductDocumentationStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "product-documentation";

export function calculateProductDocScores(record: Partial<ProductDocumentationRecord>) {
  const engScore = record.engineeringScore ?? 92;
  const mfgScore = record.manufacturingScore ?? 90;
  const qualScore = record.qualityComplianceScore ?? 89;
  const custScore = record.customerScore ?? 91;
  const verScore = record.versionControlScore ?? 88;
  const aiScore = record.aiDocumentationScore ?? 90;
  const overallScore = Math.round(engScore * 0.25 + mfgScore * 0.20 + qualScore * 0.20 + custScore * 0.20 + verScore * 0.15);
  return { engineeringScore: engScore, manufacturingScore: mfgScore, qualityComplianceScore: qualScore, customerScore: custScore, versionControlScore: verScore, aiDocumentationScore: aiScore, overallDocumentationScore: overallScore };
}

export const DEFAULT_PRODUCT_DOCUMENTATION_RECORD: ProductDocumentationRecord = {
  id: "",
  documentationId: "",
  formCode: "",
  documentationProject: "",
  documentationVersion: "",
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
  linkedCertification: {
    id: "",
    code: "",
  },
  documentOwner: {
    name: "",
    avatar: "",
    email: "",
  },
  documentationEngineer: {
    name: "",
    avatar: "",
    email: "",
  },
  qualityManager: {
    name: "",
    avatar: "",
    email: "",
  },
  developmentStage: "",
  confidentialityLevel: "",
  productName: "",
  productCategory: "",
  documentTitle: "",
  documentType: "",
  businessPurpose: "",
  engineeringDocs: [],
  engineeringScore: 0,
  manufacturingDocs: [],
  manufacturingScore: 0,
  qualityComplianceDocs: [],
  qualityComplianceScore: 0,
  customerDocs: [],
  customerScore: 0,
  revisionNumber: "",
  ecr: "",
  eco: "",
  effectiveDate: "",
  changeStatus: "",
  revisionSummary: "",
  versionControlScore: 0,
  aiCompletenessReview: "",
  aiMissingDocumentAnalysis: "",
  aiCrossReferenceValidation: "",
  aiDocumentConsistencyReview: "",
  aiImprovementSuggestions: "",
  aiDocumentationScore: 0,
  overallDocumentationScore: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Documentation Engineer", person: "", decision: "Pending", date: "", comments: "", avatar: "" }, { id: "rev-2", role: "Engineering Manager", person: "", decision: "Pending", date: "", comments: "", avatar: "" }, { id: "rev-3", role: "QA Manager", person: "", decision: "Pending", date: "", comments: "", avatar: "" }, { id: "rev-4", role: "Compliance Manager", person: "", decision: "Pending", date: "", comments: "", avatar: "" }, { id: "rev-5", role: "Product Manager", person: "", decision: "Pending", date: "", comments: "", avatar: "" }, { id: "rev-6", role: "CTO", person: "", decision: "Pending", date: "", comments: "", avatar: "" }],
  approvalDecision: "",
  reviewComments: "",
  approvalDate: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStageLabel: "",
  auditTrail: [],
} as any;

export const getProductDocumentationFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(DEFAULT_PRODUCT_DOCUMENTATION_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: DEFAULT_PRODUCT_DOCUMENTATION_RECORD };
});

export const saveProductDocumentationDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<ProductDocumentationFormInput> }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      id: data.id,
      projectName: (data.input as any).documentationProject ?? "",
      ownerName: (data.input as any).documentOwner?.name ?? "",
    };
    const result = (withDefaults(DEFAULT_PRODUCT_DOCUMENTATION_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitProductDocumentationFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async ({ data }) => {
    const id = data || DEFAULT_PRODUCT_DOCUMENTATION_RECORD.id;
    const result = (withDefaults(DEFAULT_PRODUCT_DOCUMENTATION_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id } })) as any);
    return { success: true, data: result };
  });

export const reviewProductDocumentationFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: ProductDocumentationApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }) => {
    const result = (withDefaults(DEFAULT_PRODUCT_DOCUMENTATION_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Documentation Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result };
  });

export const advanceStageFn = createServerFn({ method: "POST" })
  .validator((data: { targetStage: 1 | 2 | 3 }) => data)
  .handler(async ({ data }) => {
    return { success: true, data: DEFAULT_PRODUCT_DOCUMENTATION_RECORD };
  });
