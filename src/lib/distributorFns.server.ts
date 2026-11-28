import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "distributor";

const DEFAULT_RECORD: any = {
  distributorId: "",
  formCode: "",
  distributorProject: "",
  distributorNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  productService: "",
  distributorDevelopmentManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  distributionObjective: "",
  distributorType: "",
  productCategory: "",
  geographicCoverage: [],
  salesChannelRef: "",
  lifecycleStage: "",
  priority: "Medium",
  distributorName: "",
  businessType: "",
  companyRegistration: "",
  yearsInBusiness: 0,
  annualTurnover: 0,
  warehouses: 0,
  distributionFleet: 0,
  existingBrands: [],
  coverageStates: [],
  distributorCapabilityScore: 0,
  financialCapability: "",
  logisticsCapability: "",
  salesCapability: "",
  technicalCapability: "",
  dueDiligenceStatus: false,
  backgroundVerification: false,
  creditAssessment: false,
  qualificationScore: 0,
  pricingStrategyRef: "",
  revenueModelRef: "",
  distributorMargin: 0,
  creditLimit: 0,
  paymentTerms: "",
  annualPurchaseCommitment: 0,
  salesTarget: 0,
  commercialScore: 0,
  warehouseReady: false,
  distributionFleetReady: false,
  erpIntegrationCompleted: false,
  reverseLogisticsAvailable: false,
  inventoryAllocation: 0,
  safetyStockLevel: 0,
  operationalReadinessScore: 0,
  salesTrainingCompleted: false,
  productTrainingCompleted: false,
  logisticsTrainingCompleted: false,
  erpTrainingCompleted: false,
  distributorHandbookIssued: false,
  certificationLevel: "",
  trainingScore: 0,
  monthlySalesTarget: 0,
  orderFulfillmentRate: 0,
  inventoryTurnoverRatio: 0,
  onTimeDelivery: 0,
  customerSatisfactionScore: 0,
  distributionCoverage: 0,
  revenueAchievement: 0,
  performanceScore: 0,
  aiTerritoryRecommendation: "",
  aiInventoryOptimization: "",
  aiDemandForecast: "",
  aiLogisticsOptimization: "",
  aiRevenuePrediction: "",
  aiDistributorRecommendation: "",
  aiDistributorScore: 0,
  recommendation: "",
  approvals: [{ role: "Distributor Dev Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Sales Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Supply Chain Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Operations Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.distributorProject ?? "",
    ownerName: record.distributorDevelopmentManager ?? "",
    recordCode: record.id ?? record.distributorId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getDistributorFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveDistributorDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitDistributorFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewDistributorFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const c = await getOrDefault();
    c.approvalDecision = data.decision;
    c.reviewComments = data.comments ?? "";
    c.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : c.workflowStatus;
    return await saveRecord(c);
  });
