import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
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
  CheckCheck,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professionals/professional-firms/certification-bodies")({
  head: () => ({
    meta: [
      { title: "Certification Bodies Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, evaluate, empanel and manage certification, accreditation and testing bodies for product, process, system and regulatory certifications for Magnertia Private Limited.",
      },
    ],
  }),
  component: CertificationBodiesPage,
});

const CHECKLIST_ITEMS = [
  "Body identity and address verified",
  "Accreditation status and number verified",
  "Scope of accreditation reviewed",
  "Applicable standards confirmed",
  "Fee proposal and audit plan reviewed",
  "Auditor / technical competence checked",
  "Regulatory recognition (BIS, NABL, etc.)",
  "NDA / confidentiality terms reviewed",
  "Past client references and credibility checked",
];

const BODY_CATEGORIES = [
  "Management System Certification Body",
  "Product Safety & Conformity Certification Body",
  "EV / EVSE Specific Testing & Certification Body",
  "Quality & Process Certification Body (IATF / AS9100)",
  "Environmental, Energy & ESG Assurance Body",
  "Information Security & Cyber Resilience Body (ISO 27001)",
  "Testing & Calibration Laboratory (NABL Accredited)",
  "Foreign / Global Conformity Body (CE / UL / FCC)",
];

const ACCREDITATION_STATUSES = [
  "NABL Accredited",
  "NABCB Accredited",
  "BIS Recognized Laboratory",
  "IAF Multilateral Member",
  "IECEE / CB Scheme Testing Lab",
  "UL / CSA Authorized Test Facility",
  "Government Statutory Testing Agency (ARAI / ICAT)",
];

const SUGGESTED_SUBMODULES = [
  { name: "Certification Body Master", purpose: "Central database of certification, accreditation and testing bodies" },
  { name: "Certification Directory", purpose: "Body profiles, contacts, scope and approvals" },
  { name: "Certification Catalogue", purpose: "Standards, schemes and certification types" },
  { name: "Audit & Assessment", purpose: "Audit planning, execution and findings" },
  { name: "Certification Projects", purpose: "Project tasks, documents and deliverables" },
  { name: "Compliance Tracking", purpose: "Certification status and compliance monitoring" },
  { name: "Renewal & Expiry Alerts", purpose: "Certificate and accreditation renewal alerts" },
  { name: "Document Repository", purpose: "Certificates, audit reports and correspondence" },
];

