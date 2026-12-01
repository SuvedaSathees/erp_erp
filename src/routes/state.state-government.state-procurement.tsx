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
  FileCheck2,
  Tag,
  IndianRupee,
  UserCheck,
  ShoppingBag,
  FileSpreadsheet,
  AlertCircle,
  Truck,
  Receipt,
  Scale,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { savePageState } from "@/lib/pageActions";

export const Route = createFileRoute("/state/state-government/state-procurement")({
  head: () => ({
    meta: [
      { title: "State Procurement Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Manage Tamil Nadu state procurement opportunities, tender discovery, eligibility checks, bid preparation, PO, delivery, invoicing, and receivables.",
      },
    ],
  }),
  component: StateProcurementPage,
});

const TENDER_DOCUMENTS = [
  "Company incorporation certificate and PAN",
  "GST registration, if applicable",
  "Udyam / MSME certificate, if applicable",
  "GeM seller registration, if applicable",
  "Digital signature certificate / authorised signatory",
  "Audited financial statements and turnover proof, if required",
  "Past performance / purchase orders, if required",
  "Technical compliance statement and product datasheets",
  "Price schedule / BOQ completed in prescribed format",
  "EMD / bid security or valid exemption evidence",
  "Tender fee payment evidence, if applicable",
  "Declarations, affidavits and conflict-of-interest forms",
  "Local content / Make in India declaration, if applicable",
  "Warranty, service and delivery commitment",
  "Bid submission acknowledgement",
  "Purchase order, invoice and acceptance evidence after award",
];

const PROCUREMENT_CONTROLS = [
  "Tender authenticity and amendments verified on official portal",
  "Eligibility, qualification and bid conditions reviewed",
  "Bid price approved internally with margin and taxes checked",
  "EMD / fee / security requirement and exemptions verified",
  "Technical offer and commercial offer independently checked",
  "Bid submitted before the official deadline",
  "Acknowledgement and submitted documents archived",
  "Award terms, delivery, warranty and penalties reviewed",
  "Delivery and acceptance evidence recorded",
  "Invoice, payment receipt and outstanding balance reconciled",
];

const PORTAL_OPTIONS = [
  "Tamil Nadu e-Procurement",
  "GeM (Government e-Marketplace)",
  "Central Public Procurement Portal (CPPP)",
  "TANGEDCO / TANTRANSCO Portal",
  "AAVIN / State PSU Portal",
  "Other Department Portal",
];

const CATEGORY_OPTIONS = [
  "EV charging equipment / infrastructure",
  "Power electronics & conversion",
  "Electrical substation / distribution",
  "Energy storage / battery systems",
  "Software & charging management platform",
  "Operation & maintenance services",
  "R&D / prototyping / consultancy",
  "Other goods / works / services",
];

const METHOD_OPTIONS = [
  "Open tender",
  "Limited tender",
  "Single tender / proprietary",
  "Expression of Interest (EOI)",
  "Request for Proposal (RFP)",
  "Reverse auction",
  "Rate contract",
];

const ELIGIBILITY_OPTIONS = [
  "Under review",
  "Eligible — verified",
  "Conditionally eligible",
  "Consortium / JV required",
  "Disqualified / not eligible",
];

const DELIVERY_STATUS_OPTIONS = [
  "Not applicable",
  "PO awaited",
  "PO issued — manufacturing",
  "Delivery in progress",
  "Installed & commissioned",
  "Inspection passed",
  "Payment pending",
  "Completed & closed",
  "Default / terminated",
];

