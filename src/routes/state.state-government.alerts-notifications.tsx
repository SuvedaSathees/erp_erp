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
  Bell,
  Radio,
  Mail,
  Smartphone,
  ShieldAlert,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/alerts-notifications")({
  head: () => ({
    meta: [
      { title: "Government Alerts Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Configure and track Tamil Nadu state government alerts, licence renewals, statutory returns, factory approvals, electricity connections, subsidy deadlines, and tender reminders.",
      },
    ],
  }),
  component: StateAlertsNotificationsPage,
});

const CHECKLIST_ITEMS = [
  "Alert ID and name are unique",
  "Government authority and source are identified",
  "Trigger condition and related reference are defined",
  "Due date and reminder schedule are checked",
  "Owner and recipient are assigned",
  "Notification channel is authorised and available",
  "Escalation recipient and timing are defined",
  "Message template includes the required action",
  "Acknowledgement and closure rules are reviewed",
];

const ALERT_CATEGORIES = [
  "Licence / Permit Renewal",
  "Statutory Filing & Tax Return",
  "Factory / Industrial Safety Approval",
  "EV Charging Feeder Energisation",
  "Environmental Compliance (TNPCB Consent)",
  "State Grant / Subsidy Deadline",
  "Government Tender Closing Notice",
  "Statutory Inspection Notification",
];

const TRIGGER_EVENTS = [
  "Due Date Approaching",
  "Expiry Date Approaching",
  "Status Change on Portal",
  "Query / Clarification Received",
  "Inspection Scheduled",
  "Immediate Compliance Breach",
];

const CHANNELS = [
  "Email + ERP notification",
  "ERP notification",
  "Email",
  "SMS — requires an integrated service",
  "WhatsApp — requires an approved integration",
  "Internal task queue",
  "Manual follow-up",
];

