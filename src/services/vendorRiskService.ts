// Magnertia ERP - Vendor Risk Service
// Vendor Risk Form - MAICW Classification & Supply Continuity Engine

export type VendorRiskCategory =
  | "Supply & Delivery"
  | "Quality"
  | "Financial"
  | "Operational"
  | "Compliance"
  | "Cybersecurity"
  | "Technology"
  | "Commercial"
  | "ESG & Reputation"
  | "Others";

export type VendorRiskType = "Existing" | "Emerging" | "Event" | "Residual";
export type VendorRiskPriority = "Critical" | "High" | "Medium" | "Low";
export type VendorRiskStatus =
  | "Draft"
  | "Under Assessment"
  | "Due Diligence"
  | "Open"
  | "Monitoring"
  | "Treatment Required"
  | "Escalated"
  | "Accepted"
  | "Verified"
  | "Closed"
  | "Suspended"
  | "Terminated"
  | "Archived";

export interface VendorRiskRecord {
  id: string; // Auto Number (A) e.g. VR-2026-001
  riskCode: string; // Controlled Ref (A) e.g. RK-VND-SC-01
  title: string; // Mandatory (M)
  vendorId: string; // Lookup (M) e.g. V-001
  vendorName: string; // Lookup (M) e.g. ABC Components Pvt Ltd
  vendorType:
    | "Raw Material Supplier"
    | "Component Supplier"
    | "Electronics Supplier"
    | "Software Vendor"
    | "Cloud Provider"
    | "IT Service Provider"
    | "Contract Manufacturer"
    | "Logistics Provider"
    | "Consultant";
  vendorCategory: "Strategic" | "Critical" | "Standard" | "Low";
  vendorTier: "Tier 1 - Critical" | "Tier 2 - Important" | "Tier 3 - Standard" | "Tier 4 - Transactional";
  businessFunction: string; // Lookup (M) e.g. Manufacturing
  department: string; // Lookup (M) e.g. Procurement
  procurementCategory: string; // Lookup (M) e.g. Power Electronics
  contractId?: string; // Lookup (I) e.g. CON-2025-014
  poNumber?: string; // Lookup (I) e.g. PO-450032
  project?: string; // Lookup (I) e.g. PRJ-001 - W-EVSE
  riskOwner: string; // Lookup (M) e.g. Priya Sharma
  riskOwnerAvatar?: string;
  vendorManager: string; // Lookup (M) e.g. Rajesh Kumar
  vendorManagerAvatar?: string;
  identificationDate: string; // Date (M)
  reviewDate: string; // Date (M)
  contractExpiry?: string; // Date (I) e.g. 31-Mar-2028
  status: VendorRiskStatus; // Workflow (W)
  priority: VendorRiskPriority; // Dropdown (M)
  version: string; // Number (A)
  confidentiality: "Internal" | "Confidential" | "Restricted"; // (C)

  // Risk Statement
  statement: string; // Because of [CAUSE], [EVENT] may occur, resulting in [IMPACT].
  cause: string;
  event: string;
  immediateEffect?: string;
  businessImpactSummary?: string;

  // Affected Elements
  affectedProduct?: string; // e.g. 30 kW Charging Station
  affectedProcess?: string; // e.g. Component Procurement
  affectedMilestone?: string; // e.g. Prototype Build (M-02)

  // Business Impact 2x2 Breakdown
  impacts: {
    productionImpact: "Critical" | "High" | "Medium" | "Low";
    scheduleImpact: "Critical" | "High" | "Medium" | "Low";
    costImpact: "Critical" | "High" | "Medium" | "Low";
    customerImpact: "Critical" | "High" | "Medium" | "Low";
  };

  // Assessment & Scores
  likelihood: number; // 1-5
  impact: number; // 1-5
  inherentScore: number; // Likelihood x Impact (1-25)
  inherentLevel: "Low" | "Moderate" | "High" | "Critical";

  residualLikelihood: number; // 1-5
  residualImpact: number; // 1-5
  residualScore: number; // 1-25
  residualLevel: "Low" | "Moderate" | "High" | "Critical";

  controlEffectiveness: "Effective" | "Partially Effective" | "Ineffective" | "Not Tested";
  treatmentStrategy: "Avoid" | "Reduce" | "Transfer" | "Accept" | "Dual Source" | "Safety Stock";
}

export interface VendorKRI {
  id: string;
  name: string;
  current: string;
  threshold: string;
  status: "Red" | "Amber" | "Green";
  trend: "up" | "down" | "neutral";
  metric: string;
  owner: string;
}

export interface VendorActionItem {
  id: string;
  action: string;
  owner: string;
  dueDate: string;
  budget: string;
  status: "In Progress" | "Open" | "Completed" | "Verified";
  evidence?: string;
}

