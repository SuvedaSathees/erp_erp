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
  MessageSquare,
  HelpCircle,
  CheckCircle,
  XCircle,
  ArrowRight,
  User,
  Phone,
  Mail,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/state/state-government/public-grievances")({
  head: () => ({
    meta: [
      { title: "Public Grievance Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Track public complaints and grievances related to EV charging stations, installation sites, customer service, safety concerns, billing, accessibility, environmental issues, and government interactions.",
      },
    ],
  }),
  component: PublicGrievancesPage,
});

const CHECKLIST_ITEMS = [
  "Grievance ID and date of receipt recorded",
  "Description captured without altering the complainant's account",
  "Priority and severity assessed",
  "Immediate safety or public-interest risks reviewed",
  "Responsible department and investigator assigned",
  "Evidence collected and investigation documented",
  "Root cause assessed or marked undetermined",
  "Corrective and preventive actions assigned",
  "Resolution communicated and verified where applicable",
  "Closure rationale and supporting records retained",
];

const GRIEVANCE_CATEGORIES = [
  "EV Charging Service",
  "Installation Site Dispute",
  "Electrical Safety Concern",
  "Billing & Tariff Issue",
  "Accessibility / Parking Dispute",
  "Environmental & Noise Issue",
  "Municipal / Local Body Coordination",
  "Vendor / Contractor Dispute",
];

const CHANNELS = [
  "Email",
  "Toll-Free Helpline",
  "Website Portal",
  "Government Nodal Officer",
  "Direct Official Letter",
  "Social Media / Public Hearing",
  "In-Person Submission",
];

const DEPARTMENTS = [
  "Customer Support",
  "Field Operations",
  "Electrical Engineering",
  "Legal & Compliance",
  "Quality & Safety",
  "Corporate Affairs",
];

