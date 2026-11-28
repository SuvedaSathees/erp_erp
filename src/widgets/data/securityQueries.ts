// Query & Data Definitions for Security Management Widgets

export type SecurityOverviewData = {
  kpis: {
    totalIdentities: { value: number; delta: string; neutral: string };
    activeUsers: { value: number; delta: string; neutral: string };
    protectedAssets: { value: number; delta: string; neutral: string };
    cctvOnline: { value: string; count: number; total: number; delta: string };
    openIncidents: { value: number; delta: string; neutral: string };
    criticalVulnerabilities: { value: number; delta: string; neutral: string };
    mfaAdoption: { value: string; delta: string; neutral: string };
    patchCompliance: { value: string; delta: string; neutral: string };
    sodConflicts: { value: number; delta: string; neutral: string };
    informationAssets: { value: number; delta: string; neutral: string };
  };
  threatTrends: Array<{
    month: string;
    assets: number;
    vulnerabilities: number;
    incidents: number;
    riskScore: number;
  }>;
  incidentBreakdown: Array<{
    category: string;
    count: number;
    color: string;
  }>;
  riskHeatmap: Array<{
    likelihood: string;
    veryLow: number;
    low: number;
    medium: number;
    high: number;
    veryHigh: number;
  }>;
  compliancePosture: Array<{
    framework: string;
    complianceScore: number;
    status: string;
    totalControls: number;
  }>;
  facilitiesStatus: Array<{
    facility: string;
    status: "Secure" | "Attention" | "Monitor";
    cameras: number;
    incidents: number;
  }>;
  aiFeed: Array<{
    id: string;
    title: string;
    desc: string;
    time: string;
    severity: "critical" | "high" | "medium" | "low";
  }>;
};

export const SECURITY_OVERVIEW_DATA: SecurityOverviewData = {
  kpis: {
    totalIdentities: {
      value: 0,
      delta: "",
      neutral: "",
    },
    activeUsers: {
      value: 0,
      delta: "",
      neutral: "",
    },
    protectedAssets: {
      value: 0,
      delta: "",
      neutral: "",
    },
    cctvOnline: {
      value: "",
      count: 0,
      total: 0,
      delta: "",
    },
    openIncidents: {
      value: 0,
      delta: "",
      neutral: "",
    },
    criticalVulnerabilities: {
      value: 0,
      delta: "",
      neutral: "",
    },
    mfaAdoption: {
      value: "",
      delta: "",
      neutral: "",
    },
    patchCompliance: {
      value: "",
      delta: "",
      neutral: "",
    },
    sodConflicts: {
      value: 0,
      delta: "",
      neutral: "",
    },
    informationAssets: {
      value: 0,
      delta: "",
      neutral: "",
    },
  },
  threatTrends: [],
  incidentBreakdown: [],
  riskHeatmap: [],
  compliancePosture: [],
  facilitiesStatus: [],
  aiFeed: [],
};

// Aliases for compatibility
(SECURITY_OVERVIEW_DATA as any).incidentDistribution = SECURITY_OVERVIEW_DATA.incidentBreakdown;
(SECURITY_OVERVIEW_DATA as any).riskMatrix = [
  { level: "Critical", values: [0, 0, 2, 3, 0] },
  { level: "High", values: [0, 2, 4, 3, 2] },
  { level: "Medium", values: [2, 5, 8, 6, 2] },
  { level: "Low", values: [12, 10, 14, 8, 6] },
  { level: "Very Low", values: [24, 18, 12, 4, 1] },
];
(SECURITY_OVERVIEW_DATA as any).complianceFrameworks = [
  { name: "ISO 27001 ISMS", score: 97.4 },
  { name: "ISO/SAE 21434 (Auto)", score: 94.6 },
  { name: "IEC 62443 (OT/IoT)", score: 92.8 },
  { name: "DPDP / GDPR Privacy", score: 96.2 },
];
(SECURITY_OVERVIEW_DATA as any).facilities = [
  { name: "Corporate Office", status: "Secure", cameras: 16, guards: 4 },
  { name: "Development Centre", status: "Secure", cameras: 20, guards: 4 },
  { name: "Manufacturing Facility", status: "Attention", cameras: 28, guards: 8 },
  { name: "R&D Laboratory", status: "Secure", cameras: 12, guards: 3 },
  { name: "Warehouse", status: "Secure", cameras: 10, guards: 3 },
  { name: "Charging Station Site", status: "Secure", cameras: 4, guards: 2 },
  { name: "Data Centre", status: "Secure", cameras: 4, guards: 2 },
  { name: "Remote Sites", status: "Monitor", cameras: 2, guards: 1 },
];
(SECURITY_OVERVIEW_DATA as any).aiIntelligence = [
  {
    id: "ai-sec-1",
    type: "critical",
    title: "Ransomware signature blocked on EVSE-02",
    description: "Zero-day encryption behavior suppressed at endpoint level. Machine quarantined.",
    timeAgo: "2h ago",
    severity: "high",
  },
  {
    id: "ai-sec-2",
    type: "warning",
    title: "Anomalous off-hours admin login from novel subnet",
    description: "Admin01 credential verified with step-up biometric challenge.",
    timeAgo: "5h ago",
    severity: "high",
  },
  {
    id: "ai-sec-3",
    type: "risk",
    title: "16 Dormant accounts detected with inactive tenure > 90d",
    description: "Auto-deactivation workflows ready for security officer signoff.",
    timeAgo: "6h ago",
    severity: "medium",
  },
  {
    id: "ai-sec-4",
    type: "info",
    title: "Patch released for OpenSSL CVE-2026-1254",
    description: "Automated deployment scheduled for 23:00 maintenance window.",
    timeAgo: "1d ago",
    severity: "medium",
  },
];
