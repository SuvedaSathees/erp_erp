// Magnertia ERP - Internal Compliance Service
// Management -> Risk Management -> Internal Compliance
// Internal Compliance Form — MAICW Classification & Internal Governance Master

export type MAICWType = "M" | "A" | "I" | "C" | "W";

export interface MAICWFieldDef {
  field: string;
  type: string;
  maicw: MAICWType;
  description: string;
}

export type InternalComplianceType =
  | "Policy"
  | "SOP"
  | "Process"
  | "Control"
  | "Governance";

export type InternalComplianceDomain =
  | "Corporate Governance"
  | "Finance"
  | "Operations"
  | "Quality"
  | "HR"
  | "IT & Cybersecurity"
  | "Procurement & Supply Chain"
  | "Procurement";

export type InternalCompliancePriority = "Critical" | "High" | "Medium" | "Low";

export type InternalComplianceWorkflowStatus =
  | "Draft"
  | "Active"
  | "Due"
  | "Non-Compliant"
  | "Closed"
  | "Under Review";

export interface ApplicablePolicySOP {
  id: string;
  name: string;
  type: "Policy" | "SOP" | "Process" | "Standard";
  version: string;
  effectiveDate: string;
  status: "Active" | "Draft" | "Under Revision";
  scope?: string;
  owner?: string;
}

export interface InternalControlItem {
  id: string;
  name: string;
  type: "Preventive" | "Detective" | "Automated" | "Management" | "Corrective" | "Manual";
  frequency: "Real-time" | "Daily" | "Continuous" | "Monthly" | "Quarterly" | "Annual";
  status: "Effective" | "Partially Effective" | "Ineffective" | "Pending Testing";
  owner?: string;
  evidenceRequired?: string;
}

export interface InternalAssessmentItem {
  id: string;
  date: string;
  type: "Self Assessment" | "Internal Audit" | "Control Test" | "Management Review";
  assessor: string;
  result: "Compliant" | "Partial" | "Non-Compliant";
  findings: number;
  notes?: string;
}

export interface InternalOpenActionItem {
  id: string;
  description: string;
  owner: string;
  dueDate: string;
  status: "Open" | "In Progress" | "Closed" | "Verified";
  severity?: "High" | "Medium" | "Low";
}

export interface ComplianceTimelineMilestone {
  date: string;
  description: string;
  type: "effective" | "completed" | "action" | "due" | "audit" | "review";
  statusColor: string;
}

export interface SODMatrixRow {
  activity: string;
  request: boolean;
  approve: boolean;
  execute: boolean;
  verify: boolean;
  pay: boolean;
}

export interface InternalComplianceRecord {
  // 1. Form Information
  id: string; // Auto Number (A) e.g. IC-2026-001
  complianceCode: string; // Controlled Ref (A) e.g. COMP-001
  complianceName: string; // Text (M) e.g. Procurement Approval Compliance
  complianceType: InternalComplianceType; // Dropdown (M) e.g. Process
  complianceDomain: string; // Dropdown (M) e.g. Procurement
  policy: string; // Lookup (M) e.g. Procurement Policy v2.0
  businessFunction: string; // Lookup (M) e.g. Supply Chain
  department: string; // Lookup (M) e.g. Procurement
  process: string; // Lookup (M) e.g. Purchase Requisition to PO
  controlOwner: string; // Lookup (M) e.g. Ramesh S
  controlOwnerAvatar: string;
  complianceCoordinator: string; // Lookup (M) e.g. Priya Sharma
  complianceCoordinatorAvatar: string;
  effectiveDate: string; // Date (M) e.g. 01-Jan-2026
  reviewDate: string; // Date (M) e.g. 01-Jan-2027
  dueDate: string; // Date (M) e.g. 30-Apr-2026
  status: InternalComplianceWorkflowStatus; // Workflow (W) e.g. Active
  priority: InternalCompliancePriority; // Dropdown (M) e.g. Critical
  version: string; // Number (A) e.g. 1.0
  confidentiality: "Internal" | "Confidential" | "Restricted"; // Dropdown (C) e.g. Internal
  tags: string[];

