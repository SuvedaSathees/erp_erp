// Magnertia ERP - Data Visualization Domain Service
// Interactive Chart Configuration, Dataset Dimensions, and Dashboard Catalog

export interface VisualizationKpi {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
  iconName: string;
}

export interface VisualizationCatalogItem {
  id: number;
  name: string;
  type: string;
  dataset: string;
  lastModified: string;
  status: "Published" | "Draft" | "Review";
  views: number;
}

export const DV_KPIS: VisualizationKpi[] = [
  {
    id: "dv-vis",
    label: "Visualizations",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dv-dash",
    label: "Dashboards",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dv-data",
    label: "Datasets",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dv-shared",
    label: "Shared Items",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dv-rev",
    label: "Pending Reviews",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
  {
    id: "dv-views",
    label: "Total Views",
    value: "",
    change: "",
    isPositive: false,
    subtext: "",
    iconName: "",
  },
];

export const DV_CATALOG_ITEMS: VisualizationCatalogItem[] = [];
