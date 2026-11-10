import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  RotateCcw,
  ShieldCheck,
  Building,
  ArrowRight,
  Plus,
  Trash2,
  Globe,
  Briefcase,
  AlertCircle,
  FolderTree,
  Landmark,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/state-master-register")({
  head: () => ({
    meta: [
      { title: "State Master Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Comprehensive Master Register of state government authorities, departments, schemes, and regulatory compliance records.",
      },
    ],
  }),
  component: StateMasterRegisterPage,
});

export function StateMasterRegisterPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <AppShell
      breadcrumb="State Government"
      title="State Master Register"
      description="State Master Directory · Consolidated inventory of all state bodies, regulations & schemes"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex flex-col min-h-screen bg-background">
<div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Government Affairs</span>
              <span>&rarr;</span>
              <span>State Government</span>
              <span>&rarr;</span>
              <span className="text-foreground font-medium">State Master Register</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <Landmark className="h-6 w-6 text-primary" />
                  State Master Register
                </h1>
                <p className="text-sm text-muted-foreground">
                  Unified directory of all 50 state government departments, statutory boards, schemes, and compliance records.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  50 Submodules Active
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Tamil Nadu
                </span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
              <FolderTree className="h-4 w-4 text-primary" />
              State Government Directory Navigation
            </h2>
            <p className="text-xs text-muted-foreground">
              Use the horizontal tab bar above or the scrollable sidebar to browse between the 50 state government submodules, application forms, and compliance registers.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
