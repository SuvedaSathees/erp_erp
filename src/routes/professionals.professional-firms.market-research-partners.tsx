import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  LineChart,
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
  PieChart,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professionals/professional-firms/market-research-partners")({
  head: () => ({
    meta: [
      { title: "Market Research Partners Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, classify, evaluate, empanel and manage market research firms, industry analysts, consumer insights agencies and competitive intelligence providers for Magnertia Private Limited.",
      },
    ],
  }),
  component: MarketResearchPartnersPage,
});

const CHECKLIST_ITEMS = [
  "Firm credentials and analyst track record verified",
  "Methodology rigor and sample size validity examined",
  "Sample research report or trial excerpt evaluated",
  "Pricing quotation and licensing terms reviewed",
  "Multi-user enterprise subscription seats confirmed",
  "Commercial citation and PR usage rights agreed",
  "NDA and proprietary roadmap secrecy terms signed",
  "Data privacy & GDPR / DPDP compliance verified",
  "Reference check with peer automotive / tech clients completed",
];

const RESEARCH_CATEGORIES = [
  "Global Analyst Firm (Gartner, Forrester, IDC)",
  "Automotive & EV Specialist Research (BloombergNEF, S&P Global)",
  "Custom Market Intelligence & Feasibility Agency",
  "Consumer Survey & EV Fleet Driver Insights Agency",
  "Clean Energy & Regulatory Think Tank",
  "Technology Benchmarking & Hardware Teardown Firm",
  "Competitive Intelligence & Patent Analytics Firm",
];

const SUGGESTED_SUBMODULES = [
  { name: "Research Firm Master", purpose: "Central database of market intelligence firms" },
  { name: "Analyst Directory", purpose: "Lead analysts, practice directors and inquiry contacts" },
  { name: "Syndicated Reports Catalogue", purpose: "Purchased market studies, forecasts and datasets" },
  { name: "Custom Studies Tracker", purpose: "Commissioned research SOWs, fieldwork and findings" },
  { name: "TAM & Sizing Database", purpose: "Addressable market figures, CAGR and regional projections" },
  { name: "Competitor Intelligence Vault", purpose: "Competitor teardowns, specs and pricing grids" },
  { name: "Licensing & Citation Rights", purpose: "Public PR citation permissions and reprint licenses" },
  { name: "Renewal & Expiry Alerts", purpose: "Annual subscription renewals and analyst inquiry credits" },
  { name: "Document Repository", purpose: "PDF reports, raw Excel models and presentation decks" },
];