  // 2. Compliance Overview
  internalRequirement: string;
  businessObjective: string;
  applicability: "Applicable" | "Conditional" | "Not Applicable";
  controlRequirement: string;
  evidenceRequired: string;
  monitoringFrequency: "Real-time" | "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual";
  reviewFrequency: string;
  currentStatus: "Compliant" | "Partially Compliant" | "Non-Compliant" | "Requires Review";
  statement: string;

  // Workflow Stepper & Progress
  workflowStage: "Define" | "Implement" | "Monitor" | "Audit" | "Close";
  workflowProgressPercent: number;
  reviewDueCountdownDays: number;
  reviewDueDateFormatted: string;

  // Key Dates
  lastAssessmentDate: string;
  nextAuditDate: string;

  // 3. Applicable Policies & SOPs
  policiesAndSops: ApplicablePolicySOP[];

  // 4. Controls
  controls: InternalControlItem[];

  // 5. Compliance Risk
  riskRating: "Critical" | "High" | "Medium" | "Low";
  likelihood: number; // 1-5
  impact: number; // 1-5
  riskScore: number; // Likelihood * Impact
  keyRisk: string;
  mitigation: string;

  // 6. Recent Assessments
  recentAssessments: InternalAssessmentItem[];

  // 7. Open Actions
  openActions: InternalOpenActionItem[];

  // 8. Compliance Timeline
  timelineMilestones: ComplianceTimelineMilestone[];
}

// -------------------------------------------------------------------------
// 1. PRIMARY ACTIVE RECORD - EXACT 1:1 TO INTERNAL COMPLIANCE SCREENSHOT
// -------------------------------------------------------------------------
export const PRIMARY_INTERNAL_RECORD: InternalComplianceRecord = {
  id: "",
  complianceCode: "",
  complianceName: "",
  complianceType: "",
  complianceDomain: "",
  policy: "",
  businessFunction: "",
  department: "",
  process: "",
  controlOwner: "",
  controlOwnerAvatar: "",
  complianceCoordinator: "",
  complianceCoordinatorAvatar: "",
  effectiveDate: "",
  reviewDate: "",
  dueDate: "",
  status: "",
  priority: "Medium",
  version: "1.0",
  confidentiality: "",
  tags: [],
  internalRequirement: "",
  businessObjective: "",
  applicability: "",
  controlRequirement: "",
  evidenceRequired: "",
  monitoringFrequency: "",
  reviewFrequency: "",
  currentStatus: "",
  statement: "",
  workflowStage: "",
  workflowProgressPercent: 0,
  reviewDueCountdownDays: 0,
  reviewDueDateFormatted: "",
  lastAssessmentDate: "",
  nextAuditDate: "",
  policiesAndSops: [],
  controls: [],
  riskRating: "",
  likelihood: 0,
  impact: 0,
  riskScore: 0,
  keyRisk: "",
  mitigation: "",
  recentAssessments: [],
  openActions: [],
  timelineMilestones: [],
};

// -------------------------------------------------------------------------
// 2. ADDITIONAL INTERNAL COMPLIANCE RECORDS FOR SWITCHING
// -------------------------------------------------------------------------
export const FULL_INTERNAL_COMPLIANCE_RECORDS: InternalComplianceRecord[] = [];

// -------------------------------------------------------------------------
// 3. EXECUTIVE KPI WIDGETS DATA (MATCHING SCREENSHOT)
// -------------------------------------------------------------------------
export interface InternalExecutiveKPISummary {
  totalRequirements: number;
  totalRequirementsDelta: string;
  nonCompliant: number;
  nonCompliantDelta: string;
  dueIn30Days: number;
  dueIn30DaysDelta: string;
  compliant: number;
  compliantDelta: string;
  openActions: number;
  openActionsDelta: string;
  complianceReadiness: number;
  complianceReadinessDelta: string;
}

export const INTERNAL_EXECUTIVE_KPIS: InternalExecutiveKPISummary = {
  totalRequirements: 0,
  totalRequirementsDelta: "",
  nonCompliant: 0,
  nonCompliantDelta: "",
  dueIn30Days: 0,
  dueIn30DaysDelta: "",
  compliant: 0,
  compliantDelta: "",
  openActions: 0,
  openActionsDelta: "",
  complianceReadiness: 0,
  complianceReadinessDelta: "",
};

