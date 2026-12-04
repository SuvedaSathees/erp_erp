/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useRef, useCallback, useMemo, useContext } from "react";
import { useRouterState } from "@tanstack/react-router";

// ===========================================================================
// WithinWidgetContext
// ===========================================================================
export const WithinWidgetContext = React.createContext<boolean>(false);
import { toast } from "sonner";
import { LayoutDashboard, Layers3, Pin, Check, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWidgetPreferences } from "../hooks/useWidgetPreferences";
import { getWidgetDef, WIDGET_LIST } from "../registry";
import { getDefaultLayout } from "../defaults";
import { newInstanceId } from "../hooks/usePageWidgets";
import type {
  WidgetInstance,
  WidgetPageId,
  WidgetPreferencesDoc,
  WidgetPreferencesPatch,
} from "../types";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
  DrawerFooter,
} from "@/components/ui/drawer";
import { FINANCE_PAGE_KPIS } from "../content/finance/financeKpiMap";
import { CRM_PAGE_KPIS } from "../content/crm/crmKpiMap";
import { HRM_PAGE_KPIS } from "../content/hrm/hrmKpiMap";
import { ADMIN_PAGE_KPIS } from "../content/admin/adminKpiMap";
import { PROCUREMENT_PAGE_KPIS } from "../content/procurement/procurementKpiMap";
import { BD_PAGE_KPIS } from "../content/bd/bdKpiMap";
import { QUALITY_PAGE_KPIS } from "../content/quality/qualityKpiMap";
import { KNOWLEDGE_PAGE_KPIS } from "../content/knowledge/knowledgeKpiMap";
import { COMMUNICATION_PAGE_KPIS } from "../content/communication/communicationKpiMap";
import { SUSTAINABILITY_PAGE_KPIS } from "../content/sustainability/sustainabilityKpiMap";

// ===========================================================================
// 1. WidgetPreferenceService
// ===========================================================================
export const WidgetPreferenceService = {
  isAdded(prefs: WidgetPreferencesDoc, pageId: WidgetPageId, widgetId: string): boolean {
    if (!pageId) return false;
    const instances = prefs.pages[pageId]?.instances ?? getDefaultLayout(pageId) ?? [];
    return instances.some((i) => i.widgetId === widgetId);
  },

  isPinned(prefs: WidgetPreferencesDoc, pageId: WidgetPageId, widgetId: string): boolean {
    if (!pageId) return false;
    const instances = prefs.pages[pageId]?.instances ?? getDefaultLayout(pageId) ?? [];
    const inst = instances.find((i) => i.widgetId === widgetId);
    return inst ? !!inst.pinned : false;
  },

  toggleWidget(
    prefs: WidgetPreferencesDoc,
    pageId: WidgetPageId,
    widgetId: string,
    update: (reducer: (curr: WidgetPreferencesDoc) => WidgetPreferencesPatch) => void,
  ): "added" | "removed" {
    if (!pageId) return "added";
    const instances = prefs.pages[pageId]?.instances ?? getDefaultLayout(pageId) ?? [];
    const exists = instances.some((i) => i.widgetId === widgetId);

    if (exists) {
      update((current) => {
        const next = (current.pages[pageId]?.instances ?? getDefaultLayout(pageId)).filter(
          (i) => i.widgetId !== widgetId,
        );
        return {
          pages: {
            ...current.pages,
            [pageId]: { instances: next, updatedAt: new Date().toISOString() },
          },
        };
      });
      return "removed";
    } else {
      update((current) => {
        const def = getWidgetDef(widgetId);
        const next = [...(current.pages[pageId]?.instances ?? getDefaultLayout(pageId))];
        const instance: WidgetInstance = {
          id: newInstanceId(),
          widgetId,
          size: def?.defaultSize ?? "sm",
          theme: "default",
          pinned: false,
        };
        next.push(instance);
        return {
          pages: {
            ...current.pages,
            [pageId]: { instances: next, updatedAt: new Date().toISOString() },
          },
        };
      });
      return "added";
    }
  },

  togglePin(
    prefs: WidgetPreferencesDoc,
    pageId: WidgetPageId,
    widgetId: string,
    update: (reducer: (curr: WidgetPreferencesDoc) => WidgetPreferencesPatch) => void,
  ): boolean {
    const instances = prefs.pages[pageId]?.instances ?? getDefaultLayout(pageId);
    const inst = instances.find((i) => i.widgetId === widgetId);

    if (inst) {
      update((current) => {
        const list = current.pages[pageId]?.instances ?? getDefaultLayout(pageId);
        const target = list.find((i) => i.widgetId === widgetId);
        if (!target) return {};
        const pinned = !target.pinned;
        const updated = { ...target, pinned };
        const rest = list.filter((i) => i.widgetId !== widgetId);
        const next = pinned
          ? [updated, ...rest]
          : list.map((i) => (i.widgetId === widgetId ? updated : i));
        return {
          pages: {
            ...current.pages,
            [pageId]: { instances: next, updatedAt: new Date().toISOString() },
          },
        };
      });
      return !inst.pinned;
    } else {
      update((current) => {
        const def = getWidgetDef(widgetId);
        const list = current.pages[pageId]?.instances ?? getDefaultLayout(pageId);
        const instance: WidgetInstance = {
          id: newInstanceId(),
          widgetId,
          size: def?.defaultSize ?? "sm",
          theme: "default",
          pinned: true,
        };
        const next = [instance, ...list];
        return {
          pages: {
            ...current.pages,
            [pageId]: { instances: next, updatedAt: new Date().toISOString() },
          },
        };
      });
      return true;
    }
  },
};

