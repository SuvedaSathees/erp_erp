import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FlaskConical,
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
  GraduationCap,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { ProfessionalFirmsTabBar } from "@/components/erp/ProfessionalFirmsTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professionals/professional-firms/research-partners")({
  head: () => ({
    meta: [
      { title: "Research Partners Management · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register, evaluate, collaborate and manage external research partners including universities, R&D labs, research institutes, testing centres and innovation centres for Magnertia Private Limited.",
      },
    ],
  }),
  component: ResearchPartnersPage,
});

const CHECKLIST_ITEMS = [
  "Partner identity and address verified",
  "Recognition / affiliation verified",
  "Research capability and expertise reviewed",
  "Laboratory facilities and equipment verified",
  "Key publications / patents reviewed",
  "Collaboration proposal and budget reviewed",
  "NDA / IP & technology transfer terms reviewed",
  "Regulatory / ethical compliance checked",
  "Reference / past collaboration verified",
  "Resource availability and commitment confirmed",
];

const RESEARCH_CATEGORIES = [
  "University / Academic Institution",
  "R&D Institute (CSIR / DRDO / ISRO / National Lab)",
  "Government Research Organisation (DST / DBT / MeitY)",
  "Testing & Validation Lab (NABL Accredited)",
  "Centre of Excellence (CoE / Industry-Academia)",
  "Incubation & Innovation Centre (TBI / IIT Research Park)",
  "Technical Research Organisation",
  "International Research Partner / Global University",
  "Other Research Partner / Industrial Consortium",
];

const SUGGESTED_SUBMODULES = [
  { name: "Research Partner Master", purpose: "Central database of research partners" },
  { name: "Partner Directory", purpose: "Key contacts, research teams and PIs" },
  { name: "Research Areas Catalogue", purpose: "Research domains, capabilities and lab facilities" },
  { name: "Collaboration & Projects", purpose: "Joint R&D projects, milestones and deliverables" },
  { name: "IPR & Technology Transfer", purpose: "Patents, licensing, technology transfer and commercialization" },
  { name: "Funding & Grants", purpose: "Research grants, sponsored projects and schemes (DST, DBT, etc.)" },
  { name: "Compliance & Ethics", purpose: "Regulatory, safety, ethics and data compliance" },
  { name: "Performance Evaluation", purpose: "Collaboration outcomes, publications and impact" },
  { name: "Renewal & Expiry Alerts", purpose: "MoU, agreement and project renewals" },
  { name: "Document Repository", purpose: "MoUs, agreements, reports, publications and IP documents" },
];

