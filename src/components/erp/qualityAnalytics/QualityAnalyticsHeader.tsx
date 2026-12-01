import React from "react";
import { QualityModuleHeaderCard } from "@/components/erp/QualityModuleHeaderCard";
import { exportPageReport } from "@/lib/recordExport";

import { openPageForm } from "@/lib/pageActions";
interface QualityAnalyticsHeaderProps {
  dateRange: string;
  selectedPlant: string;
  onPlantChange: (plant: string) => void;
  onRefresh: () => void;
  onExport: () => void;
  onCreateAnalysis?: () => void;
  onOpenReports?: () => void;
  isRefreshing?: boolean;
}

export function QualityAnalyticsHeader({
  dateRange,
  selectedPlant,
  onPlantChange,
  onRefresh,
  onExport,
  onCreateAnalysis,
  onOpenReports,
  isRefreshing = false,
}: QualityAnalyticsHeaderProps) {
  const downloadCsv = () => void exportPageReport("Quality Analytics Summary", "csv", "page");

  return (
    <QualityModuleHeaderCard
      title="Quality Analytics Form"
      description="Executive quality intelligence, defect trends, Pareto distributions, and real-time MES telemetry"
      dateRange={dateRange}
      onRefresh={onRefresh}
      isRefreshing={isRefreshing}
      onExportCsv={downloadCsv}
      onExportExcel={() => void exportPageReport("Quality Analytics Sheet", "xlsx", "page")}
      onExportPdf={() => {
        window.print();
      }}
      reports={[
        {
          label: "Executive KPI Summary Dossier",
          onClick: () => {
            if (onOpenReports) onOpenReports();
            else void exportPageReport("Executive Quality Summary", "pdf", "page");
          },
        },
        {
          label: "Defect Pareto & Root-Cause Distribution",
          onClick: () => {
            if (onOpenReports) onOpenReports();
            else void exportPageReport("Defect Pareto Report", "pdf", "page");
          },
        },
        {
          label: "Statistical Process Control (Cp / Cpk) Report",
          onClick: () => {
            if (onOpenReports) onOpenReports();
            else void exportPageReport("SPC Capability Report", "pdf", "page");
          },
        },
        {
          label: "Cost of Poor Quality (COPQ) Breakdown",
          onClick: () => {
            if (onOpenReports) onOpenReports();
            else void exportPageReport("COPQ Impact Analysis", "pdf", "page");
          },
        },
      ]}
      primaryAction={{
        label: "Create Analysis",
        onClick: () => {
          if (onCreateAnalysis) onCreateAnalysis();
          else openPageForm("New Quality Analysis");
        },
      }}
      moreActions={[
        {
          label: `Active Plant: ${selectedPlant}`,
          onClick: () => onPlantChange("All Plants"),
        },
        {
          label: "Switch to Plant 1 (SMT)",
          onClick: () => onPlantChange("Plant 1 (SMT)"),
        },
        {
          label: "Switch to Plant 2 (Assembly)",
          onClick: () => onPlantChange("Plant 2 (Assembly)"),
        },
        {
          label: "Switch to Plant 3 (Final Testing)",
          onClick: () => onPlantChange("Plant 3 (Final Testing)"),
        },
        {
          label: "Export Raw Telemetry Logs",
          onClick: () => downloadCsv(),
        },
      ]}
    />
  );
}

export default QualityAnalyticsHeader;
