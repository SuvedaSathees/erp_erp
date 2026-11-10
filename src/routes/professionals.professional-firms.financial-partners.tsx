import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  IndianRupee,
  Building2,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Plus,
  Trash2,
  Tag,
  AlertTriangle,
  UserCheck,
  ExternalLink,
  Shield,
  Search,
  Filter,
  Eye,
  Send,
  Layers,
  Sparkles,
  BarChart3,
  Briefcase,
  Landmark,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professionals/professional-firms/financial-partners")({
  head: () => ({
    meta: [
      { title: "Financial Partners Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, classify, evaluate, empanel and manage financial partners including banks, NBFCs, investors, funds, grant agencies and capital partners for Magnertia Private Limited.",
      },
    ],
  }),
  component: FinancialPartnersPage,
});

const CHECKLIST_ITEMS = [
  "Partner identity and address verified",
  "Regulatory registration / licence verified",
  "Financial products and services reviewed",
  "Credit terms, interest / fees reviewed",
  "Reference / past relationship checked",
  "KYC / AML / compliance checks completed",
  "Funding criteria and eligibility reviewed",
  "NDA / confidentiality terms reviewed",
  "Risk assessment (financial & reputational)",
  "Legal / sanction & policy checks completed",
];

const FINANCIAL_CATEGORIES = [
  "Bank (Commercial / Private / PSU)",
  "NBFC / Infrastructure & Equipment Finance",
  "Venture Capital (VC) Firm",
  "Angel Network / Syndicate",
  "Private Equity (PE) Fund",
  "Government Grant Agency / State Incubator Fund",
  "Development Financial Institution (SIDBI / TIIC)",
  "Corporate Venture Capital (CVC)",
  "Equipment Leasing & Asset Finance",
  "Fintech & Working Capital Platform",
];

const SUGGESTED_SUBMODULES = [
  { name: "Financial Partner Master", purpose: "Central database of financial partners" },
  { name: "Partner Directory", purpose: "Key contacts, teams and relationship owners" },
  { name: "Funding & Investment", purpose: "Investors, VCs, angels and funding programs" },
  { name: "Banking & Lending", purpose: "Bank facilities, loans, credit lines and terms" },
  { name: "Grant & Scheme Support", purpose: "Government grants, subsidies and incentives" },
  { name: "Capital & Deal Management", purpose: "Term sheets, deals, valuation and closings" },
  { name: "Credit & Insurance", purpose: "Credit limits, insurance covers and risk protection" },
  { name: "Treasury & Cash Management", purpose: "Bank accounts, cash flow and financial operations" },
  { name: "Performance & Relationship", purpose: "Funding support, service quality and overall rating" },
  { name: "Renewal & Expiry Alerts", purpose: "Facility renewals and compliance validity" },
  { name: "Document Repository", purpose: "Agreements, term sheets and legal documents" },
];

