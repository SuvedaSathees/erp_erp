import { createServerFn } from "@tanstack/react-start";
import type {
  TestingApprovalDecision,
  TestingFormInput,
  TestingValidationRecord,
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
const MODULE_TYPE = "testing-validation";

export function calculateQualityScores(input: Partial<TestingFormInput>) {
  const functional = 90;
  const reliability = 92;
  const compliance = 93;
  const validation = 89;
  const overallScore = Math.round(functional * 0.25 + reliability * 0.25 + compliance * 0.25 + validation * 0.25);
  return { functionalScore: functional, reliabilityScore: reliability, complianceScore: compliance, validationScore: validation, overallQualityScore: overallScore };
}

export const DEFAULT_RECORD: TestingValidationRecord = {
  id: "",
  testingValidationId: "",
  formCode: "",
  testProjectName: "",
  testVersion: "",
  workflowStatus: "Draft",
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProductId: "",
  linkedPrototypeId: "",
  linkedSimulationId: "",
  testEngineerName: "",
  testEngineerAvatar: "",
  qaEngineerName: "",
  qaEngineerAvatar: "",
  testEnvironment: "",
  developmentStage: "",
  priority: "Medium",
  productName: "",
  testObjective: "",
  productCategory: "",
  testScope: "",
  functionalScore: 0,
  reliabilityScore: 0,
  complianceScore: 0,
  validationScore: 0,
  overallQualityScore: 0,
  planningConfig: {
    testStrategy: "",
    testPlanFile: "",
    testCasesFile: "",
    acceptanceCriteria: "",
    resourceAllocation: "",
    planningScore: 0,
  },
  prototypeEquipmentConfig: {
    prototypeVersion: "",
    equipmentUsedCount: 0,
    testLaboratory: "",
    environmentalConditions: "",
    calibrationCertificateFile: "",
    equipmentReadiness: "",
    readinessScore: 0,
    equipmentList: [],
  },
  functionalConfig: {
    functionalTestStatus: "",
    electricalTestStatus: "",
    mechanicalTestStatus: "",
    firmwareTestStatus: "",
    softwareTestStatus: "",
    passFailSummary: "",
    functionalScore: 0,
    testCases: [],
  },
  performanceConfig: {
    performanceTestStatus: "",
    loadTestStatus: "",
    thermalTestStatus: "",
    efficiencyTestStatus: "",
    enduranceTestStatus: "",
    reliabilityTestStatus: "",
    mtbfEstimate: "",
    reliabilityScore: 0,
  },
  safetyComplianceConfig: {
    electricalSafetyStatus: "",
    emcEmiTestStatus: "",
    ipRatingTestStatus: "",
    environmentalTestStatus: "",
    cybersecurityValidationStatus: "",
    regulatoryStandards: [],
    complianceScore: 0,
  },
  resultsConfig: {
    testResultsFile: "",
    defectsIdentifiedCount: 0,
    criticalIssuesCount: 0,
    validationReportFile: "",
    prototypeCorrelationPct: 0,
    customerRequirementCompliancePct: 0,
    validationScore: 0,
    defectsList: [],
  },
  aiAssessment: {
    aiTestAnalysis: "",
    aiDefectPrediction: "",
    aiReliabilityPrediction: "",
    aiComplianceAssessment: "",
    aiImprovementSuggestions: "",
    aiValidationScore: 0,
  },
  readinessSummary: {
    functionalScore: 0,
    reliabilityScore: 0,
    complianceScore: 0,
    validationScore: 0,
    overallQualityScore: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ role: "Test Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "QA Engineer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Compliance Officer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "R&D Head", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CTO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }],
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;


export const getTestingValidationFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: TestingValidationRecord }> => {
    const result = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_RECORD };
  }
);

export const saveTestingValidationDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<TestingFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: TestingValidationRecord }> => {
    const record = {
      ...data.input,
      id: data.id,
      projectName: (data.input as any).testProjectName ?? "",
      ownerName: (data.input as any).testEngineerName ?? "",
    };
    const result = (withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitTestingValidationFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: TestingValidationRecord }> => {
    const id = data || DEFAULT_RECORD.id;
    const result = (withDefaults(DEFAULT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id } })) as any);
    return { success: true, data: result as any };
  });

export const reviewTestingValidationFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: TestingApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: TestingValidationRecord }> => {
    const result = (withDefaults(DEFAULT_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "QA Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
