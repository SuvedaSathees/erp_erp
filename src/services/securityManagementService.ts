// Magnertia ERP - Security Management Domain Service
// Management → Security Management
// Access Control, Identity Management, Cybersecurity, Information Security, Physical Security, Reports

export interface ControlledSecurityReport {
  id: string;
  code: string;
  title: string;
  submodule: "Access Control" | "Identity Management" | "Cybersecurity" | "Information Security" | "Physical Security";
  purpose: string;
  frequency: "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual" | "On-Demand";
  lastGenerated: string;
  generatedBy: string;
  format: "PDF" | "XLSX" | "CSV";
  recordCount: number;
  confidentiality: "Internal" | "Confidential" | "Restricted";
  status: "Active" | "Scheduled" | "Archived";
  category: string;
}

export const CONTROLLED_SECURITY_REPORTS: ControlledSecurityReport[] = [
  // 1. Access Control Reports
  {
    id: "rep-ac-01",
    code: "REP-AC-001",
    title: "User Access Master Inventory Report",
    submodule: "Access Control",
    purpose: "Comprehensive mapping of all active enterprise users, assigned roles, permissions, scopes and last login timestamps.",
    frequency: "Monthly",
    lastGenerated: "2026-09-28",
    generatedBy: "Arun Kumar (Security Lead)",
    format: "PDF",
    recordCount: 486,
    confidentiality: "Confidential",
    status: "Active",
    category: "Access Inventory",
  },
  {
    id: "rep-ac-02",
    code: "REP-AC-002",
    title: "Segregation of Duties (SoD) Conflict & Exception Ledger",
    submodule: "Access Control",
    purpose: "Audit record of conflicting permissions across business domains (P2P, O2C, Financial Ledger) and active mitigating controls.",
    frequency: "Weekly",
    lastGenerated: "2026-09-27",
    generatedBy: "Arun Kumar (Security Lead)",
    format: "XLSX",
    recordCount: 4,
    confidentiality: "Restricted",
    status: "Active",
    category: "SoD Governance",
  },
  {
    id: "rep-ac-03",
    code: "REP-AC-003",
    title: "Privileged Access Management (PAM) & JIT Session Log",
    submodule: "Access Control",
    purpose: "Time-bound elevation session audit, command telemetry, root actions, and auto-expiry verification.",
    frequency: "Daily",
    lastGenerated: "2026-09-28",
    generatedBy: "System Auditor",
    format: "CSV",
    recordCount: 18,
    confidentiality: "Restricted",
    status: "Active",
    category: "Privileged Access",
  },
  {
    id: "rep-ac-04",
    code: "REP-AC-004",
    title: "Access Certification & Periodic Review Status",
    submodule: "Access Control",
    purpose: "Quarterly manager review completion tracking, excessive permission removals, and revocation certification.",
    frequency: "Quarterly",
    lastGenerated: "2026-09-26",
    generatedBy: "Priya Sharma (CISO)",
    format: "PDF",
    recordCount: 459,
    confidentiality: "Confidential",
    status: "Active",
    category: "Certification",
  },
  {
    id: "rep-ac-05",
    code: "REP-AC-005",
    title: "Access Requests & Approval Pipeline Audit",
    submodule: "Access Control",
    purpose: "Turnaround time, risk scoring, business justifications, and provisioning status for access requests.",
    frequency: "Weekly",
    lastGenerated: "2026-09-27",
    generatedBy: "Arun Kumar (Security Lead)",
    format: "PDF",
    recordCount: 65,
    confidentiality: "Internal",
    status: "Active",
    category: "Workflow",
  },

  // 2. Identity Management Reports
  {
    id: "rep-id-01",
    code: "REP-ID-001",
    title: "Digital Identity Master Register (Human & Non-Human)",
    submodule: "Identity Management",
    purpose: "Master catalog across employees, contractors, service accounts, bots, API identities, and connected machines.",
    frequency: "Monthly",
    lastGenerated: "2026-09-28",
    generatedBy: "John Mathew (Identity Admin)",
    format: "XLSX",
    recordCount: 542,
    confidentiality: "Confidential",
    status: "Active",
    category: "Identity Inventory",
  },
  {
    id: "rep-id-02",
    code: "REP-ID-002",
    title: "Joiner-Mover-Leaver (JML) Lifecycle Audit",
    submodule: "Identity Management",
    purpose: "Automated verification of HRMS events, de-provisioning timelines, transfer role reassessments, and exit revocations.",
    frequency: "Weekly",
    lastGenerated: "2026-09-26",
    generatedBy: "HRMS Integration",
    format: "PDF",
    recordCount: 38,
    confidentiality: "Confidential",
    status: "Active",
    category: "Lifecycle Audit",
  },
  {
    id: "rep-id-03",
    code: "REP-ID-003",
    title: "Dormant & Orphan Account Detection Ledger",
    submodule: "Identity Management",
    purpose: "Inactivity over 90 days, unowned service accounts, vendor credentials past expiry date, and remediation tracking.",
    frequency: "Monthly",
    lastGenerated: "2026-09-25",
    generatedBy: "AI Security Intelligence",
    format: "CSV",
    recordCount: 19,
    confidentiality: "Restricted",
    status: "Active",
    category: "Account Hygiene",
  },
  {
    id: "rep-id-04",
    code: "REP-ID-004",
    title: "MFA Enrollment & Authentication Posture",
    submodule: "Identity Management",
    purpose: "Multi-factor authentication adoption percentage, device trust status, biometric usage, and recovery tokens.",
    frequency: "Monthly",
    lastGenerated: "2026-09-28",
    generatedBy: "Security Automation",
    format: "PDF",
    recordCount: 486,
    confidentiality: "Internal",
    status: "Active",
    category: "Authentication",
  },

  // 3. Cybersecurity Reports
  {
    id: "rep-cy-01",
    code: "REP-CY-001",
    title: "Enterprise Cybersecurity Posture & Asset Inventory",
    submodule: "Cybersecurity",
    purpose: "Protected assets, servers, cloud infrastructure, EV charging stations (EVSE), OT controllers, and risk classifications.",
    frequency: "Monthly",
    lastGenerated: "2026-09-28",
    generatedBy: "Arun Kumar (CISO)",
    format: "PDF",
    recordCount: 1284,
    confidentiality: "Confidential",
    status: "Active",
    category: "Asset Posture",
  },
  {
    id: "rep-cy-02",
    code: "REP-CY-002",
    title: "Vulnerability Management & CVSS Remediation Ledger",
    submodule: "Cybersecurity",
    purpose: "Active CVEs, severity ratings, exploitability status, SLA target due dates, and patch deployment state.",
    frequency: "Weekly",
    lastGenerated: "2026-09-28",
    generatedBy: "SIEM Vulnerability Scanner",
    format: "XLSX",
    recordCount: 47,
    confidentiality: "Restricted",
    status: "Active",
    category: "Vulnerabilities",
  },
  {
    id: "rep-cy-03",
    code: "REP-CY-003",
    title: "Cyber Security Incident Response & Forensics Summary",
    submodule: "Cybersecurity",
    purpose: "Triaged incidents, containment timelines, root cause analyses (RCA), CAPA linkages, and recovery verification.",
    frequency: "Monthly",
    lastGenerated: "2026-09-27",
    generatedBy: "SOC Lead",
    format: "PDF",
    recordCount: 12,
    confidentiality: "Restricted",
    status: "Active",
    category: "Incident Management",
  },
  {
    id: "rep-cy-04",
    code: "REP-CY-004",
    title: "Autonomous EVSE & IoT Product Security Telemetry",
    submodule: "Cybersecurity",
    purpose: "Magnertia wireless charging stations firmware signing, OCPP TLS compliance, OTA update states, and hardware tamper logs.",
    frequency: "Weekly",
    lastGenerated: "2026-09-28",
    generatedBy: "Product Security Eng",
    format: "PDF",
    recordCount: 142,
    confidentiality: "Confidential",
    status: "Active",
    category: "IoT / EVSE Security",
  },
  {
    id: "rep-cy-05",
    code: "REP-CY-005",
    title: "Third-Party & Supplier Cybersecurity Risk Index",
    submodule: "Cybersecurity",
    purpose: "Software Bill of Materials (SBOM) dependencies, supplier risk ratings, external access audits, and compliance declarations.",
    frequency: "Quarterly",
    lastGenerated: "2026-09-24",
    generatedBy: "Supply Chain Security",
    format: "XLSX",
    recordCount: 88,
    confidentiality: "Confidential",
    status: "Active",
    category: "Supply Chain",
  },

  // 4. Information Security Reports
  {
    id: "rep-is-01",
    code: "REP-IS-001",
    title: "Information Asset Master Register & Classification Index",
    submodule: "Information Security",
    purpose: "Complete registry of enterprise data assets, drawings, source code, EVSE firmware, CAD models, and storage locations.",
    frequency: "Monthly",
    lastGenerated: "2026-09-28",
    generatedBy: "Ramesh S (ISMS Manager)",
    format: "PDF",
    recordCount: 2486,
    confidentiality: "Confidential",
    status: "Active",
    category: "ISMS Inventory",
  },
  {
    id: "rep-is-02",
    code: "REP-IS-002",
    title: "Data Loss Prevention (DLP) & External Sharing Audit",
    submodule: "Information Security",
    purpose: "Sensitive document sharing, NDA validations, recipient verifications, tokenized transfers, and leak alerts.",
    frequency: "Weekly",
    lastGenerated: "2026-09-26",
    generatedBy: "DLP Engine",
    format: "XLSX",
    recordCount: 52,
    confidentiality: "Restricted",
    status: "Active",
    category: "Data Protection",
  },
  {
    id: "rep-is-03",
    code: "REP-IS-003",
    title: "Information Retention, Archival & Certified Disposal Log",
    submodule: "Information Security",
    purpose: "Statutory document retention compliance, legal hold checks, cryptographic erasure certificates, and shredding records.",
    frequency: "Quarterly",
    lastGenerated: "2026-09-20",
    generatedBy: "Compliance Officer",
    format: "PDF",
    recordCount: 114,
    confidentiality: "Internal",
    status: "Active",
    category: "Lifecycle & Disposal",
  },
  {
    id: "rep-is-04",
    code: "REP-IS-004",
    title: "ISO 27001 & ISO/SAE 21434 ISMS Compliance Ledger",
    submodule: "Information Security",
    purpose: "Statement of Applicability (SoA) controls, effectiveness verification, internal audit non-conformances, and CAPA status.",
    frequency: "Quarterly",
    lastGenerated: "2026-09-25",
    generatedBy: "Lead Auditor",
    format: "PDF",
    recordCount: 114,
    confidentiality: "Confidential",
    status: "Active",
    category: "Compliance",
  },

  // 5. Physical Security Reports
  {
    id: "rep-ps-01",
    code: "REP-PS-001",
    title: "Facility Physical Security Status & Zone Classification",
    submodule: "Physical Security",
    purpose: "Protection posture across 8 facilities, corporate offices, R&D electronics labs, prototype areas, and charging test sites.",
    frequency: "Monthly",
    lastGenerated: "2026-09-28",
    generatedBy: "Ramesh S (Facility Security)",
    format: "PDF",
    recordCount: 8,
    confidentiality: "Internal",
    status: "Active",
    category: "Facility Security",
  },
  {
    id: "rep-ps-02",
    code: "REP-PS-002",
    title: "CCTV Uptime, Health & Storage Retention Audit",
    submodule: "Physical Security",
    purpose: "96 camera health states, video retention policies (90/180 days), coverage blind spots, and tamper sensors.",
    frequency: "Daily",
    lastGenerated: "2026-09-28",
    generatedBy: "Security Control Room",
    format: "XLSX",
    recordCount: 96,
    confidentiality: "Confidential",
    status: "Active",
    category: "Surveillance",
  },
  {
    id: "rep-ps-03",
    code: "REP-PS-003",
    title: "Security Guard Deployment & Patrol Compliance Report",
    submodule: "Physical Security",
    purpose: "Patrol route RFID/NFC checkpoint scans, shift handovers, guard attendance, and incident response times.",
    frequency: "Weekly",
    lastGenerated: "2026-09-28",
    generatedBy: "Head Security Officer",
    format: "PDF",
    recordCount: 24,
    confidentiality: "Internal",
    status: "Active",
    category: "Guard Operations",
  },
  {
    id: "rep-ps-04",
    code: "REP-PS-004",
    title: "Visitor & Contractor Access Ledger (Gate Pass Audit)",
    submodule: "Physical Security",
    purpose: "Badge issuances, host authorizations, escort logs, material movement passes, and restricted area clearances.",
    frequency: "Daily",
    lastGenerated: "2026-09-28",
    generatedBy: "Gate Security",
    format: "CSV",
    recordCount: 45,
    confidentiality: "Internal",
    status: "Active",
    category: "Access Logs",
  },
  {
    id: "rep-ps-05",
    code: "REP-PS-005",
    title: "Physical Security Incident & Alarm Escalation Register",
    submodule: "Physical Security",
    purpose: "Intrusions, forced doors, tailgating events, perimeter breaches, evidence preservation, and corrective action.",
    frequency: "Monthly",
    lastGenerated: "2026-09-26",
    generatedBy: "Security Manager",
    format: "PDF",
    recordCount: 5,
    confidentiality: "Restricted",
    status: "Active",
    category: "Physical Incidents",
  },
  {
    id: "rep-ai-01",
    code: "REP-AI-001",
    title: "AI Security Intelligence & Threat Correlation Report",
    submodule: "Cybersecurity",
    purpose: "Autonomous machine learning anomaly alerts, access risk scoring, anomalous login detections, and proactive mitigations.",
    frequency: "Daily",
    lastGenerated: "2026-09-28",
    generatedBy: "AI Security Engine",
    format: "PDF",
    recordCount: 28,
    confidentiality: "Restricted",
    status: "Active",
    category: "AI Insights",
  },
];