export function ResearchPartnersPage() {
  const initialForm = {
    partnerName: "",
    category: "University / Academic Institution",
    specialisation: "Wireless Charging, Resonant Magnetic Coupling, High Frequency Power Magnetics",
    legalName: "",
    structure: "University / Research Institute",
    country: "India",
    state: "Tamil Nadu",
    city: "Chennai",
    address: "IIT Madras Research Park, Kanagam Road, Taramani, Chennai - 600113",
    contactPerson: "",
    designation: "Professor / HOD / Director / PI",
    phone: "+91 ",
    email: "",
    website: "",
    recognitionAffiliation: "UGC Recognised / Institute of National Importance",
    registrationNo: "IITM-RP-DST-2022-81",
    statutoryBody: "UGC / DST / MeitY",
    otherAccreditations: "NIRF Rank #1, NAAC A++, ISO 17025 (EMC Lab)",
    yearsInBusiness: "65",
    servicesOffered:
      "Advanced magnetics simulation, resonant inverter topology prototyping, thermal simulation of ferrite transmitter plates, and testing of inductive field human exposure safety.",
    laboratories: "Power Electronics Lab, High-Voltage EMC Test Facility, Autonomous Robotics CoE",
    keyEquipment: "ANSYS Maxwell 3D, Keysight Network Analyzers, Opal-RT HIL Simulator, 100kW Resonant Load Bank",
    ipPublications: "14 IEEE Transactions papers on EV WPT, 3 co-filed Indian patent applications",
    engagementType: "Research Collaboration",
    collaborationModel: "Joint R&D Project",
    contractValue: "2800000",
    currency: "INR",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 730 * 86400000).toISOString().split("T")[0],
    status: "Active Project",
    performanceRating: "5 - Outstanding",
    internalOwner: "Chief Technology Officer / R&D Division",
    priority: "High",
    confidentiality: "Executed Institutional MoU + Joint IP",
    internalNotes:
      "3-year collaborative grant active under MeitY CoE. Co-developing resonant coil geometry yielding 94.2% DC-to-DC transfer efficiency at 150mm ground clearance.",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<any[]>([
    {
      id: "RES-2026-0001",
      partnerName: "IIT Madras - Centre for Battery Engineering & EVs (C-BEEV)",
      category: "University / Academic Institution",
      specialisation: "High-Frequency Wireless Resonant Magnetics & Thermal Modelling",
      contactPerson: "Prof. Ashok Jhunjhunwala",
      phone: "+91 44 2257 8890",
      email: "ashok@ee.iitm.ac.in",
      status: "Active Project",
      engagementType: "Joint R&D Project",
      contractValue: "₹28,00,000",
      checklistScore: "10/10",
      rating: "5.0 / 5.0",
      validTill: "31 Dec 2027",
    },
    {
      id: "RES-2026-0002",
      partnerName: "CSIR - Central Electrochemical Research Institute (CECRI)",
      category: "R&D Institute (CSIR / DRDO / ISRO / National Lab)",
      specialisation: "Solid-state cell impedance & fast wireless charging cycling",
      contactPerson: "Dr. N. Kalaiselvi",
      phone: "+91 4565 227777",
      email: "director@cecri.res.in",
      status: "MoU Signed",
      engagementType: "Sponsored Research",
      contractValue: "₹15,00,000",
      checklistScore: "9/10",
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
      toast.error("Please enter Research Partner Name");
      return;
    }

    const newRecord = {
      id: `RES-2026-${String(register.length + 1).padStart(4, "0")}`,
      partnerName: form.partnerName,
      category: form.category,
      specialisation: form.specialisation,
      contactPerson: form.contactPerson || "Principal Investigator",
      phone: form.phone,
      email: form.email,
      status: form.status,
      engagementType: form.collaborationModel,
      contractValue: `₹${Number(form.contractValue || 0).toLocaleString("en-IN")}`,
      checklistScore: `${checkedCount}/${checklistTotal}`,
      rating: form.performanceRating === "Not Rated" ? "Pending Review" : form.performanceRating,
      validTill: form.endDate,
    };

    setRegister((prev) => [newRecord, ...prev]);
    toast.success(`Research Partner "${form.partnerName}" registered!`);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Research partner record JSON copied!");
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Research partners register copied!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default sample values.");
  };

  return (
    <AppShell
      title="Research Partners Management"
      breadcrumb="Professionals > Professionals Firms"
      description="Register, evaluate, collaborate and manage external research partners including universities, R&D labs, research institutes, testing centres and innovation centres."
      tabs={<ProfessionalFirmsTabBar />}
    >
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-6">
        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form (8 / 12) */}
          <div className="lg:col-span-8 space-y-6">
            <form onSubmit={handleAddToRegister} className="space-y-6">
              {/* 1. Research Partner Identity */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">1. Research Partner Identity</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Research Partner Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="partnerName"
                      required
                      placeholder="Enter research partner name"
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
                      {RESEARCH_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Research Focus / Domain</label>
                    <input
                      type="text"
                      name="specialisation"
                      placeholder="e.g., Wireless Charging, Power Electronics, Magnetics"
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
                      <option value="University / Research Institute">University / Academic Institute</option>
                      <option value="Autonomous National Lab">Autonomous National Lab (CSIR/DRDO)</option>
                      <option value="Section 8 Non-Profit Research Centre">Section 8 Non-Profit Research Centre</option>
                      <option value="Technology Business Incubator (TBI)">Technology Business Incubator (TBI)</option>
                      <option value="International Research Foundation">International Research Foundation</option>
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
                      <option value="United States">United States</option>
                      <option value="Germany">Germany</option>
                      <option value="Singapore">Singapore</option>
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
                    <label className="text-xs font-medium text-foreground">Institute / Campus Office Address</label>
                    <textarea
                      name="address"
                      rows={2}
                      placeholder="Campus / institute address"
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
                      placeholder="Professor / HOD / Director / PI"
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
                    <label className="text-xs font-medium text-foreground">Official Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="official@example.edu.in"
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
                      placeholder="https://www.example.edu.in"
                      value={form.website}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Recognition & Compliance */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">3. Recognition & Compliance</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Recognition / Affiliation</label>
                    <input
                      type="text"
                      name="recognitionAffiliation"
                      placeholder="UGC Recognised / Institute of National Importance"
                      value={form.recognitionAffiliation}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Registration / ID No.</label>
                    <input
                      type="text"
                      name="registrationNo"
                      placeholder="e.g., UGC ID / CSIR No. / DRDO No."
                      value={form.registrationNo}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Statutory Body</label>
                    <input
                      type="text"
                      name="statutoryBody"
                      placeholder="UGC / CSIR / DST / DBT / DRDO / ICAR"
                      value={form.statutoryBody}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Other Accreditations</label>
                    <input
                      type="text"
                      name="otherAccreditations"
                      placeholder="e.g., NAAC, NIRF, NBA, ISO 17025 (Lab)"
                      value={form.otherAccreditations}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Years in Operation</label>
                    <input
                      type="number"
                      name="yearsInBusiness"
                      placeholder="e.g., 25"
                      value={form.yearsInBusiness}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 p-3 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Capture recognition, affiliation and statutory details. Verify current validity on the official body website.
                  </span>
                </div>
              </div>

              {/* 4. Research Capabilities & Infrastructure */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <FlaskConical className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">4. Research Capabilities & Infrastructure</h2>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Research Areas / Expertise</label>
                    <textarea
                      name="servicesOffered"
                      rows={2}
                      placeholder="List key research areas and specialisations"
                      value={form.servicesOffered}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Laboratories / Facilities</label>
                      <input
                        type="text"
                        name="laboratories"
                        placeholder="e.g., Power Electronics Lab, EMC Lab, EV Lab"
                        value={form.laboratories}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground">Key Equipment & Tools</label>
                      <input
                        type="text"
                        name="keyEquipment"
                        placeholder="e.g., ANSYS, HFSS, HIL, Environmental Chamber"
                        value={form.keyEquipment}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">IP / Publications (Optional)</label>
                    <input
                      type="text"
                      name="ipPublications"
                      placeholder="Patents, publications, technology references"
                      value={form.ipPublications}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 5. Collaboration & Engagement Details */}
              <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b pb-3">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">5. Collaboration & Engagement Details</h2>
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
                      <option value="Research Collaboration">Research Collaboration</option>
                      <option value="Sponsored R&D Project">Sponsored R&D Project</option>
                      <option value="Technology Transfer / Licensing">Technology Transfer / Licensing</option>
                      <option value="Testing & Validation Retainer">Testing & Validation Retainer</option>
                      <option value="Student Fellowship / PhD Grant">Student Fellowship / PhD Grant</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Collaboration Model</label>
                    <select
                      name="collaborationModel"
                      value={form.collaborationModel}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Joint R&D Project">Joint R&D Project</option>
                      <option value="Co-Patenting & IP Sharing">Co-Patenting & IP Sharing</option>
                      <option value="Sponsored Industry Chair">Sponsored Industry Chair</option>
                      <option value="Direct Consultancy Agreement">Direct Consultancy Agreement</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Indicative Budget / Value</label>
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
                    <label className="text-xs font-medium text-foreground">Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">End Date / Review Date</label>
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
                      <option value="MoU Signed">MoU Signed</option>
                      <option value="Active Project">Active Project</option>
                      <option value="Completed">Completed</option>
                      <option value="Inactive">Inactive</option>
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
                    <label className="text-xs font-medium text-foreground">Confidentiality / IP Agreement</label>
                    <select
                      name="confidentiality"
                      value={form.confidentiality}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    >
                      <option value="Executed Institutional MoU + Joint IP">Executed Institutional MoU + Joint IP</option>
                      <option value="NDA Required">NDA Required</option>
                      <option value="Standard Academic Research Terms">Standard Academic Research Terms</option>
                    </select>
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Internal Notes</label>
                    <textarea
                      name="internalNotes"
                      rows={2}
                      placeholder="Scope, deliverables, IP, risks and next actions"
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
                  <FlaskConical className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base font-semibold">Research Partners Register</h2>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {register.length} records in memory
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                    <tr>
                      <th className="p-2.5">Res ID</th>
                      <th className="p-2.5">Institute / Partner</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Lead PI / Contact</th>
                      <th className="p-2.5">Grant / Model</th>
                      <th className="p-2.5">Status</th>
                      <th className="p-2.5">Checklist</th>
                      <th className="p-2.5">Review Date</th>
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
                              r.status === "Active Project"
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

            {/* Common Research Partner Categories */}
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 border-b pb-3">
                <Tag className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold">Common Research Partner Categories</h3>
              </div>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Universities:</strong> Engineering, technology and multidisciplinary universities.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">R&D Institutes:</strong> CSIR labs, DRDO labs and other national R&D organisations.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Government Research Organisations:</strong> DST, DBT, ICAR, ICMR, ISRO, etc.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Testing & Validation Labs:</strong> NABL accredited labs (EMC, safety, environmental, etc.).
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Centres of Excellence (CoE):</strong> Industry-academia collaboration centres.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Incubation & Innovation Centres:</strong> TBI, incubation centres and innovation hubs.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Technical Research Organisations:</strong> Domain-specific applied research bodies.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">International Research Partners:</strong> Overseas universities and research labs.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-foreground">Other Research Partners:</strong> Independent labs, consortia and specialist institutes.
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
                <li>Research partner registration ≠ collaboration approval.</li>
                <li>Verify recognition, affiliation, accreditation and lab capability.</li>
                <li>Execute MoU / agreement with clear IP, publication and technology transfer terms.</li>
                <li>Ensure regulatory, ethical and safety compliance for applicable research.</li>
                <li>Track project deliverables, outcomes and IP ownership.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

