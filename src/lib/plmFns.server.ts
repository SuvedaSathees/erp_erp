import { createServerFn } from "@tanstack/react-start";
import type { PlmApprovalDecision, PlmFormInput, PlmRecord } from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "plm";

export function calculatePlmScores(record: Partial<PlmRecord>) {
  const engScore = record.engineeringScore ?? 91;
  const mfgScore = record.manufacturingScore ?? 90;
  const srvScore = record.serviceScore ?? 88;
  const riskScore = record.riskScore ?? 72;

  const overallHealth = Math.round(
    engScore * 0.3 + mfgScore * 0.3 + srvScore * 0.25 + (100 - riskScore * 0.2) * 0.15
  );

  return {
    engineeringScore: engScore,
    manufacturingScore: mfgScore,
    serviceScore: srvScore,
    riskScore: riskScore,
    overallProductHealthScore: overallHealth,
  };
}

export const DEFAULT_PLM_RECORD: PlmRecord = {
  id: "",
  plmId: "",
  formCode: "",
  plmProjectName: "",
  productVersion: "",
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
  productOwner: {
    name: "",
    avatar: "",
    email: "",
  },
  lifecycleManager: {
    name: "",
    avatar: "",
    email: "",
  },
  businessUnit: "",
  productCategory: "",
  productFamily: "",
  productPriority: "",
  productName: "",
  lifecycleStage: "",
  productStatus: "",
  productDescription: "",
  productConfigurationId: "",
  bomVersion: "",
  hardwareVersion: "",
  firmwareVersion: "",
  softwareVersion: "",
  configurationBaseline: "",
  configurationScore: 0,
  engineeringChecklist: [],
  engineeringScore: 0,
  manufacturingChecklist: [],
  manufacturingScore: 0,
  serviceChecklist: [],
  serviceScore: 0,
  ecrNumber: "",
  ecoNumber: "",
  revisionNumber: "",
  productChangeSummary: "",
  obsolescenceRisk: "",
  endOfLifePlan: "",
  riskScore: 0,
  aiProductHealthAnalysis: "",
  aiLifecyclePrediction: "",
  aiObsolescencePrediction: "",
  aiReliabilityForecast: "",
  aiImprovementSuggestions: "",
  aiLifecycleScore: 0,
  overallProductHealthScore: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Product Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-2", role: "Engineering Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-3", role: "Manufacturing Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-4", role: "Quality Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-5", role: "Service Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-6", role: "CTO", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-7", role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }, { id: "rev-8", role: "CEO", person: "", decision: "Pending", date: "", comments: "", status: "Pending", avatar: "" }],
  approvalDecision: "",
  reviewComments: "",
  approvalDate: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStageLabel: "",
  stageProgress: [],
  lifecycleTimeline: [],
  auditTrail: [],
} as any;

export const getPlmFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(DEFAULT_PLM_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: DEFAULT_PLM_RECORD };
});

export const savePlmDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<PlmFormInput> }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      id: data.id,
      projectName: (data.input as any).plmProjectName ?? "",
      ownerName: (data.input as any).productOwner?.name ?? (data.input as any).createdBy ?? "",
    };
    const result = (withDefaults(DEFAULT_PLM_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitPlmFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async ({ data }) => {
    const id = data || DEFAULT_PLM_RECORD.id;
    const result = (withDefaults(DEFAULT_PLM_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id } })) as any);
    return { success: true, data: result };
  });

export const reviewPlmFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: PlmApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }) => {
    const result = (withDefaults(DEFAULT_PLM_RECORD, await reviewDevelopmentFn({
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

export const advancePlmStageFn = createServerFn({ method: "POST" })
  .validator((data: { targetStage: 1 | 2 | 3 | 4 }) => data)
  .handler(async ({ data }) => {
    // Stage advancement is now handled via the generic CRUD workflow
    return { success: true, data: DEFAULT_PLM_RECORD };
  });

export const togglePlmChecklistFn = createServerFn({ method: "POST" })
  .validator((data: { section: "engineering" | "manufacturing" | "service"; itemId: string }) => data)
  .handler(async ({ data }) => {
    // Checklist toggling is handled via save draft with updated formData
    return { success: true, data: DEFAULT_PLM_RECORD };
  });