export function StateAlertsNotificationsPage() {
  const initialForm = {
    companyEntity: "Magnertia Private Limited",
    alertId: "SGA-2026-0001",
    alertName: "CEIG High-Voltage Substation 11kV Annual Inspection & Safety NOC Renewal",
    govState: "Tamil Nadu",
    alertCategory: "Licence / Permit Renewal",
    govAuthority: "Chief Electrical Inspectorate to Government (CEIG), Chennai",
    appReference: "CEIG-NOC-2025-TN-8921",
    alertSource: "Internal ERP Record",
    // Section 2
    triggerEvent: "Due Date Approaching",
    processStatus: "Pending",
    ruleStatus: "Active",
    relevantDueDate: "2026-12-31",
    reminderLeadTimes: "30, 15, 7, 1",
    repeatFrequency: "Once per trigger",
    severity: "Warning",
    priority: "High",
    // Section 3
    primaryRecipients: "compliance.officer@magnertia.com, plant.head@magnertia.com",
    accountableOwner: "Head of Electrical Safety & Government Relations",
    responsibleDept: "Government Relations",
    notificationChannel: "Email + ERP notification",
    messageTemplate:
      "Statutory Alert: CEIG Annual Safety NOC for Namakkal 11kV Substation expires in {DAYS_REMAINING} days on {DUE_DATE}. Verify test logs and submit Form B renewal immediately.",
    // Section 4
    escalateAfterDays: "5",
    lastNotificationDate: "2026-11-01",
    escalationRecipient: "Chief Operating Officer & VP Operations",
    requireAck: true,
    allowAutoClose: false,
  };

  const [form, setForm] = useState(initialForm);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [register, setRegister] = useState<Array<typeof initialForm>>([
    {
      ...initialForm,
      alertId: "SGA-2026-0001",
    },
  ]);

  const toggleChecklist = (idx: number) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / CHECKLIST_ITEMS.length) * 100);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    toast.success("Alert rule details copied as JSON");
  };

  const handleAddToRegister = () => {
    if (!form.alertId.trim() || !form.alertName.trim() || !form.govAuthority.trim()) {
      toast.error("Please enter Alert ID, Alert Name, and Government Authority.");
      return;
    }
    setRegister((prev) => [form, ...prev]);
    toast.success(`Alert Rule ${form.alertId} added to active register!`);
  };

  const handleCopyRegister = () => {
    navigator.clipboard.writeText(JSON.stringify(register, null, 2));
    toast.success("Active alert register copied as JSON");
  };

  const handleReset = () => {
    setForm(initialForm);
    setChecklist({});
    toast.info("Form reset to default baseline values");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Alerts & Notifications"
      description="Government Alerts · Regulatory deadline alerts, renewal reminders & notices"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="space-y-6">
{/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-5">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <span>ERP</span>
              <span>/</span>
              <span>Government Relations</span>
              <span>/</span>
              <span>Alerts & Notifications</span>
              <span>/</span>
              <span className="text-primary font-mono">Module 67</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Bell className="h-6 w-6 text-primary" />
              Government Alerts & Notifications Form
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
              Configure and manage alerts for Tamil Nadu state government processes: licence renewals, factory compliance, TANGEDCO power clearances, subsidy deadlines, and inspection schedules.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {form.ruleStatus} · {form.priority}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
              {form.govState}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Checklist: {checkedCount}/{CHECKLIST_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Alert Rule Guidance Banner */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3 shadow-sm">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div>
            <span className="font-semibold">Proactive Statutory Compliance:</span> Configure automated reminder lead-times (30, 15, 7, 1 day) to avoid statutory penalties, supply disconnection, or loss of state incentive subsidy eligibility.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Tag className="h-4 w-4 text-primary" />
                1. Alert Rule Configuration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Company / Entity</label>
                  <input
                    type="text"
                    value={form.companyEntity}
                    onChange={(e) => setForm({ ...form, companyEntity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Alert ID<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.alertId}
                    onChange={(e) => setForm({ ...form, alertId: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Government State</label>
                  <input
                    type="text"
                    value={form.govState}
                    onChange={(e) => setForm({ ...form, govState: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Alert Name<RequiredMark /></label>
                <input
                  type="text"
                  value={form.alertName}
                  onChange={(e) => setForm({ ...form, alertName: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Alert Category</label>
                  <select
                    value={form.alertCategory}
                    onChange={(e) => setForm({ ...form, alertCategory: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {ALERT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Responsible Authority<RequiredMark /></label>
                  <input
                    type="text"
                    value={form.govAuthority}
                    onChange={(e) => setForm({ ...form, govAuthority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">App / Licence / Tender Ref</label>
                  <input
                    type="text"
                    value={form.appReference}
                    onChange={(e) => setForm({ ...form, appReference: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Clock className="h-4 w-4 text-primary" />
                2. Trigger Conditions & Schedule
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Trigger Event</label>
                  <select
                    value={form.triggerEvent}
                    onChange={(e) => setForm({ ...form, triggerEvent: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {TRIGGER_EVENTS.map((te) => (
                      <option key={te} value={te}>
                        {te}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Process Status</label>
                  <input
                    type="text"
                    value={form.processStatus}
                    onChange={(e) => setForm({ ...form, processStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Rule Status</label>
                  <select
                    value={form.ruleStatus}
                    onChange={(e) => setForm({ ...form, ruleStatus: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                    <option value="Paused">Paused</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Relevant Due Date / Event Date<RequiredMark /></label>
                  <input
                    type="date"
                    value={form.relevantDueDate}
                    onChange={(e) => setForm({ ...form, relevantDueDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Reminder Lead Times (Days Before Due Date)</label>
                  <input
                    type="text"
                    value={form.reminderLeadTimes}
                    onChange={(e) => setForm({ ...form, reminderLeadTimes: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="e.g. 30, 15, 7, 1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Repeat Frequency</label>
                  <select
                    value={form.repeatFrequency}
                    onChange={(e) => setForm({ ...form, repeatFrequency: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Once per trigger">Once per trigger</option>
                    <option value="Daily when due in < 7 days">Daily when due in &lt; 7 days</option>
                    <option value="Weekly until resolved">Weekly until resolved</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Severity</label>
                  <select
                    value={form.severity}
                    onChange={(e) => setForm({ ...form, severity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Info">Info</option>
                    <option value="Warning">Warning</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Critical Legal Risk">Critical Legal Risk</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-semibold focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <Users className="h-4 w-4 text-primary" />
                3. Recipients & Notification Channels
              </h2>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Primary Recipient(s)</label>
                <input
                  type="text"
                  value={form.primaryRecipients}
                  onChange={(e) => setForm({ ...form, primaryRecipients: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Accountable Owner</label>
                  <input
                    type="text"
                    value={form.accountableOwner}
                    onChange={(e) => setForm({ ...form, accountableOwner: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Responsible Department</label>
                  <input
                    type="text"
                    value={form.responsibleDept}
                    onChange={(e) => setForm({ ...form, responsibleDept: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Notification Channel</label>
                  <select
                    value={form.notificationChannel}
                    onChange={(e) => setForm({ ...form, notificationChannel: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CHANNELS.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Notification Message Template</label>
                <textarea
                  rows={2}
                  value={form.messageTemplate}
                  onChange={(e) => setForm({ ...form, messageTemplate: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none font-mono text-xs"
                />
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h2 className="text-base font-semibold flex items-center gap-2 text-foreground border-b border-border/50 pb-2.5">
                <ShieldAlert className="h-4 w-4 text-primary" />
                4. Escalation & Acknowledgement Rules
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Escalate After (Days)</label>
                  <input
                    type="number"
                    value={form.escalateAfterDays}
                    onChange={(e) => setForm({ ...form, escalateAfterDays: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Last Notification Date</label>
                  <input
                    type="date"
                    value={form.lastNotificationDate}
                    onChange={(e) => setForm({ ...form, lastNotificationDate: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Escalation Recipient</label>
                  <input
                    type="text"
                    value={form.escalationRecipient}
                    onChange={(e) => setForm({ ...form, escalationRecipient: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.requireAck}
                    onChange={(e) => setForm({ ...form, requireAck: e.target.checked })}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  <span>Require recipient acknowledgement before alert suppression</span>
                </label>
                <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.allowAutoClose}
                    onChange={(e) => setForm({ ...form, allowAutoClose: e.target.checked })}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  <span>Allow automatic closure after configured resolution condition is verified</span>
                </label>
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
                  5. Alert Governance Checklist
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

            {/* Live Alert Preview */}
            <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b border-border/50 pb-2.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                6. Live Alert Preview & Actions
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Alert ID:</span>
                  <span className="font-mono font-bold text-foreground">{form.alertId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Alert Name:</span>
                  <span className="text-foreground font-semibold truncate max-w-[180px]">{form.alertName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.alertCategory}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Due Date:</span>
                  <span className="text-primary font-bold">{form.relevantDueDate}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Reminders:</span>
                  <span className="text-foreground font-mono">{form.reminderLeadTimes} days</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Channel:</span>
                  <span className="text-foreground truncate max-w-[180px]">{form.notificationChannel}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/40">
                  <span className="text-muted-foreground">Priority / Severity:</span>
                  <span className="text-amber-500 font-semibold">{form.priority} / {form.severity}</span>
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
                Recommended Alert Offsets
              </h4>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><strong className="text-foreground">Licence Renewal:</strong> Expiry lead time: 30, 15, 7, 1 day.</li>
                <li><strong className="text-foreground">Statutory Returns:</strong> Filing window: 15, 7, 3, 1 day.</li>
                <li><strong className="text-foreground">Subsidy Window:</strong> Closing date: 30, 14, 7, 2 days.</li>
                <li><strong className="text-foreground">Tender Submission:</strong> Closing date: 7, 3, 1 day.</li>
              </ul>
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended next form:</span> Government Deadline & Renewal Calendar Form.
              </div>
            </div>
          </div>
        </div>

        {/* Active Alert Rules Register Table */}
        <div className="bg-card rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                Active Government Alert Rules Register ({register.length})
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Statutory expiry alerts, single-window milestone triggers, and multi-tier escalation configs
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
                  <th className="py-2.5 px-3">Alert ID</th>
                  <th className="py-2.5 px-3">Alert Name & Category</th>
                  <th className="py-2.5 px-3">Authority & Ref</th>
                  <th className="py-2.5 px-3">Due Date</th>
                  <th className="py-2.5 px-3">Lead Times</th>
                  <th className="py-2.5 px-3">Owner & Channel</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {register.map((item, index) => (
                  <tr key={item.alertId + index} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-foreground">
                      {item.alertId}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-foreground truncate max-w-[220px]">{item.alertName}</div>
                      <div className="text-[10px] text-muted-foreground">{item.alertCategory}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-foreground font-medium truncate max-w-[180px]">{item.govAuthority}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{item.appReference}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-primary">{item.relevantDueDate}</div>
                      <div className="text-[10px] text-muted-foreground">{item.triggerEvent}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-mono text-foreground font-semibold">{item.reminderLeadTimes}d</div>
                    </td>
                    <td className="py-2.5 px-3 text-foreground truncate max-w-[140px]">
                      <div>{item.accountableOwner}</div>
                      <div className="text-[10px] text-muted-foreground">{item.notificationChannel.split("+")[0]}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-secondary text-secondary-foreground">
                        {item.ruleStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setRegister((prev) => prev.filter((_, i) => i !== index));
                          toast.info(`Removed ${item.alertId}`);
                        }}
                        className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                        title="Remove alert rule"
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
