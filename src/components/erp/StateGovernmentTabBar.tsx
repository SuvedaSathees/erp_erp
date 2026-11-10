import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TAB_BASE =
  "shrink-0 whitespace-nowrap border-b-2 border-transparent bg-transparent px-4 pb-3 pt-1 text-[13px] font-semibold text-muted-foreground shadow-none transition-all hover:text-foreground focus-visible:outline-none cursor-pointer flex items-center";
const TAB_ACTIVE = "border-primary text-primary hover:text-primary font-bold";

export const STATE_GOVERNMENT_TABS = [
  { to: "/state/state-government/secretariat", label: "Secretariat" },
  { to: "/state/state-government/ministries", label: "Ministries" },
  { to: "/state/state-government/departments", label: "Departments" },
  { to: "/state/state-government/directorates", label: "Directorates" },
  { to: "/state/state-government/commissionerates", label: "Commissionerates" },
  { to: "/state/state-government/collectorates", label: "Collectorates" },
  { to: "/state/state-government/regional-offices", label: "Regional Offices" },
  { to: "/state/state-government/district-offices", label: "District Offices" },
  { to: "/state/state-government/taluk-offices", label: "Taluk Offices" },
  { to: "/state/state-government/local-bodies", label: "Local Bodies" },
  { to: "/state/state-government/municipal-corporations", label: "Municipal Corporations" },
  { to: "/state/state-government/municipalities", label: "Municipalities" },
  { to: "/state/state-government/town-panchayats", label: "Town Panchayats" },
  { to: "/state/state-government/village-panchayats", label: "Village Panchayats" },
  { to: "/state/state-government/development-authorities", label: "Development Authorities" },
  { to: "/state/state-government/boards", label: "Boards" },
  { to: "/state/state-government/corporations", label: "Corporations" },
  { to: "/state/state-government/authorities", label: "Authorities" },
  { to: "/state/state-government/commissions", label: "Commissions" },
  { to: "/state/state-government/councils", label: "Councils" },
  { to: "/state/state-government/agencies", label: "Agencies" },
  { to: "/state/state-government/missions", label: "Missions" },
  { to: "/state/state-government/state-psus", label: "State PSUs" },
  { to: "/state/state-government/industrial-promotion-agencies", label: "Industrial Promotion Agencies" },
  { to: "/state/state-government/investment-promotion-agencies", label: "Investment Promotion Agencies" },
  { to: "/state/state-government/state-financial-institutions", label: "State Financial Institutions" },
  { to: "/state/state-government/state-startup-mission", label: "State Startup Mission" },
  { to: "/state/state-government/skill-development", label: "Skill Development" },
  { to: "/state/state-government/single-window-clearance", label: "Single Window Clearance" },
  { to: "/state/state-government/land-allotment", label: "Land Allotment" },
  { to: "/state/state-government/building-approval", label: "Building Approval" },
  { to: "/state/state-government/factory-approval", label: "Factory Approval & Licensing" },
  { to: "/state/state-government/environmental-clearance", label: "Environmental Clearance" },
  { to: "/state/state-government/electricity-service-connection", label: "Electricity Service Connection" },
  { to: "/state/state-government/water-supply-sewerage-connection", label: "Water Supply & Sewerage Connection" },
  { to: "/state/state-government/fire-noc", label: "Fire & Life Safety NOC" },
  { to: "/state/state-government/local-body-registrations", label: "Local Body Registrations & Tax" },
  { to: "/state/state-government/scheme-discovery", label: "Scheme Discovery & Claims" },
  { to: "/state/state-government/subsidy-management", label: "Subsidy Management" },
  { to: "/state/state-government/grants-management", label: "Grants Management" },
  { to: "/state/state-government/state-procurement", label: "State Procurement" },
  { to: "/state/state-government/e-tender-management", label: "e-Tender Management" },
  { to: "/state/state-government/inspection-management", label: "Inspection Management" },
  { to: "/state/state-government/audit-management", label: "Internal Audit Management" },
  { to: "/state/state-government/license-permit-management", label: "License & Permit Management" },
  { to: "/state/state-government/committees", label: "Committees" },
  { to: "/state/state-government/state-master-register", label: "State Master Register" },
  { to: "/state/state-government/permit-management", label: "Permit Management" },
  { to: "/state/state-government/registration-management", label: "Registration Management" },
  { to: "/state/state-government/renewal-management", label: "Renewal Management" },
  { to: "/state/state-government/reporting-returns", label: "Reporting & Returns" },
  { to: "/state/state-government/government-correspondence", label: "Government Correspondence" },
  { to: "/state/state-government/meetings-visits", label: "Meetings & Visits" },
  { to: "/state/state-government/public-grievances", label: "Public Grievances" },
  { to: "/state/state-government/rti-management", label: "RTI Management" },
  { to: "/state/state-government/legal-notices", label: "Legal Notices" },
  { to: "/state/state-government/litigation-tracking", label: "Litigation Tracking" },
  { to: "/state/state-government/gazette-notifications", label: "Gazette Notifications" },
  { to: "/state/state-government/policy-monitoring", label: "Policy Monitoring" },
  { to: "/state/state-government/document-repository", label: "Document Repository" },
  { to: "/state/state-government/contact-directory", label: "Contact Directory" },
  { to: "/state/state-government/timeline-tracker", label: "Timeline Tracker" },
  { to: "/state/state-government/state-government-workflow-automation", label: "State Workflow Automation" },
  { to: "/state/state-government/alerts-notifications", label: "Alerts & Notifications" },
  { to: "/state/state-government/dashboard-analytics", label: "Dashboard & Analytics" },
  { to: "/state/state-government/ai-assistant", label: "AI Government Assistant" },
];

