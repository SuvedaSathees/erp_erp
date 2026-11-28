/**
 * Sustainability Management Service
 * Magnertia ERP - Management → Sustainability Management
 *
 * Implements data structures and state for the 9 submodules:
 * 1. Overview (Unified Executive Command Center)
 * 2. ESG (Environmental, Social, Governance Program)
 * 3. Carbon Footprint (Corporate GHG Inventory, Scopes 1-3)
 * 4. Energy Monitoring (Real-Time EMS, Meters, Hierarchy)
 * 5. Water Management (Intake, Consumption, ZLD, Quality)
 * 6. Waste Management (Generation, Segregation, Manifests, Landfill)
 * 7. Recycling Management (Materials, Sorting, Reprocessing, Value Recovery)
 * 8. Environmental Compliance (Permits, Consent Conditions, Stack/Effluent Testing, NCRs)
 * 9. Sustainability Reporting (7-Step Publication Workflow, Materiality, Frameworks)
 */

// 1. ESG Master
export interface ESGProgramMaster {
  esgId: string;
  referenceNo: string;
  programName: string;
  frameworks: string[];
  pillars: ("Environmental" | "Social" | "Governance")[];
  category: string;
  organization: string;
  businessFunction: string;
  sitePlant: string;
  owner: { name: string; avatar: string; role: string };
  coordinator: { name: string; avatar: string; role: string };
  reportingPeriod: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  materiality: "Low" | "Moderate" | "High" | "Critical";
  status: "Draft" | "Active" | "Under Review" | "Approved" | "Archived";
  confidentiality: "Public" | "Internal" | "Confidential" | "Restricted";
  description: string;
  scorecard: {
    environmental: number;
    social: number;
    governance: number;
    overall: number;
  };
}

// 2. Carbon Footprint Master
export interface CarbonFootprintMaster {
  footprintId: string;
  referenceNo: string;
  programName: string;
  assessmentType: string;
  reportingFramework: string;
  reportingPeriod: string;
  organization: string;
  sitePlant: string;
  businessFunction: string;
  boundaryType: "Operational Control" | "Financial Control" | "Equity Share";
  carbonOwner: { name: string; avatar: string; role: string };
  carbonCoordinator: { name: string; avatar: string; role: string };
  baseYear: number;
  currency: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  materiality: "Low" | "Moderate" | "High" | "Critical";
  confidentiality: "Public" | "Internal" | "Confidential";
  status: "Draft" | "Active" | "In Review" | "Verified";
  description: string;
  metrics: {
    totalEmissions: number; // tCO2e
    scope1: number;
    scope2: number;
    scope3: number;
    removals: number;
    netEmissions: number;
    intensity: number; // kgCO2e/unit
    reductionPct: number;
    baseline2023: number;
    target2030: number;
  };
}

// 3. Energy Monitoring Master
export interface EnergyMonitoringMaster {
  energyId: string;
  referenceNo: string;
  programName: string;
  monitoringType: string;
  organization: string;
  sitePlant: string;
  department: string;
  reportingPeriod: string;
  baseYear: number;
  energyOwner: { name: string; avatar: string; role: string };
  coordinator: { name: string; avatar: string; role: string };
  status: "Active" | "Maintenance" | "Under Review";
  confidentiality: "Internal" | "Confidential";
  description: string;
  metrics: {
    totalConsumptionGWh: number;
    renewableEnergyPct: number;
    energyCostLakhs: number;
    energyIntensityKWhPerUnit: number;
    peakDemandKW: number;
    carbonEmissionsTCO2e: number;
  };
}

