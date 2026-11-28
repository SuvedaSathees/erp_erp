import { createServerFn } from "@tanstack/react-start";
import type {
  RoutingRecord,
  RoutingFormInput,
  RoutingOperation,
  RoutingApprovalDecision,
  RoutingRecommendation,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "routing-development";

export const INITIAL_ROUTING_RECORD: RoutingRecord = {
  id: "",
  routingId: "",
  formCode: "",
  routingName: "",
  routingNumber: "",
  product: "",
  productRevision: "",
  processOwner: "",
  routingVersion: "",
  workflowStatus: "Draft",
  productFamily: "",
  productModel: "",
  manufacturingPlant: "",
  productionLine: "",
  routingDescription: "",
  lifecycleStage: "",
  productionType: "",
  priority: "Medium",
  routingReadinessScore: 0,
  resourceReadinessScore: 0,
  manufacturingReadinessScore: 0,
  qualityScore: 0,
  costScore: 0,
  overallReadinessScore: 0,
  totalOperationsCount: 0,
  totalSetupTimeMins: 0,
  totalCycleTimeMins: 0,
  totalLabourCount: 0,
  operations: [],
  requiredMachinesCount: 0,
  requiredToolsCount: 0,
  requiredFixturesCount: 0,
  requiredJigsCount: 0,
  requiredMachines: [],
  requiredTools: [],
  requiredFixtures: [],
  requiredJigs: [],
  operatorSkillLevel: "",
  capacityRequirementUnitsPerDay: 0,
  resourceAvailability: false,
  bomReference: "",
  workInstructionRef: "",
  sopRef: "",
  inspectionPlanRef: "",
  processValidationStatus: false,
  validationNotes: "",
  criticalOperations: [],
  inspectionPointsCount: 0,
  inspectionPointsNotes: "",
  spcRequired: false,
  traceabilityRequired: false,
  regulatoryStandards: [],
  qualityChecklistFile: "",
  machineCost: 0,
  labourCost: 0,
  toolingCost: 0,
  overheadCost: 0,
  totalRoutingCost: 0,
  targetCost: 0,
  costVariance: 0,
  aiAssessment: {
    healthScore: 0,
    routingOptimization: "",
    bottleneckPrediction: "",
    cycleTimeOptimization: "",
    resourceOptimization: "",
    productionRecommendation: "",
  },
  recommendation: "",
  approvalDecision: "",
  reviewers: [{ role: "Manufacturing Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Production Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Industrial Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Quality Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Planning Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Engineering Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
  attachments: [],
  createdBy: "",
  createdDate: "",
  effectiveDate: "",
  nextReviewDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStage: "",
  version: "1.0",
  auditTrail: [],
} as any;

export const getRoutingRecordFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(INITIAL_ROUTING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result as any };
  return { success: true, data: INITIAL_ROUTING_RECORD };
});

export const saveRoutingDraftFn = createServerFn({ method: "POST" })
  .validator((data: { record?: Partial<RoutingRecord>; input?: Partial<RoutingRecord> }) => ({ record: data.record ?? data.input ?? {} }))
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_ROUTING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? INITIAL_ROUTING_RECORD;
    const record = {
      ...base,
      ...data.record,
      projectName: (data.record as any).routingName ?? (base as any).routingName ?? "",
      ownerName: (data.record as any).processOwner ?? (base as any).processOwner ?? "Rahul Sharma",
      recordCode: (base as any).id ?? (base as any).routingId ?? "",
    };
    const result = (withDefaults(INITIAL_ROUTING_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitRoutingFn = createServerFn({ method: "POST" }).handler(async () => {
  const current = withDefaults(INITIAL_ROUTING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (current?.id) {
    const result = (withDefaults(INITIAL_ROUTING_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
    return { success: true, data: result as any };
  }
  return { success: true, data: INITIAL_ROUTING_RECORD };
});

export const addRoutingOperationFn = createServerFn({ method: "POST" })
  .validator((data: { operation: RoutingOperation }) => data)
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_ROUTING_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base: any = current ?? INITIAL_ROUTING_RECORD;
    const operations = [...(base.operations ?? []), data.operation];
    const record = {
      ...base,
      operations,
      totalOperationsCount: operations.length,
      projectName: base.routingName ?? "",
      ownerName: base.processOwner ?? "Rahul Sharma",
      recordCode: base.id ?? base.routingId ?? "",
    };
    const result = (withDefaults(INITIAL_ROUTING_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });
