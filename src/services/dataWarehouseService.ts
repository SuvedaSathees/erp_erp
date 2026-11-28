// Magnertia ERP - Data Warehouse Development Domain Service
// Enterprise Data Platform Architecture, Pipeline Telemetry, and Modeling Master

export interface DataWarehouseKpi {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
  iconName: string;
}

export interface DataWarehouseMilestone {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  status: "Completed" | "In Progress" | "Pending";
}

export interface DataWarehousePipeline {
  id: string;
  name: string;
  source: string;
  target: string;
  schedule: string;
  lastRun: string;
  status: "Success" | "Running" | "Failed";
  recordsProcessed: string;
  duration: string;
}

export interface DataWarehouseSource {
  id: number;
  sourceSystem: string;
  volume: string;
  growth: string;
  status: "Active" | "Maintenance";
  criticality: "High" | "Medium" | "Critical";
}

export const DW_KPIS: DataWarehouseKpi[] = [
  {
    id: "dw-src",
    label: "Source Systems",
    value: "14",
    change: "↑ 17%",
    isPositive: true,
    subtext: "vs. last quarter",
    iconName: "Database",
  },
  {
    id: "dw-pipe",
    label: "Data Pipelines",
    value: "28",
    change: "↑ 21%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "GitMerge",
  },
  {
    id: "dw-vol",
    label: "Total Data Volume",
    value: "12.6 TB",
    change: "↑ 32%",
    isPositive: true,
    subtext: "vs. last quarter",
    iconName: "HardDrive",
  },
  {
    id: "dw-qual",
    label: "Data Quality Score",
    value: "96.2%",
    change: "↑ 4.8%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "ShieldCheck",
  },
  {
    id: "dw-perf",
    label: "Avg Query Performance",
    value: "1.8 sec",
    change: "↓ 18%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "Zap",
  },
  {
    id: "dw-users",
    label: "BI Users",
    value: "156",
    change: "↑ 12%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "Users",
  },
  {
    id: "dw-dash",
    label: "Reports/Dashboards",
    value: "24",
    change: "↑ 26%",
    isPositive: true,
    subtext: "vs. last month",
    iconName: "BarChart",
  },
];

export const DW_MILESTONES: DataWarehouseMilestone[] = [];

export const DW_RECENT_PIPELINES: DataWarehousePipeline[] = [];

export const DW_TOP_SOURCES: DataWarehouseSource[] = [];