// -------------------------------------------------------------------------
// 4. ALL 19 INTERNAL COMPLIANCE REPORTS (SECTION 38 IN USER SPEC)
// -------------------------------------------------------------------------
export interface InternalReportDefinition {
  id: string;
  code: string;
  title: string;
  category:
    | "Registers & Policies"
    | "Controls & Testing"
    | "Audits & Non-Compliance"
    | "Governance & SOD"
    | "People & Training"
    | "Intelligence & Risk";
  purpose: string;
  frequency: "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual" | "On-Demand";
  recordsCount: number;
  lastGenerated: string;
  status: "Available" | "Scheduled" | "Archived";
  columns: string[];
  sampleData: Record<string, any>[];
}

export const INTERNAL_REPORT_DEFINITIONS: InternalReportDefinition[] = [
  {
    id: "IREP-01",
    code: "ICR-01",
    title: "Internal Compliance Register",
    category: "Registers & Policies",
    purpose: "Master inventory of all internal policies, SOPs, governance rules, and operational requirements.",
    frequency: "Monthly",
    recordsCount: 32,
    lastGenerated: "24-Mar-2026",
    status: "Available",
    columns: ["ID", "Requirement Name", "Domain", "Accountable Owner", "Due Date", "Current State"],
    sampleData: [
      { "ID": "IC-2026-001", "Requirement Name": "Procurement Approval Compliance", "Domain": "Procurement", "Accountable Owner": "Ramesh S", "Due Date": "30-Apr-2026", "Current State": "Compliant" },
      { "ID": "IC-2026-002", "Requirement Name": "Employee InfoSec & Password Hygiene", "Domain": "IT & Cyber", "Accountable Owner": "Sunil Nambiar", "Due Date": "15-May-2026", "Current State": "Compliant" },
      { "ID": "IC-2026-003", "Requirement Name": "Quality IPQC & NCR Escalation", "Domain": "Quality", "Accountable Owner": "Dr. Vikram Seth", "Due Date": "30-Jun-2026", "Current State": "Compliant" },
      { "ID": "IC-2026-004", "Requirement Name": "Petty Cash & Imprest Reconciliation", "Domain": "Finance", "Accountable Owner": "Pooja V", "Due Date": "31-Mar-2026", "Current State": "Due Soon" },
      { "ID": "IC-2026-005", "Requirement Name": "Contractor Biometric Verification", "Domain": "HR", "Accountable Owner": "Kavita Rao", "Due Date": "20-Apr-2026", "Current State": "Compliant" },
    ],
  },
  {
    id: "IREP-02",
    code: "ICR-02",
    title: "Policy Compliance Report",
    category: "Registers & Policies",
    purpose: "Adherence scorecard for Magnertia corporate, operational, and governance policies.",
    frequency: "Quarterly",
    recordsCount: 22,
    lastGenerated: "20-Mar-2026",
    status: "Available",
    columns: ["Policy Code", "Policy Name", "Version", "Adherence Rate", "Active Exceptions", "Status"],
    sampleData: [
      { "Policy Code": "POL-GOV-01", "Policy Name": "Delegation of Authority", "Version": "v1.5", "Adherence Rate": "99.2%", "Active Exceptions": 1, "Status": "Optimal" },
      { "Policy Code": "POL-FIN-02", "Policy Name": "Travel & Expense Policy", "Version": "v2.1", "Adherence Rate": "96.4%", "Active Exceptions": 3, "Status": "Compliant" },
      { "Policy Code": "POL-HR-03", "Policy Name": "Code of Conduct & Ethics", "Version": "v3.0", "Adherence Rate": "100%", "Active Exceptions": 0, "Status": "Optimal" },
      { "Policy Code": "POL-IT-04", "Policy Name": "Clean Desk & Remote Work", "Version": "v2.0", "Adherence Rate": "94.8%", "Active Exceptions": 2, "Status": "Compliant" },
    ],
  },
  {
    id: "IREP-03",
    code: "ICR-03",
    title: "SOP Compliance Report",
    category: "Registers & Policies",
    purpose: "Operational procedure adherence and deviation tracking across plants and departments.",
    frequency: "Monthly",
    recordsCount: 28,
    lastGenerated: "22-Mar-2026",
    status: "Available",
    columns: ["SOP ID", "Process Title", "Department", "Audit Sample", "Deviations Found", "Status"],
    sampleData: [
      { "SOP ID": "SOP-MFG-01", "Process Title": "Lithium Cell Assembly & Torque SOP", "Department": "Assembly Line 1", "Audit Sample": 120, "Deviations Found": 0, "Status": "Effective" },
      { "SOP ID": "SOP-SCM-02", "Process Title": "Material Inward & GRN Matching", "Department": "Warehouse Pune", "Audit Sample": 85, "Deviations Found": 1, "Status": "Minor Deviation" },
      { "SOP ID": "SOP-HR-03", "Process Title": "New Employee Onboarding Verification", "Department": "Human Resources", "Audit Sample": 35, "Deviations Found": 0, "Status": "Effective" },
    ],
  },
  {
    id: "IREP-04",
    code: "ICR-04",
    title: "Control Register",
    category: "Controls & Testing",
    purpose: "Consolidated catalog of preventive, detective, and automated management controls.",
    frequency: "Monthly",
    recordsCount: 78,
    lastGenerated: "25-Mar-2026",
    status: "Available",
    columns: ["Control ID", "Control Description", "Type", "Operating Frequency", "Owner", "Status"],
    sampleData: [
      { "Control ID": "C-001", "Control Description": "Threshold based PO approval gate", "Type": "Preventive", "Operating Frequency": "Real-time", "Owner": "System Engine", "Status": "Effective" },
      { "Control ID": "C-002", "Control Description": "Segregation of Duties automated scan", "Type": "Detective", "Operating Frequency": "Monthly", "Owner": "Risk Committee", "Status": "Effective" },
      { "Control ID": "C-003", "Control Description": "ERP privileged change logging", "Type": "Automated", "Operating Frequency": "Continuous", "Owner": "IT Security", "Status": "Effective" },
      { "Control ID": "C-004", "Control Description": "Quarterly executive management review", "Type": "Management", "Operating Frequency": "Quarterly", "Owner": "Board Secretariat", "Status": "Effective" },
    ],
  },
  {
    id: "IREP-05",
    code: "ICR-05",
    title: "Control Effectiveness Report",
    category: "Controls & Testing",
    purpose: "Testing results, sample sizes, pass rates, and failure exceptions across all internal controls.",
    frequency: "Quarterly",
    recordsCount: 45,
    lastGenerated: "21-Mar-2026",
    status: "Available",
    columns: ["Test ID", "Control Ref", "Sample Size", "Pass Rate %", "Failure Count", "Result"],
    sampleData: [
      { "Test ID": "TEST-2026-01", "Control Ref": "C-001 (PO Gate)", "Sample Size": 250, "Pass Rate %": "100%", "Failure Count": 0, "Result": "Effective" },
      { "Test ID": "TEST-2026-02", "Control Ref": "C-002 (SOD Scan)", "Sample Size": 480, "Pass Rate %": "99.4%", "Failure Count": 3, "Result": "Partially Effective" },
      { "Test ID": "TEST-2026-03", "Control Ref": "C-101 (MFA)", "Sample Size": 840, "Pass Rate %": "100%", "Failure Count": 0, "Result": "Effective" },
    ],
  },
  {
    id: "IREP-06",
    code: "ICR-06",
    title: "Compliance Assessment Report",
    category: "Audits & Non-Compliance",
    purpose: "Departmental self-assessments, compliance scorecards, and management declarations.",
    frequency: "Monthly",
    recordsCount: 18,
    lastGenerated: "23-Mar-2026",
    status: "Available",
    columns: ["Assessment ID", "Department", "Assessor", "Score %", "Open Gaps", "Status"],
    sampleData: [
      { "Assessment ID": "ASM-SCM-01", "Department": "Procurement & SCM", "Assessor": "Priya Sharma", "Score %": "98.0%", "Open Gaps": 1, "Status": "Compliant" },
      { "Assessment ID": "ASM-FIN-02", "Department": "Finance & Accounts", "Assessor": "Ramesh S", "Score %": "96.5%", "Open Gaps": 1, "Status": "Compliant" },
      { "Assessment ID": "ASM-PLANT-03", "Department": "Chakan Plant Manufacturing", "Assessor": "Suresh Patil", "Score %": "94.2%", "Open Gaps": 2, "Status": "Action Pending" },
    ],
  },
  {
    id: "IREP-07",
    code: "ICR-07",
    title: "Internal Audit Report",
    category: "Audits & Non-Compliance",
    purpose: "Independent audit findings, management responses, severity ratings, and target dates.",
    frequency: "Quarterly",
    recordsCount: 14,
    lastGenerated: "18-Mar-2026",
    status: "Available",
    columns: ["Audit ID", "Audit Scope", "Lead Auditor", "Total Findings", "Critical", "Status"],
    sampleData: [
      { "Audit ID": "IA-2026-Q1", "Audit Scope": "Procure-to-Pay Cycle & DOA", "Lead Auditor": "K. Deshpande", "Total Findings": 2, "Critical": 0, "Status": "CAPA Open" },
      { "Audit ID": "IA-2025-Q4", "Audit Scope": "Inventory Valuation & Physical Count", "Lead Auditor": "Internal Audit Team", "Total Findings": 1, "Critical": 0, "Status": "Closed" },
      { "Audit ID": "IA-2025-Q3", "Audit Scope": "IT General Controls (ITGC)", "Lead Auditor": "Deloitte & Touche", "Total Findings": 0, "Critical": 0, "Status": "Clean Audit" },
    ],
  },
  {
    id: "IREP-08",
    code: "ICR-08",
    title: "Non-Compliance Report",
    category: "Audits & Non-Compliance",
    purpose: "Documented policy and procedural deviations classified as Minor, Major, or Critical.",
    frequency: "Monthly",
    recordsCount: 5,
    lastGenerated: "25-Mar-2026",
    status: "Available",
    columns: ["NC ID", "Policy / SOP Ref", "Breach Summary", "Severity", "Responsible Owner", "Target Date"],
    sampleData: [
      { "NC ID": "INC-2026-01", "Policy / SOP Ref": "DOA Matrix Section 4", "Breach Summary": "Urgent plant spare PO released prior to VP sign-off", "Severity": "Major", "Responsible Owner": "Ramesh S", "Target Date": "20-Apr-2026" },
      { "NC ID": "INC-2026-02", "Policy / SOP Ref": "IT Access Policy", "Breach Summary": "Contractor account active 48 hours post project end", "Severity": "Minor", "Responsible Owner": "HR Operations", "Target Date": "Completed" },
    ],
  },
  {
    id: "IREP-09",
    code: "ICR-09",
    title: "Exception Report",
    category: "Governance & SOD",
    purpose: "Approved policy exceptions, temporary delegations, compensating controls, and expiry dates.",
    frequency: "Monthly",
    recordsCount: 6,
    lastGenerated: "22-Mar-2026",
    status: "Available",
    columns: ["Exception ID", "Policy Ref", "Reason for Exception", "Compensating Control", "Expiry Date", "Approver"],
    sampleData: [
      { "Exception ID": "EXC-2026-01", "Policy Ref": "Procurement DOA", "Reason for Exception": "Urgent import of prototype silicon wafers", "Compensating Control": "Dual VP sign-off & post-facto audit", "Expiry Date": "30-Apr-2026", "Approver": "CEO / CFO" },
      { "Exception ID": "EXC-2026-02", "Policy Ref": "Travel Policy", "Reason for Exception": "Overseas OEM customer summit attendance", "Compensating Control": "Actual expense receipts cap", "Expiry Date": "15-May-2026", "Approver": "Managing Director" },
    ],
  },
  {
    id: "IREP-10",
    code: "ICR-10",
    title: "SOD Violation Report",
    category: "Governance & SOD",
    purpose: "Segregation of Duties matrix conflicts (e.g. Request vs. Approve vs. Pay) and resolution status.",
    frequency: "Weekly",
    recordsCount: 3,
    lastGenerated: "25-Mar-2026",
    status: "Available",
    columns: ["Alert ID", "User ID", "User Name", "Conflicting Roles", "Risk Severity", "Mitigation Status"],
    sampleData: [
      { "Alert ID": "SOD-2026-01", "User ID": "EMP-4091", "User Name": "Ajay Sharma", "Conflicting Roles": "PO Creator + Payment Initiator", "Risk Severity": "Critical", "Mitigation Status": "Role Revoked in ERP" },
      { "Alert ID": "SOD-2026-02", "User ID": "EMP-1022", "User Name": "Pooja V", "Conflicting Roles": "Vendor Creator + Invoice Approver", "Risk Severity": "High", "Mitigation Status": "Under Review by Head Finance" },
    ],
  },
  {
    id: "IREP-11",
    code: "ICR-11",
    title: "Approval Compliance Report",
    category: "Governance & SOD",
    purpose: "Delegated authority adherence, approval sequence monitoring, and bypass detection.",
    frequency: "Weekly",
    recordsCount: 34,
    lastGenerated: "25-Mar-2026",
    status: "Available",
    columns: ["Transaction ID", "Amount", "Required Authority", "Actual Approver", "Variance", "Outcome"],
    sampleData: [
      { "Transaction ID": "PO-2026-8910", "Amount": "₹28,50,000", "Required Authority": "Director Operations", "Actual Approver": "Director Operations", "Variance": "None", "Outcome": "Compliant" },
      { "Transaction ID": "PO-2026-8914", "Amount": "₹75,00,000", "Required Authority": "CFO Approval Gate", "Actual Approver": "CFO", "Variance": "None", "Outcome": "Compliant" },
      { "Transaction ID": "PO-2026-8921", "Amount": "₹12,00,000", "Required Authority": "Department Head", "Actual Approver": "Alternate Manager", "Variance": "Delegated Acting Power", "Outcome": "Approved Exception" },
    ],
  },
  {
    id: "IREP-12",
    code: "ICR-12",
    title: "Training Compliance Report",
    category: "People & Training",
    purpose: "Completion rates for internal policies, SOP procedures, cybersecurity, and ethics modules.",
    frequency: "Monthly",
    recordsCount: 12,
    lastGenerated: "20-Mar-2026",
    status: "Available",
    columns: ["Training Code", "Course Module", "Assigned Staff", "Completed Count", "Completion %", "Status"],
    sampleData: [
      { "Training Code": "TRN-DOA-01", "Course Module": "Delegation of Authority & PO Approval", "Assigned Staff": 120, "Completed Count": 118, "Completion %": "98.3%", "Status": "Optimal" },
      { "Training Code": "TRN-QMS-02", "Course Module": "Plant Quality & Poka-Yoke SOPs", "Assigned Staff": 240, "Completed Count": 235, "Completion %": "97.9%", "Status": "Optimal" },
      { "Training Code": "TRN-SEC-03", "Course Module": "Information Security & Phishing Drill", "Assigned Staff": 840, "Completed Count": 798, "Completion %": "95.0%", "Status": "Compliant" },
    ],
  },
  {
    id: "IREP-13",
    code: "ICR-13",
    title: "Policy Acknowledgement Report",
    category: "People & Training",
    purpose: "Employee digital signature and acknowledgement status for updated internal policies.",
    frequency: "Monthly",
    recordsCount: 15,
    lastGenerated: "22-Mar-2026",
    status: "Available",
    columns: ["Policy Code", "Policy Version", "Headcount Targeted", "Acknowledged Count", "Ack Rate %", "Overdue"],
    sampleData: [
      { "Policy Code": "POL-ETH-01", "Policy Version": "Code of Conduct v3.0", "Headcount Targeted": 840, "Acknowledged Count": 832, "Ack Rate %": "99.0%", "Overdue": 8 },
      { "Policy Code": "POL-SEC-02", "Policy Version": "Information Security v4.1", "Headcount Targeted": 840, "Acknowledged Count": 815, "Ack Rate %": "97.0%", "Overdue": 25 },
      { "Policy Code": "POL-PRC-03", "Policy Version": "Procurement Policy v2.0", "Headcount Targeted": 140, "Acknowledged Count": 140, "Ack Rate %": "100%", "Overdue": 0 },
    ],
  },
  {
    id: "IREP-14",
    code: "ICR-14",
    title: "Corrective Action Report",
    category: "Audits & Non-Compliance",
    purpose: "CAPA status, root causes, implementation progress, and verification proofs.",
    frequency: "Weekly",
    recordsCount: 9,
    lastGenerated: "24-Mar-2026",
    status: "Available",
    columns: ["CAPA ID", "Associated NC", "Root Cause", "Corrective Action Plan", "Target Date", "Verification"],
    sampleData: [
      { "CAPA ID": "CAPA-INT-01", "Associated NC": "INC-2026-01", "Root Cause": "Emergency procurement SLA lack of alternate approver", "Corrective Action Plan": "Automated delegation forwarder during out-of-office", "Target Date": "20-Apr-2026", "Verification": "In Progress" },
      { "CAPA ID": "CAPA-INT-02", "Associated NC": "INC-2026-02", "Root Cause": "Contractor exit notification manual delay", "Corrective Action Plan": "HRMS-AD API automatic account disabling on contract end", "Target Date": "30-Mar-2026", "Verification": "Verified Effective" },
    ],
  },
  {
    id: "IREP-15",
    code: "ICR-15",
    title: "Overdue Action Report",
    category: "Audits & Non-Compliance",
    purpose: "Escalation register for delayed internal remediation tasks impacting governance.",
    frequency: "Daily",
    recordsCount: 0,
    lastGenerated: "25-Mar-2026",
    status: "Available",
    columns: ["Action ID", "Requirement", "Accountable Owner", "Due Date", "Days Delayed", "Severity"],
    sampleData: [],
  },
  {
    id: "IREP-16",
    code: "ICR-16",
    title: "Evidence Coverage Report",
    category: "Registers & Policies",
    purpose: "Verification completeness and audit trail readiness of all required internal compliance evidence.",
    frequency: "Monthly",
    recordsCount: 65,
    lastGenerated: "23-Mar-2026",
    status: "Available",
    columns: ["Requirement Ref", "Required Evidence Type", "Available Proofs", "Coverage %", "Storage Checksum"],
    sampleData: [
      { "Requirement Ref": "IC-2026-001 (Procurement)", "Required Evidence Type": "PO Approval Logs & DOA", "Available Proofs": 45, "Coverage %": "100%", "Storage Checksum": "SHA-256 Valid" },
      { "Requirement Ref": "IC-2026-002 (Security)", "Required Evidence Type": "MFA Audit & Phishing Drill", "Available Proofs": 12, "Coverage %": "100%", "Storage Checksum": "SHA-256 Valid" },
      { "Requirement Ref": "IC-2026-003 (Quality)", "Required Evidence Type": "IPQC Test Records", "Available Proofs": 380, "Coverage %": "98.5%", "Storage Checksum": "SHA-256 Valid" },
    ],
  },
  {
    id: "IREP-17",
    code: "ICR-17",
    title: "Compliance Risk Report",
    category: "Intelligence & Risk",
    purpose: "Internal policy and operational risk scores, 5x5 matrix distribution, and exposure estimates.",
    frequency: "Monthly",
    recordsCount: 16,
    lastGenerated: "21-Mar-2026",
    status: "Available",
    columns: ["Risk ID", "Risk Description", "Likelihood", "Impact", "Risk Score", "Mitigating Control"],
    sampleData: [
      { "Risk ID": "IRK-01", "Risk Description": "Unauthorized Procurement Bypass", "Likelihood": 4, "Impact": 4, "Risk Score": 16, "Mitigating Control": "Hard ERP approval gates & DOA checks" },
      { "Risk ID": "IRK-02", "Risk Description": "Segregation of Duties Conflicts in Accounts", "Likelihood": 3, "Impact": 4, "Risk Score": 12, "Mitigating Control": "Automated role conflict scan in ERP" },
      { "Risk ID": "IRK-03", "Risk Description": "Plant SOP Procedural Drift", "Likelihood": 2, "Impact": 4, "Risk Score": 8, "Mitigating Control": "Poka-yoke tooling & digital checklists" },
    ],
  },
  {
    id: "IREP-18",
    code: "ICR-18",
    title: "Management Review Report",
    category: "Governance & SOD",
    purpose: "Executive board review minutes, internal governance status, and quarterly decisions.",
    frequency: "Quarterly",
    recordsCount: 4,
    lastGenerated: "15-Mar-2026",
    status: "Available",
    columns: ["Meeting ID", "Review Date", "Chairperson", "Key Agenda Items", "Decisions Adopted", "Status"],
    sampleData: [
      { "Meeting ID": "MR-2026-Q1", "Review Date": "15-Mar-2026", "Chairperson": "Managing Director", "Key Agenda Items": "DOA Thresholds, QMS Audit, SOD Matrix", "Decisions Adopted": "Approved v2.0 Procurement threshold limits", "Status": "Signed Off" },
      { "Meeting ID": "MR-2025-Q4", "Review Date": "10-Dec-2025", "Chairperson": "CEO / Risk Committee", "Key Agenda Items": "Year-end Internal Controls Assessment", "Decisions Adopted": "Mandated MFA for 100% of employees", "Status": "Implemented" },
    ],
  },
  {
    id: "IREP-19",
    code: "ICR-19",
    title: "AI Compliance Intelligence Report",
    category: "Intelligence & Risk",
    purpose: "AI-driven anomaly detection in approval sequences, SOD conflicts, and policy deviation forecasting.",
    frequency: "Weekly",
    recordsCount: 8,
    lastGenerated: "25-Mar-2026",
    status: "Available",
    columns: ["AI Insight ID", "Detected Anomaly / Pattern", "Confidence", "Underlying Control", "Recommended Action"],
    sampleData: [
      { "AI Insight ID": "AI-IC-01", "Detected Anomaly / Pattern": "Spike in off-hours purchase orders split below ₹5,00,000 threshold", "Confidence": "96.4%", "Underlying Control": "DOA PO Splitting Rule", "Recommended Action": "Trigger automated forensic audit of supplier batch 401" },
      { "AI Insight ID": "AI-IC-02", "Detected Anomaly / Pattern": "Repeated password reset requests from single IP subnet in Bangalore office", "Confidence": "98.9%", "Underlying Control": "Access Control Policy", "Recommended Action": "Temporary IP block and enforce secondary biometric verification" },
      { "AI Insight ID": "AI-IC-03", "Detected Anomaly / Pattern": "Training completion drop in manufacturing shift B ahead of audit", "Confidence": "91.2%", "Underlying Control": "Safety SOP Training", "Recommended Action": "Schedule plant-floor micro-learning session before Friday" },
    ],
  },
];

// -------------------------------------------------------------------------
// 5. INTERNAL COMPLIANCE KPI MASTER (SECTION 39 IN USER SPEC)
// -------------------------------------------------------------------------
export interface InternalKPICategory {
  category: string;
  metrics: {
    label: string;
    value: string | number;
    sublabel?: string;
    status: "optimal" | "warning" | "critical" | "neutral";
  }[];
}

export const INTERNAL_KPI_MASTER: InternalKPICategory[] = [
  {
    category: "Compliance",
    metrics: [],
  },
  {
    category: "Controls",
    metrics: [],
  },
  {
    category: "Governance",
    metrics: [],
  },
  {
    category: "People",
    metrics: [],
  },
  {
    category: "Audit & CAPA",
    metrics: [],
  },
  {
    category: "Evidence Management",
    metrics: [],
  },
];

// -------------------------------------------------------------------------
// 6. SOD MATRIX TABLE (SECTION 9 IN USER SPEC)
// -------------------------------------------------------------------------
export const SOD_MATRIX_DATA: SODMatrixRow[] = [];

// -------------------------------------------------------------------------
// SERVICE CLASS
// -------------------------------------------------------------------------
class InternalComplianceService {
  private records: InternalComplianceRecord[] = [...FULL_INTERNAL_COMPLIANCE_RECORDS];

  public getPrimaryRecord(): InternalComplianceRecord {
    return this.records[0] || PRIMARY_INTERNAL_RECORD;
  }

  public getAllRecords(): InternalComplianceRecord[] {
    return [...this.records];
  }

  public getRecordById(id: string): InternalComplianceRecord | undefined {
    return this.records.find((r) => r.id === id);
  }

  public saveRecord(record: InternalComplianceRecord): void {
    const idx = this.records.findIndex((r) => r.id === record.id);
    if (idx >= 0) {
      this.records[idx] = record;
    } else {
      this.records.unshift(record);
    }
  }

  public getExecutiveKPIs(): InternalExecutiveKPISummary {
    return { ...INTERNAL_EXECUTIVE_KPIS };
  }

  public getReports(): InternalReportDefinition[] {
    return [...INTERNAL_REPORT_DEFINITIONS];
  }

  public getKPIMaster(): InternalKPICategory[] {
    return [...INTERNAL_KPI_MASTER];
  }

  public getSODMatrix(): SODMatrixRow[] {
    return [...SOD_MATRIX_DATA];
  }
}

export const internalComplianceService = new InternalComplianceService();