/* =========================================================================
   Access Control Datasets (Matching Screenshot 3)
   ========================================================================= */

export interface AccessControlRecord {
  id: string;
  code: string;
  user: string;
  empId: string;
  userType: string;
  department: string;
  accessType: string;
  role: string;
  permissionSet: string;
  accessLevel: string;
  source: string;
  effectiveFrom: string;
  effectiveTo: string;
  mfaEnabled: boolean;
  status: "Active" | "Draft" | "Suspended" | "Revoked";
  riskLevel: "Low" | "Medium" | "High" | "Critical";
  confidentiality: "Internal" | "Confidential" | "Restricted";
  lastLogin: string;
  description: string;
}

export const mockAccessControlMaster: AccessControlRecord = {
  id: "",
  code: "",
  user: "",
  empId: "",
  userType: "Employee",
  department: "",
  accessType: "Application",
  role: "",
  permissionSet: "",
  accessLevel: "Create / Edit / Approve",
  source: "HRMS",
  effectiveFrom: "",
  effectiveTo: "",
  mfaEnabled: true,
  status: "Active",
  riskLevel: "Medium",
  confidentiality: "Internal",
  lastLogin: "",
  description: "",
};

export const mockAccessRequests: { id: string; reqNo: string; user: string; role: string; type: string; date: string; status: string; risk: string }[] = [];

