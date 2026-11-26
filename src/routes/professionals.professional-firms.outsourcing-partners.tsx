import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Network,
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
  Users2,
  Server,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professionals/professional-firms/outsourcing-partners")({
  head: () => ({
    meta: [
      { title: "Outsourcing Partners Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, classify, evaluate, empanel and manage external outsourcing providers for BPO, KPO, LPO, ITO, HR operations and contract manufacturing for Magnertia Private Limited.",
      },
    ],
  }),
  component: OutsourcingPartnersPage,
});

const CHECKLIST_ITEMS = [
  "Entity registration and corporate credentials verified",
  "Labour law and statutory compliance (CLRA, PF, ESI) audited",
  "Data privacy, GDPR & DPDP Act compliance confirmed",
  "Information security and SOC2 / ISO 27001 controls verified",
  "Disaster recovery & business continuity plan (BCP) evaluated",
  "SLA metrics, uptime and penalty clauses negotiated",
  "Commercial rate card and FTE volume pricing locked",
  "Background verification policy for contractor staff verified",
  "Client references and past SLA performance checked",
  "Transition-out plan and knowledge escrow agreed",
];

const OUTSOURCING_CATEGORIES = [
  "Business Process Outsourcing (BPO)",
  "Knowledge Process Outsourcing (KPO / Technical Analytics)",
  "Legal Process Outsourcing (LPO / Patent Drafting)",
  "IT Operations & Infrastructure Managed Services (ITO)",
  "Contract Manufacturing / EMS Hardware Assembly",
  "HR Operations, Payroll & Staffing Outsourcing",
  "24x7 EV Customer Care & NOC Monitoring Desk",
  "Data Annotation & AI Training Operations",
];

const SUGGESTED_SUBMODULES = [
  { name: "Outsourcing Master", purpose: "Central database of outsourcing providers" },
  { name: "Delivery Centre Directory", purpose: "Global centres, seat counts and shift rosters" },
  { name: "SLA & Metrics Catalogue", purpose: "KPIs, response times, defect rates and penalties" },
  { name: "Contract & SOW Tracker", purpose: "Statements of Work, FTE counts and addendums" },
  { name: "Workforce & Compliance Audit", purpose: "Labour law, PF, ESI and background checks" },
  { name: "Invoice & Timesheet Tracking", purpose: "FTE billing reconciliation and payments" },
  { name: "Quality & Governance Matrix", purpose: "Periodic audits, CSAT scores and continuous improvement" },
  { name: "Renewal & Expiry Alerts", purpose: "Contract renewals, licenses and security audits" },
  { name: "Document Vault", purpose: "MSAs, SOWs, BCP plans and compliance certificates" },
];