export interface VendorDueDiligenceRecord {
  id: string;
  vendorId: string;
  vendorName: string;
  financialScore: number; // 0-100
  qualityScore: number; // 0-100
  cybersecurityScore: number; // 0-100
  esgScore: number; // 0-100
  singleSource: boolean;
  switchingTimeMonths: number;
  switchingCostLakhs: number;
  status: "Approved" | "Conditional" | "Under Audit" | "High Risk";
}

export interface VendorControlItem {
  id: string;
  controlName: string;
  objective: string;
  owner: string;
  frequency: "Per Batch" | "Monthly" | "Quarterly" | "Annual";
  designEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  operatingEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  result: "Pass" | "Exception" | "Remediation In Progress";
  relatedSOP: string;
}

// PRIMARY MASTER RECORD MATCHING SCREENSHOT EXACTLY
export const PRIMARY_VENDOR_RISK: VendorRiskRecord = {
  id: "",
  riskCode: "",
  title: "",
  vendorId: "",
  vendorName: "",
  vendorType: "",
  vendorCategory: "",
  vendorTier: "",
  businessFunction: "",
  department: "",
  procurementCategory: "",
  contractId: "",
  poNumber: "",
  project: "",
  riskOwner: "",
  riskOwnerAvatar: "",
  vendorManager: "",
  vendorManagerAvatar: "",
  identificationDate: "",
  reviewDate: "",
  contractExpiry: "",
  status: "Draft",
  priority: "Medium",
  version: "1.0",
  confidentiality: "",
  statement: "",
  cause: "",
  event: "",
  immediateEffect: "",
  businessImpactSummary: "",
  affectedProduct: "",
  affectedProcess: "",
  affectedMilestone: "",
  impacts: {
    productionImpact: "",
    scheduleImpact: "",
    costImpact: "",
    customerImpact: "",
  },
  likelihood: 0,
  impact: 0,
  inherentScore: 0,
  inherentLevel: "",
  residualLikelihood: 0,
  residualImpact: 0,
  residualScore: 0,
  residualLevel: "",
  controlEffectiveness: "Not Tested",
  treatmentStrategy: "",
};

// TOP 5 VENDOR RISKS (SCREENSHOT MATCH)
export const TOP_VENDOR_RISKS: { id: string; title: string; vendor: string; category: string; inherent: number; residual: number; status: string }[] = [];

// KEY RISK INDICATORS TABLE (SCREENSHOT MATCH)
export const VENDOR_KRIS: VendorKRI[] = [];

// RISK TREATMENT ACTIONS TABLE (SCREENSHOT MATCH)
export const VENDOR_TREATMENT_ACTIONS: VendorActionItem[] = [];

// RISK TREND (INHERENT VS RESIDUAL) OVER 6 MONTHS (SCREENSHOT MATCH)
export const VENDOR_RISK_TREND: { month: string; inherent: number; residual: number }[] = [];

// RISK BY CATEGORY DONUT DISTRIBUTION (SCREENSHOT MATCH: 48 TOTAL RISKS)
export const VENDOR_CATEGORY_DISTRIBUTION: { name: string; percentage: number; count: number; color: string }[] = [];

// AI VENDOR RISK INSIGHTS (SCREENSHOT MATCH: 6 BULLETS)
export const VENDOR_AI_INSIGHTS: { num: number; color: string; text: string }[] = [];

// FULL REGISTER OF 48 VENDOR RISKS
export const FULL_VENDOR_RISKS: VendorRiskRecord[] = [];

// VENDOR DUE DILIGENCE DATABASE (SECTION 6)
export const VENDOR_DUE_DILIGENCE_DATA: VendorDueDiligenceRecord[] = [];

// VENDOR CONTROLS MASTER (SECTION 15 & 16)
export const VENDOR_CONTROLS_MASTER: VendorControlItem[] = [];