export const mockSoDConflicts: { rule: string; user: string; conflictingRoles: string; risk: string; status: string }[] = [];

export const mockPrivilegedUsers = [] as Array<{ user: string; role: string; lastLogin: string; session: number; status: string }>;

/* =========================================================================
   Identity Management Datasets (Matching Screenshot 2)
   ========================================================================= */

export interface IdentityProfile {
  id: string;
  referenceNo: string;
  identityType: string;
  legalName: string;
  displayName: string;
  identityStatus: "Active" | "Pending Verification" | "Pending Approval" | "Suspended" | "Deactivated";
  organization: string;
  businessUnit: string;
  department: string;
  function: string;
  location: string;
  manager: string;
  identityOwner: string;
  riskClassification: "Low" | "Medium" | "High" | "Critical";
  confidentiality: "Internal" | "Confidential" | "Restricted";
  joinDate: string;
  employmentType: string;
  email: string;
  mobile: string;
  description: string;
  riskScore: number;
}

export const mockIdentityProfile: IdentityProfile = {
  id: "",
  referenceNo: "",
  identityType: "Employee",
  legalName: "",
  displayName: "",
  identityStatus: "Active",
  organization: "",
  businessUnit: "",
  department: "",
  function: "",
  location: "",
  manager: "",
  identityOwner: "",
  riskClassification: "Medium",
  confidentiality: "Internal",
  joinDate: "",
  employmentType: "Full Time",
  email: "john.mathew@magnertia.com",
  mobile: "",
  description: "",
  riskScore: 0,
};