export function OutsourcingPartnersPage() {
  const initialForm = {
    partnerName: "",
    category: "24x7 EV Customer Care & NOC Monitoring Desk",
    specialisation: "24x7 Tier-1/Tier-2 EVSE Telemetry NOC, Inbound Driver Hotline & Charger Remote Reboot",
    legalName: "",
    structure: "Private Limited Company",
    country: "India",
    state: "Karnataka",
    city: "Bengaluru",
    address: "Tech Ridge Park, Electronic City Phase 1, Bengaluru - 560100",
    contactPerson: "",
    designation: "Vice President - Operations & Client Services",
    phone: "+91 ",
    email: "",
    website: "",
    registrationNo: "CIN: U72900KA2016PTC091234",
    pan: "AABCO4412E",
    gstin: "29AABCO4412E1ZK",
    statutoryLicences: "CLRA Reg. No. CL-KA-8812, PF Code: KN/BLR/99812, ESI Sub-Code: 53-00-112",
    certifications: "ISO 9001:2015, ISO/IEC 27001:2022, SOC 2 Type II",
    yearsInBusiness: "10",
    servicesOffered:
      "24x7 Inbound voice, WhatsApp and chat support for EV charging station users, real-time OCPP heartbeat monitoring, remote charger resets and SLA tracking.",
    shiftCoverage: "24x7x365 Three Shifts (Follow-the-Sun Support)",
    kpiTargets: "< 30 sec call pickup, 99.8% NOC telemetry uptime, < 5 min remote reboot ticket response",
    techStack: "Zendesk Enterprise, Grafana OCPP Dashboard, Amazon Connect VoIP, DPDP compliant CRM",
    pricingModel: "FTE / Seat-based (Dedicated Agents)",
    contractValue: "420000",
    currency: "INR",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 365 * 86400000).toISOString().split("T")[0],
    status: "Active SLA",
    performanceRating: "5 - Outstanding",
    internalOwner: "Customer Support & Network Operations",
    priority: "High",
    confidentiality: "Mutual NDA + InfoSec Addendum",
    internalNotes:
      "Dedicated 8-seat 24x7 customer care desk for all commercial charging hub installations in South India. Monthly SLA audit on 1st Monday.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<any[]>([
    {
      id: "OUT-2026-0001",
      partnerName: "OmniConnect Global Services Pvt Ltd",
      category: "24x7 EV Customer Care & NOC Monitoring Desk",
      specialisation: "24x7 Driver Hotline & Real-time EVSE OCPP Telemetry",
      contactPerson: "Arjun Nambiar",
      phone: "+91 80 4112 8890",
      email: "arjun@omniconnect.in",
      status: "Active SLA",
      engagementType: "FTE Dedicated Desk (8 seats)",
      contractValue: "₹4,20,000 / mo",
      checklistScore: "10/10",
      rating: "4.9 / 5.0",
      validTill: "31 Dec 2026",
    },
    {
      id: "OUT-2026-0002",
      partnerName: "Apex EMS Assemblies Ltd",
      category: "Contract Manufacturing / EMS Hardware Assembly",
      specialisation: "SMT PCB assembly of GaN inverter driver boards",
      contactPerson: "G. Ramamurthy",
      phone: "+91 98408 11234",
      email: "ram@apexems.com",
      status: "Empaneled",
      engagementType: "Per-Unit Assembly Contract",
      contractValue: "₹18,50,000 / lot",
      checklistScore: "10/10",
      rating: "4.8 / 5.0",
      validTill: "30 Jun 2027",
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
      toast.error("Please enter Outsourcing Partner Name");
      return;
    }

    const newRecord = {
      id: `OUT-2026-${String(register.length + 1).padStart(4, "0")}`,
      partnerName: form.partnerName,
      category: form.category,
      specialisation: form.specialisation,
      contactPerson: form.contactPerson || "Operations Head",
      phone: form.phone,
      email: form.email,
      status: form.status,
      engagementType: form.pricingModel,
      contractValue: `₹${Number(form.contractValue || 0).toLocaleString("en-IN")}`,
      checklistScore: `${checkedCount}/${checklistTotal}`,
      rating: form.performanceRating === "Not Rated" ? "Pending Review" : form.performanceRating,
      validTill: form.endDate,
    };

    setRegister((prev) => [newRecord, ...prev]);
    toast.success(`Outsourcing Partner "${form.partnerName}" registered!`);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Outsourcing partner record JSON copied!");
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Outsourcing partners register copied!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default sample values.");
  };

  return (
    <AppShell
      title="Outsourcing Partners Management"
      breadcrumb="Professionals > Professionals Firms"
      description="Register, classify, evaluate, empanel and manage external outsourcing providers for BPO, KPO, LPO, ITO, HR operations and contract manufacturing."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form (8 / 12) */}
          <div className="lg:col-span-8 space-y-6">
            <form onSubmit={handleAddToRegister} className="space-y-6">
              {/* 1. Partner Identity */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">1. Outsourcing Partner Identity</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Outsourcing Partner Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="partnerName"
                      required
                      placeholder="Enter outsourcing partner name"
                      value={form.partnerName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Outsourcing Category <span className="text-destructive">*</span>
                    </label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      {OUTSOURCING_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Core Specialisation</label>
                    <input
                      type="text"
                      name="specialisation"
                      placeholder="e.g., 24x7 NOC Telemetry, EMS assembly, LPO"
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
                      <option value="Private Limited Company">Private Limited Company</option>
                      <option value="Public Limited Company">Public Limited Company</option>
                      <option value="Global BPO/ITO Multinational">Global BPO/ITO Multinational</option>
                      <option value="Limited Liability Partnership (LLP)">Limited Liability Partnership (LLP)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 2. Address & Delivery Centre Details */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <UserCheck className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">2. Address & Delivery Centre Details</h2>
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
                      <option value="Philippines">Philippines</option>
                      <option value="Poland">Poland</option>
                      <option value="United States">United States</option>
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
                    <label className="text-xs font-medium text-foreground">City / Delivery Hub</label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Delivery Centre Address</label>
                    <textarea
                      name="address"
                      rows={2}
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
                      placeholder="e.g. Account VP / Delivery Head"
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
                      placeholder="client.services@outsourcing.com"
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
                      placeholder="https://www.outsourcing-partner.com"
                      value={form.website}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Statutory Registration & Compliance */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">3. Statutory Registration & Labour Compliance</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Registration / CIN</label>
                    <input
                      type="text"
                      name="registrationNo"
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
                      value={form.gstin}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Statutory Licences (CLRA, PF, ESI)</label>
                    <input
                      type="text"
                      name="statutoryLicences"
                      value={form.statutoryLicences}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Certifications (SOC2 / ISO 27001)</label>
                    <input
                      type="text"
                      name="certifications"
                      value={form.certifications}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 p-3 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Mandatory check: All outsourced personnel deployed on Magnertia contracts must be covered under valid CLRA registration and verified monthly PF/ESI chalans.
                  </span>
                </div>
              </div>

              {/* 4. Outsourcing Capability & SLA Framework */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Server className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">4. Capability & Service Level Agreement (SLA)</h2>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Scope of Outsourced Work</label>
                    <textarea
                      name="servicesOffered"
                      rows={2}
                      value={form.servicesOffered}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Shift Coverage & Hours</label>
                      <input
                        type="text"
                        name="shiftCoverage"
                        value={form.shiftCoverage}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">KPI & SLA Targets</label>
                      <input
                        type="text"
                        name="kpiTargets"
                        value={form.kpiTargets}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Technology Stack & CRM Platforms</label>
                    <input
                      type="text"
                      name="techStack"
                      value={form.techStack}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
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
                    <label className="text-xs font-medium text-foreground">Pricing Model</label>
                    <select
                      name="pricingModel"
                      value={form.pricingModel}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="FTE / Seat-based (Dedicated Agents)">FTE / Seat-based (Dedicated Agents)</option>
                      <option value="Transactional / Per-Ticket Pricing">Transactional / Per-Ticket Pricing</option>
                      <option value="Fixed Monthly Managed Service">Fixed Monthly Managed Service</option>
                      <option value="Contract Manufacturing / Per Unit">Contract Manufacturing / Per Unit</option>
                      <option value="Milestone & Performance Linked">Milestone & Performance Linked</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Indicative Value (INR / mo)</label>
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
                    <label className="text-xs font-medium text-foreground">Contract Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Renewal / Expiry Date</label>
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

              {/* 6. Evaluation & Governance */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Tag className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">6. Vendor Evaluation & Governance</h2>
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
                      <option value="Empaneled">Empaneled</option>
                      <option value="Active SLA">Active SLA</option>
                      <option value="Notice Period">Notice Period</option>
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
                    <label className="text-xs font-medium text-foreground">Confidentiality & BCP Plan</label>
                    <select
                      name="confidentiality"
                      value={form.confidentiality}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Mutual NDA + InfoSec Addendum">Mutual NDA + InfoSec Addendum</option>
                      <option value="Standard Mutual NDA">Standard Mutual NDA</option>
                      <option value="BCP & Disaster Recovery Tested">BCP & Disaster Recovery Tested</option>
                    </select>
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Internal Notes</label>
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
                    <h2 className="text-base font-semibold">7. Outsourcing Due Diligence Checklist</h2>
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
                  <Network className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">Outsourcing Partners Register</h2>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {register.length} records in memory
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                    <tr>
                      <th className="p-2.5">Out ID</th>
                      <th className="p-2.5">Partner Name</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Lead Contact</th>
                      <th className="p-2.5">Billing Model</th>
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
                              r.status === "Active SLA"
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

            {/* Recommended Outsourcing Categories */}
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b pb-3">
                <Tag className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold">Outsourcing Partner Categories</h3>
              </div>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">24x7 Customer Care & NOC:</strong> EV driver hotline, remote charger diagnostics and charger dispatch.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Contract Manufacturing (EMS):</strong> SMT pick-and-place, wave soldering and box-build assembly for wireless power electronics.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">IT Infrastructure & Cloud:</strong> AWS/Azure managed DevOps, 24x7 SOC security monitoring and backup replication.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Legal & IPR Process (LPO):</strong> Patent landscape mapping, prior art searching and international patent formatting.
                  </span>
                </li>
              </ul>
            </div>

            {/* Important ERP Control */}
            <div className="rounded-xl border border-amber-300/80 bg-amber-50/60 dark:bg-amber-950/20 dark:border-amber-800/50 p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Important ERP Control: Labour & Data Compliance</span>
              </div>
              <p className="text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
                Outsourcing Partner Registration ≠ SLA Approval ≠ Work Dispatch. Strict compliance with statutory labour laws (CLRA, PF/ESI) and data privacy regulations (DPDP Act) is mandatory before data access or staff deployment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