// MAICW FIELD TAXONOMY (SECTION 1)
export const VENDOR_MAICW_FIELDS = [
  { field: "Vendor Risk ID", type: "Auto Number", maicw: "A", description: "Unique vendor risk identifier (VR-YYYY-XXX)" },
  { field: "Risk Code", type: "Text", maicw: "A", description: "Controlled reference e.g. RK-VND-SC-01" },
  { field: "Risk Title", type: "Text", maicw: "M", description: "Short descriptive risk title (Mandatory)" },
  { field: "Vendor ID", type: "Lookup", maicw: "M", description: "Related vendor code (V-001)" },
  { field: "Vendor Name", type: "Lookup", maicw: "M", description: "Vendor business title (ABC Components Pvt Ltd)" },
  { field: "Vendor Type", type: "Dropdown", maicw: "M", description: "Component Supplier, Software, Cloud, Logistics" },
  { field: "Vendor Category", type: "Dropdown", maicw: "M", description: "Strategic, Critical, Standard, Low" },
  { field: "Vendor Tier", type: "Dropdown", maicw: "M", description: "Tier 1 - Critical, Tier 2, Tier 3, Tier 4" },
  { field: "Business Function", type: "Lookup", maicw: "M", description: "Affected business function (Manufacturing)" },
  { field: "Department", type: "Lookup", maicw: "M", description: "Responsible department (Procurement)" },
  { field: "Procurement Category", type: "Lookup", maicw: "M", description: "Category code (Power Electronics)" },
  { field: "Contract ID", type: "Lookup", maicw: "I", description: "Active commercial contract (CON-2025-014)" },
  { field: "PO / Agreement", type: "Lookup", maicw: "I", description: "Active purchase order (PO-450032)" },
  { field: "Vendor Manager", type: "Lookup", maicw: "M", description: "Accountable vendor manager (Rajesh Kumar)" },
  { field: "Risk Owner", type: "Lookup", maicw: "M", description: "Risk owner (Priya Sharma)" },
  { field: "Identification Date", type: "Date", maicw: "M", description: "Date initially identified" },
  { field: "Review Date", type: "Date", maicw: "M", description: "Next scheduled review date" },
  { field: "Contract Expiry", type: "Date", maicw: "I", description: "Vendor contract expiry date" },
  { field: "Status", type: "Workflow", maicw: "W", description: "Draft, Due Diligence, Monitoring, Escalated, Closed" },
  { field: "Priority", type: "Dropdown", maicw: "M", description: "Critical, High, Medium, Low" },
  { field: "Version", type: "Number", maicw: "A", description: "Automated version control tracking" },
  { field: "Confidentiality", type: "Dropdown", maicw: "C", description: "Internal, Confidential, Restricted" },
];

// REPORTS SUITE (SECTION 42)
export const VENDOR_REPORT_DEFINITIONS = [
  { id: "VND-REP-01", name: "Vendor Risk Register", category: "Portfolio", desc: "Complete vendor risk portfolio with inherent and residual scores" },
  { id: "VND-REP-02", name: "Executive Vendor Risk Dashboard", category: "Executive", desc: "CPO-level risk overview, single-source dependencies, and KRI breaches" },
  { id: "VND-REP-03", name: "Single-Source Dependency & Concentration", category: "Supply Chain", desc: "Critical parts with single supplier, switching costs, and lead times" },
  { id: "VND-REP-04", name: "Supplier Quality Performance & PPM", category: "Quality", desc: "Defect PPM, rejection rates, incoming inspection passes, and NCRs" },
  { id: "VND-REP-05", name: "Supplier On-Time Delivery (OTD) Log", category: "Delivery", desc: "On-time delivery trends, backlog aging, and logistics delay logs" },
  { id: "VND-REP-06", name: "Vendor Financial Stability & Solvency", category: "Financial", desc: "Altman Z-scores, credit ratings, cash runway, and solvency alerts" },
  { id: "VND-REP-07", name: "Third-Party Cybersecurity Risk Audit", category: "Cybersecurity", desc: "SOC 2 compliance, open vulnerabilities, and API access reviews" },
  { id: "VND-REP-08", name: "Vendor Due Diligence Scorecards", category: "Due Diligence", desc: "Multi-dimensional audit scores for Tier-1 and Tier-2 suppliers" },
  { id: "VND-REP-09", name: "Contract & SLA Compliance Matrix", category: "Commercial", desc: "Expiring contracts, warranty terms, liquidated damages, and SLAs" },
  { id: "VND-REP-10", name: "Vendor Risk Treatment Action Plan", category: "Mitigation", desc: "Dual sourcing, safety stock, and corrective action implementation" },
  { id: "VND-REP-11", name: "AI Vendor Risk Intelligence Digest", category: "AI Analytics", desc: "Predictive delivery failures, financial distress signals, and capacity models" },
];

export const vendorRiskService = {
  getPrimaryRisk: () => PRIMARY_VENDOR_RISK,
  getTopRisks: () => TOP_VENDOR_RISKS,
  getKRIs: () => VENDOR_KRIS,
  getTreatmentActions: () => VENDOR_TREATMENT_ACTIONS,
  getRiskTrend: () => VENDOR_RISK_TREND,
  getCategoryDistribution: () => VENDOR_CATEGORY_DISTRIBUTION,
  getAIInsights: () => VENDOR_AI_INSIGHTS,
  getFullRisks: () => FULL_VENDOR_RISKS,
  getDueDiligence: () => VENDOR_DUE_DILIGENCE_DATA,
  getControls: () => VENDOR_CONTROLS_MASTER,
  getMAICWFields: () => VENDOR_MAICW_FIELDS,
  getReports: () => VENDOR_REPORT_DEFINITIONS,
};