export const mockIdentityActivities = [] as Array<{ role: string; permissionSet: string; accessLevel: string; app: string; status: string }>;

/* =========================================================================
   Cybersecurity Datasets (Matching Screenshot 5)
   ========================================================================= */

export interface CybersecurityRecord {
  id: string;
  referenceNo: string;
  recordType: "Asset" | "Vulnerability" | "Incident" | "Risk";
  assetName: string;
  assetType: string;
  assetCategory: string;
  productSystem: string;
  location: string;
  assetOwner: string;
  businessOwner: string;
  environment: string;
  dataClassification: string;
  internetExposure: boolean;
  securityStatus: "Active" | "Under Review" | "Remediated";
  criticality: "Critical" | "High" | "Medium" | "Low";
  riskScore: number;
  lastAssessed: string;
  nextAssessment: string;
  description: string;
}

export const mockCybersecurityRecord: CybersecurityRecord = {
  id: "",
  referenceNo: "",
  recordType: "Asset",
  assetName: "",
  assetType: "EVSE",
  assetCategory: "IoT / IIoT Device",
  productSystem: "",
  location: "",
  assetOwner: "",
  businessOwner: "",
  environment: "",
  dataClassification: "",
  internetExposure: true,
  securityStatus: "Active",
  criticality: "High",
  riskScore: 0,
  lastAssessed: "",
  nextAssessment: "",
  description: "",
};