// 4. Water Management Master
export interface WaterManagementMaster {
  waterId: string;
  referenceNo: string;
  programName: string;
  monitoringType: string;
  waterFramework: string;
  organization: string;
  sitePlant: string;
  buildingArea: string;
  department: string;
  waterOwner: { name: string; avatar: string; role: string };
  waterCoordinator: { name: string; avatar: string; role: string };
  reportingPeriod: string;
  baseYear: number;
  waterStressClassification: "Low" | "Medium" | "High" | "Critical";
  status: "Active" | "Under Review" | "Closed";
  confidentiality: "Internal" | "Public";
  description: string;
  metrics: {
    totalIntakeML: number;
    consumptionML: number;
    recycledWaterPct: number;
    freshwaterML: number;
    dischargeML: number;
    waterIntensityLPerUnit: number;
    waterCostLakhs: number;
    compliancePct: number;
  };
}

// 5. Waste Management Master
export interface WasteManagementMaster {
  wasteId: string;
  referenceNo: string;
  programName: string;
  monitoringType: string;
  organization: string;
  sitePlant: string;
  department: string;
  reportingPeriod: string;
  baseYear: number;
  wasteOwner: { name: string; avatar: string; role: string };
  coordinator: { name: string; avatar: string; role: string };
  priority: "Low" | "Medium" | "High" | "Critical";
  status: "Active" | "Under Review" | "Archived";
  confidentiality: "Internal" | "Public";
  description: string;
  metrics: {
    totalGeneratedTonnes: number;
    recyclingRatePct: number;
    recoveryRatePct: number;
    toLandfillPct: number;
    wasteIntensityKgPerUnit: number;
    wasteCostLakhs: number;
    hazardousTonnes: number;
    recyclableTonnes: number;
    landfillDiversionPct: number;
    compliancePct: number;
  };
}

// 6. Recycling Management Master
export interface RecyclingManagementMaster {
  recyclingId: string;
  referenceNo: string;
  programName: string;
  recyclingType: string;
  organization: string;
  sitePlant: string;
  department: string;
  reportingPeriod: string;
  baseYear: number;
  recyclingOwner: { name: string; avatar: string; role: string };
  coordinator: { name: string; avatar: string; role: string };
  priority: "Low" | "Medium" | "High" | "Critical";
  status: "Active" | "Under Review" | "Closed";
  confidentiality: "Internal" | "Public";
  description: string;
  metrics: {
    totalRecyclableTonnes: number;
    recyclingRatePct: number;
    recoveryRatePct: number;
    recycledOutputTonnes: number;
    materialValueRecoveredLakhs: number;
    landfillDiversionPct: number;
    virginMaterialAvoidedTonnes: number;
    emissionsAvoidedTCO2e: number;
  };
}

// 7. Environmental Compliance Master
export interface EnvironmentalComplianceMaster {
  complianceId: string;
  referenceNo: string;
  programName: string;
  complianceType: string;
  organization: string;
  sitePlant: string;
  department: string;
  reportingPeriod: string;
  baseYear: number;
  complianceOwner: { name: string; avatar: string; role: string };
  coordinator: { name: string; avatar: string; role: string };
  priority: "Low" | "Medium" | "High" | "Critical";
  overallStatus: "Compliant" | "Action Required" | "Non-Compliant";
  confidentiality: "Internal" | "Public";
  description: string;
  metrics: {
    totalRequirements: number;
    complianceRatePct: number;
    activePermits: number;
    expiringPermits: number;
    monitoringRecords: number;
    openNCRs: number;
    openCAPAs: number;
    environmentalIncidents: number;
  };
}

// 8. Sustainability Reporting Master
export interface SustainabilityReportingMaster {
  reportId: string;
  referenceNo: string;
  reportTitle: string;
  complianceType: string;
  reportingFrameworks: string[];
  reportingPeriod: string;
  reportingYear: number;
  organization: string;
  sitePlant: string;
  reportOwner: { name: string; avatar: string; role: string };
  coordinator: { name: string; avatar: string; role: string };
  consolidationMethod: string;
  assuranceLevel: "None" | "Limited" | "Reasonable";
  overallStatus: "Draft" | "In Progress" | "Under Review" | "Approved" | "Published";
  confidentiality: "Internal" | "Public" | "Confidential";
  description: string;
  metrics: {
    activeReports: number;
    kpiDataPoints: number;
    dataCompletenessPct: number;
    targetsOnTrack: string;
    initiativesCount: number;
    assuranceCoveragePct: number;
  };
}

