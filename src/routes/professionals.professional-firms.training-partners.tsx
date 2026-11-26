import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  GraduationCap,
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
  BookOpen,
  Award,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professionals/professional-firms/training-partners")({
  head: () => ({
    meta: [
      { title: "Training Partners Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, classify, evaluate, empanel and manage external training organisations for skill development, technical training, certification and capacity building for Magnertia Private Limited.",
      },
    ],
  }),
  component: TrainingPartnersPage,
});

const CHECKLIST_ITEMS = [
  "Partner identity and address verified",
  "Registration / affiliation verified",
  "Accreditation and validity checked",
  "Training capability and infrastructure reviewed",
  "Trainer / faculty credentials verified",
  "Course content and outcome reviewed",
  "Fee proposal and commercial terms reviewed",
  "SLA / delivery and assessment process reviewed",
  "Reference / past performance checked",
  "Safety and lab training compliance verified",
];

const TRAINING_CATEGORIES = [
  "Skill Development / Training Institute",
  "Technical Training Institute (EV & Power Electronics)",
  "Corporate Leadership & Management Training",
  "IT & Digital Systems Training Partner",
  "Quality & Compliance Training (ISO, IATF, 5S)",
  "Manufacturing & Operations Training (Lean, TPM)",
  "Safety & EHS Certification Partner",
  "Research & Innovation Training Partner",
  "Vocational / NSDC Sector Skill Council Partner",
];

const SUGGESTED_SUBMODULES = [
  { name: "Training Partner Master", purpose: "Central database of training partners" },
  { name: "Partner Directory", purpose: "Contacts, trainers, faculty and locations" },
  { name: "Training Program Catalogue", purpose: "Courses, curriculum, duration and certification" },
  { name: "Course & Skill Map", purpose: "Role, skill and competency mapping" },
  { name: "Engagements & Projects", purpose: "Training batches, cohorts and work orders" },
  { name: "Assessment & Evaluation", purpose: "Assessments, certification and outcomes" },
  { name: "Trainer / Faculty Register", purpose: "Trainer profiles, qualifications and experience" },
  { name: "SLA & Performance Tracking", purpose: "Delivery quality, completion rate and feedback" },
  { name: "Renewal & Expiry Alerts", purpose: "Agreement, accreditation and cert tracking" },
  { name: "Document Repository", purpose: "Agreements, course materials and reports" },
];