export const mockCyberVulnerabilities = [] as Array<{ date: string; asset: string; vulnerability: string; cve: string; severity: string; status: string }>;

export const mockCyberIncidents = [] as Array<{ id: string; date: string; type: string; severity: string; status: string }>;

/* =========================================================================
   Information Security Datasets (Matching Screenshot 4)
   ========================================================================= */

export interface InformationSecurityMaster {
  ismsId: string;
  referenceNo: string;
  recordType: string;
  assetName: string;
  informationType: string;
  productSystem: string;
  organization: string;
  businessUnit: string;
  department: string;
  location: string;
  informationOwner: string;
  dataCustodian: string;
  securityClassification: "Public" | "Internal" | "Confidential" | "Restricted" | "Critical";
  criticality: "Low" | "Medium" | "High" | "Critical";
  riskLevel: "Low" | "Medium" | "High" | "Critical";
  confidentiality: string;
  retentionPeriod: string;
  status: "Draft" | "Under Review" | "Approved" | "Active" | "Suspended" | "Closed";
  businessOwner: string;
  systemOwner: string;
  processOwner: string;
  applicableFramework: string[];
  securityPolicy: string;
  controlCategory: string;
  controlRequirements: string[];
  policyCompliance: "Compliant" | "Non-Compliant" | "Exception";
  riskScore: number;
  lastAssessment: string;
  nextAssessment: string;
  requestedBy: string;
  approvedBy: string;
  approvalDate: string;
  approvalComments: string;
  description: string;
}

export const mockInformationSecurityRecord: InformationSecurityMaster = {
  ismsId: "",
  referenceNo: "",
  recordType: "Information Asset",
  assetName: "",
  informationType: "Firmware",
  productSystem: "",
  organization: "",
  businessUnit: "",
  department: "",
  location: "",
  informationOwner: "",
  dataCustodian: "",
  securityClassification: "Restricted",
  criticality: "High",
  riskLevel: "High",
  confidentiality: "Confidential",
  retentionPeriod: "",
  status: "Active",
  businessOwner: "",
  systemOwner: "",
  processOwner: "",
  applicableFramework: [],
  securityPolicy: "",
  controlCategory: "Product Security",
  controlRequirements: [],
  policyCompliance: "Compliant",
  riskScore: 0,
  lastAssessment: "",
  nextAssessment: "",
  requestedBy: "",
  approvedBy: "",
  approvalDate: "",
  approvalComments: "",
  description: "",
};

export const mockInformationAssetsList: { id: string; name: string; type: string; owner: string; classification: string; risk: string; status: string }[] = [];

export const mockTopInformationRisks = [] as Array<{ risk: string; asset: string; score: number }>;

/* =========================================================================
   Physical Security Datasets (Matching Screenshot 1)
   ========================================================================= */

export interface PhysicalSecurityMaster {
  psId: string;
  referenceNo: string;
  organization: string;
  securityScope: string;
  facility: string;
  securityManager: string;
  ismsLead: string;
  securityClassification: "Internal" | "Confidential" | "Restricted";
  riskLevel: "Low" | "Medium" | "High" | "Critical";
  securityStatus: "Draft" | "Under Review" | "Approved" | "Active" | "Suspended" | "Closed";
  effectiveFrom: string;
  reviewDate: string;
  description: string;
}

export const mockPhysicalSecurityRecord: PhysicalSecurityMaster = {
  psId: "",
  referenceNo: "",
  organization: "",
  securityScope: "",
  facility: "",
  securityManager: "",
  ismsLead: "",
  securityClassification: "Confidential",
  riskLevel: "Medium",
  securityStatus: "Active",
  effectiveFrom: "",
  reviewDate: "",
  description: "",
};

export const mockFacilitiesList = [] as Array<{ name: string; status: string; cameras: number; guards: number }>;