export interface SustainabilityReport {
  id: string;
  reportCode: string;
  title: string;
  submodule: string;
  framework: string;
  frequency: "Monthly" | "Quarterly" | "Annual" | "On-Demand";
  period: string;
  lastGenerated: string;
  generatedBy: string;
  status: "Published" | "In Progress" | "Draft" | "Verified";
  assuranceStatus: "Third-Party Assured" | "Internally Verified" | "Pending Assurance" | "Self-Declared";
  fileSize: string;
  description: string;
  keyKPIs: { label: string; value: string; variance?: string }[];
}

// ---------------- MOCK DATA COLLECTIONS ---------------- //

export const mockESGProgram: ESGProgramMaster = {
  esgId: "",
  referenceNo: "",
  programName: "",
  frameworks: [],
  pillars: [],
  category: "Sustainability Program",
  organization: "",
  businessFunction: "",
  sitePlant: "",
  owner: { name: "", avatar: "AK", role: "" },
  coordinator: { name: "", avatar: "RS", role: "" },
  reportingPeriod: "",
  priority: "High",
  materiality: "Critical",
  status: "Active",
  confidentiality: "Internal",
  description:
    "",
  scorecard: {
    environmental: 0,
    social: 0,
    governance: 0,
    overall: 0,
  },
};

export const mockCarbonFootprint: CarbonFootprintMaster = {
  footprintId: "",
  referenceNo: "",
  programName: "",
  assessmentType: "Organizational Carbon Footprint",
  reportingFramework: "",
  reportingPeriod: "",
  organization: "",
  sitePlant: "",
  businessFunction: "",
  boundaryType: "Operational Control",
  carbonOwner: { name: "", avatar: "AK", role: "" },
  carbonCoordinator: { name: "", avatar: "RS", role: "" },
  baseYear: 0,
  currency: "INR",
  priority: "High",
  materiality: "High",
  confidentiality: "Internal",
  status: "Active",
  description:
    "",
  metrics: {
    totalEmissions: 0,
    scope1: 0,
    scope2: 0,
    scope3: 0,
    removals: 0,
    netEmissions: 0,
    intensity: 0,
    reductionPct: 0,
    baseline2023: 0,
    target2030: 0,
  },
};

export const mockEnergyMonitoring: EnergyMonitoringMaster = {
  energyId: "",
  referenceNo: "",
  programName: "",
  monitoringType: "Facility Energy Monitoring",
  organization: "",
  sitePlant: "",
  department: "",
  reportingPeriod: "",
  baseYear: 0,
  energyOwner: { name: "", avatar: "AK", role: "" },
  coordinator: { name: "", avatar: "RS", role: "" },
  status: "Active",
  confidentiality: "Internal",
  description:
    "",
  metrics: {
    totalConsumptionGWh: 0,
    renewableEnergyPct: 0,
    energyCostLakhs: 0,
    energyIntensityKWhPerUnit: 0,
    peakDemandKW: 0,
    carbonEmissionsTCO2e: 0,
  },
};

export const mockWaterManagement: WaterManagementMaster = {
  waterId: "",
  referenceNo: "",
  programName: "",
  monitoringType: "Facility Water Monitoring",
  waterFramework: "",
  organization: "",
  sitePlant: "",
  buildingArea: "",
  department: "",
  waterOwner: { name: "", avatar: "AK", role: "" },
  waterCoordinator: { name: "", avatar: "RS", role: "" },
  reportingPeriod: "",
  baseYear: 0,
  waterStressClassification: "Medium",
  status: "Active",
  confidentiality: "Internal",
  description:
    "",
  metrics: {
    totalIntakeML: 0,
    consumptionML: 0,
    recycledWaterPct: 0,
    freshwaterML: 0,
    dischargeML: 0,
    waterIntensityLPerUnit: 0,
    waterCostLakhs: 0,
    compliancePct: 0,
  },
};

