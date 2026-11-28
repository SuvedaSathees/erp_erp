// Magnertia ERP - Operational Risk Service
// Operational Risk Form - MAICW Classification & Lifecycle Management

export type OpRiskCategory =
  | "Process"
  | "People"
  | "Equipment"
  | "Technology"
  | "Material"
  | "Supply Chain"
  | "Facility"
  | "Quality"
  | "External";

export type OpRiskType = "Existing" | "Emerging" | "Incident" | "Residual";

export type OpRiskPriority = "Critical" | "High" | "Medium" | "Low";

export type OpRiskStatus =
  | "Draft"
  | "Under Assessment"
  | "Open"
  | "Monitoring"
  | "Treatment Required"
  | "Investigation"
  | "Escalated"
  | "Accepted"
  | "Verified"
  | "Closed"
  | "Archived";

export interface OpRiskRecord {
  id: string; // Auto Number (A) e.g. OR-2026-001 / OR-001
  riskCode: string; // Controlled Ref (A) e.g. RK-OP-SC-01
  title: string; // Mandatory (M)
  category: OpRiskCategory; // Dropdown (M)
  subCategory?: string;
  type: OpRiskType; // Dropdown (M)
  businessFunction: string; // Lookup (M)
  department: string; // Lookup (M)
  businessProcess: string; // Lookup (M)
  subProcess?: string; // Lookup (I)
  workCenter?: string; // Lookup (I)
  affectedAsset?: string; // (I)
  owner: string; // Lookup (M)
  ownerRole?: string;
  ownerAvatar?: string;
  coordinator?: string; // Lookup (I)
  identificationDate: string; // Date (M)
  reviewDate: string; // Date (M)
  status: OpRiskStatus; // Workflow (W)
  priority: OpRiskPriority; // Dropdown (M)
  version: string; // Number (A)
  confidentiality: "Internal" | "Confidential" | "Restricted"; // (C)

  // Risk Statement
  statement: string; // Because of [CAUSE], [EVENT] may occur, resulting in [IMPACT]
  cause: string;
  causeCategory?: string;
  event: string;
  immediateEffect?: string;
  businessImpact?: string;
  businessImpacts: Array<{ area: string; level: "High" | "Medium" | "Low"; tone: string }>;

  // Scoring
  inherentLikelihood: number; // 1-5
  inherentImpact: number; // 1-5
  inherentScore: number; // 1-25
  inherentLevel: "Low" | "Moderate" | "High" | "Critical";

  residualLikelihood: number; // 1-5
  residualImpact: number; // 1-5
  residualScore: number; // 1-25
  residualLevel: "Low" | "Moderate" | "High" | "Critical";

  trend: "Increasing" | "Stable" | "Decreasing";
  appetiteStatus: "Within Appetite" | "Near Tolerance" | "Outside Appetite";
}

export interface OpControlItem {
  id: string;
  name: string;
  type: "Preventive" | "Detective" | "Corrective" | "Compensating" | "Automated" | "Manual";
  description: string;
  objective: string;
  owner: string;
  frequency: "Continuous" | "Daily" | "Weekly" | "Monthly" | "Per Batch" | "Quarterly";
  procedure: string;
  evidence: string;
  relatedSOP: string;
  relatedWI: string;
  designEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  operatingEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  result: "Effective" | "Partially Effective" | "Ineffective";
  lastTested: string;
  nextTest: string;
}

export interface OpKRIItem {
  id: string;
  name: string;
  linkedRiskId: string;
  metric: string;
  currentValue: string;
  target: string;
  warningThreshold: string;
  criticalThreshold: string;
  frequency: string;
  owner: string;
  dataSource: string;
  status: "Green" | "Amber" | "Red";
}

export interface OpActionItem {
  id: string;
  riskId: string;
  action: string;
  owner: string;
  dueDate: string;
  budget: string;
  status: "Open" | "Assigned" | "In Progress" | "Evidence" | "Verified" | "Closed" | "Not Started";
  priority: "High" | "Medium" | "Low";
  evidence?: string;
}

export interface OpIncidentItem {
  id: string;
  date: string;
  type: "Incident" | "Near Miss";
  description: string;
  impact: "High" | "Medium" | "Low";
  status: "Closed" | "Investigation" | "Resolved" | "Open";
  process?: string;
  linkedRiskId?: string;
}

// 1. Master Active Operational Risk matching Screenshot
export const PRIMARY_OP_RISK: OpRiskRecord = {
  id: "",
  riskCode: "",
  title: "",
  category: "",
  subCategory: "",
  type: "",
  businessFunction: "",
  department: "",
  businessProcess: "",
  subProcess: "",
  workCenter: "",
  affectedAsset: "",
  owner: "",
  ownerRole: "",
  ownerAvatar: "",
  coordinator: "",
  identificationDate: "",
  reviewDate: "",
  status: "Draft",
  priority: "Medium",
  version: "1.0",
  confidentiality: "",
  statement: "",
  cause: "",
  causeCategory: "",
  event: "",
  immediateEffect: "",
  businessImpact: "",
  businessImpacts: [],
  inherentLikelihood: 0,
  inherentImpact: 0,
  inherentScore: 0,
  inherentLevel: "",
  residualLikelihood: 0,
  residualImpact: 0,
  residualScore: 0,
  residualLevel: "",
  trend: "Stable",
  appetiteStatus: "",
};

