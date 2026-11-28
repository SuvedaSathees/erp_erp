import { createServerFn } from "@tanstack/react-start";
import type { ManufacturingExcellenceRecord } from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "manufacturing-excellence";

export const INITIAL_MANUFACTURING_EXCELLENCE_RECORD: ManufacturingExcellenceRecord = {
  id: "",
  manufacturingExcellenceId: "",
  formCode: "",
  initiativeTitle: "",
  initiativeNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  manufacturingPlant: "",
  businessUnit: "",
  processOwner: "",
  startDate: "",
  targetCompletion: "",
  initiativeCategory: "",
  businessObjective: "",
  currentPerformance: "",
  targetPerformance: "",
  improvementStrategy: "",
  expectedBusinessBenefits: "",
  priority: "Medium",
  initiativeStatus: "",
  oeePercentage: 0,
  productivityIndex: 0,
  qualityPerformance: 0,
  deliveryPerformance: 0,
  costEfficiency: 0,
  safetyPerformance: 0,
  sustainabilityAssessmentScore: 0,
  operationalExcellenceScore: 0,
  leanManufacturing: false,
  sixSigmaProject: false,
  kaizenInitiative: false,
  tpmProgram: false,
  fiveSImplementation: false,
  valueStreamMapping: false,
  standardWork: false,
  improvementScore: 0,
  smartFactoryIntegration: false,
  aiManufacturingAnalytics: false,
  roboticsOptimization: false,
  iiotConnectivity: false,
  digitalTwin: false,
  predictiveMaintenance: false,
  energyOptimization: false,
  digitalExcellenceScore: 0,
  customerPpm: 0,
  firstPassYield: 0,
  processCapabilityCpk: "",
  capaStatus: "",
  auditCompliance: 0,
  regulatoryCompliance: false,
  qualityExcellenceScore: 0,
  energyConsumption: 0,
  carbonEmissions: 0,
  waterConsumption: 0,
  wasteReduction: 0,
  recyclingRate: 0,
  esgCompliance: false,
  sustainabilityScore: 0,
  aiPerformanceInsights: "",
  productivityForecast: "",
  predictiveQuality: "",
  costOptimizationText: "",
  riskPredictionText: "",
  aiRecommendations: "",
  aiExcellenceScore: 0,
  overallManufacturingExcellenceScore: 0,
  recommendation: "",
  attachments: [],
  manufacturingExcellenceManager: "",
  productionManager: "",
  qualityManager: "",
  maintenanceManager: "",
  operationsManager: "",
  plantHead: "",
  coo: "",
  cto: "",
  ceo: "",
  approvalDecision: "",
  reviewComments: "",
  approvalDate: "",
  reviewers: [{ id: "rev-mex-1", role: "Excellence Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-mex-2", role: "Production Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-mex-3", role: "Quality Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-mex-4", role: "Maintenance Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-mex-5", role: "Operations Manager", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-mex-6", role: "Plant Head", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-mex-7", role: "COO", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-mex-8", role: "CTO", person: "", decision: "Pending", date: "", comments: "" }, { id: "rev-mex-9", role: "CEO", person: "", decision: "Pending", date: "", comments: "" }],
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStage: "",
  auditTrail: [],
} as any;

export const getExcellenceRecordFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(INITIAL_MANUFACTURING_EXCELLENCE_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: INITIAL_MANUFACTURING_EXCELLENCE_RECORD };
});

export const saveExcellenceDraftFn = createServerFn({ method: "POST" })
  .validator((data: { input: any }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      projectName: data.input.initiativeTitle ?? data.input.projectName ?? "",
      ownerName: data.input.processOwner ?? data.input.ownerName ?? "",
      recordCode: data.input.manufacturingExcellenceId ?? data.input.id ?? "",
    };
    const result = (withDefaults(INITIAL_MANUFACTURING_EXCELLENCE_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitExcellenceReviewFn = createServerFn({ method: "POST" }).handler(async () => {
  const current = withDefaults(INITIAL_MANUFACTURING_EXCELLENCE_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (current?.id) {
    const result = (withDefaults(INITIAL_MANUFACTURING_EXCELLENCE_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
    return { success: true, data: result };
  }
  return { success: true, data: INITIAL_MANUFACTURING_EXCELLENCE_RECORD };
});

export const updateExcellenceDecisionFn = createServerFn({ method: "POST" })
  .validator((data: { decision: string; comments: string }) => data)
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_MANUFACTURING_EXCELLENCE_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(INITIAL_MANUFACTURING_EXCELLENCE_RECORD, await reviewDevelopmentFn({
        data: {
          id: current.id,
          decision: data.decision,
          comments: data.comments,
          reviewerRole: "Excellence Manager",
          reviewerName: currentUserName(),
        },
      })) as any);
      return { success: true, data: result };
    }
    return { success: true, data: INITIAL_MANUFACTURING_EXCELLENCE_RECORD };
  });
