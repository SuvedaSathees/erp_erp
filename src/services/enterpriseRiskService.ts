// Magnertia ERP - Enterprise Risk Service
// Enterprise Risk Form - MAICW Classification & Lifecycle Management

export type RiskCategory =
  | "Strategic"
  | "Financial"
  | "Operational"
  | "Technology"
  | "Cybersecurity"
  | "Product"
  | "Quality"
  | "Supply Chain"
  | "Compliance"
  | "People"
  | "Reputation"
  | "Business Continuity";

export type RiskType =
  | "Threat"
  | "Opportunity"
  | "Emerging Risk"
  | "Existing Risk"
  | "Residual Risk"
  | "Strategic Risk";

export type RiskPriority = "Critical" | "High" | "Medium" | "Low";

export type RiskStatus =
  | "Draft"
  | "Under Assessment"
  | "Open"
  | "Monitoring"
  | "Treatment Required"
  | "Escalated"
  | "Accepted"
  | "Closed"
  | "Archived";

export type MAICWType = "M" | "A" | "I" | "C" | "W";

export interface MAICWFieldDef {
  field: string;
  type: string;
  maicw: MAICWType;
  description: string;
}

export interface EnterpriseRiskRecord {
  id: string; // Auto Number (A) e.g. ER-2026-001
  riskCode: string; // Controlled Ref (A) e.g. RK-SC-01
  title: string; // Mandatory (M)
  category: RiskCategory; // Dropdown (M)
  subCategory?: string;
  type: RiskType; // Dropdown (M)
  businessFunction: string; // Lookup (M)
  businessProcess: string; // Lookup (M)
  department: string; // Lookup (M)
  owner: string; // Lookup (M)
  ownerRole?: string;
  ownerAvatar?: string;
  coordinator: string; // Lookup (M)
  coordinatorAvatar?: string;
  identificationDate: string; // Date (M)
  reviewDate: string; // Date (M)
  status: RiskStatus; // Workflow (W)
  priority: RiskPriority; // Dropdown (M)
  version: string; // Number (A) e.g. v1.0
  confidentiality: "Internal" | "Confidential" | "Restricted"; // (C)

  // Risk Statement
  statement: string; // Because of [CAUSE], [RISK EVENT] may occur, resulting in [CONSEQUENCE]
  cause: string;
  causeCategory?: "People" | "Process" | "Technology" | "Material" | "External";
  event: string;
  consequence: string;
  businessImpacts: string[];
  affectedObjective: string;

  // Inherent Assessment
  inherentLikelihood: number; // 1 to 5
  inherentImpact: number; // 1 to 5
  inherentScore: number; // Likelihood * Impact (1-25)
  inherentLevel: "Low" | "Moderate" | "High" | "Critical";

  // Controls
  controlsCount?: number;
  controlEffectiveness?: "Effective" | "Partially Effective" | "Ineffective" | "Not Tested";

  // Residual Assessment
  residualLikelihood: number; // 1 to 5
  residualImpact: number; // 1 to 5
  residualScore: number; // 1 to 25
  residualLevel: "Low" | "Moderate" | "High" | "Critical";

  // Trend & Appetite
  trend: "Increasing" | "Stable" | "Decreasing" | "Newly Identified" | "Emerging" | "Resolved";
  appetiteStatus: "Within Appetite" | "Near Tolerance" | "Outside Appetite" | "Requires Escalation";
  treatmentStrategy?: "Avoid" | "Reduce" | "Transfer" | "Accept" | "Exploit" | "Share";
}

export interface ControlItem {
  id: string;
  name: string;
  category: "Preventive" | "Detective" | "Corrective" | "Compensating" | "Automated" | "Manual";
  description: string;
  owner: string;
  frequency: "Continuous" | "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual";
  method: "Automated Check" | "Manual Audit" | "SOP Review" | "Physical Inspection";
  designEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  operatingEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  result: "Effective" | "Partially Effective" | "Ineffective";
  lastTested: string;
  nextTest: string;
  relatedSOP: string;
  relatedPolicy: string;
}