// 2. Top 5 Operational Risks matching Screenshot
export const TOP_OP_RISKS: OpRiskRecord[] = [];

// 3. Full Operational Risk Register (36 Risks matching Screenshot total)
export const FULL_OPERATIONAL_RISKS: OpRiskRecord[] = [];

// 4. KRIs matching Screenshot
export const OP_KRIS: OpKRIItem[] = [];

// 5. Treatment Actions matching Screenshot
export const OP_TREATMENT_ACTIONS: OpActionItem[] = [];

// 6. Recent Incidents / Near Misses matching Screenshot
export const OP_INCIDENTS: OpIncidentItem[] = [];

// 7. Risk by Category matching Screenshot Donut
export const OP_CATEGORY_DISTRIBUTION: { name: string; percentage: number; count: number; color: string }[] = [];

// 8. Monthly Inherent vs Residual Trend matching Screenshot Line Chart
export const OP_RISK_TREND: { month: string; inherentRisk: number; residualRisk: number }[] = [];

// 9. AI Risk Insights matching Screenshot
export const OP_AI_INSIGHTS: { id: number; icon: string; color: string; text: string }[] = [];

// 10. Existing Operational Controls for Primary Risk
export const PRIMARY_OP_CONTROLS: OpControlItem[] = [];

// MAICW Form Fields for Operational Risk
export const OP_MAICW_FIELDS = [
  { field: "Operational Risk ID", type: "Auto Number", maicw: "A", description: "Unique risk identifier generated sequentially (e.g. OR-2026-001)" },
  { field: "Risk Code", type: "Text", maicw: "A", description: "Controlled reference linked to operational taxonomy" },
  { field: "Risk Title", type: "Text", maicw: "M", description: "Concise operational risk statement title" },
  { field: "Risk Category", type: "Dropdown", maicw: "M", description: "Process, People, Equipment, Technology, Material, Supply Chain, Facility, Quality, External" },
  { field: "Risk Type", type: "Dropdown", maicw: "M", description: "Existing, Emerging, Incident, Residual" },
  { field: "Business Function", type: "Lookup", maicw: "M", description: "Affected organizational function" },
  { field: "Department", type: "Lookup", maicw: "M", description: "Responsible operational department" },
  { field: "Business Process", type: "Lookup", maicw: "M", description: "Primary affected operational process" },
  { field: "Sub-Process", type: "Lookup", maicw: "I", description: "Specific granular sub-process" },
  { field: "Work Center", type: "Lookup", maicw: "I", description: "Physical shop floor cell or facility location" },
  { field: "Affected Asset", type: "Lookup", maicw: "I", description: "Equipment, machinery, or component asset" },
  { field: "Risk Owner", type: "Lookup", maicw: "M", description: "Accountable operational owner" },
  { field: "Risk Coordinator", type: "Lookup", maicw: "I", description: "Assigned risk management coordinator" },
  { field: "Identification Date", type: "Date", maicw: "M", description: "Formal date of logging" },
  { field: "Review Date", type: "Date", maicw: "M", description: "Next scheduled review date" },
  { field: "Status", type: "Workflow", maicw: "W", description: "Open, Monitoring, Escalated, Closed" },
  { field: "Priority", type: "Dropdown", maicw: "M", description: "Critical, High, Medium, Low" },
  { field: "Version", type: "Number", maicw: "A", description: "Controlled revision version (v1.0)" },
  { field: "Confidentiality", type: "Dropdown", maicw: "C", description: "Internal, Confidential, Restricted" },
];

export const operationalRiskService = {
  getPrimaryRisk() {
    return PRIMARY_OP_RISK;
  },
  getAllRisks() {
    return FULL_OPERATIONAL_RISKS;
  },
  getTopRisks() {
    return TOP_OP_RISKS;
  },
  getKRIs() {
    return OP_KRIS;
  },
  getActions() {
    return OP_TREATMENT_ACTIONS;
  },
  getIncidents() {
    return OP_INCIDENTS;
  },
  getCategoryDistribution() {
    return OP_CATEGORY_DISTRIBUTION;
  },
  getTrendData() {
    return OP_RISK_TREND;
  },
  getAiInsights() {
    return OP_AI_INSIGHTS;
  },
  getControls() {
    return PRIMARY_OP_CONTROLS;
  },
  getMaicwFields() {
    return OP_MAICW_FIELDS;
  },
};