// ===========================================================================
// 2. Custom Hooks
// ===========================================================================
export function getPageIdFromPathname(pathname: string): WidgetPageId | null {
  if (pathname === "/") return "dashboard";
  if (pathname.startsWith("/management/finance/overview")) return "finance-overview";
  if (pathname.startsWith("/management/finance/payables")) return "finance-payables";
  if (pathname.startsWith("/management/finance/receivables")) return "finance-receivables";
  if (pathname.startsWith("/management/finance/cash-bank")) return "finance-cash-bank";
  if (pathname.startsWith("/management/finance/budgeting")) return "finance-budgeting";
  if (pathname.startsWith("/management/finance/cost-centers")) return "finance-cost-centers";
  if (pathname.startsWith("/management/finance/consolidation")) return "finance-consolidation";
  if (pathname.startsWith("/management/finance/profitability")) return "finance-profitability";
  if (pathname.startsWith("/management/finance/tax")) return "finance-tax";
  if (pathname.startsWith("/management/finance/reports")) return "finance-reports";
  if (pathname.startsWith("/management/finance/assets")) return "finance-assets";
  if (pathname.startsWith("/management/finance/audit")) return "finance-audit";
  if (pathname.startsWith("/management/procurement-management/overview")) return "procurement-overview";
  if (pathname.startsWith("/management/crm-management/overview")) return "crm-overview";
  if (pathname.startsWith("/management/hrm-management/overview")) return "hrm-overview";
  if (pathname.startsWith("/management/admin-management/overview")) return "admin-overview";
  if (pathname.startsWith("/development/business-development/overview")) return "bd-overview";
  if (pathname.startsWith("/management/project-management/overview")) return "pm-overview";
  if (pathname.startsWith("/management/asset-management/overview")) return "asset-overview";
  if (pathname.startsWith("/management/quality-management/overview")) return "quality-overview";
  if (pathname.startsWith("/management/sales-management/overview")) return "sales-overview";
  if (pathname.startsWith("/management/marketing-management/overview")) return "marketing-overview";
  if (pathname.startsWith("/management/supply-chain-management/overview")) return "supply-chain-overview";
  if (pathname.startsWith("/management/risk-management/overview")) return "risk-overview";
  if (pathname.startsWith("/management/risk-management/reports")) return "risk-reports";
  if (pathname.startsWith("/management/risk-management/compliance-overview")) return "compliance-overview";
  if (pathname.startsWith("/management/risk-management/compliance-reports")) return "compliance-reports";
  if (pathname.startsWith("/management/knowledge-management/overview")) return "knowledge-overview";
  if (pathname.startsWith("/management/communication-management/overview")) return "communication-overview";
  if (pathname.startsWith("/management/sustainability-management/overview")) return "sustainability-overview";
  if (pathname.startsWith("/management/sustainability-management/esg")) return "sustainability-esg";
  if (pathname.startsWith("/management/sustainability-management/carbon-footprint")) return "sustainability-carbon-footprint";
  if (pathname.startsWith("/management/sustainability-management/energy-monitoring")) return "sustainability-energy-monitoring";
  if (pathname.startsWith("/management/sustainability-management/water-management")) return "sustainability-water-management";
  if (pathname.startsWith("/management/sustainability-management/waste-management")) return "sustainability-waste-management";
  if (pathname.startsWith("/management/sustainability-management/recycling-management")) return "sustainability-recycling-management";
  if (pathname.startsWith("/management/sustainability-management/environmental-compliance")) return "sustainability-environmental-compliance";
  if (pathname.startsWith("/management/sustainability-management/sustainability-reporting")) return "sustainability-reporting";
  if (pathname.startsWith("/management/security-management/overview")) return "security-overview";
  if (pathname.startsWith("/management/security-management/access-control")) return "security-access-control";
  if (pathname.startsWith("/management/security-management/identity-management")) return "security-identity-management";
  if (pathname.startsWith("/management/security-management/cybersecurity")) return "security-cybersecurity";
  if (pathname.startsWith("/management/security-management/information-security")) return "security-information-security";
  if (pathname.startsWith("/management/security-management/physical-security")) return "security-physical-security";
  if (pathname.startsWith("/management/security-management/reports")) return "security-reports";
  if (pathname.startsWith("/management/business-intelligence/overview")) return "bi-overview";
  if (pathname.startsWith("/management/business-intelligence/reports")) return "bi-reports";
  if (pathname.startsWith("/management/strategy-management/overview")) return "strategy-overview";
  if (pathname.startsWith("/management/strategy-management/reports")) return "strategy-reports";
  return null;
}

