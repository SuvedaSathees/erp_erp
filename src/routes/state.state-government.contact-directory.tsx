import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileText,
  Calendar,
  Clock,
  Building2,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Plus,
  Trash2,
  Tag,
  AlertTriangle,
  ClipboardCheck,
  UserCheck,
  ExternalLink,
  Shield,
  Search,
  Filter,
  HelpCircle,
  CheckCircle,
  IndianRupee,
  Scale,
  Send,
  ArrowRight,
  Contact,
  Phone,
  Mail,
  Globe,
  User,
  Users,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/contact-directory")({
  head: () => ({
    meta: [
      { title: "Contact Directory Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Central contact directory for Magnertia Private Limited covering government departments, nodal officers, suppliers, EV charging franchisees, investors, and stakeholders.",
      },
    ],
  }),
  component: ContactDirectoryPage,
});

const CHECKLIST_ITEMS = [
  "Contact ID is unique in the directory",
  "Name and organisation are recorded correctly",
  "Business email and phone checked where applicable",
  "Designation and department verified where relevant",
  "Relationship owner assigned",
  "Contact source recorded",
  "Follow-up date and next action reviewed",
  "Privacy, consent and access requirements considered",
];

const CONTACT_TYPES = [
  "Business Contact",
  "Government Nodal Officer",
  "Regulatory / Statutory Authority",
  "EVSE Franchisee / Site Partner",
  "Supplier / Vendor Representative",
  "Investor / Incubator Partner",
  "Consultant / Legal Counsel",
  "Internal Key Personnel",
];

const RELATIONSHIP_STAGES = [
  "Prospect",
  "Active Engagement",
  "Strategic Partner",
  "Contracted / Vendor",
  "Dormant / On-Hold",
  "Archived",
];

const CONTACT_SOURCES = [
  "Referral",
  "Government Single Window Meeting",
  "Direct Official Outreach",
  "Industry Summit / EV Expo",
  "Inbound Franchise Inquiry",
  "Public Procurement Tender Notice",
  "Existing Business Relationship",
];

const CHANNELS = [
  "Email",
  "Mobile / Phone Call",
  "WhatsApp Business",
  "Official Letter (RPAD)",
  "In-Person Meeting",
  "Video Conference",
];

const CONSENT_STATUSES = [
  "Not recorded — verify before non-essential outreach",
  "Consent recorded",
  "Official business contact — use only for appropriate business purposes",
  "Restricted — do not use without authorisation",
  "Do not contact",
];