export function CertificationBodiesPage() {
  const initialForm = {
    bodyName: "",
    category: "EV / EVSE Specific Testing & Certification Body",
    accreditationStatus: "NABL Accredited",
    specialisation: "IEC 61980 (WPT), IEC 61851-1, IS 17017, AIS 038 (Rev 2), EMC CISPR 25",
    legalName: "",
    structure: "Private Limited Company",
    country: "India",
    state: "Tamil Nadu",
    city: "Chennai",
    address: "TÜV SÜD Tech Park, Electronics Corridor, OMR, Chennai - 600096",
    contactPerson: "",
    designation: "Director / Lead Certification Auditor",
    phone: "+91 ",
    email: "",
    website: "",
    accreditationBody: "NABL (India)",
    accreditationNumber: "NABL-TC-8892",
    validityFrom: "2024-01-01",
    validityTo: "2028-12-31",
    otherRecognitions: "BIS, IEC, IAF, ILAC, UKAS, ANAB",
    certificationsOffered: "ISO 9001, ISO 14001, ISO 27001, CE-Mark, BIS (ISI), ARAI Type Approval",
    testingServices: "EMC/EMI radiated emissions, surge immunity, thermal shock, inductive field SAR, IP67 ingress",
    applicableStandards: "IEC 61851, IEC 61980, IEC 63110, IS 17017, AIS 122 (Part-2), UL 2750",
    engagementType: "Certification / Audit Project",
    contractValue: "850000",
    currency: "INR",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 180 * 86400000).toISOString().split("T")[0],
    status: "Under Evaluation",
    performanceRating: "Not Rated",
    internalOwner: "Quality Assurance & Regulatory Compliance",
    priority: "High",
    confidentiality: "NDA Required",
    internalNotes:
      "Audit scheduled for Wireless EV Charger robotic transmitter unit against IEC 61980 and AIS 038 electrical safety standards.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<any[]>([
    {
      id: "CB-2026-0001",
      bodyName: "TÜV SÜD South Asia Pvt Ltd",
      category: "EV / EVSE Specific Testing & Certification Body",
      accreditationStatus: "NABL & NABCB Accredited",
      contactPerson: "Dr. Anand Rajan",
      phone: "+91 98402 11987",
      email: "anand.rajan@tuvsud.com",
      status: "Empaneled",
      engagementType: "Certification Project",
      contractValue: "₹8,50,000",
      checklistScore: "9/9",
      rating: "4.9 / 5.0",
      validTill: "31 Dec 2028",
    },
    {
      id: "CB-2026-0002",
      bodyName: "Bureau Veritas India Pvt Ltd",
      category: "Management System Certification Body",
      accreditationStatus: "NABCB Accredited",
      contactPerson: "Priya Sundaram",
      phone: "+91 94440 33412",
      email: "priya.s@bureauveritas.com",
      status: "Active",
      engagementType: "Surveillance Audit",
      contractValue: "₹3,20,000 / yr",
      checklistScore: "9/9",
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
    if (!form.bodyName) {
      toast.error("Please enter Certification Body Name");
      return;
    }

    const newRecord = {
      id: `CB-2026-${String(register.length + 1).padStart(4, "0")}`,
      bodyName: form.bodyName,
      category: form.category,
      accreditationStatus: form.accreditationStatus,
      contactPerson: form.contactPerson || "Lead Auditor",
      phone: form.phone,
      email: form.email,
      status: form.status,
      engagementType: form.engagementType,
      contractValue: `₹${Number(form.contractValue || 0).toLocaleString("en-IN")}`,
      checklistScore: `${checkedCount}/${checklistTotal}`,
      rating: form.performanceRating === "Not Rated" ? "Pending Review" : form.performanceRating,
      validTill: form.validityTo || form.endDate,
    };

    setRegister((prev) => [newRecord, ...prev]);
    toast.success(`Certification Body "${form.bodyName}" registered!`);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Certification body record JSON copied!");
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Certification bodies register copied!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default sample values.");
  };

  return (
    <AppShell
      title="Certification Bodies Management"
      breadcrumb="Professionals > Professionals Firms"
      description="A centralized ERP module to register, evaluate, empanel and manage certification, accreditation and testing bodies for product, process, system and regulatory certifications."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form (8 / 12) */}
          <div className="lg:col-span-8 space-y-6">
            <form onSubmit={handleAddToRegister} className="space-y-6">
              {/* 1. Certification Body Identity */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">1. Certification Body Identity</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Certification Body Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="bodyName"
                      required
                      placeholder="Enter certification body name"
                      value={form.bodyName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Body Category <span className="text-destructive">*</span>
                    </label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      {BODY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Accreditation Status</label>
                    <select
                      name="accreditationStatus"
                      value={form.accreditationStatus}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      {ACCREDITATION_STATUSES.map((acc) => (
                        <option key={acc} value={acc}>
                          {acc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Scope / Specialisation</label>
                    <input
                      type="text"
                      name="specialisation"
                      placeholder="e.g., ISO 9001, ISO 14001, CE, BIS, EMC, WPT"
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
                      <option value="Private Limited Company">Private Limited Company</option>
                      <option value="Statutory / Government Body">Statutory / Government Body</option>
                      <option value="Section 8 / Non-Profit">Section 8 / Non-Profit</option>
                      <option value="Global Multinational Branch">Global Multinational Branch</option>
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
                      <option value="Germany">Germany</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Switzerland">Switzerland</option>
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
                      placeholder="Director / Certification Manager"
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

              {/* 3. Accreditation & Licensing */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">3. Accreditation & Licensing</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Accreditation Body</label>
                    <select
                      name="accreditationBody"
                      value={form.accreditationBody}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="NABL (India)">NABL (India)</option>
                      <option value="NABCB (India)">NABCB (India)</option>
                      <option value="BIS (India)">BIS (India)</option>
                      <option value="UKAS (United Kingdom)">UKAS (United Kingdom)</option>
                      <option value="DAkkS (Germany)">DAkkS (Germany)</option>
                      <option value="ANAB (United States)">ANAB (United States)</option>
                      <option value="IECEE / CB Scheme">IECEE / CB Scheme</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Accreditation Number</label>
                    <input
                      type="text"
                      name="accreditationNumber"
                      placeholder="e.g., NABL TC-1234"
                      value={form.accreditationNumber}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Validity (From)</label>
                    <input
                      type="date"
                      name="validityFrom"
                      value={form.validityFrom}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Validity (To)</label>
                    <input
                      type="date"
                      name="validityTo"
                      value={form.validityTo}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Other Recognitions</label>
                    <input
                      type="text"
                      name="otherRecognitions"
                      placeholder="e.g., BIS, IEC, IAF, ILAC, UKAS, ANAB"
                      value={form.otherRecognitions}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 p-3 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Capture accreditation, recognition and authorisation details. Verify current validity on the official accreditation body website.
                  </span>
                </div>
              </div>

              {/* 4. Certification Services & Scope */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Award className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">4. Certification Services & Scope</h2>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Certifications Offered</label>
                    <textarea
                      name="certificationsOffered"
                      rows={2}
                      placeholder="List standards, schemes and certifications (e.g., ISO 9001, ISO 14001, ISO 45001)"
                      value={form.certificationsOffered}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Testing / Inspection Services</label>
                    <input
                      type="text"
                      name="testingServices"
                      placeholder="e.g., EMC/EMI, safety, environmental, performance"
                      value={form.testingServices}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Applicable Standards</label>
                    <input
                      type="text"
                      name="applicableStandards"
                      placeholder="e.g., IEC 61851, IEC 63110, IS 17017, UL, CE"
                      value={form.applicableStandards}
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
                    <label className="text-xs font-medium text-foreground">Engagement Type</label>
                    <select
                      name="engagementType"
                      value={form.engagementType}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Certification / Audit Project">Certification / Audit Project</option>
                      <option value="Surveillance Audit Retainer">Surveillance Audit Retainer</option>
                      <option value="Testing Laboratory Service">Testing Laboratory Service</option>
                      <option value="Witnessing / Inspection Fee">Witnessing / Inspection Fee</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Indicative Fee / Project Value</label>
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
                    <label className="text-xs font-medium text-foreground">Engagement End / Completion Date</label>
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
                    <label className="text-xs font-medium text-foreground">Body Status</label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Prospect">Prospect</option>
                      <option value="Under Evaluation">Under Evaluation</option>
                      <option value="Empaneled">Empaneled</option>
                      <option value="Active">Active</option>
                      <option value="Suspended">Suspended</option>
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
                      <option value="Standard Terms">Standard Terms</option>
                    </select>
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Internal Notes</label>
                    <textarea
                      name="internalNotes"
                      rows={2}
                      placeholder="Scope, certification plan, audit frequency, remarks"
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
                  <Award className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">Certification Bodies Session Register</h2>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {register.length} records in memory
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                    <tr>
                      <th className="p-2.5">Body ID</th>
                      <th className="p-2.5">Body Name</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Accreditation</th>
                      <th className="p-2.5">Contact Person</th>
                      <th className="p-2.5">Status</th>
                      <th className="p-2.5">Checklist</th>
                      <th className="p-2.5">Accreditation Till</th>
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
                          {r.bodyName}
                        </td>
                        <td className="p-2.5 text-muted-foreground">{r.category}</td>
                        <td className="p-2.5 font-mono text-[11px] text-blue-600 dark:text-blue-400">
                          {r.accreditationStatus}
                        </td>
                        <td className="p-2.5">
                          {r.contactPerson}
                          <div className="text-[11px] text-muted-foreground">{r.phone}</div>
                        </td>
                        <td className="p-2.5">
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded-full text-[11px] font-semibold",
                              r.status === "Active"
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                                : r.status === "Empaneled"
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300"
                                : "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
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

            {/* Common Certification Categories */}
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b pb-3">
                <Tag className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold">Common Certification Categories</h3>
              </div>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Management System:</strong> ISO 9001, ISO 14001, ISO 45001, ISO 27001, ISO 50001, ISO 55001.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Product Certification:</strong> BIS (ISI), CE, UL, FCC, IEC, RoHS, WEEE.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">EV / EVSE Specific:</strong> IEC 61851, IEC 62196, IEC 63110/63119, IS 17017, AIS 122 (Part-2), EMC/EMI (CISPR), Safety & Environmental.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Quality & Process:</strong> IATF 16949, AS9100, GMP, HACCP.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Environmental & ESG:</strong> ISO 14001, ISO 14064, ISO 50001, ESG verification.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Information Security:</strong> ISO/IEC 27001, 27701 (Privacy).
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Testing & Calibration:</strong> NABL accredited testing, calibration and validation.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Other:</strong> Energy, safety, fire, building, lab and industry specific certifications.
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
                <li>Certification body registration ≠ accreditation verification.</li>
                <li>Accreditation and scope must be verified from the official website (e.g., NABL, BIS, IAF, ILAC).</li>
                <li>Certification engagement requires a separate project approval and work order.</li>
                <li>Maintain certificate validity, renewal and surveillance audit schedules.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