export function FinancialPartnersPage() {
  const initialForm = {
    partnerName: "",
    category: "Bank (Commercial / Private / PSU)",
    specialisation: "Working Capital, Letter of Credit (LC), CGTMSE Term Loan, EV Infra Credit",
    legalName: "",
    structure: "Bank",
    country: "India",
    state: "Tamil Nadu",
    city: "Chennai",
    address: "Commercial Banking Branch, Mount Road, Anna Salai, Chennai - 600002",
    contactPerson: "",
    designation: "Relationship Manager / DGM - Corporate Banking",
    phone: "+91 ",
    email: "",
    website: "",
    regulatoryBody: "RBI / SEBI / IRDAI / IFSCA",
    registrationNo: "RBI-BNK-CH-0042",
    pan: "AAACB1234D",
    gstin: "33AAACB1234D1Z8",
    otherAuthorisation: "Scheduled Commercial Bank, Authorized Dealer Category-I",
    yearsInBusiness: "30",
    servicesOffered:
      "Working capital cash credit, import letter of credit for power semiconductors, bank guarantee for tender bidding, and term debt for robotic factory setup.",
    fundingFocus: "debt, working capital, trade finance, credit line, capex financing",
    domainFocus: "EV manufacturing, deeptech, robotics, clean energy, industrial electronics",
    engagementType: "Banking Relationship",
    contractValue: "50000000",
    currency: "INR",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 365 * 86400000).toISOString().split("T")[0],
    status: "Active Facility",
    performanceRating: "5 - Outstanding",
    internalOwner: "Finance & Treasury Department",
    priority: "High",
    confidentiality: "NDA Required",
    internalNotes:
      "Working capital limit of ₹5.00 Cr sanctioned under CGTMSE scheme with 8.5% p.a. interest rate. Letter of Credit facility active for European semiconductor imports.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<any[]>([
    {
      id: "FIN-2026-0001",
      partnerName: "HDFC Bank Ltd - Corporate Banking",
      category: "Bank (Commercial / Private / PSU)",
      specialisation: "Trade Finance & Working Capital Cash Credit",
      contactPerson: "V. Muralidharan",
      phone: "+91 98403 66789",
      email: "muralidharan.v@hdfcbank.com",
      status: "Active Facility",
      engagementType: "Working Capital Facility",
      contractValue: "₹5,00,00,000",
      checklistScore: "10/10",
      rating: "5.0 / 5.0",
      validTill: "31 Mar 2027",
    },
    {
      id: "FIN-2026-0002",
      partnerName: "SIDBI Venture Capital Ltd",
      category: "Government Grant Agency / State Incubator Fund",
      specialisation: "Clean Mobility & Deeptech Startup Grant Fund",
      contactPerson: "Arun Swaminathan",
      phone: "+91 94440 12890",
      email: "arun.s@sidbi.in",
      status: "Investor on Cap Table",
      engagementType: "Venture Equity & Soft Loan",
      contractValue: "₹2,50,00,000",
      checklistScore: "10/10",
      rating: "4.9 / 5.0",
      validTill: "31 Dec 2028",
    },
  ]);

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const checklistTotal = CHECKLIST_ITEMS.length;
  const progressPct = Math.round((checkedCount / checklistTotal) * 100);

  const toggleCheck = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddToRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.partnerName) {
      toast.error("Please enter Financial Partner Name");
      return;
    }

    const newRecord = {
      id: `FIN-2026-${String(register.length + 1).padStart(4, "0")}`,
      partnerName: form.partnerName,
      category: form.category,
      specialisation: form.specialisation,
      contactPerson: form.contactPerson || "Lead Manager",
      phone: form.phone,
      email: form.email,
      status: form.status,
      engagementType: form.engagementType,
      contractValue: `₹${Number(form.contractValue || 0).toLocaleString("en-IN")}`,
      checklistScore: `${checkedCount}/${checklistTotal}`,
      rating: form.performanceRating === "Not Rated" ? "Pending Review" : form.performanceRating,
      validTill: form.endDate,
    };

    setRegister((prev) => [newRecord, ...prev]);
    toast.success(`Financial Partner "${form.partnerName}" registered!`);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Financial partner record JSON copied!");
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Financial partners register copied!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default sample values.");
  };

  return (
    <AppShell
      title="Financial Partners Management"
      breadcrumb="Professionals > Professionals Firms"
      description="Register, classify, evaluate, empanel and manage financial partners including banks, NBFCs, investors, funds, grant agencies and other capital partners."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form (8 / 12) */}
          <div className="lg:col-span-8 space-y-6">
            <form onSubmit={handleAddToRegister} className="space-y-6">
              {/* 1. Financial Partner Identity */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">1. Financial Partner Identity</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Financial Partner Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="partnerName"
                      required
                      placeholder="Enter financial partner name"
                      value={form.partnerName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Partner Category <span className="text-destructive">*</span>
                    </label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      {FINANCIAL_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Specialisation / Focus Area</label>
                    <input
                      type="text"
                      name="specialisation"
                      placeholder="e.g., Working Capital, Term Loan, Startup Funding"
                      value={form.specialisation}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Registered Legal Name (if different)</label>
                    <input
                      type="text"
                      name="legalName"
                      placeholder="Registered entity name"
                      value={form.legalName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Organisation Structure</label>
                    <select
                      name="structure"
                      value={form.structure}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Bank">Bank (Public / Private Scheduled)</option>
                      <option value="Non-Banking Financial Company (NBFC)">Non-Banking Financial Company (NBFC)</option>
                      <option value="Alternative Investment Fund (AIF)">Alternative Investment Fund (AIF)</option>
                      <option value="Trust / Society / Statutory Agency">Trust / Society / Statutory Agency</option>
                      <option value="Corporate Venture Arm">Corporate Venture Arm</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 2. Address & Contact Details */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <UserCheck className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">2. Address & Contact Details</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Country</label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="India">India</option>
                      <option value="Singapore">Singapore</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">State</label>
                    <input
                      type="text"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">City / District</label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Office Address</label>
                    <textarea
                      name="address"
                      rows={2}
                      placeholder="Registered / operating office address"
                      value={form.address}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Primary Contact Person</label>
                    <input
                      type="text"
                      name="contactPerson"
                      placeholder="Name"
                      value={form.contactPerson}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Designation</label>
                    <input
                      type="text"
                      name="designation"
                      placeholder="Relationship Manager / DGM / Partner"
                      value={form.designation}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Mobile / Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="official@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Website</label>
                    <input
                      type="url"
                      name="website"
                      placeholder="https://www.example.com"
                      value={form.website}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Registration & Regulatory Compliance */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">3. Registration & Regulatory Compliance</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Regulatory Authority</label>
                    <input
                      type="text"
                      name="regulatoryBody"
                      placeholder="RBI / SEBI / IRDAI / IFSCA"
                      value={form.regulatoryBody}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Registration / Licence No.</label>
                    <input
                      type="text"
                      name="registrationNo"
                      placeholder="e.g., RBI Reg. No., SEBI Reg. No."
                      value={form.registrationNo}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">PAN</label>
                    <input
                      type="text"
                      name="pan"
                      placeholder="PAN (e.g., AAAAA0000A)"
                      value={form.pan}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">GSTIN</label>
                    <input
                      type="text"
                      name="gstin"
                      placeholder="GST registration number"
                      value={form.gstin}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Other Authorisation</label>
                    <input
                      type="text"
                      name="otherAuthorisation"
                      placeholder="e.g., NBFC, AIF, VC, CSR, Govt. Approved"
                      value={form.otherAuthorisation}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Years in Operation</label>
                    <input
                      type="number"
                      name="yearsInBusiness"
                      placeholder="e.g., 10"
                      value={form.yearsInBusiness}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 p-3 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Capture applicable regulatory registrations and licence details. Verify current validity independently (e.g., RBI, SEBI, IRDAI, IFSCA, MSME, etc.).
                  </span>
                </div>
              </div>

              {/* 4. Financial Services & Offerings */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Landmark className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">4. Financial Services & Offerings</h2>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Services / Products Offered</label>
                    <textarea
                      name="servicesOffered"
                      rows={2}
                      placeholder="List financial products, instruments and services"
                      value={form.servicesOffered}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Funding Focus</label>
                      <input
                        type="text"
                        name="fundingFocus"
                        placeholder="e.g., debt, equity, grants, credit line, capex, working capital"
                        value={form.fundingFocus}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Sector / Domain Focus</label>
                      <input
                        type="text"
                        name="domainFocus"
                        placeholder="e.g., EV, manufacturing, clean energy, startups, infrastructure"
                        value={form.domainFocus}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 5. Engagement & Commercial Details */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">5. Engagement & Commercial Details</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Engagement Type</label>
                    <select
                      name="engagementType"
                      value={form.engagementType}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Banking Relationship">Banking Relationship</option>
                      <option value="Working Capital Facility">Working Capital Facility</option>
                      <option value="Term Loan / Project Debt">Term Loan / Project Debt</option>
                      <option value="Venture Equity / Investment">Venture Equity / Investment</option>
                      <option value="Government Grant / Scheme">Government Grant / Scheme</option>
                      <option value="Equipment Leasing">Equipment Leasing</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Indicative Limit / Value</label>
                    <input
                      type="number"
                      name="contractValue"
                      placeholder="Enter amount"
                      value={form.contractValue}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Currency</label>
                    <input
                      type="text"
                      name="currency"
                      value={form.currency}
                      readOnly
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-muted text-muted-foreground outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Engagement Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Engagement End / Renewal Date</label>
                    <input
                      type="date"
                      name="endDate"
                      value={form.endDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 6. Evaluation & Relationship */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Tag className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">6. Evaluation & Relationship</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Partner Status</label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Prospect">Prospect</option>
                      <option value="Under Evaluation">Under Evaluation</option>
                      <option value="Active Facility">Active Facility</option>
                      <option value="Investor on Cap Table">Investor on Cap Table</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Performance Rating</label>
                    <select
                      name="performanceRating"
                      value={form.performanceRating}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Not Rated">Not Rated</option>
                      <option value="5 - Outstanding">5 - Outstanding</option>
                      <option value="4 - Good">4 - Good</option>
                      <option value="3 - Satisfactory">3 - Satisfactory</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Internal Relationship Owner</label>
                    <input
                      type="text"
                      name="internalOwner"
                      value={form.internalOwner}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Priority</label>
                    <div className="flex gap-2">
                      {["Low", "Medium", "High"].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, priority: p }))}
                          className={cn(
                            "flex-1 py-1.5 text-xs font-medium rounded-lg border transition-colors",
                            form.priority === p
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-muted/50 hover:bg-muted text-foreground"
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Confidentiality Requirement</label>
                    <select
                      name="confidentiality"
                      value={form.confidentiality}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="NDA Required">NDA Required</option>
                      <option value="Executed NDA on File">Executed NDA on File</option>
                      <option value="Banking Standard Privacy">Banking Standard Privacy</option>
                    </select>
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Internal Notes</label>
                    <textarea
                      name="internalNotes"
                      rows={2}
                      placeholder="Relationship, terms, risks, covenants and next actions"
                      value={form.internalNotes}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 7. Verification Checklist */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                    <h2 className="text-base font-semibold">7. Verification Checklist</h2>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">
                    {checkedCount} / {checklistTotal} Verified ({progressPct}%)
                  </span>
                </div>

                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  {CHECKLIST_ITEMS.map((item, idx) => (
                    <label
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-foreground cursor-pointer select-none p-2 rounded-lg hover:bg-muted/50 border border-transparent hover:border-border transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={!!checklist[idx]}
                        onChange={() => toggleCheck(idx)}
                        className="mt-0.5 rounded border-muted-foreground/30 text-blue-600 focus:ring-blue-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 8. Record Actions */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">8. Record Actions</h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Register
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyJSON}
                    className="px-3 py-2 text-xs font-medium rounded-lg border bg-background hover:bg-muted transition-colors flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyRegister}
                    className="px-3 py-2 text-xs font-medium rounded-lg border bg-background hover:bg-muted transition-colors flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                    Copy Register ({register.length})
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-3 py-2 text-xs font-medium rounded-lg border border-destructive/30 text-destructive hover:bg-destructive/10 transition-colors flex items-center gap-1.5 ml-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Form
                  </button>
                </div>
              </div>
            </form>

            {/* Session Register */}
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">Financial Partners Register</h2>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {register.length} records in memory
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                    <tr>
                      <th className="p-2.5">Fin ID</th>
                      <th className="p-2.5">Partner Name</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Relationship Lead</th>
                      <th className="p-2.5">Facility / Value</th>
                      <th className="p-2.5">Status</th>
                      <th className="p-2.5">Checklist</th>
                      <th className="p-2.5">Renewal Date</th>
                      <th className="p-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {register.map((r, i) => (
                      <tr key={r.id || i} className="hover:bg-muted/30 transition-colors">
                        <td className="p-2.5 font-mono font-medium text-blue-600 dark:text-blue-400">
                          {r.id}
                        </td>
                        <td className="p-2.5 font-semibold text-foreground">
                          {r.partnerName}
                          <div className="text-[11px] text-muted-foreground font-normal">
                            {r.specialisation}
                          </div>
                        </td>
                        <td className="p-2.5 text-muted-foreground">{r.category}</td>
                        <td className="p-2.5">
                          {r.contactPerson}
                          <div className="text-[11px] text-muted-foreground">{r.phone}</div>
                        </td>
                        <td className="p-2.5 font-mono">
                          {r.contractValue}
                          <div className="text-[10px] text-muted-foreground">{r.engagementType}</div>
                        </td>
                        <td className="p-2.5">
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded-full text-[11px] font-semibold",
                              r.status === "Active Facility" || r.status === "Investor on Cap Table"
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                                : "bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300"
                            )}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="p-2.5 font-mono text-center">{r.checklistScore}</td>
                        <td className="p-2.5 text-muted-foreground">{r.validTill}</td>
                        <td className="p-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setRegister((prev) => prev.filter((_, idx) => idx !== i));
                              toast.info(`Record ${r.id} removed`);
                            }}
                            className="p-1 text-muted-foreground hover:text-destructive rounded transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column (4 / 12) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Suggested ERP Submodules */}
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b pb-3">
                <Layers className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold">Suggested ERP Submodules</h3>
              </div>
              <div className="overflow-hidden border rounded-lg">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-muted text-muted-foreground font-medium">
                    <tr>
                      <th className="p-2">Submodule</th>
                      <th className="p-2">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {SUGGESTED_SUBMODULES.map((sub, idx) => (
                      <tr key={idx} className="hover:bg-muted/30">
                        <td className="p-2 font-medium text-foreground">{sub.name}</td>
                        <td className="p-2 text-muted-foreground">{sub.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Common Financial Partner Categories */}
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b pb-3">
                <Tag className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold">Common Financial Partner Categories</h3>
              </div>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Banks:</strong> Commercial, private and public sector banks (loans, WC, LC, BG).
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">NBFCs:</strong> Non-banking finance companies (term loans, equipment finance).
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Investors:</strong> Angel investors, venture capital, private equity and corporate VCs.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Grant Agencies:</strong> Government, state and international grant / scheme bodies (TANSEED, FAME, PLI, NEED, TIDE, etc.).
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Development Financial Institutions:</strong> SIDBI, TIIC and similar institutions.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Financial Institutions:</strong> IFSC / IFSCA entities, export finance, trade credit.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Insurance Partners:</strong> Asset, product, liability and project insurance.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Leasing & Rental Finance:</strong> Equipment leasing, hire purchase and operational lease.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Other Capital Partners:</strong> CSR, technology funds, R&D funds, and strategic financial partners.
                  </span>
                </li>
              </ul>
            </div>

            {/* Important ERP Control */}
            <div className="rounded-xl border border-amber-300/80 bg-amber-50/60 dark:bg-amber-950/20 dark:border-amber-800/50 p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Important ERP Control</span>
              </div>
              <ul className="space-y-1.5 text-amber-800/90 dark:text-amber-300/90 leading-relaxed list-disc list-inside">
                <li>Financial partner registration ≠ Due diligence ≠ Empanelment + Engagement approval.</li>
                <li>Verify regulatory status (RBI, SEBI, IRDAI, IFSCA, etc.) and validity.</li>
                <li>Assess funding terms, covenants, risks and compliance before engagement.</li>
                <li>Maintain updated KYC, agreement, sanction and facility records.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