export const mockPhysicalIncidents = [] as Array<{ id: string; date: string; type: string; location: string; severity: string; status: string }>;

/* =========================================================================
   AI Security Intelligence Alerts (Common feed across submodules)
   ========================================================================= */

export interface AISecurityAlert {
  id: string;
  type: "anomaly" | "warning" | "risk" | "breach" | "info";
  title: string;
  description: string;
  timeAgo: string;
  severity: "low" | "medium" | "high" | "critical";
  submodule: string;
}

export const mockAISecurityAlerts: AISecurityAlert[] = [];

// ==========================================
// 6. VISITOR MANAGEMENT
// ==========================================

export interface VisitorRecord {
  id: string;
  name: string;
  organization: string;
  purpose: string;
  host: string;
  visitDate: string;
  time: string;
  status: "Checked-In" | "On-Site" | "Expected" | "Checked-Out" | "Cancelled";
  badgeNo: string;
  badgeType: "Visitor" | "Contractor" | "Temporary" | "VIP";
  idType: "Aadhaar Card" | "PAN Card" | "Driving License" | "Passport" | "Company ID";
  idReference: string;
  mobile: string;
  email: string;
  accessZone: string;
  escortRequired: boolean;
  ndaSigned: boolean;
  riskLevel: "Low" | "Medium" | "High";
  facility: string;
}

export const mockTodayVisitors: VisitorRecord[] = [];

export interface VisitorRequest {
  id: string;
  requestNo: string;
  visitorName: string;
  organization: string;
  visitDate: string;
  purpose: string;
  approvalStatus: "Approved" | "Pending" | "Rejected";
  visitStatus: "Expected" | "Approval" | "Checked-In" | "Completed";
  host: string;
}

export const mockVisitorRequestsList: VisitorRequest[] = [];

// ==========================================
// 7. SURVEILLANCE MANAGEMENT
// ==========================================

export interface SurveillanceCamera {
  id: string;
  cameraCode: string;
  cameraName: string;
  zone: string;
  building: string;
  facility: string;
  cameraType: "Fixed IP Camera" | "PTZ Camera" | "Thermal Camera" | "Panoramic";
  manufacturer: string;
  model: string;
  serialNumber: string;
  ipAddress: string;
  macAddress: string;
  status: "Online" | "Offline" | "Maintenance";
  resolution: string;
  retentionDays: number;
  criticality: "Critical" | "High" | "Medium" | "Low";
  installationDate: string;
  securityClassification: "Internal" | "Confidential" | "Restricted";
  liveImage: string;
}

export const mockSurveillanceCameras: SurveillanceCamera[] = [];

/** A blank camera, shown until cameras are added to the register. */
export const emptySurveillanceCamera: SurveillanceCamera = {
    id: "",
    cameraCode: "",
    cameraName: "",
    zone: "Main Gate",
    building: "",
    facility: "",
    cameraType: "Fixed IP Camera",
    manufacturer: "",
    model: "",
    serialNumber: "",
    ipAddress: "",
    macAddress: "",
    status: "Online",
    resolution: "4K UHD (3840x2160)",
    retentionDays: 0,
    criticality: "High",
    installationDate: "",
    securityClassification: "Restricted",
    liveImage: "",
  };


export interface SurveillanceAlert {
  id: string;
  time: string;
  cameraCode: string;
  event: string;
  severity: "Critical" | "High" | "Medium" | "Low";
}

export const mockSurveillanceAlerts: SurveillanceAlert[] = [];

export interface SurveillanceIncidentRecord {
  id: string;
  date: string;
  incidentNo: string;
  type: string;
  status: "Investigating" | "Open" | "Resolved" | "Closed";
}

export const mockSurveillanceIncidents: SurveillanceIncidentRecord[] = [];

// ==========================================
// 8. SECURITY AUDIT
// ==========================================

export interface SecurityAuditItem {
  id: string;
  auditId: string;
  auditArea: "Information Security" | "Physical Security" | "Surveillance" | "Access Control" | "Visitor Management";
  facility: string;
  auditor: string;
  status: "Planned" | "In Progress" | "Reported" | "Closed";
  date: string;
}

export const mockUpcomingAudits: SecurityAuditItem[] = [];

export interface AuditFindingItem {
  id: string;
  findingCode: string;
  area: string;
  severity: "Critical" | "Major" | "Minor" | "Observation";
  status: "Open" | "CAPA" | "Closed";
  targetDate: string;
}

export const mockOpenFindingsList: AuditFindingItem[] = [];