export function StateProcurementPage() {
  const initialData = {
    legalEntity: "Magnertia Private Limited",
    procuringState: "Tamil Nadu",
    procurementPortal: "Tamil Nadu e-Procurement",
    procuringDepartment: "",
    buyerAuthority: "",
    tenderTitle: "",
    tenderNoticeNumber: "",
    procurementCategory: "EV charging equipment / infrastructure",
    tenderingMethod: "Open tender",
    internalTenderOwner: "",
    publicationDate: "",
    preBidMeetingDate: "",
    bidSubmissionDeadline: "",
    bidOpeningDate: "",
    vendorEligibilityStatus: "Under review",
    gstin: "",
    udyamNumber: "",
    gemSellerId: "",
    turnoverEvidence: "",
    pastExperienceEvidence: "",
    eligibilityNotes: "",
    estimatedTenderValue: "",
    proposedBidAmount: "",
    emdAmount: "",
    tenderFee: "",
    performanceSecurity: "",
    bidValidity: "",
    deliveryPeriod: "",
    warrantyCommitment: "",
    bidSubmissionReference: "",
    actualSubmissionDate: "",
    purchaseOrderNumber: "",
    purchaseOrderDate: "",
    evaluationNotes: "",
    deliveryStatus: "Not applicable",
    invoiceNumber: "",
    invoiceAmount: "",
    paymentReceived: "",
    paymentDueDate: "",
    deliveryEvidence: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [checkedControls, setCheckedControls] = useState<Record<number, boolean>>({});
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const toggleDoc = (index: number) => {
    setCheckedDocs((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleControl = (index: number) => {
    setCheckedControls((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const completedDocsCount = Object.values(checkedDocs).filter(Boolean).length;
  const completedControlsCount = Object.values(checkedControls).filter(Boolean).length;

  const handleReset = () => {
    setFormData(initialData);
    setCheckedDocs({});
    setCheckedControls({});
    toast.info("State procurement form reset to defaults.");
  };

  const handleCopyJson = () => {
    const payload = {
      formData,
      documentsChecklist: TENDER_DOCUMENTS.map((doc, idx) => ({
        document: doc,
        completed: !!checkedDocs[idx],
      })),
      procurementControls: PROCUREMENT_CONTROLS.map((ctrl, idx) => ({
        control: ctrl,
        completed: !!checkedControls[idx],
      })),
      metrics: {
        documentsCompletion: `${completedDocsCount}/${TENDER_DOCUMENTS.length}`,
        controlsCompletion: `${completedControlsCount}/${PROCUREMENT_CONTROLS.length}`,
      },
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Procurement record JSON copied to clipboard!");
  };

  const handleLogActivity = () => {
    void savePageState("Log activity", { message: "Activity logged in procurement tracking timeline." });
  };

  const estimatedVal = Number(formData.estimatedTenderValue) || 0;
  const proposedBid = Number(formData.proposedBidAmount) || 0;
  const invAmt = Number(formData.invoiceAmount) || 0;
  const payRec = Number(formData.paymentReceived) || 0;
  const outstandingPay = invAmt > payRec ? invAmt - payRec : 0;

  return (
    <AppShell
      breadcrumb="State Government"
      title="State Procurement"
      description="State Public Procurement · TNTenders, department purchase orders & onboarding"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex flex-col min-h-screen bg-background">
        

        <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Government Affairs</span>
              <span>&rarr;</span>
              <span>Public Procurement</span>
              <span>&rarr;</span>
              <span className="text-foreground font-medium">State Government Procurement Management</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <FileSpreadsheet className="h-6 w-6 text-primary" />
                  State Procurement Register
                </h1>
                <p className="text-sm text-muted-foreground">
                  Tender discovery · Bid compliance · Contract execution · Receivables
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  Opportunity identified
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Tamil Nadu
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Internal — Restricted
                </span>
              </div>
            </div>
          </div>

          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-primary" />
                <span>Opportunity status</span>
              </div>
              <div className="text-sm font-semibold truncate text-foreground">
                Opportunity identified
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <IndianRupee className="h-3.5 w-3.5 text-blue-500" />
                <span>Estimated tender value</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.estimatedTenderValue ? `₹ ${Number(formData.estimatedTenderValue).toLocaleString("en-IN")}` : "—"}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-amber-500" />
                <span>Planned bid amount</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.proposedBidAmount ? `₹ ${Number(formData.proposedBidAmount).toLocaleString("en-IN")}` : "—"}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Receipt className="h-3.5 w-3.5 text-emerald-500" />
                <span>Invoice amount</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.invoiceAmount ? `₹ ${Number(formData.invoiceAmount).toLocaleString("en-IN")}` : "—"}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-card shadow-sm space-y-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5 text-rose-500" />
                <span>Outstanding payment</span>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {formData.invoiceAmount ? `₹ ${outstandingPay.toLocaleString("en-IN")}` : "—"}
              </div>
            </div>
          </div>

          {/* Form & Sidebar Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1: Procurement Opportunity */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <ShoppingBag className="h-4 w-4 text-primary" />
                  1. Procurement Opportunity
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Legal Entity <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.legalEntity}
                      onChange={(e) => setFormData({ ...formData, legalEntity: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Procuring State</label>
                    <input
                      type="text"
                      value={formData.procuringState}
                      disabled
                      className="w-full h-8 px-2.5 rounded-md border bg-muted text-muted-foreground text-xs"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Procurement Portal</label>
                    <select
                      value={formData.procurementPortal}
                      onChange={(e) => setFormData({ ...formData, procurementPortal: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {PORTAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Procuring Department / Organisation
                    </label>
                    <input
                      type="text"
                      value={formData.procuringDepartment}
                      onChange={(e) => setFormData({ ...formData, procuringDepartment: e.target.value })}
                      placeholder="e.g., Department of Industries / State Nodal Agency / PSU"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Buyer / Tender Inviting Authority
                    </label>
                    <input
                      type="text"
                      value={formData.buyerAuthority}
                      onChange={(e) => setFormData({ ...formData, buyerAuthority: e.target.value })}
                      placeholder="e.g., Managing Director / Superintending Engineer"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Tender Title <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.tenderTitle}
                      onChange={(e) => setFormData({ ...formData, tenderTitle: e.target.value })}
                      placeholder="e.g., Supply, Installation & Commissioning of EV Fast Charging Stations"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Tender / Notice Number</label>
                    <input
                      type="text"
                      value={formData.tenderNoticeNumber}
                      onChange={(e) => setFormData({ ...formData, tenderNoticeNumber: e.target.value })}
                      placeholder="e.g., TNT/2026/EVSE/089"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Procurement Category</label>
                    <select
                      value={formData.procurementCategory}
                      onChange={(e) => setFormData({ ...formData, procurementCategory: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Tendering Method</label>
                    <select
                      value={formData.tenderingMethod}
                      onChange={(e) => setFormData({ ...formData, tenderingMethod: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {METHOD_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Internal Tender Owner</label>
                    <input
                      type="text"
                      value={formData.internalTenderOwner}
                      onChange={(e) => setFormData({ ...formData, internalTenderOwner: e.target.value })}
                      placeholder="e.g., Business Development / Public Sector Lead"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Publication Date</label>
                    <input
                      type="date"
                      value={formData.publicationDate}
                      onChange={(e) => setFormData({ ...formData, publicationDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Pre-bid Meeting Date</label>
                    <input
                      type="date"
                      value={formData.preBidMeetingDate}
                      onChange={(e) => setFormData({ ...formData, preBidMeetingDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Bid Submission Deadline</label>
                    <input
                      type="date"
                      value={formData.bidSubmissionDeadline}
                      onChange={(e) => setFormData({ ...formData, bidSubmissionDeadline: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Bid Opening Date</label>
                    <input
                      type="date"
                      value={formData.bidOpeningDate}
                      onChange={(e) => setFormData({ ...formData, bidOpeningDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Vendor Registration & Eligibility */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <UserCheck className="h-4 w-4 text-primary" />
                  2. Vendor Registration & Eligibility
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Vendor Eligibility Status</label>
                    <select
                      value={formData.vendorEligibilityStatus}
                      onChange={(e) => setFormData({ ...formData, vendorEligibilityStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {ELIGIBILITY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">GSTIN</label>
                    <input
                      type="text"
                      value={formData.gstin}
                      onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                      placeholder="33AAAAA0000A1Z5"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Udyam / MSME Number</label>
                    <input
                      type="text"
                      value={formData.udyamNumber}
                      onChange={(e) => setFormData({ ...formData, udyamNumber: e.target.value })}
                      placeholder="UDYAM-TN-00-0000000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">GeM Seller / Service Provider ID</label>
                    <input
                      type="text"
                      value={formData.gemSellerId}
                      onChange={(e) => setFormData({ ...formData, gemSellerId: e.target.value })}
                      placeholder="e.g., GEM-SELLER-XXXX"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Turnover Evidence</label>
                    <input
                      type="text"
                      value={formData.turnoverEvidence}
                      onChange={(e) => setFormData({ ...formData, turnoverEvidence: e.target.value })}
                      placeholder="e.g., CA-certified turnover certificate for FY 23-24 & 24-25"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Past Experience Evidence</label>
                    <input
                      type="text"
                      value={formData.pastExperienceEvidence}
                      onChange={(e) => setFormData({ ...formData, pastExperienceEvidence: e.target.value })}
                      placeholder="e.g., Completion certificates for 30+ EV charger installations"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Eligibility Notes</label>
                    <textarea
                      rows={2}
                      value={formData.eligibilityNotes}
                      onChange={(e) => setFormData({ ...formData, eligibilityNotes: e.target.value })}
                      placeholder="Provide additional details regarding technical specifications compliance, local-content share, or consortium partner details..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Tender Financials & Bid Security */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <IndianRupee className="h-4 w-4 text-primary" />
                  3. Tender Financials & Bid Security
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Estimated Tender Value (₹)</label>
                    <input
                      type="number"
                      value={formData.estimatedTenderValue}
                      onChange={(e) => setFormData({ ...formData, estimatedTenderValue: e.target.value })}
                      placeholder="e.g., 5000000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Proposed Bid Amount (₹)</label>
                    <input
                      type="number"
                      value={formData.proposedBidAmount}
                      onChange={(e) => setFormData({ ...formData, proposedBidAmount: e.target.value })}
                      placeholder="e.g., 4850000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">EMD / Bid Security (₹)</label>
                    <input
                      type="number"
                      value={formData.emdAmount}
                      onChange={(e) => setFormData({ ...formData, emdAmount: e.target.value })}
                      placeholder="e.g., 100000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Tender Fee (₹)</label>
                    <input
                      type="number"
                      value={formData.tenderFee}
                      onChange={(e) => setFormData({ ...formData, tenderFee: e.target.value })}
                      placeholder="e.g., 5900"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Performance Security (₹)</label>
                    <input
                      type="number"
                      value={formData.performanceSecurity}
                      onChange={(e) => setFormData({ ...formData, performanceSecurity: e.target.value })}
                      placeholder="e.g., 250000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Bid Validity</label>
                    <input
                      type="text"
                      value={formData.bidValidity}
                      onChange={(e) => setFormData({ ...formData, bidValidity: e.target.value })}
                      placeholder="e.g., 90 days from bid opening"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Delivery / Completion Period</label>
                    <input
                      type="text"
                      value={formData.deliveryPeriod}
                      onChange={(e) => setFormData({ ...formData, deliveryPeriod: e.target.value })}
                      placeholder="e.g., 6 months from purchase order"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Warranty / AMC Commitment</label>
                    <input
                      type="text"
                      value={formData.warrantyCommitment}
                      onChange={(e) => setFormData({ ...formData, warrantyCommitment: e.target.value })}
                      placeholder="e.g., 3-year comprehensive onsite warranty + 2-year AMC"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Bid Submission & Evaluation */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <FileCheck2 className="h-4 w-4 text-primary" />
                  4. Bid Submission & Evaluation
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Bid Submission Reference</label>
                    <input
                      type="text"
                      value={formData.bidSubmissionReference}
                      onChange={(e) => setFormData({ ...formData, bidSubmissionReference: e.target.value })}
                      placeholder="e.g., SUB-2026-TN-0045"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Actual Submission Date</label>
                    <input
                      type="date"
                      value={formData.actualSubmissionDate}
                      onChange={(e) => setFormData({ ...formData, actualSubmissionDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Purchase Order Number</label>
                    <input
                      type="text"
                      value={formData.purchaseOrderNumber}
                      onChange={(e) => setFormData({ ...formData, purchaseOrderNumber: e.target.value })}
                      placeholder="e.g., PO/TND/2026/0124 (if awarded)"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Purchase Order Date</label>
                    <input
                      type="date"
                      value={formData.purchaseOrderDate}
                      onChange={(e) => setFormData({ ...formData, purchaseOrderDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="font-medium text-foreground block mb-1">Evaluation / Clarification Notes</label>
                    <textarea
                      rows={2}
                      value={formData.evaluationNotes}
                      onChange={(e) => setFormData({ ...formData, evaluationNotes: e.target.value })}
                      placeholder="Record pre-bid clarification responses, technical query answers, price bid ranking (L1/L2), and negotiations..."
                      className="w-full p-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 5: Contract, Delivery & Payment */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Truck className="h-4 w-4 text-primary" />
                  5. Contract, Delivery & Payment
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Delivery / Contract Status</label>
                    <select
                      value={formData.deliveryStatus}
                      onChange={(e) => setFormData({ ...formData, deliveryStatus: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      {DELIVERY_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Invoice Number</label>
                    <input
                      type="text"
                      value={formData.invoiceNumber}
                      onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                      placeholder="e.g., INV-2026-0042"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Invoice Amount (₹)</label>
                    <input
                      type="number"
                      value={formData.invoiceAmount}
                      onChange={(e) => setFormData({ ...formData, invoiceAmount: e.target.value })}
                      placeholder="e.g., 4850000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Payment Received (₹)</label>
                    <input
                      type="number"
                      value={formData.paymentReceived}
                      onChange={(e) => setFormData({ ...formData, paymentReceived: e.target.value })}
                      placeholder="e.g., 4365000"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Payment Due Date</label>
                    <input
                      type="date"
                      value={formData.paymentDueDate}
                      onChange={(e) => setFormData({ ...formData, paymentDueDate: e.target.value })}
                      className="w-full h-8 px-2 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Delivery / Acceptance Evidence</label>
                    <input
                      type="text"
                      value={formData.deliveryEvidence}
                      onChange={(e) => setFormData({ ...formData, deliveryEvidence: e.target.value })}
                      placeholder="e.g., Joint inspection report, sign-off certificate, delivery challan"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 6: Tender Document Checklist */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    6. Tender Document Checklist
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {completedDocsCount} / {TENDER_DOCUMENTS.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {TENDER_DOCUMENTS.map((doc, idx) => {
                    const isChecked = !!checkedDocs[idx];
                    return (
                      <button
                        key={doc}
                        type="button"
                        onClick={() => toggleDoc(idx)}
                        className={cn(
                          "flex items-start gap-2.5 p-2 rounded-lg text-left text-xs transition-colors border",
                          isChecked
                            ? "bg-primary/5 border-primary/30 text-foreground"
                            : "bg-background border-border/60 text-muted-foreground hover:bg-muted/50"
                        )}
                      >
                        <div
                          className={cn(
                            "h-4 w-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors",
                            isChecked
                              ? "bg-primary border-primary text-primary-foreground"
                              : "border-muted-foreground/40 bg-background"
                          )}
                        >
                          {isChecked && <CheckCircle2 className="h-3 w-3" />}
                        </div>
                        <span className="leading-snug">{doc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 7: Procurement Control Checklist */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    7. Procurement Control Checklist
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {completedControlsCount} / {PROCUREMENT_CONTROLS.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {PROCUREMENT_CONTROLS.map((ctrl, idx) => {
                    const isChecked = !!checkedControls[idx];
                    return (
                      <button
                        key={ctrl}
                        type="button"
                        onClick={() => toggleControl(idx)}
                        className={cn(
                          "flex items-start gap-2.5 p-2 rounded-lg text-left text-xs transition-colors border",
                          isChecked
                            ? "bg-primary/5 border-primary/30 text-foreground"
                            : "bg-background border-border/60 text-muted-foreground hover:bg-muted/50"
                        )}
                      >
                        <div
                          className={cn(
                            "h-4 w-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors",
                            isChecked
                              ? "bg-primary border-primary text-primary-foreground"
                              : "border-muted-foreground/40 bg-background"
                          )}
                        >
                          {isChecked && <CheckCircle2 className="h-3 w-3" />}
                        </div>
                        <span className="leading-snug">{ctrl}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar / Section 8: Live Procurement Record */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4 sticky top-6">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary" />
                  8. Live Procurement Record
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Company</span>
                    <span className="font-medium text-foreground text-right">{formData.legalEntity}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Portal / State</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.procurementPortal} / {formData.procuringState}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Department / Buyer</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.procuringDepartment || "Not entered"} / {formData.buyerAuthority || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Tender title / ID</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.tenderTitle || "Not entered"} / {formData.tenderNoticeNumber || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Category / method</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.procurementCategory} / {formData.tenderingMethod}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Status / eligibility</span>
                    <span className="font-medium text-foreground text-right">
                      Opportunity identified / {formData.vendorEligibilityStatus}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Deadline / submission</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.bidSubmissionDeadline || "Not entered"} / {formData.actualSubmissionDate || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Estimated / bid amount</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.estimatedTenderValue ? `₹ ${Number(formData.estimatedTenderValue).toLocaleString("en-IN")}` : "—"} /{" "}
                      {formData.proposedBidAmount ? `₹ ${Number(formData.proposedBidAmount).toLocaleString("en-IN")}` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">EMD / tender fee</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.emdAmount ? `₹ ${Number(formData.emdAmount).toLocaleString("en-IN")}` : "—"} /{" "}
                      {formData.tenderFee ? `₹ ${Number(formData.tenderFee).toLocaleString("en-IN")}` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Purchase order</span>
                    <span className="font-medium text-foreground text-right truncate max-w-[160px]">
                      {formData.purchaseOrderNumber ? `${formData.purchaseOrderNumber} · ${formData.purchaseOrderDate || "No date"}` : "Not awarded · No date"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Delivery status</span>
                    <span className="font-medium text-foreground text-right">{formData.deliveryStatus}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Invoice / outstanding</span>
                    <span className="font-medium text-foreground text-right">
                      {formData.invoiceAmount ? `₹ ${Number(formData.invoiceAmount).toLocaleString("en-IN")}` : "—"} /{" "}
                      {formData.invoiceAmount ? `₹ ${outstandingPay.toLocaleString("en-IN")}` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Readiness</span>
                    <span className="font-medium text-foreground text-right">
                      {completedDocsCount}/{TENDER_DOCUMENTS.length} documents · {completedControlsCount}/{PROCUREMENT_CONTROLS.length} controls
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-secondary text-secondary-foreground text-xs font-medium hover:bg-secondary/80 transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview Record
                  </button>

                  <button
                    type="button"
                    onClick={handleLogActivity}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-foreground text-xs font-medium hover:bg-muted transition-colors"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Log Activity
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-muted-foreground text-xs font-medium hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>

                {/* Preview Drawer / Modal */}
                {isPreviewOpen && (
                  <div className="p-3 bg-muted/60 rounded-lg border text-xs space-y-2">
                    <div className="font-semibold text-foreground flex items-center justify-between">
                      <span>Record Preview</span>
                      <button
                        type="button"
                        onClick={() => setIsPreviewOpen(false)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        &times;
                      </button>
                    </div>
                    <pre className="max-h-48 overflow-y-auto text-[11px] bg-background p-2 rounded border">
                      {JSON.stringify({ formData, completedDocsCount, completedControlsCount }, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                  <div className="font-semibold flex items-center gap-1.5 mb-1">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    Prototype Notice
                  </div>
                  Prototype only: this form does not submit bids, register a vendor, or create a permanent ERP record. Verify the live tender, addenda, submission deadline, EMD requirements, eligibility, and bid conditions on the relevant official portal.
                </div>

                {/* Recommended Procurement Workflow */}
                <div className="p-3 bg-card border rounded-lg text-xs space-y-2">
                  <h4 className="font-semibold text-foreground text-xs">Recommended procurement workflow</h4>
                  <div className="space-y-1.5 text-[11px] text-muted-foreground">
                    <div>
                      <span className="font-medium text-foreground">1. Discover tenders:</span> Monitor the Tamil Nadu e-Procurement portal, GeM and relevant department / PSU portals.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">2. Qualify and prepare:</span> Review technical specifications, turnover and experience requirements, EMD, exemptions and local-content conditions.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">3. Submit and track:</span> Record bid references, clarifications, evaluation, award and purchase-order terms.
                    </div>
                    <div>
                      <span className="font-medium text-foreground">4. Deliver and collect payment:</span> Track delivery acceptance, invoices, warranty obligations, receivables and final contract closure.
                    </div>
                  </div>
                </div>

                {/* Suggested Next Form */}
                <div className="p-3 rounded-lg border border-primary/20 bg-primary/5 text-xs space-y-1">
                  <span className="text-[11px] text-muted-foreground">Suggested next module:</span>
                  <div className="font-medium text-foreground flex items-center gap-1 text-primary">
                    <span>State Tender Eligibility & Bid Compliance Matrix</span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    A tender-by-tender pass/fail assessment with mandatory documents, technical specifications, EMD, exemptions, and submission sign-off.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
