import { createServerFn } from "@tanstack/react-start";
import type {
  CertificationApprovalDecision,
  CertificationFormInput,
  CertificationReadinessRecord,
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
const MODULE_TYPE = "certification-readiness";

export function calculateReadinessScores(input: Partial<CertificationFormInput>) {
  const doc = 88;
  const testing = 90;
  const compliance = 84;
  const lab = 85;
  const ai = 89;
  const overall = Math.round(doc * 0.2 + testing * 0.25 + compliance * 0.25 + lab * 0.15 + ai * 0.15);
  return { documentationScore: doc, testingScore: testing, complianceScore: compliance, laboratoryScore: lab, aiScore: ai, overallReadinessScore: overall, certificationProbabilityPct: 92 };
}

export const DEFAULT_RECORD: CertificationReadinessRecord = {
  id: "",
  certificationReadinessId: "",
  formCode: "",
  certificationProjectName: "",
  certificationVersion: "",
  workflowStatus: "Draft",
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProductId: "",
  linkedTestingId: "",
  complianceManagerName: "",
  complianceManagerAvatar: "",
  certificationCoordinatorName: "",
  certificationCoordinatorAvatar: "",
  targetMarkets: [],
  regulatoryAuthorities: [],
  developmentStage: "",
  priority: "Medium",
  productCategory: "",
  certificationObjective: "",
  documentationScore: 0,
  testingScore: 0,
  complianceScore: 0,
  laboratoryScore: 0,
  aiScore: 0,
  overallReadinessScore: 0,
  certificationProbabilityPct: 0,
  standardsList: [],
  documentsList: [],
  labConfig: {
    id: "",
    labName: "",
    contactPerson: "",
    scope: "",
    sampleSubmissionDate: "",
    plannedCertificationDate: "",
    status: "",
  },
  complianceConfig: {
    nonConformitiesCount: 0,
    criticalFindingsCount: 0,
    correctiveActionsStatus: "",
    preventiveActionsStatus: "",
    capaStatus: "",
    complianceScore: 0,
  },
  aiAssessment: {
    aiStandardsReview: "",
    aiDocumentationReview: "",
    aiRiskAssessment: "",
    aiCertificationPrediction: "",
    aiImprovementSuggestions: "",
    aiReadinessScore: 0,
  },
  readinessSummary: {
    documentationScore: 0,
    testingScore: 0,
    complianceScore: 0,
    laboratoryScore: 0,
    aiScore: 0,
    overallReadinessScore: 0,
    certificationProbabilityPct: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ role: "Compliance Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Quality Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "R&D Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Certification Coordinator", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CTO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CEO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }],
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;

export const getCertificationReadinessFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: CertificationReadinessRecord }> => {
    const result = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_RECORD };
  }
);

export const saveCertificationReadinessDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<CertificationFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: CertificationReadinessRecord }> => {
    const record = {
      ...data.input,
      id: data.id,
      projectName: (data.input as any).certificationProjectName ?? "",
      ownerName: (data.input as any).complianceManagerName ?? "",
    };
    const result = (withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitCertificationReadinessFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: CertificationReadinessRecord }> => {
    const id = data || DEFAULT_RECORD.id;
    const result = (withDefaults(DEFAULT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id } })) as any);
    return { success: true, data: result as any };
  });

export const reviewCertificationReadinessFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: CertificationApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: CertificationReadinessRecord }> => {
    const result = (withDefaults(DEFAULT_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Compliance Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
