import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "dealer-network";

const DEFAULT_RECORD: any = {
  dealerNetworkId: "",
  formCode: "",
  dealerProject: "",
  dealerNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  productService: "",
  dealerDevelopmentManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  dealerNetworkObjective: "",
  dealerType: "",
  productCategory: "",
  geographicCoverage: [],
  salesChannelRef: "",
  lifecycleStage: "",
  priority: "Medium",
  dealerName: "",
  businessType: "",
  companyRegistration: "",
  yearsInBusiness: 0,
  annualTurnover: 0,
  existingBrandsHandled: [],
  numberOfBranches: 0,
  dealerCapabilityScore: 0,
  financialCapability: "",
  technicalCapability: "",
  salesCapability: "",
  serviceCapability: "",
  infrastructureReadiness: "",
  dueDiligenceStatus: false,
  backgroundVerification: false,
  qualificationScore: 0,
  pricingStrategyRef: "",
  dealerMargin: 0,
  salesIncentivePlan: "",
  creditLimit: 0,
  paymentTerms: "",
  annualSalesTarget: 0,
  commercialScore: 0,
  showroomReady: false,
  warehouseReady: false,
  serviceCenterReady: false,
  demoEquipmentInstalled: false,
  inventoryAllocation: 0,
  erpIntegrationCompleted: false,
  operationalReadinessScore: 0,
  salesTrainingCompleted: false,
  technicalTrainingCompleted: false,
  serviceCertification: "",
  productKnowledgeAssessment: 0,
  dealerHandbookIssued: false,
  trainingCompletionDate: "",
  trainingScore: 0,
  monthlySalesTarget: 0,
  leadConversionRate: 0,
  customerSatisfactionScore: 0,
  warrantyClaimRate: 0,
  serviceSlaAchievement: 0,
  dealerPerformanceRating: 0,
  performanceScore: 0,
  aiDealerSuitability: "",
  aiTerritoryRecommendation: "",
  aiRevenueForecast: "",
  aiInventoryRecommendation: "",
  aiPerformancePrediction: "",
  aiExpansionRecommendation: "",
  aiDealerIntelligenceScore: 0,
  recommendation: "",
  overallRemark: "",
  approvals: [{ role: "Dealer Dev Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Sales Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Operations Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Service Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
  userDecision: "",
  userReviewComments: "",
  userApprovalDate: "",
  attachments: [],
  activityHistory: [],
};

async function getOrDefault(): Promise<any> {
  const result = await getDevelopmentRecordFn({ data: { moduleType: MODULE_TYPE } });
  return (withDefaults(DEFAULT_RECORD, result) as any) ?? DEFAULT_RECORD;
}

async function saveRecord(record: any): Promise<any> {
  const r = {
    ...record,
    projectName: record.dealerProject ?? "",
    ownerName: record.dealerDevelopmentManager ?? "",
    recordCode: record.id ?? record.dealerNetworkId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getDealerNetworkFn = createServerFn({ method: "GET" }).handler(async () => {
  return await getOrDefault();
});

export const saveDealerNetworkDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    return await saveRecord({ ...current, ...data.input });
  });

export const submitDealerNetworkFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const current = await getOrDefault();
    current.workflowStatus = "Under Review";
    return await saveRecord(current);
  });

export const reviewDealerNetworkFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const current = await getOrDefault();
    current.approvalDecision = data.decision;
    current.reviewComments = data.comments ?? "";
    current.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : current.workflowStatus;
    return await saveRecord(current);
  });
