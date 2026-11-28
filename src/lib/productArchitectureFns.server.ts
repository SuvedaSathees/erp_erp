import { createServerFn } from "@tanstack/react-start";
import type {
  ProductArchitectureApprovalDecision,
  ProductArchitectureFormInput,
  ProductArchitectureRecord,
  ProductArchitectureStage,
} from "@/services/types";
import {
  getDevelopmentRecordFn,
  listDevelopmentRecordsFn,
  saveDevelopmentDraftFn,
  submitDevelopmentFn,
  reviewDevelopmentFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "product-architecture";

export function calculateProductArchitectureScores(input: Partial<ProductArchitectureFormInput>) {
  const componentsCount = input.systemComponents ? input.systemComponents.split(",").length : 4;
  const functionalCoverage = Math.min(100, Math.max(70, Math.round(72 + componentsCount * 4)));
  const hwSwPresent = (input.hardwarePlatform ? 15 : 0) + (input.softwarePlatform ? 15 : 0) + (input.processingUnit ? 10 : 0);
  const technicalReadiness = Math.min(100, Math.max(70, Math.round(55 + hwSwPresent * 0.7)));
  const securityRiskScore = input.securityRiskScore ?? 92;
  const securityReadiness = Math.min(100, Math.max(65, Math.round(securityRiskScore * 0.95 + 4)));
  const protocolsCount = input.communicationProtocols?.length || 4;
  const standardsCount = input.standardsCompliance?.length || 4;
  const integrationReadiness = Math.min(100, Math.max(68, Math.round(60 + protocolsCount * 3.5 + standardsCount * 3)));
  const performanceScore = input.performanceScore ?? 88;
  const overallArchitectureScore = Math.round(
    functionalCoverage * 0.25 + technicalReadiness * 0.25 + securityReadiness * 0.2 + integrationReadiness * 0.15 + performanceScore * 0.15
  );
  const aiArchitectureQuality = Math.min(99, Math.max(75, Math.round(overallArchitectureScore * 0.98 + 3)));
  const aiScalabilityScore = Math.min(98, Math.max(72, Math.round(overallArchitectureScore * 0.96 + 3)));
  const aiSecurityAssessment = Math.min(99, Math.max(78, Math.round(securityReadiness * 0.98 + 2)));
  const aiOverallArchitectureScore = Math.round(aiArchitectureQuality * 0.4 + aiScalabilityScore * 0.3 + aiSecurityAssessment * 0.3);

  return {
    summary: { overallArchitectureScore, functionalCoverage, technicalReadiness, securityReadiness, integrationReadiness, performanceScore },
    aiAssessment: {
      aiOverallArchitectureScore, aiArchitectureQuality, aiScalabilityScore, aiSecurityAssessment,
      aiTechnologyRecommendation: input.aiAssessment?.aiTechnologyRecommendation || "Use Edge AI for Anomaly Detection",
      aiIntegrationAssessment: input.aiAssessment?.aiIntegrationAssessment || "Seamless with Cloud & ERP",
      aiRiskAnalysis: input.aiAssessment?.aiRiskAnalysis || "Low Risk",
    },
    keyHighlights: ["Microservices based scalable architecture", "Edge + Cloud hybrid deployment", "Compliant with IEC 61851, OCPP 1.6J", "Security by Design with end-to-end encryption"],
  };
}

const INITIAL_INPUT: ProductArchitectureFormInput = {
  architectureName: "",
  architectureVersion: "",
  businessUnit: "",
  systemArchitectId: "",
  systemArchitectName: "",
  systemArchitectAvatar: "",
  productName: "",
  architectureVision: "",
  architectureObjective: "",
  architectureScope: "",
  designPrinciples: [],
  architectureStyle: "",
  overallDiagramName: "",
  overallDiagramSize: "",
  systemName: "",
  systemComponents: "",
  subsystems: "",
  functionalBlocks: "",
  externalInterfaces: "",
  internalInterfaces: "",
  architectureStatusBadge: "",
  systemDiagramUrl: "",
  hardwarePlatform: "",
  processingUnit: "",
  sensors: [],
  actuators: [],
  powerElectronics: "",
  communicationInterfaces: [],
  hardwareConstraints: "",
  softwarePlatform: "",
  operatingSystem: "",
  firmwareComponents: "",
  middleware: "",
  applicationModules: "",
  apisAndServices: "",
  softwareConstraints: "",
  dataFlow: "",
  dataSources: "",
  databaseTechnology: "",
  communicationProtocols: [],
  cloudIntegration: "",
  edgeComputing: false,
  dataSecurity: "",
  externalSystems: "",
  erpIntegration: "",
  apiGateway: "",
  thirdPartyServices: "",
  standardsCompliance: [],
  integrationRisks: "",
  integrationStrategy: "",
  securityArchitecture: "",
  authenticationMethod: "",
  authorizationModel: "",
  encryptionStandard: "",
  regulatoryCompliance: [],
  cybersecurityControls: "",
  securityRiskScore: 0,
  expectedUsersDevices: "",
  throughput: "",
  latencyTarget: "",
  availabilityTarget: "",
  scalabilityStrategy: "",
  disasterRecoveryPlan: "",
  performanceScore: 0,
  aiAssessment: {
    aiOverallArchitectureScore: 0,
    aiArchitectureQuality: 0,
    aiScalabilityScore: 0,
    aiSecurityAssessment: 0,
    aiTechnologyRecommendation: "",
    aiIntegrationAssessment: "",
    aiRiskAnalysis: "",
  },
  attachments: [],
  reviewers: [{ id: "rev-1", role: "System Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Product Owner", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "Security Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "QA Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-6", role: "CTO", person: "", decision: "Pending", status: "Pending", date: "" }],
  approvalDecision: null,
  reviewComments: "",
  approvalDate: "",
};

const currentRecordDefault: ProductArchitectureRecord = {
  id: "",
  architectureId: "",
  formCode: "",
  architectureName: "",
  architectureVersion: "",
  status: "",
  currentStage: "",
  currentStageLabel: "",
  createdOn: "",
  linkedPrdId: "",
  linkedPrdTitle: "",
  linkedProductId: "",
  linkedProductName: "",
  linkedRoadmapId: "",
  linkedRoadmapName: "",
  businessUnit: "",
  systemArchitectId: "",
  systemArchitectName: "",
  systemArchitectAvatar: "",
  lastUpdated: "",
  dateCreated: "",
  lastModified: "",
  version: "1.0",
  stages: [],
  input: {
    architectureName: "",
    architectureVersion: "",
    businessUnit: "",
    systemArchitectId: "",
    systemArchitectName: "",
    systemArchitectAvatar: "",
    productName: "",
    architectureVision: "",
    architectureObjective: "",
    architectureScope: "",
    designPrinciples: [],
    architectureStyle: "",
    overallDiagramName: "",
    overallDiagramSize: "",
    systemName: "",
    systemComponents: "",
    subsystems: "",
    functionalBlocks: "",
    externalInterfaces: "",
    internalInterfaces: "",
    architectureStatusBadge: "",
    systemDiagramUrl: "",
    hardwarePlatform: "",
    processingUnit: "",
    sensors: [],
    actuators: [],
    powerElectronics: "",
    communicationInterfaces: [],
    hardwareConstraints: "",
    softwarePlatform: "",
    operatingSystem: "",
    firmwareComponents: "",
    middleware: "",
    applicationModules: "",
    apisAndServices: "",
    softwareConstraints: "",
    dataFlow: "",
    dataSources: "",
    databaseTechnology: "",
    communicationProtocols: [],
    cloudIntegration: "",
    edgeComputing: false,
    dataSecurity: "",
    externalSystems: "",
    erpIntegration: "",
    apiGateway: "",
    thirdPartyServices: "",
    standardsCompliance: [],
    integrationRisks: "",
    integrationStrategy: "",
    securityArchitecture: "",
    authenticationMethod: "",
    authorizationModel: "",
    encryptionStandard: "",
    regulatoryCompliance: [],
    cybersecurityControls: "",
    securityRiskScore: 0,
    expectedUsersDevices: "",
    throughput: "",
    latencyTarget: "",
    availabilityTarget: "",
    scalabilityStrategy: "",
    disasterRecoveryPlan: "",
    performanceScore: 0,
    aiAssessment: {
      aiOverallArchitectureScore: 0,
      aiArchitectureQuality: 0,
      aiScalabilityScore: 0,
      aiSecurityAssessment: 0,
      aiTechnologyRecommendation: "",
      aiIntegrationAssessment: "",
      aiRiskAnalysis: "",
    },
    attachments: [],
    reviewers: [{ id: "rev-1", role: "System Architect", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-2", role: "Product Owner", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-3", role: "Engineering Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-4", role: "Security Lead", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-5", role: "QA Manager", person: "", decision: "Pending", status: "Pending", date: "" }, { id: "rev-6", role: "CTO", person: "", decision: "Pending", status: "Pending", date: "" }],
    approvalDecision: null,
    reviewComments: "",
    approvalDate: "",
  },
  ...calculateProductArchitectureScores({}),
  linkedSystemDesignId: null,
  auditTrail: [],
} as any;

export const getProductArchitectureFn = createServerFn({ method: "GET" }).handler(async () => {
  const result = withDefaults(currentRecordDefault, await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } }));
  if (result) return { success: true, data: result };
  return { success: true, data: currentRecordDefault };
});

export const saveProductArchitectureDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: ProductArchitectureFormInput }) => data)
  .handler(async ({ data }) => {
    const record = {
      ...data.input,
      id: data.id,
      projectName: data.input.architectureName ?? "",
      ownerName: data.input.systemArchitectName ?? "",
    };
    const result = (withDefaults(currentRecordDefault, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record } })) as any);
    return { success: true, data: result };
  });

export const advanceProductArchitectureStageFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; targetStage: ProductArchitectureStage }) => data)
  .handler(async ({ data }) => {
    return { success: true, data: currentRecordDefault };
  });

export const submitProductArchitectureFn = createServerFn({ method: "POST" })
  .validator((data?: string) => data)
  .handler(async ({ data }) => {
    const id = data || currentRecordDefault.id;
    const result = (withDefaults(currentRecordDefault, await submitDevelopmentFn({ data: { moduleType: MODULE_TYPE, id } })) as any);
    return { success: true, data: result };
  });

export const reviewProductArchitectureFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: ProductArchitectureApprovalDecision; comments?: string }) => data)
  .handler(async ({ data }) => {
    const result = (withDefaults(currentRecordDefault, await reviewDevelopmentFn({
      data: {
        id: data.id,
        decision: data.decision,
        comments: data.comments,
        reviewerRole: "Executive Review Board",
        reviewerName: "Executive Review Board",
      },
    })) as any);
    return { success: true, data: result };
  });