export function ContactDirectoryPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    contactId: "CON-2026-0001",
    contactType: "Government Nodal Officer",
    primaryName: "Dr. K. Sundaramoorthy, IAS",
    designation: "Special Secretary & Director of Energy",
    organisation: "Tamil Nadu Energy Department & TEDA",
    department: "Renewable Energy & EV Infrastructure Cell",
    relationshipStage: "Active Engagement",
    priority: "High",
    // Section 2
    phoneMobile: "+91 94440 18234",
    emailAddress: "dir.energy@tn.gov.in",
    officialWebsite: "https://teda.in / https://tn.gov.in",
    address: "Secretariat, Fort St. George",
    cityDistrict: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    pinCode: "600009",
    // Section 3
    relationshipOwner: "V. Ramesh (Head of Government Relations)",
    contactSource: "Government Single Window Meeting",
    preferredChannel: "Email",
    lastContactDate: "2026-10-24",
    nextFollowUpDate: "2026-11-20",
    contactStatus: "Active",
    tagsInterest: "evse-concessions, dedicated-feeder, green-tariff, single-window",
    contactNotes:
      "Met during state EV infrastructure stakeholder review. Positive feedback on autonomous WPT technology; requested formal representation on highway feeder sub-stations.",
    // Section 4
    consentStatus: "Official business contact — use only for appropriate business purposes",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      contactId: "CON-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Contact details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.contactId.trim() || !form.primaryName.trim() || !form.organisation.trim()) {
      toast.error("Please enter Contact ID, Primary Name, and Organisation.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Contact ${form.contactId} added to active directory!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active contact directory copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Contact Directory"
      description="State Government Contacts · Department officers, ministers & escalation directory"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>ERP</span>
              <span>/</span>
              <span>Administration</span>
              <span>/</span>
              <span>Contact Directory</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 64</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Contact className="h-6 w-6 text-primary" />
              Contact Directory Management Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Central contact directory for Magnertia Private Limited, covering government departments, nodal officers, utility authorities, suppliers, franchisees, investors, and key stakeholders.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {form.contactStatus} · {form.relationshipStage}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.contactType}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Directory Notice Banner */}
        <div className="rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground flex items-start gap-3 shadow-sm">
          <Shield className="h-4 w-4 shrink-0 text-primary mt-0.5" />
          <div>
            <span className="font-semibold text-foreground">Data Privacy & Professional Compliance:</span> Record verified official contact details for legitimate corporate affairs, regulatory compliance, and partner engagements. Protect personal data in accordance with DPDP regulations.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <User className="h-4 w-4 text-primary" />
                1. Contact Identity
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Legal Entity / Company</label>
                  <input
                    type="text"
                    value={form.legalEntity}
                    onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Contact ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.contactId}
                    onChange={(e) => setForm({ ...form, contactId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Contact Type</label>
                  <select
                    value={form.contactType}
                    onChange={(e) => setForm({ ...form, contactType: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CONTACT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Contact Person / Primary Name<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.primaryName}
                    onChange={(e) => setForm({ ...form, primaryName: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Designation</label>
                  <input
                    type="text"
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Organisation<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.organisation}
                    onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Department / Business Unit</label>
                  <input
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Relationship Stage</label>
                  <select
                    value={form.relationshipStage}
                    onChange={(e) => setForm({ ...form, relationshipStage: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {RELATIONSHIP_STAGES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Phone className="h-4 w-4 text-primary" />
                2. Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Phone / Mobile</label>
                  <input
                    type="text"
                    value={form.phoneMobile}
                    onChange={(e) => setForm({ ...form, phoneMobile: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={form.emailAddress}
                    onChange={(e) => setForm({ ...form, emailAddress: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Official Website</label>
                  <input
                    type="text"
                    value={form.officialWebsite}
                    onChange={(e) => setForm({ ...form, officialWebsite: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">City / District</label>
                  <input
                    type="text"
                    value={form.cityDistrict}
                    onChange={(e) => setForm({ ...form, cityDistrict: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">State</label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Country</label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Postal / PIN Code</label>
                  <input
                    type="text"
                    value={form.pinCode}
                    onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Clock className="h-4 w-4 text-primary" />
                3. Relationship & Follow-up Management
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Relationship Manager / Owner</label>
                  <input
                    type="text"
                    value={form.relationshipOwner}
                    onChange={(e) => setForm({ ...form, relationshipOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Contact Source</label>
                  <select
                    value={form.contactSource}
                    onChange={(e) => setForm({ ...form, contactSource: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CONTACT_SOURCES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Preferred Channel</label>
                  <select
                    value={form.preferredChannel}
                    onChange={(e) => setForm({ ...form, preferredChannel: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CHANNELS.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Last Contact Date</label>
                  <input
                    type="date"
                    value={form.lastContactDate}
                    onChange={(e) => setForm({ ...form, lastContactDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Next Follow-up Date</label>
                  <input
                    type="date"
                    value={form.nextFollowUpDate}
                    onChange={(e) => setForm({ ...form, nextFollowUpDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Contact Status</label>
                  <select
                    value={form.contactStatus}
                    onChange={(e) => setForm({ ...form, contactStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending Follow-up">Pending Follow-up</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Tags / Areas of Interest</label>
                <input
                  type="text"
                  value={form.tagsInterest}
                  onChange={(e) => setForm({ ...form, tagsInterest: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Contact Notes / Interaction Summary</label>
                <textarea
                  rows={3}
                  value={form.contactNotes}
                  onChange={(e) => setForm({ ...form, contactNotes: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Lock className="h-4 w-4 text-primary" />
                4. Privacy & Data Governance
              </h2>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Communication Consent / Permission Status</label>
                <select
                  value={form.consentStatus}
                  onChange={(e) => setForm({ ...form, consentStatus: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  {CONSENT_STATUSES.map((cs) => (
                    <option key={cs} value={cs}>
                      {cs}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-[11px] text-muted-foreground italic">
                Record only necessary business contact data. Apply access restrictions, accuracy checks, retention limits and applicable privacy requirements.
              </p>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Checklist */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4 text-primary" />
                  5. Contact Verification Checklist
                </h3>
                <span className="text-xs font-bold font-mono text-primary">{progressPercent}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-secondary/40 text-xs text-foreground cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[idx])}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded border-border text-primary focus:ring-primary shrink-0"
                    />
                    <span className={cn(checklist[idx] && "line-through text-muted-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Live Contact Preview */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                6. Live Contact Preview & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Contact ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.contactId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Contact Person:</span>
                  <span className="text-foreground font-semibold truncate max-w-[180px]">{form.primaryName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Designation:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.designation}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Organisation:</span>
                  <span className="text-foreground font-medium truncate max-w-[180px]">{form.organisation}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Type / Stage:</span>
                  <span className="text-foreground">{form.contactType.split("/")[0]} · {form.relationshipStage}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Phone / Email:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.phoneMobile || "—"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Relationship Owner:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.relationshipOwner}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Next Follow-up:</span>
                  <span className="text-primary font-bold">{form.nextFollowUpDate || "Not scheduled"}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleAddToRegister}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Register
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyRegister}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary/60 text-xs font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Register
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:bg-destructive/10 hover:text-destructive text-xs font-medium transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Form & Register
                </button>
              </div>
            </div>

            {/* Recommended Workflow */}
            <div className="bg-card rounded-xl border border-border p-4 space-y-3 text-xs shadow-sm">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
                Directory Governance
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">CRM:</strong> Leads, prospects, customer accounts and interactions.</li>
                <li><strong className="text-foreground">Government Relations:</strong> Departments, nodal officers and agencies.</li>
                <li><strong className="text-foreground">Franchise:</strong> Charging site owners, landowners and franchisees.</li>
                <li><strong className="text-foreground">Procurement:</strong> Component vendors and fabrication suppliers.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Contact Interaction & Follow-up Management Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Contact Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Contact className="h-4 w-4 text-primary" />
                Active Contact Directory Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Government nodal contacts, institutional partners, franchisees, and supplier directories
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyRegister}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary text-xs font-medium transition-colors"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy Register Data
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-secondary/40 text-muted-foreground uppercase font-semibold border-b border-border">
                <tr>
                  <th className="py-2.5 px-3">Contact ID</th>
                  <th className="py-2.5 px-3">Primary Name & Designation</th>
                  <th className="py-2.5 px-3">Organisation & Dept</th>
                  <th className="py-2.5 px-3">Type / Stage</th>
                  <th className="py-2.5 px-3">Contact Details</th>
                  <th className="py-2.5 px-3">Next Follow-up</th>
                  <th className="py-2.5 px-3">Owner</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.contactId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.contactId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground">{item.primaryName}</div>
                      <div className="text-[10px] text-muted-foreground">{item.designation}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-foreground">{item.organisation}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[180px]">{item.department}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground">{item.contactType.split("/")[0]}</div>
                      <div className="text-[10px] text-primary font-semibold">{item.relationshipStage}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-mono">{item.phoneMobile}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[150px]">{item.emailAddress}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">{item.nextFollowUpDate || "—"}</div>
                      <div className="text-[10px] text-muted-foreground">via {item.preferredChannel}</div>
                    </td>
                    <td className="py-2.5 px-3 text-foreground truncate max-w-[140px]">
                      {item.relationshipOwner}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.contactId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove contact"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