export function PublicGrievancesPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    grievanceRefId: "GRV-2026-0001",
    dateReceived: "2026-11-09",
    receivedThrough: "Email",
    grievanceCategory: "EV Charging Service",
    specificIssue: "Charging station unavailable / blocked",
    priority: "Medium",
    severity: "Moderate",
    grievanceStatus: "Registered",
    // Section 2
    isAnonymous: false,
    complainantName: "",
    contactNumber: "",
    emailAddress: "",
    incidentLocation: "Namakkal Headquarters & Highway Feeder Station, NH-44",
    projectReference: "EVSE-STN-NMKL-04",
    grievanceDescription: "",
    impactConcern: "",
    // Section 3
    relevantAuthority: "Tamil Nadu Energy Development Agency (TEDA) / District Collectorate",
    externalPortalReference: "",
    internalOfficer: "Grievance Redressal Officer",
    // Section 4
    responsibleDepartment: "Customer Support",
    assignedInvestigator: "",
    targetResolutionDate: "",
    escalationRequired: "No",
    investigationFindings: "",
    rootCause: "",
    evidenceReference: "",
    // Section 5
    correctiveAction: "",
    preventiveAction: "",
    resolutionCommunicated: "",
    resolutionDate: "",
    resolutionVerification: "Pending",
    closureNotes: "",
    additionalRemarks: "",
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      grievanceRefId: "GRV-2026-0001",
      complainantName: "P. Karthikeyan",
      contactNumber: "+91 94432 10892",
      emailAddress: "karthik.p@evuser.in",
      grievanceDescription:
        "High-power fast charger at Namakkal Bypass displayed network error and deducted payment without initiating power transfer.",
      impactConcern: "Vehicle stranded with 8% battery; immediate refund and technician inspection requested.",
      assignedInvestigator: "N. Sundaram (Lead Field Engineer)",
      targetResolutionDate: "2026-11-12",
      grievanceStatus: "Under Investigation",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Grievance details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.grievanceRefId.trim() || !form.grievanceDescription.trim()) {
      toast.error("Please enter Grievance Reference ID and Grievance Description.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Grievance ${form.grievanceRefId} added to active register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active grievance register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Public Grievances"
      description="Public Grievance Management · Redressal tracking, citizen issues & resolution audit"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>Government Relations</span>
              <span>/</span>
              <span>Public Grievance Management</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 57</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <MessageSquare className="h-6 w-6 text-primary" />
              Public Grievances Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Track public complaints and grievances related to EV charging stations, installation sites, customer service, safety concerns, billing, accessibility, environmental issues, and government or regulatory interactions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {form.grievanceStatus}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              Priority: {form.priority}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Prototype Alert */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div>
            <span className="font-semibold">Internal ERP Simulation Mode:</span> This interactive form supports internal grievance registration, responsible-person assignment, evidence collection, investigation, corrective actions, escalation and closure. It is an ERP management tool, not an external government grievance portal.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Grievance Registration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company / Legal Entity *</label>
                  <input
                    type="text"
                    value={form.legalEntity}
                    onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Grievance Reference ID *</label>
                  <input
                    type="text"
                    value={form.grievanceRefId}
                    onChange={(e) => setForm({ ...form, grievanceRefId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Date Received</label>
                  <input
                    type="date"
                    value={form.dateReceived}
                    onChange={(e) => setForm({ ...form, dateReceived: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Received Through</label>
                  <select
                    value={form.receivedThrough}
                    onChange={(e) => setForm({ ...form, receivedThrough: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CHANNELS.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Grievance Category</label>
                  <select
                    value={form.grievanceCategory}
                    onChange={(e) => setForm({ ...form, grievanceCategory: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {GRIEVANCE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Specific Issue</label>
                  <input
                    type="text"
                    value={form.specificIssue}
                    onChange={(e) => setForm({ ...form, specificIssue: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="e.g. Charging station unavailable / payment failed"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical / Urgent Safety Risk">Critical / Urgent Safety Risk</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Severity</label>
                  <select
                    value={form.severity}
                    onChange={(e) => setForm({ ...form, severity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Minor">Minor</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Major">Major</option>
                    <option value="Severe Public Impact">Severe Public Impact</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Grievance Status</label>
                  <select
                    value={form.grievanceStatus}
                    onChange={(e) => setForm({ ...form, grievanceStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Registered">Registered</option>
                    <option value="Under Investigation">Under Investigation</option>
                    <option value="Action Assigned">Action Assigned</option>
                    <option value="Escalated">Escalated</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                    <option value="Rejected / Ineligible">Rejected / Ineligible</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                <h2 className="text-base font-semibold flex items-center gap-2 text-foreground">
                  <User className="h-4 w-4 text-primary" />
                  2. Complainant & Location
                </h2>
                <label className="flex items-center gap-2 text-xs font-medium text-muted-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isAnonymous}
                    onChange={(e) => setForm({ ...form, isAnonymous: e.target.checked })}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  <span>Register anonymously</span>
                </label>
              </div>

              {!form.isAnonymous && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">Complainant Name</label>
                    <input
                      type="text"
                      value={form.complainantName}
                      onChange={(e) => setForm({ ...form, complainantName: e.target.value })}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                      placeholder="e.g. P. Karthikeyan"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">Contact Number</label>
                    <input
                      type="text"
                      value={form.contactNumber}
                      onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                      placeholder="+91 94432 XXXXX"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={form.emailAddress}
                      onChange={(e) => setForm({ ...form, emailAddress: e.target.value })}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                      placeholder="user@example.com"
                    />
                  </div>
                </div>
              )}

              <p className="text-[11px] text-muted-foreground italic">
                Contact details may be used for grievance-related communication, subject to applicable privacy requirements.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Incident / Grievance Location</label>
                  <input
                    type="text"
                    value={form.incidentLocation}
                    onChange={(e) => setForm({ ...form, incidentLocation: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">EV Charging Station / Project Reference</label>
                  <input
                    type="text"
                    value={form.projectReference}
                    onChange={(e) => setForm({ ...form, projectReference: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Grievance Description *</label>
                <textarea
                  rows={3}
                  value={form.grievanceDescription}
                  onChange={(e) => setForm({ ...form, grievanceDescription: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="Capture specific details of the complaint verbatim or without altering key facts..."
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Impact / Immediate Concern</label>
                <textarea
                  rows={2}
                  value={form.impactConcern}
                  onChange={(e) => setForm({ ...form, impactConcern: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="Detail user hardship, grid hazard, or commercial exposure..."
                />
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Building2 className="h-4 w-4 text-primary" />
                3. Government / External Authority Reference
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Relevant Authority / Department</label>
                  <input
                    type="text"
                    value={form.relevantAuthority}
                    onChange={(e) => setForm({ ...form, relevantAuthority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">External Complaint / Portal Reference</label>
                  <input
                    type="text"
                    value={form.externalPortalReference}
                    onChange={(e) => setForm({ ...form, externalPortalReference: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="e.g. CPGRAMS / TN CM Cell #2026-891"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Internal Receiving Officer</label>
                  <input
                    type="text"
                    value={form.internalOfficer}
                    onChange={(e) => setForm({ ...form, internalOfficer: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground italic">
                Record external complaint numbers exactly as issued. Internal registration here does not submit or register a grievance with a government authority.
              </p>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Search className="h-4 w-4 text-primary" />
                4. Assignment & Investigation
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Responsible Department</label>
                  <select
                    value={form.responsibleDepartment}
                    onChange={(e) => setForm({ ...form, responsibleDepartment: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Assigned Investigator / Owner</label>
                  <input
                    type="text"
                    value={form.assignedInvestigator}
                    onChange={(e) => setForm({ ...form, assignedInvestigator: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="e.g. Lead Technical Engineer"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Target Resolution Date</label>
                  <input
                    type="date"
                    value={form.targetResolutionDate}
                    onChange={(e) => setForm({ ...form, targetResolutionDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Escalation Required?</label>
                <div className="flex items-center gap-4">
                  {["No", "Yes"].map((val) => (
                    <label key={val} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input
                        type="radio"
                        name="escalationRequired"
                        value={val}
                        checked={form.escalationRequired === val}
                        onChange={(e) => setForm({ ...form, escalationRequired: e.target.value })}
                        className="text-primary focus:ring-primary"
                      />
                      <span className={cn(val === "Yes" && "text-amber-600 dark:text-amber-400 font-semibold")}>
                        {val}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Investigation Findings</label>
                  <textarea
                    rows={3}
                    value={form.investigationFindings}
                    onChange={(e) => setForm({ ...form, investigationFindings: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="Document verified technical facts and logs..."
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Root Cause</label>
                  <textarea
                    rows={3}
                    value={form.rootCause}
                    onChange={(e) => setForm({ ...form, rootCause: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="Determine hardware, telecom, software or third-party root cause..."
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Evidence / Attachments Reference</label>
                <input
                  type="text"
                  value={form.evidenceReference}
                  onChange={(e) => setForm({ ...form, evidenceReference: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  placeholder="e.g. DOC-EVSE-LOG-2026-092, CC-Slip-891, Photo-44.jpg"
                />
              </div>
            </div>

            {/* Section 5 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                5. Corrective Action & Resolution
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Corrective Action</label>
                  <textarea
                    rows={2}
                    value={form.correctiveAction}
                    onChange={(e) => setForm({ ...form, correctiveAction: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="Direct fix applied (e.g. modem rebooted, refund issued)..."
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Preventive Action</label>
                  <textarea
                    rows={2}
                    value={form.preventiveAction}
                    onChange={(e) => setForm({ ...form, preventiveAction: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="Systemic improvement to prevent recurrence..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Resolution Communicated</label>
                  <input
                    type="text"
                    value={form.resolutionCommunicated}
                    onChange={(e) => setForm({ ...form, resolutionCommunicated: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="Summary sent to user / authority..."
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Resolution Date</label>
                  <input
                    type="date"
                    value={form.resolutionDate}
                    onChange={(e) => setForm({ ...form, resolutionDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Resolution Verification</label>
                  <select
                    value={form.resolutionVerification}
                    onChange={(e) => setForm({ ...form, resolutionVerification: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Verified Satisfactory">Verified Satisfactory</option>
                    <option value="Complainant Appealed">Complainant Appealed</option>
                    <option value="Closed with Exception">Closed with Exception</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Closure Notes / Reason</label>
                  <input
                    type="text"
                    value={form.closureNotes}
                    onChange={(e) => setForm({ ...form, closureNotes: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="Basis for closing ticket..."
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Additional Remarks</label>
                <textarea
                  rows={2}
                  value={form.additionalRemarks}
                  onChange={(e) => setForm({ ...form, additionalRemarks: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Checklist */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4 text-primary" />
                  6. Grievance Handling Checklist
                </h3>
                <span className="text-xs font-bold font-mono text-primary">{progressPercent}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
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

            {/* Live Record Summary */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                7. Live Record Summary & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Grievance ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.grievanceRefId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Received / Channel:</span>
                  <span className="text-foreground">{form.dateReceived || "Not entered"} / {form.receivedThrough}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Complainant:</span>
                  <span className="text-foreground">{form.isAnonymous ? "Anonymous" : form.complainantName || "Not entered"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="text-foreground font-medium">{form.grievanceCategory}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Location / Station:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.projectReference}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Assigned Owner:</span>
                  <span className="text-foreground">{form.assignedInvestigator || "Unassigned"} ({form.responsibleDepartment})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Target Date:</span>
                  <span className="text-foreground">{form.targetResolutionDate || "Not set"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Escalation:</span>
                  <span className={cn(form.escalationRequired === "Yes" ? "text-amber-500 font-bold" : "text-foreground")}>
                    {form.escalationRequired}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Resolution Status:</span>
                  <span className="text-foreground font-semibold">{form.resolutionVerification}</span>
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

            {/* Recommended Workflow Card */}
            <div className="bg-card rounded-xl border border-border p-4 space-y-3 text-xs shadow-sm">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
                Recommended Operating Workflow
              </h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">1. Register:</strong> Capture complaint accurately with exact external reference numbers.</li>
                <li><strong className="text-foreground">2. Classify:</strong> Assess category, priority, severity and immediate safety impact.</li>
                <li><strong className="text-foreground">3. Assign:</strong> Designate an accountable department and investigator.</li>
                <li><strong className="text-foreground">4. Investigate:</strong> Preserve telemetry, document verified facts and root causes.</li>
                <li><strong className="text-foreground">5. Resolve:</strong> Record corrective actions and closure verification.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Government Grievance Appeal & Escalation Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Grievances Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-primary" />
                Active Public Grievance Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Session grievance tracking records and investigation statuses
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
                  <th className="py-2.5 px-3">Grievance ID</th>
                  <th className="py-2.5 px-3">Received</th>
                  <th className="py-2.5 px-3">Complainant / Site</th>
                  <th className="py-2.5 px-3">Category & Specific Issue</th>
                  <th className="py-2.5 px-3">Priority / Severity</th>
                  <th className="py-2.5 px-3">Assigned Owner</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.grievanceRefId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.grievanceRefId}
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">
                      <div>{item.dateReceived || "—"}</div>
                      <div className="text-[10px] text-muted-foreground/80">{item.receivedThrough}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-foreground">{item.isAnonymous ? "Anonymous" : item.complainantName || "Not provided"}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[200px]">{item.incidentLocation}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium">{item.grievanceCategory}</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[220px]">{item.specificIssue || item.grievanceDescription}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={cn(
                        "inline-block px-2 py-0.5 rounded text-[10.5px] font-semibold",
                        item.priority.includes("Critical") ? "bg-red-500/10 text-red-600 dark:text-red-400" :
                        item.priority === "High" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                        "bg-primary/10 text-primary"
                      )}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-foreground">
                      <div>{item.assignedInvestigator || "Unassigned"}</div>
                      <div className="text-[10px] text-muted-foreground">{item.responsibleDepartment}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-secondary text-secondary-foreground">
                        {item.grievanceStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.grievanceRefId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove grievance"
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
