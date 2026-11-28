import { createServerFn } from "@tanstack/react-start";
import type {
  CybersecurityApprovalDecision,
  CybersecurityFormInput,
  CybersecurityRecord,
  CybersecurityStatus,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

import { completionRecommendation, scoreSections } from "./formCompletion";
import { currentUserName } from "./actor.server";
const MODULE_TYPE = "cybersecurity-engineering";

/** Scores are form completion per section (share of fields filled in). */
export function calculateCybersecurityScores(input: Partial<CybersecurityFormInput>) {
  const { pct, overallPct } = scoreSections(input, {
    threat: {
      label: "Threat model",
      fields: ["securityProjectName", "businessObjective", "securityScope", "productCategory", "criticalityLevel", "targetDeployment", "threatModelConfig"],
    },
    architecture: { label: "Security architecture", fields: ["architectureConfig", "iamConfig"] },
    secureDev: { label: "Secure development", fields: ["secureDevConfig", "testingConfig"] },
    compliance: { label: "Compliance", fields: ["complianceConfig"] },
    monitoring: { label: "Monitoring", fields: ["monitoringConfig"] },
  });
  return {
    threatReadinessScore: pct.threat,
    architectureSecurityScore: pct.architecture,
    secureDevelopmentScore: pct.secureDev,
    governanceScore: pct.compliance,
    monitoringScore: pct.monitoring,
    overallCybersecurityScore: overallPct,
  };
}

export const DEFAULT_RECORD: CybersecurityRecord = {
  id: "",
  cybersecurityEngineeringId: "",
  formCode: "",
  securityProjectName: "",
  securityVersion: "",
  workflowStatus: "Draft",
  createdOn: "",
  dateCreated: "",
  lastModified: "",
  lastUpdated: "",
  linkedProductId: "",
  linkedSoftwareDevId: "",
  linkedCloudPlatformDevId: "",
  linkedEmbeddedSystemsDevId: "",
  linkedApiDevId: "",
  linkedAiModelDevId: "",
  linkedIotDevId: "",
  securityArchitectName: "",
  securityArchitectAvatar: "",
  businessObjective: "",
  securityScope: "",
  productCategory: "",
  criticalityLevel: "",
  targetDeployment: [],
  developmentStatus: "",
  threatReadinessScore: 0,
  architectureSecurityScore: 0,
  iamReadinessScore: 0,
  secureDevelopmentScore: 0,
  validationScore: 0,
  monitoringScore: 0,
  governanceScore: 0,
  overallCybersecurityScore: 0,
  threatModelConfig: {
    method: "",
    assetsIdentified: 0,
    attackSurface: "",
    threatScenariosCount: 0,
    riskRating: "",
    securityControlsProposed: 0,
    threatModelScore: 0,
  },
  architectureConfig: {
    securityArchitecture: "",
    zeroTrustApplied: false,
    networkSegmentation: "",
    secureCommunication: "",
    encryptionStandard: "",
    keyManagement: "",
    architectureSecurityScore: 0,
  },
  iamConfig: {
    authenticationMethod: "",
    mfaEnabled: false,
    authorizationModel: "",
    roleBasedAccessControl: false,
    certificateManagement: "",
    secretsManagement: "",
    iamReadinessScore: 0,
  },
  secureDevConfig: {
    secureCodingStandard: "",
    sastStatus: "",
    scaStatus: "",
    dependencyScanning: false,
    codeReviewCompleted: false,
    vulnerabilitiesFoundCount: 0,
    secureDevelopmentScore: 0,
  },
  testingConfig: {
    dastStatus: "",
    penetrationTesting: "",
    apiSecurityTesting: "",
    firmwareSecurityTesting: "",
    iotSecurityTesting: "",
    complianceValidation: "",
    validationScore: 0,
  },
  monitoringConfig: {
    siemPlatform: "",
    logManagement: "",
    threatIntelligence: "",
    incidentResponsePlan: "",
    vulnerabilityManagement: "",
    securityDashboardStatus: "",
    monitoringScore: 0,
  },
  complianceConfig: {
    applicableStandards: [],
    privacyCompliance: "",
    riskAssessmentFile: "",
    auditSchedule: "",
    complianceStatus: "",
    residualRisk: "",
    governanceScore: 0,
  },
  aiAssessment: {
    aiThreatDetectionScore: 0,
    aiVulnerabilityAnalysis: "",
    aiSecurityRecommendationsCount: 0,
    aiComplianceReview: "",
    aiRiskPrediction: "",
    aiOverallSecurityScore: 0,
  },
  readinessSummary: {
    threatReadiness: 0,
    architectureSecurityScore: 0,
    secureDevelopmentScore: 0,
    complianceScore: 0,
    overallCybersecurityScore: 0,
    recommendation: "",
  },
  attachments: [],
  reviewers: [{ role: "Security Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Software Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Cloud Architect", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Embedded Systems Lead", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "QA Manager", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "Compliance Officer", person: "", avatar: "", decision: "Pending", date: "", comments: "" }, { role: "CTO", person: "", avatar: "", decision: "Pending", date: "", comments: "" }],
  approvalDecision: "",
  approvalDate: "",
  reviewComments: "",
  auditTrail: [],
} as any;


export const getCybersecurityEngineeringFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ success: boolean; data: CybersecurityRecord }> => {
    const result = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (result) return { success: true, data: result as any };
    return { success: true, data: DEFAULT_RECORD };
  }
);

export const saveCybersecurityEngineeringDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: Partial<CybersecurityFormInput> }) => data)
  .handler(async ({ data }): Promise<{ success: boolean; data: CybersecurityRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    const base = current ?? DEFAULT_RECORD;
    const updatedInput = { ...(base as any).input, ...data.input };
    const scores = calculateCybersecurityScores(updatedInput);
    const record = {
      ...base,
      input: updatedInput,
      ...scores,
      projectName: (base as any).securityProjectName ?? "",
      ownerName: (base as any).securityArchitectName ?? "",
      recordCode: (base as any).id ?? (base as any).cybersecurityEngineeringId ?? "",
    };
    const result = (withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result as any };
  });

export const submitCybersecurityEngineeringFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async (): Promise<{ success: boolean; data: CybersecurityRecord }> => {
    const current = withDefaults(DEFAULT_RECORD, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
    if (current?.id) {
      const result = (withDefaults(DEFAULT_RECORD, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id: current.id } })) as any);
      return { success: true, data: result as any };
    }
    return { success: true, data: DEFAULT_RECORD };
  });

export const reviewCybersecurityEngineeringFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id: string;
      decision: CybersecurityApprovalDecision;
      comments?: string;
    }) => data
  )
  .handler(async ({ data }): Promise<{ success: boolean; data: CybersecurityRecord }> => {
    const result = (withDefaults(DEFAULT_RECORD, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Security Review Board",
        reviewerName: currentUserName(),
      },
    })) as any);
    return { success: true, data: result as any };
  });