export function TrainingPartnersPage() {
  const initialForm = {
    partnerName: "",
    category: "Technical Training Institute (EV & Power Electronics)",
    specialisation: "High-Voltage EV Powertrain Safety, Resonant Inductive Inverter Diagnostics",
    legalName: "",
    structure: "Private Limited Company",
    country: "India",
    state: "Tamil Nadu",
    city: "Chennai",
    address: "Skill Development Campus, Ambattur Industrial Estate, Chennai - 600058",
    contactPerson: "",
    designation: "Director / Training Head",
    phone: "+91 ",
    email: "",
    website: "",
    registrationNo: "CIN: U80902TN2018PTC122901",
    accreditationAffiliation: "NSDC / Automotive Skills Development Council (ASDC)",
    accreditationNo: "NSDC-TP-TN-4089",
    validityFrom: "2023-04-01",
    validityTo: "2027-03-31",
    otherRecognitions: "AICTE, NCVET, ISO 9001:2015 Training Centre",
    yearsInBusiness: "8",
    programsOffered:
      "Level 4 EV High-Voltage Safety Technician, Robotic Wireless Charger Maintenance Specialist, Battery Thermal Management Engineer Certification.",
    deliveryMode: "Classroom / Online / Hybrid",
    infrastructure: "EV Battery disassembly bay, high-voltage test bench, hardware simulators, 40-seat CAD computer lab",
    keyTrainers: "Dr. K. Balakrishnan (ex-Bosch Tech Lead, 18 yrs exp), Er. S. Deepa (Certified ASDC Master Trainer)",
    engagementType: "Training Program / Cohort",
    contractValue: "450000",
    currency: "INR",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 180 * 86400000).toISOString().split("T")[0],
    status: "Empaneled",
    performanceRating: "5 - Outstanding",
    internalOwner: "Human Resources & Technical Training Division",
    priority: "High",
    confidentiality: "NDA Required",
    internalNotes:
      "Batch 1 scheduled for 35 factory field engineers on robotic wireless EV charger alignment and ISO 6469-3 high voltage isolation safety.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<any[]>([
    {
      id: "TRN-2026-0001",
      partnerName: "Automotive Skill Academy (ASDC Partner)",
      category: "Technical Training Institute (EV & Power Electronics)",
      specialisation: "High-Voltage Safety & EV Assembly line certifications",
      contactPerson: "Dr. K. Balakrishnan",
      phone: "+91 94442 88901",
      email: "director@autoskillacademy.com",
      status: "Active Batch",
      engagementType: "Cohort Training (35 engineers)",
      contractValue: "₹4,50,000",
      checklistScore: "10/10",
      rating: "4.9 / 5.0",
      validTill: "31 Mar 2027",
    },
    {
      id: "TRN-2026-0002",
      partnerName: "Kaizen Institute India Pvt Ltd",
      category: "Manufacturing & Operations Training (Lean, TPM)",
      specialisation: "Lean Manufacturing, 5S Visual Workplace & Poke-Yoke",
      contactPerson: "Rajiv Narang",
      phone: "+91 98200 44123",
      email: "rajiv@kaizen-institute.in",
      status: "Empaneled",
      engagementType: "Annual Corporate Retainer",
      contractValue: "₹6,00,000 / yr",
      checklistScore: "10/10",
      rating: "4.8 / 5.0",
      validTill: "31 Dec 2026",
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
      toast.error("Please enter Training Partner Name");
      return;
    }

    const newRecord = {
      id: `TRN-2026-${String(register.length + 1).padStart(4, "0")}`,
      partnerName: form.partnerName,
      category: form.category,
      specialisation: form.specialisation,
      contactPerson: form.contactPerson || "Training Head",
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
    toast.success(`Training Partner "${form.partnerName}" registered!`);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Training partner record JSON copied!");
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Training partners register copied!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default sample values.");
  };

  return (
    <AppShell
      title="Training Partners Management"
      breadcrumb="Professionals > Professionals Firms"
      description="Register, classify, evaluate, empanel and manage corporate training providers, skill development institutes, safety educators and leadership coaches."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form (8 / 12) */}
          <div className="lg:col-span-8 space-y-6">
            <form onSubmit={handleAddToRegister} className="space-y-6">
              {/* 1. Training Partner Identity */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">1. Training Partner Identity</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Training Partner Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="partnerName"
                      required
                      placeholder="Enter training partner name"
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
                      {TRAINING_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Training Focus / Domain</label>
                    <input
                      type="text"
                      name="specialisation"
                      placeholder="e.g., EV Technology, Manufacturing, ERP"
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
                      <option value="Trust / Educational Society">Trust / Educational Society</option>
                      <option value="Section 8 Non-Profit Institute">Section 8 Non-Profit Institute</option>
                      <option value="Autonomous University Department">Autonomous University Department</option>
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
                      <option value="Japan">Japan</option>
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
                    <label className="text-xs font-medium text-foreground">Office / Campus Address</label>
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
                      placeholder="Director / Training Head"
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

              {/* 3. Registration & Accreditation */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">3. Registration & Accreditation</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Statutory / Registration No.</label>
                    <input
                      type="text"
                      name="registrationNo"
                      placeholder="CIN / LLPIN / Registration number"
                      value={form.registrationNo}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Accreditation / Affiliation</label>
                    <input
                      type="text"
                      name="accreditationAffiliation"
                      placeholder="NSDC / ISO / Sector Skill Council"
                      value={form.accreditationAffiliation}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Accreditation Number</label>
                    <input
                      type="text"
                      name="accreditationNo"
                      placeholder="e.g., NSDC TP-1234 / ISO 9001 Cert No."
                      value={form.accreditationNo}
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

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Other Recognitions</label>
                    <input
                      type="text"
                      name="otherRecognitions"
                      placeholder="e.g., AICTE, UGC, NCVET, Sector Council"
                      value={form.otherRecognitions}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 p-3 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Capture applicable registrations, affiliations and accreditations. Verify current validity on the official body website.
                  </span>
                </div>
              </div>

              {/* 4. Training Capabilities & Infrastructure */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">4. Training Capabilities & Infrastructure</h2>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Training Programs Offered</label>
                    <textarea
                      name="programsOffered"
                      rows={2}
                      placeholder="List key training programs / courses"
                      value={form.programsOffered}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Delivery Mode</label>
                      <select
                        name="deliveryMode"
                        value={form.deliveryMode}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      >
                        <option value="Classroom / Online / Hybrid">Classroom / Online / Hybrid</option>
                        <option value="On-site Factory Workshop">On-site Factory Workshop</option>
                        <option value="Lab Simulator / Hands-on Bay">Lab Simulator / Hands-on Bay</option>
                        <option value="Self-paced LMS + Virtual Live">Self-paced LMS + Virtual Live</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Training Infrastructure</label>
                      <input
                        type="text"
                        name="infrastructure"
                        placeholder="e.g., labs, workshops, simulators, EV test bench"
                        value={form.infrastructure}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Key Trainers / Faculty</label>
                    <input
                      type="text"
                      name="keyTrainers"
                      placeholder="Names, qualifications, experience (key trainers)"
                      value={form.keyTrainers}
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
                      <option value="Training Program / Cohort">Training Program / Cohort</option>
                      <option value="Annual Corporate Retainer AMC">Annual Corporate Retainer AMC</option>
                      <option value="Per-Participant Fee Model">Per-Participant Fee Model</option>
                      <option value="Train-the-Trainer (ToT) Program">Train-the-Trainer (ToT) Program</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Indicative Fee / Program Value</label>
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
                      <option value="Empaneled">Empaneled</option>
                      <option value="Active Batch">Active Batch</option>
                      <option value="Completed">Completed</option>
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
                      <option value="Standard Training Agreement">Standard Training Agreement</option>
                    </select>
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Internal Notes</label>
                    <textarea
                      name="internalNotes"
                      rows={2}
                      placeholder="Scope, outcomes, risks, and next actions"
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
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">Training Partners Register</h2>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {register.length} records in memory
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                    <tr>
                      <th className="p-2.5">Trn ID</th>
                      <th className="p-2.5">Partner Name</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Contact Lead</th>
                      <th className="p-2.5">Program / Fee</th>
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
                              r.status === "Active Batch"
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

            {/* Common Training Partner Categories */}
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b pb-3">
                <Tag className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold">Common Training Partner Categories</h3>
              </div>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Skill Development Partners:</strong> NSDC, Sector Skill Councils (Automotive, Electronics, etc.).
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Technical Training Institutes:</strong> EV, Power Electronics, Embedded, Robotics.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Management Training Institutes:</strong> Business, leadership, operations, finance.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">IT & Digital Training Partners:</strong> ERP, software, data, AI/ML, cybersecurity.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Quality & Compliance Training:</strong> ISO, IATF, safety, environment, 5S/Lean, Six Sigma.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Manufacturing & Operations Training:</strong> Lean, TPM, industrial automation.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Safety Training Partners:</strong> EHS, electrical safety, lab safety, first aid.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Research & Innovation Training:</strong> R&D tools, simulation, prototyping.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Other Training Partners:</strong> Industry bodies, OEM academies, universities.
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
                <li>Training partner registration ≠ due diligence ≠ empanelment approval.</li>
                <li>Verify accreditation / affiliation (NSDC, AICTE, UGC, NCVET, ISO, etc.).</li>
                <li>Define learning outcomes, assessment, certification and IP rights for content.</li>
                <li>Ensure trainer credentials, safety and compliance requirements.</li>
                <li>Track training effectiveness, feedback and skill impact (ROI).</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

