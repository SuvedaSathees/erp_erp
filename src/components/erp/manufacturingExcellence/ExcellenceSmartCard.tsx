import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Cpu } from "lucide-react";
import type { ManufacturingExcellenceRecord } from "@/services/types";
import { RequiredMark } from "@/components/erp/RequiredMark";

interface ExcellenceSmartCardProps {
  record: ManufacturingExcellenceRecord;
  onChange: (field: keyof ManufacturingExcellenceRecord, value: any) => void;
}

export const ExcellenceSmartCard: React.FC<ExcellenceSmartCardProps> = ({
  record,
  onChange,
}) => {
  const MaicwBadge = (props: { type?: string; code?: string; tooltip?: string; className?: string }) => ((props.type ?? props.code) === "M" ? <RequiredMark /> : null);

  const items = [
    { key: "smartFactoryIntegration", label: "Smart Factory Integration" },
    { key: "aiManufacturingAnalytics", label: "AI Manufacturing Analytics" },
    { key: "roboticsOptimization", label: "Robotics Optimization" },
    { key: "iiotConnectivity", label: "IIoT Connectivity" },
    { key: "digitalTwin", label: "Digital Twin" },
    { key: "predictiveMaintenance", label: "Predictive Maintenance" },
    { key: "energyOptimization", label: "Energy Optimization" },
  ] as const;

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="border-b border-border/60 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-pink-600 dark:text-pink-400" />
            <CardTitle className="text-base font-bold text-foreground">
              Smart Manufacturing Excellence
            </CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">Digital Score:</span>
            <span className="rounded-md bg-pink-100 px-2 py-0.5 text-xs font-extrabold text-pink-800 dark:bg-pink-950 dark:text-pink-300">
              {record.digitalExcellenceScore} / 100
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.key} className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-3">
              <span className="text-xs font-semibold text-foreground">
                {item.label}
                <MaicwBadge type="W" tooltip="Workflow Smart Checkbox" />
              </span>
              <Checkbox
                checked={record[item.key as keyof ManufacturingExcellenceRecord] as boolean}
                onCheckedChange={(checked) => onChange(item.key as keyof ManufacturingExcellenceRecord, !!checked)}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