export function StateGovernmentTabBar() {
  const router = useRouterState();
  const currentPath = router.location.pathname;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(false);

  // Mouse Drag to Scroll state
  const isMouseDownRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const checkScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setShowLeftBtn(scrollLeft > 5);
      setShowRightBtn(scrollLeft + clientWidth < scrollWidth - 5);
    }
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScroll();
      container.addEventListener("scroll", checkScroll, { passive: true });
      const observer = new ResizeObserver(() => checkScroll());
      observer.observe(container);
      return () => {
        container.removeEventListener("scroll", checkScroll);
        observer.disconnect();
      };
    }
  }, [checkScroll]);

  // Smoothly scroll active tab to center whenever route/pathname changes
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const activeEl = container.querySelector('[data-active="true"]') as HTMLElement | null;
      if (activeEl) {
        activeEl.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
      setTimeout(checkScroll, 350);
    }
  }, [currentPath, checkScroll]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (container) {
      const { scrollWidth, clientWidth } = container;
      if (scrollWidth > clientWidth) {
        container.scrollLeft += e.deltaY;
      }
    }
  };

  const scrollLeft = () => {
    scrollContainerRef.current?.scrollBy({ left: -260, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollContainerRef.current?.scrollBy({ left: 260, behavior: "smooth" });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    isMouseDownRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - container.offsetLeft;
    scrollLeftRef.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDownRef.current) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    const x = e.pageX - container.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 12) {
      hasDraggedRef.current = true;
      setIsDragging(true);
      e.preventDefault();
      container.scrollLeft = scrollLeftRef.current - walk;
    }
  };

  const handleMouseUp = () => {
    isMouseDownRef.current = false;
    setIsDragging(false);
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 80);
  };

  const handleMouseLeave = () => {
    isMouseDownRef.current = false;
    setIsDragging(false);
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 80);
  };

  const handleLinkClick = (e: React.MouseEvent) => {
    if (hasDraggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div className="sticky-tab-bar relative border-b border-border/80 bg-card select-none">
      {showLeftBtn && (
        <button
          type="button"
          onClick={scrollLeft}
          className="absolute left-0 top-0 z-10 flex h-full w-8 items-center justify-center bg-gradient-to-r from-card via-card/90 to-transparent text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
          aria-label="Scroll tabs left"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}

      <div
        ref={scrollContainerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "no-scrollbar flex items-center gap-1 overflow-x-auto px-2 pt-2 scroll-smooth",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {STATE_GOVERNMENT_TABS.map((tab) => {
          const isActive =
            currentPath === tab.to ||
            (tab.to !== "/state/state-government" && currentPath.startsWith(tab.to));

          return (
            <Link
              key={tab.to}
              to={tab.to}
              data-active={isActive ? "true" : "false"}
              onClick={handleLinkClick}
              className={cn(TAB_BASE, isActive && TAB_ACTIVE)}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {showRightBtn && (
        <button
          type="button"
          onClick={scrollRight}
          className="absolute right-0 top-0 z-10 flex h-full w-8 items-center justify-center bg-gradient-to-l from-card via-card/90 to-transparent text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
          aria-label="Scroll tabs right"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