export function MarketResearchPartnersPage() {
  const initialForm = {
    partnerName: "",
    category: "Automotive & EV Specialist Research (BloombergNEF, S&P Global)",
    specialisation: "Global EVSE Market Sizing, Megawatt Wireless Charging Forecasts, Fleet TCO Modeling",
    legalName: "",
    structure: "Global Intelligence Corporation",
    country: "United Kingdom",
    state: "Greater London",
    city: "London",
    address: "3 Queen Victoria Street, London EC4N 4TQ",
    contactPerson: "",
    designation: "Head of Clean Transport & Electrified Fleet Research",
    phone: "+44 20 7330 7500",
    email: "",
    website: "",
    registrationNo: "UK Companies House: 02568412",
    pan: "AABCB8819F",
    gstin: "99AABCB8819F1Z1",
    accreditation: "ESOMAR Corporate Member / MRSI",
    yearsInBusiness: "20",
    methodologies:
      "Primary OEM executive interviews, proprietary bottom-up EV fleet regression models, supply chain BOM pricing index, patent database clustering.",
    dataSources: "BNEF Electrified Transport Database, global charging station registries, OEM earnings calls",
    deliverableFormats: "Interactive Web Portal, Quarterly Excel TAM datasets, 15 Analyst Inquiry Hours/yr",
    engagementType: "Annual Enterprise Subscription",
    contractValue: "1850000",
    currency: "INR",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 365 * 86400000).toISOString().split("T")[0],
    status: "Active Subscription",
    performanceRating: "5 - Exceptional",
    internalOwner: "Corporate Strategy & Product Management",
    priority: "High",
    confidentiality: "Mutual NDA + Enterprise License",
    internalNotes:
      "Enterprise subscription includes 5 user seats for corporate strategy and R&D teams. Utilized for India & ASEAN wireless EV charging market sizing in Series-A pitch deck.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<any[]>([
    {
      id: "MKT-2026-0001",
      partnerName: "BloombergNEF (BNEF)",
      category: "Automotive & EV Specialist Research (BloombergNEF, S&P Global)",
      specialisation: "Electric Vehicle Outlook & EVSE Infrastructure Economics",
      contactPerson: "Colin McKerracher",
      phone: "+44 20 7330 8900",
      email: "cmckerracher@bloomberg.net",
      status: "Active Subscription",
      engagementType: "Enterprise Annual Subscription",
      contractValue: "₹18,50,000 / yr",
      checklistScore: "9/9",
      rating: "5.0 / 5.0",
      validTill: "31 Dec 2026",
    },
    {
      id: "MKT-2026-0002",
      partnerName: "Nomura Research Institute India",
      category: "Custom Market Intelligence & Feasibility Agency",
      specialisation: "Commercial EV depot charging habits and fleet economics",
      contactPerson: "Preetesh Singh",
      phone: "+91 124 488 4000",
      email: "preetesh.singh@nri.com",
      status: "Project Completed",
      engagementType: "Commissioned Feasibility Study",
      contractValue: "₹9,20,000",
      checklistScore: "9/9",
      rating: "4.8 / 5.0",
      validTill: "30 Jun 2026",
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
      toast.error("Please enter Market Research Firm Name");
      return;
    }

    const newRecord = {
      id: `MKT-2026-${String(register.length + 1).padStart(4, "0")}`,
      partnerName: form.partnerName,
      category: form.category,
      specialisation: form.specialisation,
      contactPerson: form.contactPerson || "Lead Analyst",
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
    toast.success(`Market Research Partner "${form.partnerName}" registered!`);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Market research record JSON copied!");
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Market research partners register copied!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default sample values.");
  };

  return (
    <AppShell
      title="Market Research Partners Management"
      breadcrumb="Professionals > Professionals Firms"
      description="Register, classify, evaluate, empanel and manage market research firms, industry analysts, consumer insights agencies and competitive intelligence providers."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form (8 / 12) */}
          <div className="lg:col-span-8 space-y-6">
            <form onSubmit={handleAddToRegister} className="space-y-6">
              {/* 1. Firm Identity */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">1. Research Firm Identity</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Research Firm Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="partnerName"
                      required
                      placeholder="Enter research firm name (e.g. BloombergNEF)"
                      value={form.partnerName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Research Category <span className="text-destructive">*</span>
                    </label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      {RESEARCH_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Specialisation / Focus Domain</label>
                    <input
                      type="text"
                      name="specialisation"
                      placeholder="e.g., Wireless EV Charging, Global EVSE Forecasts"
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
                      placeholder="Registered corporate entity name"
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
                      <option value="Global Intelligence Corporation">Global Intelligence Corporation</option>
                      <option value="Private Limited Company">Private Limited Company</option>
                      <option value="Research Think Tank / Foundation">Research Think Tank / Foundation</option>
                      <option value="Boutique Advisory Firm">Boutique Advisory Firm</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 2. Address & Contact Details */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <UserCheck className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">2. Address & Analyst Contacts</h2>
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
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="Singapore">Singapore</option>
                      <option value="Germany">Germany</option>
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
                    <label className="text-xs font-medium text-foreground">City</label>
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
                      value={form.address}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Lead Analyst / Account Director</label>
                    <input
                      type="text"
                      name="contactPerson"
                      placeholder="e.g. Lead Research Analyst"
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
                      value={form.designation}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Phone</label>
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
                      placeholder="analyst@firm.com"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Research Portal URL</label>
                    <input
                      type="url"
                      name="website"
                      placeholder="https://www.analystfirm.com"
                      value={form.website}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Credentials & Accreditation */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">3. Credentials & Professional Accreditation</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Company Registration</label>
                    <input
                      type="text"
                      name="registrationNo"
                      value={form.registrationNo}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">PAN / Tax ID</label>
                    <input
                      type="text"
                      name="pan"
                      value={form.pan}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">GSTIN / VAT</label>
                    <input
                      type="text"
                      name="gstin"
                      value={form.gstin}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Accreditation (ESOMAR/MRSI)</label>
                    <input
                      type="text"
                      name="accreditation"
                      value={form.accreditation}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Years in Research</label>
                    <input
                      type="number"
                      name="yearsInBusiness"
                      value={form.yearsInBusiness}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Methodologies & Data Assets */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <PieChart className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">4. Research Methodologies & Deliverables</h2>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Research Methodologies</label>
                    <textarea
                      name="methodologies"
                      rows={2}
                      value={form.methodologies}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Data Sources & Models</label>
                      <input
                        type="text"
                        name="dataSources"
                        value={form.dataSources}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Deliverable Formats</label>
                      <input
                        type="text"
                        name="deliverableFormats"
                        value={form.deliverableFormats}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 5. Engagement & Subscription Terms */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">5. Engagement & Subscription Terms</h2>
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
                      <option value="Annual Enterprise Subscription">Annual Enterprise Subscription</option>
                      <option value="Syndicated Report Purchase">Syndicated Report Purchase</option>
                      <option value="Custom Commissioned Study">Custom Commissioned Study</option>
                      <option value="Continuous Competitive Tracker">Continuous Competitive Tracker</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Indicative Value (INR)</label>
                    <input
                      type="number"
                      name="contractValue"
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
                    <label className="text-xs font-medium text-foreground">Subscription Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Subscription End Date</label>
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

              {/* 6. Evaluation & Utility */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Tag className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">6. Vendor Evaluation & Strategic Utility</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Subscription Status</label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Active Subscription">Active Subscription</option>
                      <option value="Prospect">Prospect</option>
                      <option value="Project Underway">Project Underway</option>
                      <option value="Project Completed">Project Completed</option>
                      <option value="Expired">Expired</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Data Quality Rating</label>
                    <select
                      name="performanceRating"
                      value={form.performanceRating}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="5 - Exceptional">5 - Exceptional (Gold Standard)</option>
                      <option value="4 - High Quality">4 - High Quality (Accurate)</option>
                      <option value="3 - Satisfactory">3 - Satisfactory</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Internal Research Sponsor</label>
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
                    <label className="text-xs font-medium text-foreground">Data Usage Rights</label>
                    <select
                      name="confidentiality"
                      value={form.confidentiality}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Mutual NDA + Enterprise License">Mutual NDA + Enterprise License</option>
                      <option value="Internal Use Only">Internal Use Only</option>
                      <option value="Customer Presentation & PR Citation Rights">Customer Presentation & PR Citation Rights</option>
                    </select>
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Internal Notes & Deliverables</label>
                    <textarea
                      name="internalNotes"
                      rows={2}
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
                    <h2 className="text-base font-semibold">7. Research Due Diligence Checklist</h2>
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
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">Market Research Partners Register</h2>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {register.length} records in memory
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                    <tr>
                      <th className="p-2.5">Mkt ID</th>
                      <th className="p-2.5">Firm Name</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Analyst Lead</th>
                      <th className="p-2.5">Subscription</th>
                      <th className="p-2.5">Status</th>
                      <th className="p-2.5">Checklist</th>
                      <th className="p-2.5">Valid Till</th>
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
                              r.status === "Active Subscription"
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

            {/* Recommended Research Categories */}
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b pb-3">
                <Tag className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold">Market Research Categories</h3>
              </div>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Global EVSE Analysts:</strong> BloombergNEF, Canalys, S&P Global Mobility, Roland Berger.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Custom Commissioned Studies:</strong> City-level depot charging feasibility, fleet electrification surveys.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Teardown & Cost Benchmarking:</strong> Physical teardown of competitor wireless charging pads and foreign object detection (FOD) sensors.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Regulatory & Policy Analysis:</strong> CERC tariff models, CEA safety guidelines and global interoperability trends.
                  </span>
                </li>
              </ul>
            </div>

            {/* Important ERP Control */}
            <div className="rounded-xl border border-amber-300/80 bg-amber-50/60 dark:bg-amber-950/20 dark:border-amber-800/50 p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Important ERP Control: Data Licensing & Citations</span>
              </div>
              <p className="text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
                Research Licensing ≠ Public Redistribution Rights. Syndicated data, forecasts and charts purchased under internal enterprise licenses may not be published on external web pages or investor pitch materials without explicit citation clearance from the analyst firm.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

