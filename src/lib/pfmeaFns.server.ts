import { createServerFn } from "@tanstack/react-start";
import type { PfmeaRecord, PfmeaFailureMode } from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "pfmea";

export const INITIAL_PFMEA_RECORD: PfmeaRecord = {
  id: "",
  pfmeaId: "",
  formCode: "",
  pfmeaTitle: "",
  pfmeaNumber: "",
  pfmeaVersion: "",
  product: "",
  productRevision: "",
  manufacturingProcess: "",
  processOwner: "",
  apqpRef: "",
  workflowStatus: "Draft",
  productFamily: "",
  productionLine: "",
  workCentre: "",
  processFlowRef: "",
  routingRef: "",
  projectScope: "",
  lifecycleStage: "",
  priority: "Medium",
  functionReadinessScore: 0,
  validationScore: 0,
  aiHealthScore: 0,
  openHighRiskItems: 0,
  overallPfmeaReadinessScore: 0,
  topRpnBefore: 0,
  topRpnAfter: 0,
  failureModes: [],
  recommendedActions: [],
  processValidationStatus: false,
  pilotProductionStatus: false,
  capacityCpk: 0,
  msaRef: "",
  controlPlanRef: "",
  validationNotes: "",
  aiAssessment: {
    healthScore: 0,
    failurePrediction: "",
    riskPatternAnalysis: "",
    correctiveActionSuggestions: "",
    processOptimization: "",
    preventiveRecommendations: "",
  },
  recommendation: "",
  approvalDecision: "",
  reviewers: [{ role: "Manufacturing Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Process Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Quality Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Production Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "APQP Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
  attachments: [],
  createdBy: "",
  createdDate: "",
  effectiveDate: "",
  nextReviewDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStage: "",
  version: "1.0",
  distribution: [],
  auditTrail: [],
} as any;

export const getPfmeaRecordFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(INITIAL_PFMEA_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: INITIAL_PFMEA_RECORD };
});

export const savePfmeaDraftFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => data as { input: any })
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      projectName: data.input.pfmeaTitle ?? data.input.projectName ?? "",
      ownerName: data.input.processOwner ?? data.input.ownerName ?? "",
      recordCode: data.input.pfmeaId ?? data.input.id ?? "",
    };
    const result = (withDefaults(INITIAL_PFMEA_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitPfmeaFn = createServerFn({ method: "POST" }).handler(async () => {
  const current = withDefaults(INITIAL_PFMEA_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (current?.id) {
    const result = (withDefaults(INITIAL_PFMEA_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
    return { success: true, data: result };
  }
  return { success: true, data: INITIAL_PFMEA_RECORD };
});

export const addFailureModeFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => data as Omit<PfmeaFailureMode, "id">)
  .handler(async ({ data }) => {
    const rpnBefore = data.severity * data.occurrence * data.detection;
    const newFm: PfmeaFailureMode = {
      ...data,
      id: `fm-${Date.now()}`,
      rpnBefore,
    } as any;
    const current = withDefaults(INITIAL_PFMEA_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const currentData = current || INITIAL_PFMEA_RECORD;
    const updatedRecord = {
      ...currentData,
      failureModes: [...(currentData.failureModes || []), newFm],
    };
    const result = (withDefaults(INITIAL_PFMEA_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: updatedRecord } })) as any);
    return { success: true, data: result };
  });