export function useLongPress(callback: (e: any) => void, threshold = 600) {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPressActive = useRef(false);

  const start = useCallback(
    (e: any) => {
      isLongPressActive.current = false;
      timerRef.current = setTimeout(() => {
        isLongPressActive.current = true;
        callback(e);
      }, threshold);
    },
    [callback, threshold],
  );

  const cancel = useCallback((e: any) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  return {
    onTouchStart: start,
    onTouchEnd: cancel,
    onMouseDown: start,
    onMouseUp: cancel,
    onMouseLeave: cancel,
  };
}

// ===========================================================================
// 3. ToolbarButton (Circular Buttons)
// ===========================================================================
type ToolbarButtonProps = {
  active: boolean;
  onClick: (e: React.MouseEvent) => void;
  tooltipText: string;
  icon: React.ComponentType<{ className?: string; fill?: string }>;
  success: boolean;
  position?: "left" | "right" | "top-right";
  size: "small" | "normal";
};

function ToolbarButton({
  active,
  onClick,
  tooltipText,
  icon: Icon,
  success,
  position,
  size,
}: ToolbarButtonProps) {
  const btnSizeClass = size === "small" ? "h-[22px] w-[22px]" : "h-[28px] w-[28px]";
  const iconSizeClass = size === "small" ? "h-[12px] w-[12px]" : "h-[14px] w-[14px]";

  return (
    <Tooltip disableHoverableContent>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          aria-pressed={active}
          aria-label={tooltipText}
          className={cn(
            "rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary/40",
            btnSizeClass,
            success
              ? "bg-emerald-500 text-white scale-105"
              : active
                ? "bg-[#0A3C75] text-white hover:bg-[#0A3C75]/90"
                : "bg-transparent text-gray-500 hover:bg-[#0A3C75] hover:text-white hover:scale-105",
          )}
        >
          {success ? (
            <Check
              className={cn("stroke-[3px] animate-in zoom-in-50 duration-200", iconSizeClass)}
            />
          ) : (
            <Icon
              className={cn("transition-transform duration-200", iconSizeClass)}
              fill={active && Icon !== Pin ? "currentColor" : "none"}
            />
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent
        side={position === "right" ? "right" : position === "top-right" ? "bottom" : "left"}
        className="bg-slate-900 text-white text-[10px] px-2 py-1 rounded shadow-md z-[70] font-sans font-medium"
      >
        {tooltipText}
      </TooltipContent>
    </Tooltip>
  );
}

// ===========================================================================
// 4. WidgetActions
// ===========================================================================
type WidgetActionsProps = {
  widgetId: string;
  widgetTitle: string;
  widgetType?: string;
  isPinned: boolean;
  showInDashboard: boolean;
  showInOverview: boolean;
  onToggleDashboard: () => void;
  onToggleOverview: () => void;
  onTogglePin: () => void;
  position?: "left" | "right" | "top-right";
  size?: "small" | "normal";
  /** Tooltip for the pin button (pages without their own widget layout pin to the Dashboard). */
  pinLabel?: string;
};

export function WidgetActions({
  widgetId,
  widgetTitle,
  widgetType,
  isPinned,
  showInDashboard,
  showInOverview,
  onToggleDashboard,
  onToggleOverview,
  onTogglePin,
  position = "left",
  size = "normal",
  pinLabel = "Pin Widget",
}: WidgetActionsProps) {
  const [successType, setSuccessType] = useState<"dashboard" | "overview" | "pin" | null>(null);

  const handleAction = (type: "dashboard" | "overview" | "pin", handler: () => void) => {
    handler();
    setSuccessType(type);
    setTimeout(() => setSuccessType(null), 800);
  };

  const isTopRight = position === "top-right";
  const edgeClass = isTopRight
    ? "top-3 right-3"
    : size === "small"
      ? position === "right"
        ? "top-1/2 -translate-y-1/2 right-1.5"
        : "top-1/2 -translate-y-1/2 left-1.5"
      : position === "right"
        ? "top-1/2 -translate-y-1/2 right-2"
        : "top-1/2 -translate-y-1/2 left-2";

  const slideDir = isTopRight
    ? "slide-in-from-top-1"
    : position === "right"
      ? "slide-in-from-right-1"
      : "slide-in-from-left-1";

  const layoutClass = cn(
    "absolute z-30 flex items-center rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 shadow-md animate-in fade-in duration-150 pointer-events-auto",
    isTopRight ? "flex-row gap-1 p-[3px]" : "flex-col",
    !isTopRight && (size === "small" ? "gap-0.5 p-[2px]" : "gap-1 p-[3px]"),
    edgeClass,
    slideDir,
  );

  return (
    <div
      className={layoutClass}
      style={{ animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      {/* Overview Button */}
      <ToolbarButton
        active={showInOverview}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleAction("overview", onToggleOverview);
        }}
        tooltipText="Show on Overview"
        icon={Layers3}
        success={successType === "overview"}
        position={position}
        size={size}
      />

      {/* Dashboard Button */}
      <ToolbarButton
        active={showInDashboard}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleAction("dashboard", onToggleDashboard);
        }}
        tooltipText="Show on Dashboard"
        icon={LayoutDashboard}
        success={successType === "dashboard"}
        position={position}
        size={size}
      />

      {/* Pin Button */}
      <ToolbarButton
        active={isPinned}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleAction("pin", onTogglePin);
        }}
        tooltipText={pinLabel}
        icon={Pin}
        success={successType === "pin"}
        position={position}
        size={size}
      />
    </div>
  );
}

