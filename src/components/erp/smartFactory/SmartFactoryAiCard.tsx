import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles } from "lucide-react";
import type { SmartFactoryDevelopmentRecord } from "@/services/types";
import { RequiredMark } from "@/components/erp/RequiredMark";

interface SmartFactoryAiCardProps {
  record: SmartFactoryDevelopmentRecord;
  onChange: (field: keyof SmartFactoryDevelopmentRecord, value: any) => void;
  isEditing?: boolean;
}

export const SmartFactoryAiCard: React.FC<SmartFactoryAiCardProps> = ({
  record,
  onChange,
  isEditing = true,
}) => {
  const MaicwBadge = (props: { type?: string; code?: string; tooltip?: string; className?: string }) => ((props.type ?? props.code) === "M" ? <RequiredMark /> : null);

  const fields = [
    { key: "aiProductionOptimization", label: "AI Production Optimization", placeholder: "AI model line balancing & bottleneck removal details..." },
    { key: "predictiveMaintenanceText", label: "Predictive Maintenance", placeholder: "Equipment failure prediction and RTO recommendations..." },
    { key: "aiQualityInspection", label: "AI Quality Inspection", placeholder: "Machine vision defect classification algorithms..." },
    { key: "demandForecastingText", label: "Demand Forecasting", placeholder: "Neural network demand & inventory forecasting..." },
    { key: "energyOptimizationText", label: "Energy Optimization", placeholder: "AI energy load balancing & peak shaving rules..." },
    { key: "aiDecisionSupport", label: "AI Decision Support", placeholder: "Executive real-time copilot & scenario modeling..." },
  ] as const;

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="border-b border-border/60 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-pink-600 dark:text-pink-400" />
            <CardTitle className="text-base font-bold text-foreground">
              AI & Analytics
            </CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">AI Score:</span>
            <span className="rounded-md bg-pink-100 px-2 py-0.5 text-xs font-extrabold text-pink-800 dark:bg-pink-950 dark:text-pink-300">
              {record.aiReadinessScore} / 100
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-foreground">
              {f.label}
              <MaicwBadge type="A" tooltip="Auto-generated AI Insight" />
            </label>
            {isEditing ? (
              <Textarea
                rows={2}
                value={record[f.key as keyof SmartFactoryDevelopmentRecord] as string}
                onChange={(e) => onChange(f.key as keyof SmartFactoryDevelopmentRecord, e.target.value)}
                placeholder={f.placeholder}
                className="text-xs"
              />
            ) : (
              <p className="rounded-md bg-muted/40 p-2.5 text-xs text-foreground">
                {record[f.key as keyof SmartFactoryDevelopmentRecord] as string}
              </p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