export interface RiskActionItem {
  id: string;
  riskId: string;
  action: string;
  category: "Preventive Action" | "Control Improvement" | "Contingency Preparation" | "Monitoring Action";
  owner: string;
  dueDate: string;
  budget: string;
  status: "Open" | "Assigned" | "In Progress" | "Evidence Submitted" | "Verified" | "Closed";
  evidence?: string;
  priority: "High" | "Medium" | "Low";
}

export interface KRIItem {
  id: string;
  name: string;
  linkedRiskId: string;
  linkedRiskTitle: string;
  category: "Financial" | "Operational" | "Quality" | "Cybersecurity" | "Supply Chain" | "Customer" | "Project" | "HR" | "Compliance";
  metric: string;
  currentValue: string;
  target: string;
  warningThreshold: string;
  criticalThreshold: string;
  frequency: "Daily" | "Weekly" | "Monthly" | "Quarterly";
  owner: string;
  dataSource: string;
  status: "Green" | "Amber" | "Red";
}

export interface ImpactAreaRating {
  area: "Financial" | "Customer" | "Operational" | "Product" | "Quality" | "Compliance" | "Reputation" | "Safety" | "Strategic";
  level: number; // 1 to 5
  description: string;
}

export interface ScenarioItem {
  id: string;
  type: "Best Case" | "Expected Case" | "Adverse Case" | "Severe Case" | "Extreme Case";
  riskId: string;
  trigger: string;
  assumptions: string;
  probability: string;
  financialImpact: string;
  operationalImpact: string;
  customerImpact: string;
  response: string;
  recoveryTime: string;
  decision: string;
}

export interface ContingencyPlanItem {
  riskId: string;
  trigger: string;
  responseObjective: string;
  immediateAction: string;
  responsibleTeam: string;
  alternativeSupplier?: string;
  alternativeFacility?: string;
  backupSystem?: string;
  recoveryTimeRTO: string;
  recoveryPointRPO: string;
  emergencyContact: string;
}

// 1. Form Information MAICW Table
export const MAICW_FORM_FIELDS: MAICWFieldDef[] = [
  { field: "Enterprise Risk ID", type: "Auto Number", maicw: "A", description: "Unique risk identifier generated sequentially (e.g., ER-2026-001)" },
  { field: "Risk Code", type: "Text", maicw: "A", description: "Controlled enterprise risk reference code linked to taxonomy" },
  { field: "Risk Title", type: "Text", maicw: "M", description: "Concise title describing the enterprise risk event" },
  { field: "Risk Category", type: "Dropdown", maicw: "M", description: "Controlled taxonomy: Strategic, Financial, Operational, Technology, etc." },
  { field: "Risk Type", type: "Dropdown", maicw: "M", description: "Threat, Opportunity, Emerging Risk, Existing Risk, Residual, Strategic" },
  { field: "Business Function", type: "Lookup", maicw: "M", description: "Affected organizational function (Operations, Engineering, Finance, etc.)" },
  { field: "Business Process", type: "Lookup", maicw: "M", description: "Primary affected operational process (Procurement, Assembly, etc.)" },
  { field: "Department", type: "Lookup", maicw: "M", description: "Risk-owning department with cost center accountability" },
  { field: "Risk Owner", type: "Lookup", maicw: "M", description: "Designated accountable executive/manager owning the risk posture" },
  { field: "Risk Coordinator", type: "Lookup", maicw: "M", description: "Assigned risk management coordinator facilitating assessments" },
  { field: "Identification Date", type: "Date", maicw: "M", description: "Calendar date on which the risk was formally identified" },
  { field: "Review Date", type: "Date", maicw: "M", description: "Scheduled next formal review and reassessment date" },
  { field: "Status", type: "Workflow", maicw: "W", description: "Open, Monitoring, Escalated, Closed with governance gating" },
  { field: "Priority", type: "Dropdown", maicw: "M", description: "Critical, High, Medium, Low escalation urgency indicator" },
  { field: "Version", type: "Number", maicw: "A", description: "Controlled auto-incrementing document revision version (v1.0)" },
  { field: "Confidentiality", type: "Dropdown", maicw: "C", description: "Internal, Confidential, Restricted information classification" },
];

// Master Active Risk matching Screenshot
export const PRIMARY_ACTIVE_RISK: EnterpriseRiskRecord = {
  id: "",
  riskCode: "",
  title: "",
  category: "",
  subCategory: "",
  type: "",
  businessFunction: "",
  businessProcess: "",
  department: "",
  owner: "",
  ownerRole: "",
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
  consequence: "",
  businessImpacts: [],
  affectedObjective: "",
  inherentLikelihood: 0,
  inherentImpact: 0,
  inherentScore: 0,
  inherentLevel: "",
  controlsCount: 0,
  controlEffectiveness: "",
  residualLikelihood: 0,
  residualImpact: 0,
  residualScore: 0,
  residualLevel: "",
  trend: "Stable",
  appetiteStatus: "",
  treatmentStrategy: "",
};

// Executive Top 5 Risks matching Screenshot
export const TOP_RISKS_SUMMARY: EnterpriseRiskRecord[] = [];

// Full Enterprise Risk Register (42 Risks)
export const FULL_ENTERPRISE_RISKS: EnterpriseRiskRecord[] = [];

// Key Risk Indicators (KRIs) matching Screenshot
export const KRI_ITEMS: KRIItem[] = [];

// Treatment Action Plans matching Screenshot
export const RISK_TREATMENT_ACTIONS: RiskActionItem[] = [];

// Controls for Primary Risk
export const PRIMARY_RISK_CONTROLS: ControlItem[] = [];

// Quick Insights matching Screenshot (1 to 6 AI-Powered)
export const AI_QUICK_INSIGHTS: { id: number; text: string; tone: string }[] = [];

// Category Distribution matching Screenshot Donut
export const CATEGORY_DISTRIBUTION: { name: string; percentage: number; count: number; color: string }[] = [];

// Monthly Trend matching Screenshot Line Chart
export const RISK_TREND_DATA: { month: string; totalRisks: number; highCritical: number; medium: number; low: number }[] = [];

// Executive KPI summary numbers
export const ENTERPRISE_RISK_KPIS = {
  totalRisks: {
    value: 0,
    delta: "",
    isPositive: false,
  },
  criticalRisks: {
    value: 0,
    delta: "",
    isPositive: false,
  },
  highRisks: {
    value: 0,
    delta: "",
    isPositive: false,
  },
  mediumRisks: {
    value: 0,
    delta: "",
    isPositive: false,
  },
  lowRisks: {
    value: 0,
    delta: "",
    isPositive: false,
  },
  overdueActions: {
    value: 0,
    delta: "",
    isPositive: false,
  },
  residualExposure: {
    value: "",
    delta: "",
    isPositive: false,
  },
  krisInRed: {
    value: 0,
    delta: "",
    isPositive: false,
  },
};

// 25 Reports defined in Section 50
export const REPORT_DEFINITIONS = [
  { id: "REP-01", name: "Enterprise Risk Register", category: "Portfolio", description: "Complete enterprise risk portfolio with inherent/residual scores and owners" },
  { id: "REP-02", name: "Executive Risk Dashboard", category: "Executive", description: "High-level CXO & Board summary of top enterprise threats and exposure" },
  { id: "REP-03", name: "Risk Heat Map Analysis", category: "Distribution", description: "5x5 Likelihood x Impact matrix distribution with concentration clusters" },
  { id: "REP-04", name: "Risk Exposure Report", category: "Financial", description: "Quantified monetary exposure by business unit and operational division" },
  { id: "REP-05", name: "Critical Risk Report", category: "Threats", description: "Deep-dive on all 6 Critical score (17-25) enterprise risks" },
  { id: "REP-06", name: "High Risk Report", category: "Threats", description: "Analysis of 12 High score (10-16) risks requiring executive treatment" },
  { id: "REP-07", name: "Emerging Risk Report", category: "Horizon", description: "Scan of early-stage uncertainties, AI signals, and geopolitical developments" },
  { id: "REP-08", name: "Risk Appetite Compliance", category: "Governance", description: "Evaluation of risks operating near or exceeding approved risk tolerance" },
  { id: "REP-09", name: "Inherent Risk Assessment", category: "Assessment", description: "Raw pre-control risk exposure across all 12 operational categories" },
  { id: "REP-10", name: "Residual Risk Post-Controls", category: "Assessment", description: "Risk remaining after considering operational and automated controls" },
  { id: "REP-11", name: "Control Effectiveness Review", category: "Controls", description: "Operating vs design effectiveness audit of preventive and detective controls" },
  { id: "REP-12", name: "KRI Status & Thresholds", category: "Monitoring", description: "Telemetry report of Green, Amber, Red Key Risk Indicators" },
  { id: "REP-13", name: "Risk Trend & Velocity", category: "Trends", description: "Month-over-month trajectory of risk scores and emerging signals" },
  { id: "REP-14", name: "Risk Action Plan Progress", category: "Actions", description: "Status of preventive actions, budgets, and milestones" },
  { id: "REP-15", name: "Overdue Action Report", category: "Actions", description: "Escalation list of 9 delayed risk mitigation and control actions" },
  { id: "REP-16", name: "Risk Escalation Audit", category: "Governance", description: "Audit trail of risks elevated to Risk Committee, CXO, and Board" },
  { id: "REP-17", name: "Risk Acceptance Register", category: "Governance", description: "Log of accepted risks, signoff authorities, conditions, and expiry dates" },
  { id: "REP-18", name: "Scenario Analysis Outcomes", category: "Scenarios", description: "Best, Expected, Adverse, Severe, and Extreme scenario modeling" },
  { id: "REP-19", name: "Stress Testing Report", category: "Scenarios", description: "Financial and operational impact under revenue reduction & lead-time shocks" },
  { id: "REP-20", name: "Business Continuity Risk", category: "Continuity", description: "Process dependencies, RTO/RPO targets, and contingency readiness" },
  { id: "REP-21", name: "Cybersecurity Threat Audit", category: "Cyber", description: "MFA coverage, vulnerability patches, endpoint telemetry, and SOC alerts" },
  { id: "REP-22", name: "Supply Chain Vulnerability", category: "Supply Chain", description: "Single-source concentration, supplier OTIF, and buffer stock health" },
  { id: "REP-23", name: "Financial Risk & Runway", category: "Financial", description: "Cash runway, subsidy receivables, forex fluctuations, and debt covenants" },
  { id: "REP-24", name: "Product Safety & Quality Risk", category: "Product", description: "Battery pack DFMEA, homologation status, and field reliability metrics" },
  { id: "REP-25", name: "AI Risk Intelligence Summary", category: "AI & BI", description: "Evidence-linked AI detections, anomaly correlations, and executive brief" },
];

export type ReportDefinition = (typeof REPORT_DEFINITIONS)[number];

// Helper score calculation
export function calculateRiskScore(likelihood: number, impact: number): {
  score: number;
  level: "Low" | "Moderate" | "High" | "Critical";
  color: string;
} {
  const score = likelihood * impact;
  if (score >= 17) return { score, level: "Critical", color: "bg-red-500 text-white" };
  if (score >= 10) return { score, level: "High", color: "bg-orange-500 text-white" };
  if (score >= 5) return { score, level: "Moderate", color: "bg-amber-400 text-slate-900" };
  return { score, level: "Low", color: "bg-emerald-500 text-white" };
}

// Enterprise Risk Service Interface
export const enterpriseRiskService = {
  getOverviewKpis() {
    return ENTERPRISE_RISK_KPIS;
  },

  getPrimaryRisk() {
    return PRIMARY_ACTIVE_RISK;
  },

  getAllRisks() {
    return FULL_ENTERPRISE_RISKS;
  },

  getTopRisks() {
    return TOP_RISKS_SUMMARY;
  },

  getKRIs() {
    return KRI_ITEMS;
  },

  getActions() {
    return RISK_TREATMENT_ACTIONS;
  },

  getCategoryDistribution() {
    return CATEGORY_DISTRIBUTION;
  },

  getTrendData() {
    return RISK_TREND_DATA;
  },

  getAiInsights() {
    return AI_QUICK_INSIGHTS;
  },

  getReports() {
    return REPORT_DEFINITIONS;
  },

  getMaicwFields() {
    return MAICW_FORM_FIELDS;
  },

  getControls() {
    return PRIMARY_RISK_CONTROLS;
  },
};
