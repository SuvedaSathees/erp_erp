import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  Briefcase,
  Gavel,
  ShoppingCart,
  TrendingUp,
  Search,
  DollarSign,
  FileText,
  Truck,
  CheckSquare,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/central/central-government/tenders-procurement")({
  head: () => ({
    meta: [
      { title: "Tenders & Procurement · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Discover, qualify, bid, procure, deliver and close government tender opportunities on GeM and CPPP for EV charging infrastructure, robotics, and high-power electrical equipment for Magnertia Private Limited.",
      },
    ],
  }),
  component: TendersProcurementPage,
});

function MAICWBadge({ code }: { code: "M" | "A" | "I" | "C" | "W" }) {
  const configs = {
    M: { label: "M", bg: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900", title: "Mandatory" },
    A: { label: "A", bg: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900", title: "Auto" },
    I: { label: "I", bg: "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-900", title: "Input" },
    C: { label: "C", bg: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900", title: "Calculated" },
    W: { label: "W", bg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900", title: "Workflow" },
  };
  const c = configs[code];
  return (
    <span
      className={cn("inline-flex items-center justify-center font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border leading-none shrink-0", c.bg)}
      title={c.title}
    >
      {c.label}
    </span>
  );
}

const SAMPLE_TENDERS = [
  {
    id: "TND-2026-0001",
    refNo: "GEM/2026/B/5891240",
    title: "Supply, Installation & 5-Yr O&M of 120kW Dual-Gun DC Fast EV Chargers",
    portal: "Government e-Marketplace (GeM)",
    buyer: "Convergence Energy Services Limited (CESL)",
    category: "Electrical / EV Charging Equipment",
    value: "₹24.50 Cr",
    emd: "Exempt (DPIIT / MSME)",
    status: "Bid Submitted",
    deadline: "2026-11-28",
    evalStatus: "Technical Bid Under Evaluation",
    website: "https://gem.gov.in",
  },
  {
    id: "TND-2026-0002",
    refNo: "CPPP/IOCL/EV/2026/89",
    title: "Deployment of Robotic Wireless EV Charging Systems at Retail Outlets",
    portal: "Central Public Procurement Portal (CPPP)",
    buyer: "Indian Oil Corporation Limited (IOCL)",
    category: "Robotics & Wireless EVSE",
    value: "₹18.20 Cr",
    emd: "₹36.40 Lakhs",
    status: "Bid Preparation",
    deadline: "2026-12-10",
    evalStatus: "Pre-Bid Meeting Completed",
    website: "https://eprocure.gov.in",
  },
  {
    id: "TND-2026-0003",
    refNo: "TNSTC/EVSE/2026/04",
    title: "Depot Charging Infrastructure for 500 Electric City Buses",
    portal: "Tamil Nadu e-Procurement",
    buyer: "Tamil Nadu State Transport Corporation (TNSTC)",
    category: "Fleet Heavy EVSE",
    value: "₹42.00 Cr",
    emd: "₹50.00 Lakhs",
    status: "Awarded / L1",
    deadline: "2026-08-30",
    evalStatus: "LOA Issued / Contract Signing",
    website: "https://tntenders.gov.in",
  },
];

export function TendersProcurementPage() {
  const [selectedTender, setSelectedTender] = useState(SAMPLE_TENDERS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [tenderId, setTenderId] = useState("TND-2026-0001");
  const [companyName, setCompanyName] = useState("Magnertia Private Limited");
  const [portal, setPortal] = useState("Government e-Marketplace (GeM)");
  const [refNo, setRefNo] = useState(SAMPLE_TENDERS[0].refNo);
  const [tenderTitle, setTenderTitle] = useState(SAMPLE_TENDERS[0].title);
  const [buyer, setBuyer] = useState(SAMPLE_TENDERS[0].buyer);
  const [deptUnit, setDeptUnit] = useState("Electric Mobility Procurement Division");
  const [category, setCategory] = useState("Electrical / EV Charging Equipment");
  const [tenderType, setTenderType] = useState("Open Tender (Two-Bid Custom)");
  const [deliveryLocation, setDeliveryLocation] = useState("Multiple Depots (Chennai, Coimbatore, Madurai)");
  const [officialUrl, setOfficialUrl] = useState(SAMPLE_TENDERS[0].website);
  const [estimatedValue, setEstimatedValue] = useState("24,50,00,000");
  const [emdSecurity, setEmdSecurity] = useState("0 (DPIIT Startup Exemption Claimed)");
  const [tenderFee, setTenderFee] = useState("0");
  const [duration, setDuration] = useState("12 Months Execution + 5 Years O&M");
  const [deadline, setDeadline] = useState(SAMPLE_TENDERS[0].deadline);
  const [tenderStatus, setTenderStatus] = useState("Bid Submitted");
  const [evalStatus, setEvalStatus] = useState("Technical Bid Under Evaluation");

  // Supplier & Costing
  const [supplierName, setSupplierName] = useState("Magnertia In-House SMT & Ingeteam Component Alliance");
  const [supplierQuotation, setSupplierQuotation] = useState("16,20,00,000");
  const [freightLogistics, setFreightLogistics] = useState("85,00,000");
  const [otherCosts, setOtherCosts] = useState("1,45,00,000");
  const [plannedBidPrice, setPlannedBidPrice] = useState("22,80,00,000");
  const [bidOwner, setBidOwner] = useState("Head of Government Procurement & GeM Bidding");

  // Readiness Checklist
  const [checklist, setChecklist] = useState({
    scopeReviewed: true,
    eligibilityVerified: true,
    gemSellerActive: true,
    techSpecsMatched: true,
    supplierQuoteConfirmed: true,
    msmeExemptionClaimed: true,
    landedCostCalculated: true,
    gstTreatmentVerified: true,
    deliveryTimelineAssured: true,
    warrantyTermsAccepted: true,
    requiredCertificatesUploaded: true,
    boardApprovalObtained: true,
    submissionAckSaved: true,
  });

  const toggleCheck = (k: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const handleSelect = (item: typeof SAMPLE_TENDERS[0]) => {
    setSelectedTender(item);
    setTenderId(item.id);
    setRefNo(item.refNo);
    setTenderTitle(item.title);
    setPortal(item.portal);
    setBuyer(item.buyer);
    setCategory(item.category);
    setEstimatedValue(item.value.replace(/[^0-9.]/g, "") + "0000000");
    setTenderStatus(item.status);
    setEvalStatus(item.evalStatus);
    setDeadline(item.deadline);
    setOfficialUrl(item.website);
    toast.info("Loaded Tender: " + item.refNo);
  };

  const handleCopyDraft = () => {
    const data = {
      module: "Central Government — Tenders & Procurement",
      tenderId,
      companyName,
      portal,
      refNo,
      tenderTitle,
      buyer,
      deptUnit,
      category,
      tenderType,
      deliveryLocation,
      officialUrl,
      estimatedValue,
      emdSecurity,
      tenderFee,
      duration,
      deadline,
      tenderStatus,
      evalStatus,
      supplierName,
      supplierQuotation,
      freightLogistics,
      otherCosts,
      plannedBidPrice,
      bidOwner,
      checklist,
      timestamp: new Date().toISOString(),
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Tender procurement record copied to clipboard!");
  };

  const handleSave = () => {
    void savePageState("Save tender record");
  };

  const filteredTenders = SAMPLE_TENDERS.filter(
    (t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.buyer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.refNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Tenders & Procurement"
      description="Discover, qualify, bid, procure, deliver and close government tender opportunities on GeM and CPPP for EV charging infrastructure, robotics, and high-power electrical equipment for Magnertia Private Limited."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 pb-12">
        {/* Top Header Card */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Central Government
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Tenders & GeM Procurement
              </span>
              <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                MAICW Standard
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                {tenderStatus}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
              <span>Path:</span>
              <span className="font-semibold text-foreground">
                Government Affairs &rarr; Central Government &rarr; Tenders & Procurement
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm hover:bg-muted transition"
            >
              <Copy className="h-3.5 w-3.5 text-primary" />
              Copy Tender Record
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Save Record
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Active Tender Pipeline</span>
              <Gavel className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">₹84.70 Cr</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">3 High-Value EVSE Bids Live</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>GeM OEM Reseller Status</span>
              <ShoppingCart className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">Verified OEM</div>
            <div className="mt-1 text-xs text-muted-foreground">Category L1 Listed on GeM 4.0</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>EMD Exemption Realized</span>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">100% Zero EMD</div>
            <div className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">DPIIT Startup & MSME Rule 170(i)</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold">
              <span>Bid Win Ratio</span>
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">67% L1 Win</div>
            <div className="mt-1 text-xs text-muted-foreground">CESL & TNSTC Contracts Executed</div>
          </div>
        </div>

        {/* Master Form */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-6 shadow-sm">
          {/* Section 1: Tender Identification & Buyer Details */}
          <div>
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                Tender Identification & Buyer Information
              </h3>
              <span className="text-xs font-mono text-muted-foreground">{tenderId}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Company / Bidder</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Tender Source / Portal</label>
                  <MAICWBadge code="M" />
                </div>
                <select
                  value={portal}
                  onChange={(e) => setPortal(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Government e-Marketplace (GeM)">Government e-Marketplace (GeM)</option>
                  <option value="Central Public Procurement Portal (CPPP)">Central Public Procurement Portal (CPPP)</option>
                  <option value="State e-Procurement Portal">State e-Procurement Portal</option>
                  <option value="PSU Dedicated Portal">PSU Dedicated Portal</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Tender / Bid Reference No.</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={refNo}
                  onChange={(e) => setRefNo(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Buyer / Procuring Entity</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={buyer}
                  onChange={(e) => setBuyer(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Tender Title / Description</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={tenderTitle}
                  onChange={(e) => setTenderTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Product / Service Category</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Official Portal Link</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="url"
                  value={officialUrl}
                  onChange={(e) => setOfficialUrl(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Values, Dates & Status */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                Tender Value, EMD, Deadlines & Evaluation Status
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Estimated Tender Value (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={estimatedValue}
                  onChange={(e) => setEstimatedValue(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">EMD / Bid Security</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={emdSecurity}
                  onChange={(e) => setEmdSecurity(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Submission Deadline</label>
                  <MAICWBadge code="M" />
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-rose-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Tender Status</label>
                  <MAICWBadge code="W" />
                </div>
                <select
                  value={tenderStatus}
                  onChange={(e) => setTenderStatus(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                >
                  <option value="Identified">Identified</option>
                  <option value="Bid Preparation">Bid Preparation</option>
                  <option value="Bid Submitted">Bid Submitted</option>
                  <option value="Technical Evaluation">Technical Evaluation</option>
                  <option value="Financial Opening">Financial Opening</option>
                  <option value="Awarded / L1">Awarded / L1</option>
                  <option value="Closed / Lost">Closed / Lost</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Costing & Supplier BOQ */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                Supplier Quotations, Landed Costing & Planned Bid Price
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Supplier / OEM Name</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={supplierName}
                  onChange={(e) => setSupplierName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Supplier Quotation Cost (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={supplierQuotation}
                  onChange={(e) => setSupplierQuotation(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Freight & Logistics (₹)</label>
                  <MAICWBadge code="I" />
                </div>
                <input
                  type="text"
                  value={freightLogistics}
                  onChange={(e) => setFreightLogistics(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">Planned Bid Price (₹)</label>
                  <MAICWBadge code="C" />
                </div>
                <input
                  type="text"
                  value={plannedBidPrice}
                  onChange={(e) => setPlannedBidPrice(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono font-bold text-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Eligibility & Readiness Checklist */}
          <div className="pt-2">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                Bid Readiness & Statutory Compliance Checklist
              </h3>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {Object.values(checklist).filter(Boolean).length} / {Object.keys(checklist).length} Completed
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {[
                { key: "scopeReviewed", label: "Tender Scope & Technical BOQ Reviewed" },
                { key: "eligibilityVerified", label: "Financial & Turnover Eligibility Matched" },
                { key: "gemSellerActive", label: "GeM Verified OEM / Reseller Profile Active" },
                { key: "techSpecsMatched", label: "IS/IEC 61851 Charger Type Testing Verified" },
                { key: "supplierQuoteConfirmed", label: "Firm OEM Price Commitment Received" },
                { key: "msmeExemptionClaimed", label: "MSME / DPIIT Startup EMD Exemption Verified" },
                { key: "landedCostCalculated", label: "Landed Cost + Warranty Margin Analyzed" },
                { key: "gstTreatmentVerified", label: "GST 5% EV Concessional Tax Applied" },
                { key: "deliveryTimelineAssured", label: "Supply Chain & Depot Delivery Feasible" },
                { key: "warrantyTermsAccepted", label: "5-Year SLA & Penalty Clauses Factored" },
                { key: "requiredCertificatesUploaded", label: "BIS & CE Marking Certificates Attached" },
                { key: "boardApprovalObtained", label: "Internal Commercial Committee Sign-Off" },
                { key: "submissionAckSaved", label: "GeM Encrypted Bid Hash Saved" },
              ].map(({ key, label }) => (
                <label
                  key={key}
                  onClick={() => toggleCheck(key as keyof typeof checklist)}
                  className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted/50 cursor-pointer text-xs font-medium select-none"
                >
                  <input
                    type="checkbox"
                    checked={checklist[key as keyof typeof checklist]}
                    onChange={() => {}}
                    className="h-3.5 w-3.5 rounded text-primary"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Tenders Master Table */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">5</span>
                Central Tenders & Public Procurement Register
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Central tracking of GeM bids, public tenders, technical submissions, and contract awards
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search tenders, ref nos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-input bg-background pl-8 pr-3 py-1.5 text-xs font-medium"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-muted-foreground border-b border-border font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Tender ID</th>
                  <th className="py-2.5 px-3">Tender Ref & Title</th>
                  <th className="py-2.5 px-3">Buyer Entity</th>
                  <th className="py-2.5 px-3">Est. Value</th>
                  <th className="py-2.5 px-3">EMD Status</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredTenders.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "hover:bg-muted/50 cursor-pointer transition",
                      selectedTender.id === item.id && "bg-primary/5 font-semibold"
                    )}
                  >
                    <td className="py-2.5 px-3 font-mono text-primary">{item.id}</td>
                    <td className="py-2.5 px-3 font-medium text-foreground">
                      <div>{item.refNo}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{item.title}</div>
                    </td>
                    <td className="py-2.5 px-3">{item.buyer}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-emerald-600">{item.value}</td>
                    <td className="py-2.5 px-3 font-medium text-blue-600">{item.emd}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-primary hover:underline"
                      >
                        Portal <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recommended ERP Integrations Grid */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-3 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Procurement ERP Integrated Workflows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-[11px] font-semibold text-foreground">
            {[
              { module: "Supply Chain", desc: "OEM Cost Quoting" },
              { module: "Finance & Accounts", desc: "EMD & Performance BG" },
              { module: "Legal & Contracts", desc: "Tender Indemnity & SLA" },
              { module: "Project Execution", desc: "Depot Installation Milestones" },
              { module: "Inventory & BOM", desc: "Charger Spares Buffer" },
              { module: "GeM Auto-Sync", desc: "Catalog SKU Synchronizer" },
              { module: "Revenue Ledger", desc: "Milestone Billing & Invoicing" },
            ].map(({ module, desc }) => (
              <div key={module} className="rounded-lg border border-border bg-background p-2.5">
                <div className="text-primary font-bold">{module}</div>
                <div className="text-muted-foreground text-[10px] mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