// ===========================================================================
// 5. KPIWidgetCard
// ===========================================================================
type KPIWidgetCardProps = {
  label: string;
  value: string;
  children: React.ReactNode;
  className?: string;
  actionsPosition?: "left" | "right";
};

export function KPIWidgetCard({
  label,
  value,
  children,
  className,
  actionsPosition = "right",
}: KPIWidgetCardProps) {
  const withinWidget = useContext(WithinWidgetContext);

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [hovered, setHovered] = useState(false);
  const [longPressActive, setLongPressActive] = useState(false);

  const { prefs, update } = useWidgetPreferences();

  // Resolve widgetId using mapping
  const widgetId = useMemo(() => {
    if (!label) return null;
    const pageId = getPageIdFromPathname(pathname);
    let id = pageId
      ? (FINANCE_PAGE_KPIS[pageId]?.[label] ??
         PROCUREMENT_PAGE_KPIS[pageId]?.[label] ??
         CRM_PAGE_KPIS[pageId]?.[label] ??
         HRM_PAGE_KPIS[pageId]?.[label] ??
         ADMIN_PAGE_KPIS[pageId]?.[label] ??
         BD_PAGE_KPIS[pageId]?.[label] ??
         QUALITY_PAGE_KPIS[pageId]?.[label] ??
         KNOWLEDGE_PAGE_KPIS[pageId]?.[label] ??
         COMMUNICATION_PAGE_KPIS[pageId]?.[label] ??
         SUSTAINABILITY_PAGE_KPIS[pageId]?.[label])
      : undefined;

    if (!id) {
      const match = WIDGET_LIST.find(
        (w) =>
          w.title.toLowerCase() === label.toLowerCase() ||
          w.title.toLowerCase().replace(/\s*\(ytd\)/g, "") ===
            label.toLowerCase().replace(/\s*\(ytd\)/g, ""),
      );
      if (match) id = match.id;
    }

    if (!id) {
      const allMaps = [
        FINANCE_PAGE_KPIS,
        PROCUREMENT_PAGE_KPIS,
        CRM_PAGE_KPIS,
        HRM_PAGE_KPIS,
        ADMIN_PAGE_KPIS,
        BD_PAGE_KPIS,
        QUALITY_PAGE_KPIS,
        KNOWLEDGE_PAGE_KPIS,
        COMMUNICATION_PAGE_KPIS,
      ];
      for (const m of allMaps) {
        for (const pid of Object.keys(m)) {
          const kpiMap = (m as any)[pid];
          if (kpiMap && kpiMap[label]) {
            id = kpiMap[label];
            break;
          }
        }
        if (id) break;
      }
    }

    // Always generate a deterministic fallback widgetId for any unmapped KPI card
    if (!id) {
      id = "kpi." + label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }

    return id;
  }, [label, pathname]);

  const pageId = useMemo(() => getPageIdFromPathname(pathname), [pathname]);
  // Only ids with a widget definition can be shown on a dashboard or overview.
  const known = !!widgetId && !!getWidgetDef(widgetId);

  // Long press handler for mobile iOS bottom sheet
  const longPressProps = useLongPress(() => {
    if (widgetId && known) {
      setLongPressActive(true);
    }
  });

  const isAddedToDashboard = useMemo(() => {
    if (!widgetId) return false;
    return WidgetPreferenceService.isAdded(prefs, "dashboard", widgetId);
  }, [prefs, widgetId]);

  const targetOverviewPageId: WidgetPageId = useMemo(() => {
    if (pageId && pageId.startsWith("strategy-")) return "strategy-overview";
    if (pageId && pageId.startsWith("bi-")) return "bi-overview";
    if (pageId && pageId.startsWith("security-")) return "security-overview";
    if (pageId && pageId.startsWith("sustainability-")) return "sustainability-overview";
    if (pageId && pageId.startsWith("communication-")) return "communication-overview";
    if (pageId && pageId.startsWith("knowledge-")) return "knowledge-overview";
    return "finance-overview";
  }, [pageId]);

  const targetOverviewLabel = useMemo(() => {
    if (targetOverviewPageId === "strategy-overview") return "Strategy Management Overview";
    if (targetOverviewPageId === "bi-overview") return "Business Intelligence Overview";
    if (targetOverviewPageId === "security-overview") return "Security Overview";
    if (targetOverviewPageId === "sustainability-overview") return "Sustainability Overview";
    if (targetOverviewPageId === "communication-overview") return "Communication Overview";
    if (targetOverviewPageId === "knowledge-overview") return "Knowledge Overview";
    return "Finance Overview";
  }, [targetOverviewPageId]);

  const isAddedToOverview = useMemo(() => {
    if (!widgetId) return false;
    return WidgetPreferenceService.isAdded(prefs, targetOverviewPageId, widgetId);
  }, [prefs, targetOverviewPageId, widgetId]);

  // Pages with their own widget layout pin the card there; other pages pin it to the top of the Dashboard.
  const pinPageId: WidgetPageId = pageId ?? "dashboard";
  const pinsToDashboard = !pageId;

  const isPinned = useMemo(() => {
    if (!widgetId) return false;
    return WidgetPreferenceService.isPinned(prefs, pinPageId, widgetId);
  }, [prefs, pinPageId, widgetId]);

  const showBlurToast = (message: string) => {
    toast.success(message, {
      duration: 2000,
      position: "bottom-right",
      className:
        "bg-[#06101e]/85 backdrop-blur-md text-white border border-white/10 shadow-xl rounded-xl p-3 font-sans font-medium",
    });
  };

  const handleToggleDashboard = () => {
    if (!widgetId) return;
    const action = WidgetPreferenceService.toggleWidget(prefs, "dashboard", widgetId, update);
    showBlurToast(action === "added" ? "✓ Added to Dashboard" : "✓ Removed from Dashboard");
  };

  const handleToggleOverview = () => {
    if (!widgetId) return;
    const action = WidgetPreferenceService.toggleWidget(
      prefs,
      targetOverviewPageId,
      widgetId,
      update,
    );
    showBlurToast(
      action === "added" ? `✓ Added to ${targetOverviewLabel}` : `✓ Removed from ${targetOverviewLabel}`,
    );
  };

  const handleTogglePin = () => {
    if (!widgetId) return;
    const pinVal = WidgetPreferenceService.togglePin(prefs, pinPageId, widgetId, update);
    showBlurToast(
      pinsToDashboard
        ? pinVal ? "✓ Pinned to the top of the Dashboard" : "✓ Unpinned from the Dashboard"
        : pinVal ? "✓ Widget Pinned" : "✓ Widget Unpinned",
    );
  };

  const handleMobileOption = (action: "dashboard" | "overview" | "pin") => {
    if (!widgetId) return;
    setLongPressActive(false);

    if (action === "dashboard") {
      handleToggleDashboard();
    } else if (action === "overview") {
      handleToggleOverview();
    } else if (action === "pin") {
      handleTogglePin();
    }
  };

  // Inside the widget system the WidgetShell already supplies the hover chrome,
  // but the KPI still needs its own white card container (card-soft + padding)
  // so each box reads as a distinct card with margin. Returning bare children
  // here is what made the dashboard KPIs render flat on the page background.
  if (withinWidget) {
    return <div className={cn(className)}>{children}</div>;
  }

  // Border coloring when hovered
  // Cards whose widget id has no widget behind it can't be placed on a dashboard,
  // so they get no action bar (the buttons would claim a change nobody sees).
  const showActions = known;
  const borderHoverClass =
    hovered && showActions
      ? "border-[#0A3C75] shadow-md -translate-y-0.5 scale-[1.005]"
      : "border-transparent";

  return (
    <>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={(e) => {
          setHovered(false);
          longPressProps.onMouseLeave(e);
        }}
        onTouchStart={longPressProps.onTouchStart}
        onTouchEnd={longPressProps.onTouchEnd}
        onMouseDown={longPressProps.onMouseDown}
        onMouseUp={longPressProps.onMouseUp}
        data-kpi-widget={widgetId ?? undefined}
        data-kpi-known={known ? "1" : "0"}
        className={cn(
          "relative border transition-all duration-150 ease-in-out group",
          showActions && "cursor-pointer",
          // The button bar sits on the right edge; widen the padding there on hover
          // so the card's text and icon move clear of it instead of being covered.
          showActions && "transition-[padding] duration-200",
          showActions && hovered && (actionsPosition === "left" ? "!pl-10" : "!pr-10"),
          borderHoverClass,
          className,
        )}
      >
        {hovered && showActions && widgetId && (
          <WidgetActions
            widgetId={widgetId}
            widgetTitle={label}
            isPinned={isPinned}
            showInDashboard={isAddedToDashboard}
            showInOverview={isAddedToOverview}
            onToggleDashboard={handleToggleDashboard}
            onToggleOverview={handleToggleOverview}
            onTogglePin={handleTogglePin}
            position={actionsPosition}
            size="small"
            pinLabel={pinsToDashboard ? "Pin to top of Dashboard" : "Pin Widget"}
          />
        )}
        {children}
      </div>

      {/* iOS style bottom sheet for mobile long press */}
      {showActions && widgetId && (
        <Drawer open={longPressActive} onOpenChange={setLongPressActive}>
          <DrawerContent className="bg-[#FAF9F5] border-t border-gray-200 px-4 pb-6 font-sans">
            <DrawerHeader className="text-center pb-4">
              <DrawerTitle className="text-base font-bold text-gray-800">{label}</DrawerTitle>
              <DrawerDescription className="text-xs text-gray-500">
                Long press actions for {label} ({value})
              </DrawerDescription>
            </DrawerHeader>

            <div className="flex flex-col gap-2">
              {/* Dashboard Option */}
              <button
                onClick={() => handleMobileOption("dashboard")}
                className="w-full bg-white hover:bg-gray-50 text-gray-800 text-[14px] font-semibold py-3 px-4 rounded-xl flex items-center justify-between shadow-sm border border-gray-100 cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <LayoutDashboard className="h-4 w-4 text-[#0A3C75]" />
                  {isAddedToDashboard ? "Remove from Dashboard" : "Add to Dashboard"}
                </span>
                {isAddedToDashboard ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <PlusCircle className="h-4 w-4 text-gray-300" />
                )}
              </button>

              {/* Finance Overview Option */}
              <button
                onClick={() => handleMobileOption("overview")}
                className="w-full bg-white hover:bg-gray-50 text-gray-800 text-[14px] font-semibold py-3 px-4 rounded-xl flex items-center justify-between shadow-sm border border-gray-100 cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Layers3 className="h-4 w-4 text-[#0A3C75]" />
                  {isAddedToOverview ? `Remove from ${targetOverviewLabel}` : `Add to ${targetOverviewLabel}`}
                </span>
                {isAddedToOverview ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <PlusCircle className="h-4 w-4 text-gray-300" />
                )}
              </button>

              {/* Pin Option */}
              {widgetId && (
                <button
                  onClick={() => handleMobileOption("pin")}
                  className="w-full bg-white hover:bg-gray-50 text-gray-800 text-[14px] font-semibold py-3 px-4 rounded-xl flex items-center justify-between shadow-sm border border-gray-100 cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <Pin className="h-4 w-4 text-[#0A3C75]" />
                    {pinsToDashboard ? (isPinned ? "Unpin from Dashboard" : "Pin to top of Dashboard") : isPinned ? "Unpin Widget" : "Pin Widget"}
                  </span>
                  {isPinned ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <PlusCircle className="h-4 w-4 text-gray-300" />
                  )}
                </button>
              )}
            </div>

            {/* Cancel Button */}
            <DrawerFooter className="pt-4 px-0">
              <DrawerClose asChild>
                <button className="w-full bg-slate-200 hover:bg-slate-300 text-gray-700 text-[14px] font-bold py-3 rounded-xl cursor-pointer">
                  Cancel
                </button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
}

// ===========================================================================
// 6. WidgetManager
// ===========================================================================
export function WidgetManager({ children }: { children: React.ReactNode }) {
  return <TooltipProvider delayDuration={100}>{children}</TooltipProvider>;
}

// ===========================================================================
// 7. DashboardCustomizer
// ===========================================================================
export function DashboardCustomizer({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "text-xs font-semibold text-muted-foreground flex items-center gap-2",
        className,
      )}
    >
      <span>✓ Pinterest Quick Actions Enabled</span>
    </div>
  );
}

// ===========================================================================
// 8. OverviewCustomizer
// ===========================================================================
export function OverviewCustomizer({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "text-xs font-semibold text-muted-foreground flex items-center gap-2",
        className,
      )}
    >
      <span>✓ Pinterest Quick Actions Enabled</span>
    </div>
  );
}
