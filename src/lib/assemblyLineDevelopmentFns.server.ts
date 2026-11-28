import { createServerFn } from "@tanstack/react-start";
import type { AssemblyLineRecord } from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { currentUserName } from "./actor.server";
const MODULE_TYPE = "assembly-line-development";

export function calculateAssemblyLineScores(record: Partial<AssemblyLineRecord>) {
  const layoutScore = record.layoutDesignScore ?? 88;
  const workstationScore = record.workstationReadinessScore ?? 86;
  const validationScore = record.validationScore ?? 85;
  const automationScore = record.automationScore ?? 87;
  const performanceScore = record.performanceScore ?? 86;
  const aiScore = record.aiReadinessScore ?? 88;

  const overallScore = Math.round(
    layoutScore * 0.25 +
      workstationScore * 0.15 +
      validationScore * 0.20 +
      automationScore * 0.20 +
      performanceScore * 0.20
  );

  return {
    layoutDesignScore: layoutScore,
    workstationReadinessScore: workstationScore,
    validationScore,
    automationScore,
    performanceScore,
    aiReadinessScore: aiScore,
    overallAssemblyReadiness: overallScore,
  };
}

export const DEFAULT_ASSEMBLY_LINE_RECORD: AssemblyLineRecord = {
  id: "",
  assemblyLineId: "",
  formCode: "",
  projectName: "",
  assemblyLineVersion: "",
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
  linkedProductionEngineering: {
    id: "",
    code: "",
  },
  assemblyLineEngineer: {
    name: "",
    avatar: "",
    email: "",
  },
  manufacturingPlant: "",
  productionLine: "",
  nextReviewDate: "",
  productFamily: "",
  assemblyLineType: "",
  productionObjective: "",
  developmentStage: "",
  priority: "Medium",
  factoryLayout: "",
  assemblyLineLayout: "",
  workstationLayoutFile: "",
  materialFlowDiagram: "",
  lineConfiguration: "",
  numberOfWorkstations: 0,
  layoutDesignScore: 0,
  workstationList: "",
  workInstructions: "",
  cycleTimePerStation: 0,
  operatorRequirement: 0,
  machineAllocation: [],
  ergonomicAssessment: "",
  workstationReadinessScore: 0,
  taktTime: 0,
  lineBalancingCompleted: false,
  bottleneckAnalysis: "",
  pilotLineRun: false,
  throughputValidation: false,
  validationRemarks: "",
  validationChecklist: [],
  validationScore: 0,
  automationLevel: "",
  robotStations: 0,
  visionInspection: false,
  pokaYoke: false,
  inlineTesting: false,
  qualityGates: "",
  automationScore: 0,
  plannedOutput: 0,
  lineCapacity: 0,
  oeeTarget: 0,
  yieldTarget: 0,
  scrapTarget: 0,
  overallEfficiency: 0,
  performanceScore: 0,
  kpiTrend: [],
  aiLineOptimization: "",
  aiBottleneckPrediction: "",
  aiResourceUtilization: "",
  aiMaintenanceSuggestions: "",
  aiProductivityRecommendations: "",
  aiReadinessScore: 0,
  overallAssemblyReadiness: 0,
  recommendation: "",
  attachments: [],
  reviewers: [{ id: "rev-1", role: "Assembly Line Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-2", role: "Production Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-3", role: "Manufacturing Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-4", role: "Quality Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-5", role: "Industrial Engg. Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-6", role: "Plant Head", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-7", role: "COO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }, { id: "rev-8", role: "CEO", person: "", decision: "Pending", date: "", comments: "", status: "Pending" }],
  approvalDecision: "",
  reviewComments: "",
  approvalDate: "",
  createdBy: "",
  createdDate: "",
  lastModifiedBy: "",
  lastModifiedDate: "",
  workflowStageLabel: "",
  timeline: [],
  auditTrail: [],
} as any;

export const getAssemblyLineFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(DEFAULT_ASSEMBLY_LINE_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: DEFAULT_ASSEMBLY_LINE_RECORD };
});

export const saveAssemblyLineDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      projectName: data.input.projectName ?? "",
      ownerName: data.input.assemblyLineEngineer?.name ?? data.input.ownerName ?? "",
      recordCode: data.input.assemblyLineId ?? data.input.id ?? "",
    };
    const result = (withDefaults(DEFAULT_ASSEMBLY_LINE_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const submitAssemblyLineFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async () => {
    const current = withDefaults(DEFAULT_ASSEMBLY_LINE_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_ASSEMBLY_LINE_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result };
    }
    return { success: true, data: DEFAULT_ASSEMBLY_LINE_RECORD };
  });

export const reviewAssemblyLineFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const result = (withDefaults(DEFAULT_ASSEMBLY_LINE_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Assembly Line Engineer",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result };
  });
