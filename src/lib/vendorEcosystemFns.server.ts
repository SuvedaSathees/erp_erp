import { createServerFn } from "@tanstack/react-start";
import {
  getDevelopmentRecordFn,
  saveDevelopmentDraftFn,
} from "./developmentCrud.server";
import { withDefaults } from "./developmentTransform";

const MODULE_TYPE = "vendor-ecosystem";

const DEFAULT_RECORD: any = {
  vendorEcosystemId: "",
  formCode: "",
  vendorDevelopmentProject: "",
  vendorDevelopmentNumber: "",
  version: "1.0",
  workflowStatus: "Draft",
  businessUnit: "",
  vendorCategory: "",
  vendorDevelopmentManager: "",
  createdDate: "",
  lastModifiedDate: "",
  workflowStage: "",
  businessObjective: "",
  procurementObjective: "",
  commodityCategory: [],
  geographicCoverage: [],
  strategicImportance: "",
  lifecycleStage: "",
  priority: "Medium",
  vendorName: "",
  organizationType: "",
  companyRegistration: "",
  employeeStrength: 0,
  manufacturingLocations: [],
  certifications: [],
  annualTurnover: 0,
  vendorCapabilityScore: 0,
  financialStability: "",
  qualityCapability: "",
  productionCapacity: "",
  technologyCapability: "",
  deliveryCapability: "",
  esgCompliance: "",
  supplierAuditStatus: false,
  dueDiligenceCompleted: false,
  qualificationScore: 0,
  contractType: "",
  paymentTerms: "",
  pricingAgreement: "",
  annualProcurementValue: 0,
  creditPeriod: 0,
  contractValidity: "",
  ndaSigned: false,
  commercialScore: 0,
  erpIntegration: false,
  ediEnabled: false,
  inventoryVisibility: false,
  logisticsIntegration: false,
  vendorManagedInventory: false,
  forecastSharing: false,
  integrationReadinessScore: 0,
  isoCertifications: [],
  ppapApproved: false,
  apqpCompliance: false,
  pfmeaAvailable: false,
  controlPlanAvailable: false,
  capaProcess: false,
  supplierQualityScore: 0,
  onTimeDelivery: 0,
  supplierPpm: 0,
  leadTime: 0,
  overallPerformanceScore: 0,
  supplyRisk: "",
  financialRisk: "",
  geopoliticalRisk: "",
  singleSourceRisk: false,
  businessContinuityPlan: false,
  riskMitigationPlan: "",
  riskScore: 0,
  aiVendorRanking: "",
  aiCostOptimization: "",
  aiDemandForecast: "",
  aiSupplierRiskPrediction: "",
  aiAlternativeSupplierRecommendation: "",
  aiProcurementOptimization: "",
  aiVendorScore: 0,
  recommendation: "",
  approvals: [{ role: "Vendor Dev Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Procurement Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Supply Chain Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Quality Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Finance Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "Legal Manager", user: "", status: "Pending", date: "", comments: "" }, { role: "COO", user: "", status: "Pending", date: "", comments: "" }, { role: "CEO", user: "", status: "Pending", date: "", comments: "" }],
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
    projectName: record.vendorDevelopmentProject ?? "",
    ownerName: record.vendorDevelopmentManager ?? "",
    recordCode: record.id ?? record.vendorEcosystemId ?? "",
  };
  return withDefaults(DEFAULT_RECORD, await saveDevelopmentDraftFn({ data: { moduleType: MODULE_TYPE, record: r } })) as any;
}

export const getVendorEcosystemFn = createServerFn({ method: "GET" }).handler(
  async () => await getOrDefault(),
);

export const saveVendorEcosystemDraftFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; input: any }) => data)
  .handler(async ({ data }) => await saveRecord({ ...(await getOrDefault()), ...data.input }));

export const submitVendorEcosystemFn = createServerFn({ method: "POST" })
  .validator((data: string | undefined) => data)
  .handler(async () => {
    const c = await getOrDefault();
    c.workflowStatus = "Under Review";
    return await saveRecord(c);
  });

export const reviewVendorEcosystemFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; decision: string; comments?: string }) => data)
  .handler(async ({ data }) => {
    const c = await getOrDefault();
    c.approvalDecision = data.decision;
    c.reviewComments = data.comments ?? "";
    c.workflowStatus = data.decision === "approved" ? "Approved" : data.decision === "rejected" ? "Rejected" : c.workflowStatus;
    return await saveRecord(c);
  });