export const mockWasteManagement: WasteManagementMaster = {
  wasteId: "",
  referenceNo: "",
  programName: "",
  monitoringType: "Facility Waste Monitoring",
  organization: "",
  sitePlant: "",
  department: "",
  reportingPeriod: "",
  baseYear: 0,
  wasteOwner: { name: "", avatar: "AK", role: "" },
  coordinator: { name: "", avatar: "RS", role: "" },
  priority: "High",
  status: "Active",
  confidentiality: "Internal",
  description:
    "",
  metrics: {
    totalGeneratedTonnes: 0,
    recyclingRatePct: 0,
    recoveryRatePct: 0,
    toLandfillPct: 0,
    wasteIntensityKgPerUnit: 0,
    wasteCostLakhs: 0,
    hazardousTonnes: 0,
    recyclableTonnes: 0,
    landfillDiversionPct: 0,
    compliancePct: 0,
  },
};

export const mockRecyclingManagement: RecyclingManagementMaster = {
  recyclingId: "",
  referenceNo: "",
  programName: "",
  recyclingType: "Facility Recycling",
  organization: "",
  sitePlant: "",
  department: "",
  recyclingOwner: { name: "", avatar: "AK", role: "" },
  coordinator: { name: "", avatar: "RS", role: "" },
  reportingPeriod: "",
  baseYear: 0,
  priority: "High",
  status: "Active",
  confidentiality: "Internal",
  description:
    "",
  metrics: {
    totalRecyclableTonnes: 0,
    recyclingRatePct: 0,
    recoveryRatePct: 0,
    recycledOutputTonnes: 0,
    materialValueRecoveredLakhs: 0,
    landfillDiversionPct: 0,
    virginMaterialAvoidedTonnes: 0,
    emissionsAvoidedTCO2e: 0,
  },
};

export const mockEnvironmentalCompliance: EnvironmentalComplianceMaster = {
  complianceId: "",
  referenceNo: "",
  programName: "",
  complianceType: "Regulatory Compliance",
  organization: "",
  sitePlant: "",
  department: "",
  complianceOwner: { name: "", avatar: "AK", role: "" },
  coordinator: { name: "", avatar: "RS", role: "" },
  reportingPeriod: "",
  baseYear: 0,
  priority: "High",
  overallStatus: "Compliant",
  confidentiality: "Internal",
  description:
    "",
  metrics: {
    totalRequirements: 0,
    complianceRatePct: 0,
    activePermits: 0,
    expiringPermits: 0,
    monitoringRecords: 0,
    openNCRs: 0,
    openCAPAs: 0,
    environmentalIncidents: 0,
  },
};

export const mockSustainabilityReporting: SustainabilityReportingMaster = {
  reportId: "",
  referenceNo: "",
  reportTitle: "",
  complianceType: "Regulatory & Voluntary Report",
  reportingFrameworks: [],
  reportingPeriod: "",
  reportingYear: 0,
  organization: "",
  sitePlant: "",
  reportOwner: { name: "", avatar: "AK", role: "" },
  coordinator: { name: "", avatar: "RS", role: "" },
  consolidationMethod: "Consolidated",
  assuranceLevel: "Limited",
  overallStatus: "In Progress",
  confidentiality: "Internal",
  description:
    "",
  metrics: {
    activeReports: 0,
    kpiDataPoints: 0,
    dataCompletenessPct: 0,
    targetsOnTrack: "",
    initiativesCount: 0,
    assuranceCoveragePct: 0,
  },
};

export const mockSustainabilityReports: SustainabilityReport[] = [];
