import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TAB_BASE =
  "shrink-0 whitespace-nowrap border-b-2 border-transparent bg-transparent px-4 pb-3 pt-1 text-[13px] font-semibold text-muted-foreground shadow-none transition-all hover:text-foreground focus-visible:outline-none cursor-pointer flex items-center";
const TAB_ACTIVE = "border-primary text-primary hover:text-primary font-bold";

export const CENTRAL_GOVERNMENT_TABS = [
  { to: "/central/central-government/ministries", label: "Ministries" },
  { to: "/central/central-government/departments", label: "Departments" },
  { to: "/central/central-government/attached-offices", label: "Attached Offices" },
  { to: "/central/central-government/autonomous-bodies", label: "Autonomous Bodies" },
  { to: "/central/central-government/statutory-bodies", label: "Statutory Bodies" },
  { to: "/central/central-government/regulatory-authorities", label: "Regulatory Authorities" },
  { to: "/central/central-government/boards", label: "Boards" },
  { to: "/central/central-government/commissions", label: "Commissions" },
  { to: "/central/central-government/councils", label: "Councils" },
  { to: "/central/central-government/directorates", label: "Directorates" },
  { to: "/central/central-government/bureaus", label: "Bureaus" },
  { to: "/central/central-government/missions", label: "Missions" },
  { to: "/central/central-government/institutes", label: "Institutes" },
  { to: "/central/central-government/agencies", label: "Agencies" },
  { to: "/central/central-government/psus", label: "PSUs" },
  { to: "/central/central-government/financial-institutions", label: "Financial Institutions" },
  { to: "/central/central-government/development-corporations", label: "Development Corporations" },
  { to: "/central/central-government/standards-certification-bodies", label: "Standards & Certification Bodies" },
  { to: "/central/central-government/export-promotion-councils", label: "Export Promotion Councils" },
  { to: "/central/central-government/industrial-corridors", label: "Industrial Corridors" },
  { to: "/central/central-government/special-economic-zones", label: "Special Economic Zones" },
  { to: "/central/central-government/smart-cities-mission", label: "Smart Cities Mission" },
  { to: "/central/central-government/startup-ecosystem", label: "Startup Ecosystem" },
  { to: "/central/central-government/msme-ecosystem", label: "MSME Ecosystem" },
  { to: "/central/central-government/skill-development", label: "Skill Development" },
  { to: "/central/central-government/digital-government-services", label: "Digital Government Services" },
  { to: "/central/central-government/grants-subsidies", label: "Grants & Subsidies" },
  { to: "/central/central-government/incentive-schemes", label: "Incentive Schemes" },
  { to: "/central/central-government/tenders-procurement", label: "Tenders & Procurement" },
  { to: "/central/central-government/public-consultation", label: "Public Consultation" },
  { to: "/central/central-government/parliamentary-affairs", label: "Parliamentary Affairs" },
  { to: "/central/central-government/rti-management", label: "RTI Management" },
  { to: "/central/central-government/legal-notices", label: "Legal Notices" },
  { to: "/central/central-government/litigation-tracking", label: "Litigation Tracking" },
  { to: "/central/central-government/policy-monitoring", label: "Policy Monitoring" },
  { to: "/central/central-government/gazette-notifications", label: "Gazette Notifications" },
  { to: "/central/central-government/compliance-monitoring", label: "Compliance Monitoring" },
  { to: "/central/central-government/license-management", label: "License Management" },
  { to: "/central/central-government/permit-management", label: "Permit Management" },
  { to: "/central/central-government/registration-management", label: "Registration Management" },
  { to: "/central/central-government/approval-management", label: "Approval Management" },
  { to: "/central/central-government/inspection-management", label: "Inspection Management" },
  { to: "/central/central-government/audit-management", label: "Audit Management" },
  { to: "/central/central-government/renewal-management", label: "Renewal Management" },
  { to: "/central/central-government/reporting-returns", label: "Reporting & Returns" },
  { to: "/central/central-government/government-correspondence", label: "Government Correspondence" },
  { to: "/central/central-government/meeting-management", label: "Meeting Management" },
  { to: "/central/central-government/document-repository", label: "Document Repository" },
  { to: "/central/central-government/contact-directory", label: "Contact Directory" },
  { to: "/central/central-government/timeline-tracker", label: "Timeline Tracker" },
  { to: "/central/central-government/workflow-automation", label: "Workflow Automation" },
  { to: "/central/central-government/alerts-notifications", label: "Alerts & Notifications" },
  { to: "/central/central-government/dashboard-analytics", label: "Dashboard & Analytics" },
  { to: "/central/central-government/ai-assistant", label: "AI Government Assistant" },
  { to: "/central/central-government/secretariat", label: "Secretariat" },
];

export function CentralGovernmentTabBar() {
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

  // Smoothly center active tab on route change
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
        {CENTRAL_GOVERNMENT_TABS.map((tab) => {
          const isActive =
            currentPath === tab.to ||
            (tab.to !== "/central/central-government" && currentPath.startsWith(tab.to));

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
