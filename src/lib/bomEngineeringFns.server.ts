import { createServerFn } from "@tanstack/react-start";
import type {
  BomEngineeringRecord,
  BomFormInput,
  BomItemNode,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "bom-engineering";

export const INITIAL_BOM_RECORD: BomEngineeringRecord = {
  id: "",
  bomId: "",
  formCode: "",
  bomName: "",
  bomNumber: "",
  product: "",
  productRevision: "",
  bomType: "",
  processOwner: "",
  workflowStatus: "Draft",
  productFamily: "",
  productModel: "",
  productVariant: "",
  assemblyLevel: 0,
  parentAssembly: "",
  bomDescription: "",
  lifecycleStage: "",
  priority: "Medium",
  completenessScore: 0,
  materialAvailabilityScore: 0,
  manufacturingReadinessScore: 0,
  qualityReadinessScore: 0,
  costScore: 0,
  overallReadinessScore: 0,
  totalItemsCount: 0,
  items: [],
  materialGrade: "",
  materialSpecification: "",
  manufacturer: "",
  approvedVendor: "",
  leadTimeDays: 0,
  rohsReachCompliant: false,
  manufacturingProcess: "",
  makeBuyDecision: "",
  assemblySequenceFile: "",
  toolingRequirements: [],
  workInstructionRef: "",
  manufacturingNotes: "",
  criticalComponents: [],
  inspectionRequirement: "",
  regulatoryStandards: [],
  traceabilityRequired: false,
  complianceChecklist: [],
  materialCost: 0,
  manufacturingCost: 0,
  purchasedComponentCost: 0,
  totalBomCost: 0,
  targetCost: 0,
  costVariance: 0,
  aiInsights: {
    duplicateDetection: "",
    costOptimization: "",
    alternateRecommendation: "",
    supplyRiskPrediction: "",
    designImprovement: "",
    healthScore: 0,
  },
  recommendation: "",
  approvalDecision: "",
  reviewers: [{ role: "Design Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Manufacturing Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Procurement Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Quality Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Cost Engineer", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Supply Chain Manager", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "Engineering Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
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

export const getBomRecordFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(INITIAL_BOM_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: INITIAL_BOM_RECORD };
});

export const saveBomDraftFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => data as { input: BomFormInput })
  .handler(async ({ data }) => {
    const record = {
      ...(data.input as any),
      projectName: (data.input as any).bomName ?? "",
      ownerName: (data.input as any).processOwner ?? "",
      recordCode: (data.input as any).id ?? (data.input as any).bomId ?? "",
    };
    const result = (withDefaults(INITIAL_BOM_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitBomFn = createServerFn({ method: "POST" }).handler(async () => {
  const current = withDefaults(INITIAL_BOM_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (current?.id) {
    const result = (withDefaults(INITIAL_BOM_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
    return { success: true, data: result };
  }
  return { success: true, data: INITIAL_BOM_RECORD };
});

export const addBomItemFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => data as Omit<BomItemNode, "id">)
  .handler(async ({ data }) => {
    const current = withDefaults(INITIAL_BOM_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (!current) return { success: true, data: INITIAL_BOM_RECORD };
    const newItem: BomItemNode = { ...data, id: `item-${Date.now()}` } as any;
    const updatedItems = [...(current.items ?? []), newItem];
    const newTotalCost = updatedItems.reduce((acc: number, curr: any) => acc + (curr.totalCost ?? 0), 0);
    const record = {
      ...current,
      items: updatedItems,
      totalItemsCount: updatedItems.length,
      totalBomCost: newTotalCost,
      costVariance: newTotalCost - (current.targetCost ?? 0),
      projectName: current.bomName ?? "",
      ownerName: current.processOwner ?? "",
      recordCode: current.id ?? current.bomId ?? "",
    };
    const result = (withDefaults(INITIAL_BOM_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });
