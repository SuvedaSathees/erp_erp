// Magnertia ERP - Project Risk Service
// Project Risk Form - MAICW Classification & Project Delivery Assurance Engine

export type ProjectRiskCategory =
  | "Technical Risk"
  | "Schedule Risk"
  | "Cost Risk"
  | "Resource Risk"
  | "Procurement Risk"
  | "Scope Risk"
  | "Quality Risk"
  | "Customer Risk"
  | "Compliance Risk"
  | "Project Governance Risk";

export type ProjectRiskType = "Existing" | "Emerging" | "Event" | "Residual";
export type ProjectRiskPriority = "Critical" | "High" | "Medium" | "Low";
export type ProjectRiskStatus =
  | "Draft"
  | "Under Assessment"
  | "Open"
  | "Monitoring"
  | "Treatment Required"
  | "Escalated"
  | "Accepted"
  | "Verified"
  | "Closed"
  | "Archived";

export interface ProjectRiskRecord {
  id: string; // Auto Number (A) e.g. PR-2026-001
  riskCode: string; // Controlled Ref (A) e.g. RK-PRJ-TECH-01
  title: string; // Mandatory (M)
  projectId: string; // Lookup (M) e.g. PRJ-001
  projectName: string; // Lookup (M) e.g. Autonomous W-EVSE
  projectType: "R&D" | "Product" | "Customer" | "Internal" | "CAPEX"; // Dropdown (M)
  projectPhase: "Initiation" | "Planning" | "Execution" | "Closure"; // Dropdown (M)
  projectManager: string; // Lookup (M)
  riskOwner: string; // Lookup (M)
  riskOwnerAvatar?: string;
  riskCoordinator?: string; // Lookup (I)
  businessFunction: string; // Lookup (M) e.g. Product Development
  department: string; // Lookup (M) e.g. R&D - Engineering
  workPackage?: string; // Lookup (I) e.g. WP-03 - Prototype Build
  milestone?: string; // Lookup (I) e.g. M-02 - Prototype Testing
  identificationDate: string; // Date (M)
  reviewDate: string; // Date (M)
  status: ProjectRiskStatus; // Workflow (W)
  priority: ProjectRiskPriority; // Dropdown (M)
  version: string; // Number (A)
  confidentiality: "Internal" | "Confidential" | "Restricted"; // (C)

  // Risk Statement
  statement: string; // Because of [CAUSE], [RISK EVENT] may occur, resulting in [IMPACT ON PROJECT OBJECTIVES].
  cause: string;
  event: string;
  immediateEffect?: string;
  projectImpactSummary?: string;

  // Project Impact 2x2 Breakdown
  impacts: {
    scheduleImpact: "Critical" | "High" | "Medium" | "Low";
    costImpact: "Critical" | "High" | "Medium" | "Low";
    technicalImpact: "Critical" | "High" | "Medium" | "Low";
    qualityImpact: "Critical" | "High" | "Medium" | "Low";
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
  treatmentStrategy: "Avoid" | "Reduce" | "Transfer" | "Accept" | "Add Resources" | "Add Contingency";
}

export interface ProjectDependencyItem {
  id: string;
  type: "Internal Team" | "External Team" | "Supplier" | "Customer" | "Technology" | "Hardware" | "Material" | "Certification";
  description: string;
  owner: string;
  requiredDate: string;
  status: "On Track" | "At Risk" | "Delayed" | "Resolved";
  criticality: "Critical" | "High" | "Medium" | "Low";
  impactIfDelayed: string;
}

export interface ProjectKRI {
  id: string;
  name: string;
  category: "Schedule" | "Cost" | "Technical" | "Resource" | "Quality" | "Procurement";
  current: string;
  threshold: string;
  status: "Red" | "Amber" | "Green";
  trend: "up" | "down" | "neutral";
  metric: string;
  owner: string;
}

export interface ProjectActionItem {
  id: string;
  action: string;
  owner: string;
  dueDate: string;
  budget: string;
  status: "In Progress" | "Open" | "Completed" | "Verified";
  evidence?: string;
}

export interface ProjectScenarioItem {
  id: string;
  name: string;
  assumptions: string;
  scheduleImpact: string;
  costImpact: string;
  scopeImpact: string;
  qualityImpact: string;
  responsePlan: string;
}

export interface ProjectControlItem {
  id: string;
  controlName: string;
  objective: string;
  owner: string;
  frequency: "Daily" | "Weekly" | "Bi-Weekly" | "Monthly" | "Gate Review";
  designEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  operatingEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  result: "Pass" | "Exception" | "Remediation In Progress";
  relatedSOP: string;
}

// PRIMARY MASTER RECORD MATCHING SCREENSHOT EXACTLY
export const PRIMARY_PROJECT_RISK: ProjectRiskRecord = {
  id: "",
  riskCode: "",
  title: "",
  projectId: "",
  projectName: "",
  projectType: "",
  projectPhase: "Planning",
  projectManager: "",
  riskOwner: "",
  riskOwnerAvatar: "",
  riskCoordinator: "",
  businessFunction: "",
  department: "",
  workPackage: "",
  milestone: "",
  identificationDate: "",
  reviewDate: "",
  status: "Draft",
  priority: "Medium",
  version: "1.0",
  confidentiality: "",
  statement: "",
  cause: "",
  event: "",
  immediateEffect: "",
  projectImpactSummary: "",
  impacts: {
    scheduleImpact: "",
    costImpact: "",
    technicalImpact: "",
    qualityImpact: "",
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

// TOP 5 PROJECT RISKS (SCREENSHOT MATCH)
export const TOP_PROJECT_RISKS: { id: string; title: string; category: string; inherent: number; residual: number; status: string }[] = [];

// KEY RISK INDICATORS TABLE (SCREENSHOT MATCH)
export const PROJECT_KRIS: ProjectKRI[] = [];

// RISK TREATMENT ACTIONS TABLE (SCREENSHOT MATCH)
export const PROJECT_TREATMENT_ACTIONS: ProjectActionItem[] = [];

// RISK TREND (INHERENT VS RESIDUAL) OVER 6 MONTHS (SCREENSHOT MATCH)
export const PROJECT_RISK_TREND: { month: string; inherent: number; residual: number }[] = [];

// RISK BY CATEGORY DONUT DISTRIBUTION (SCREENSHOT MATCH: 28 TOTAL RISKS)
export const PROJECT_CATEGORY_DISTRIBUTION: { name: string; percentage: number; count: number; color: string }[] = [];

// AI PROJECT RISK INSIGHTS (SCREENSHOT MATCH: 5 BULLETS)
export const PROJECT_AI_INSIGHTS: { num: number; color: string; text: string }[] = [];

// FULL REGISTER OF 28 PROJECT RISKS
export const FULL_PROJECT_RISKS: ProjectRiskRecord[] = [];

// PROJECT DEPENDENCIES REGISTER (SECTION 6)
export const PROJECT_DEPENDENCIES_REGISTER: ProjectDependencyItem[] = [];

// PROJECT CONTROLS MASTER (SECTION 16 & 17)
export const PROJECT_CONTROLS_MASTER: ProjectControlItem[] = [];

// PROJECT SCENARIOS & STRESS TESTS (SECTIONS 34 & 35)
export const PROJECT_SCENARIOS: ProjectScenarioItem[] = [];

// MAICW FIELD TAXONOMY (SECTION 1)
export const PROJECT_MAICW_FIELDS = [
  { field: "Project Risk ID", type: "Auto Number", maicw: "A", description: "Unique project risk code (PR-YYYY-XXX)" },
  { field: "Risk Code", type: "Text", maicw: "A", description: "Controlled reference e.g. RK-PRJ-TECH-01" },
  { field: "Risk Title", type: "Text", maicw: "M", description: "Short descriptive risk title (Mandatory)" },
  { field: "Project ID", type: "Lookup", maicw: "M", description: "Related project code (PRJ-001)" },
  { field: "Project Name", type: "Lookup", maicw: "M", description: "Project title (Autonomous W-EVSE)" },
  { field: "Project Type", type: "Dropdown", maicw: "M", description: "R&D, Product, Customer, Internal, CAPEX" },
  { field: "Project Phase", type: "Dropdown", maicw: "M", description: "Initiation, Planning, Execution, Closure" },
  { field: "Project Manager", type: "Lookup", maicw: "M", description: "Assigned project manager (Arun Kumar)" },
  { field: "Risk Owner", type: "Lookup", maicw: "M", description: "Accountable owner (Priya Sharma)" },
  { field: "Risk Coordinator", type: "Lookup", maicw: "I", description: "Designated risk coordinator" },
  { field: "Business Function", type: "Lookup", maicw: "M", description: "Affected function (Product Development)" },
  { field: "Department", type: "Lookup", maicw: "M", description: "Responsible department (R&D - Engineering)" },
  { field: "Work Package", type: "Lookup", maicw: "I", description: "WBS package (WP-03 - Prototype Build)" },
  { field: "Milestone", type: "Lookup", maicw: "I", description: "Related milestone (M-02 - Prototype Testing)" },
  { field: "Identification Date", type: "Date", maicw: "M", description: "Date initially cataloged" },
  { field: "Review Date", type: "Date", maicw: "M", description: "Next scheduled review date" },
  { field: "Status", type: "Workflow", maicw: "W", description: "Draft, Under Assessment, Open, Monitoring, Escalated, Closed" },
  { field: "Priority", type: "Dropdown", maicw: "M", description: "Critical, High, Medium, Low" },
  { field: "Version", type: "Number", maicw: "A", description: "Automated version control tracking" },
  { field: "Confidentiality", type: "Dropdown", maicw: "C", description: "Internal, Confidential, Restricted" },
];

// REPORTS SUITE (SECTION 47)
export const PROJECT_REPORT_DEFINITIONS = [
  { id: "PRJ-REP-01", name: "Project Risk Register", category: "Portfolio", desc: "Complete project risk portfolio with inherent and residual scores" },
  { id: "PRJ-REP-02", name: "Executive Project Risk Dashboard", category: "Executive", desc: "PMO-level risk snapshot, milestone slippage, and critical path items" },
  { id: "PRJ-REP-03", name: "Schedule Risk & Critical Path Exposure", category: "Schedule", desc: "Milestone slippage, task variance, SPI, and schedule float depletion" },
  { id: "PRJ-REP-04", name: "Cost Variance & Budget Risk Dossier", category: "Cost", desc: "CPI, Estimate at Completion (EAC), and BOM cost escalation" },
  { id: "PRJ-REP-05", name: "Technical Performance & TRL Audit", category: "Technical", desc: "Prototype failure modes, simulation mismatches, and engineering gaps" },
  { id: "PRJ-REP-06", name: "Resource Allocation & Skill Shortage", category: "Resource", desc: "Utilization rates, key person dependencies, and contractor costs" },
  { id: "PRJ-REP-07", name: "Procurement & Long-Lead Component Log", category: "Procurement", desc: "Supplier delivery delays, single-source dependencies, and freight costs" },
  { id: "PRJ-REP-08", name: "Scope Change & Engineering Variance Log", category: "Scope", desc: "Customer change requests, scope creep, and unapproved variations" },
  { id: "PRJ-REP-09", name: "Regulatory Homologation & Type Testing", category: "Compliance", desc: "ARAI/CE certification progress, laboratory bookings, and audit logs" },
  { id: "PRJ-REP-10", name: "Project Dependencies & Blockers Matrix", category: "Dependencies", desc: "Inter-team handovers, external dependencies, and critical blockers" },
  { id: "PRJ-REP-11", name: "Project Risk Treatment Action Plan", category: "Mitigation", desc: "Status, budgets, owners, and evidence for active treatment initiatives" },
  { id: "PRJ-REP-12", name: "AI Project Risk Intelligence Digest", category: "AI Analytics", desc: "Predictive milestone delays, supplier risk correlation, and burn rates" },
];

export const projectRiskService = {
  getPrimaryRisk: () => PRIMARY_PROJECT_RISK,
  getTopRisks: () => TOP_PROJECT_RISKS,
  getKRIs: () => PROJECT_KRIS,
  getTreatmentActions: () => PROJECT_TREATMENT_ACTIONS,
  getRiskTrend: () => PROJECT_RISK_TREND,
  getCategoryDistribution: () => PROJECT_CATEGORY_DISTRIBUTION,
  getAIInsights: () => PROJECT_AI_INSIGHTS,
  getFullRisks: () => FULL_PROJECT_RISKS,
  getDependencies: () => PROJECT_DEPENDENCIES_REGISTER,
  getControls: () => PROJECT_CONTROLS_MASTER,
  getScenarios: () => PROJECT_SCENARIOS,
  getMAICWFields: () => PROJECT_MAICW_FIELDS,
  getReports: () => PROJECT_REPORT_DEFINITIONS,
};
