import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Bell,
  Clock,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Copy,
  RotateCcw,
  Send,
  Users,
  ShieldAlert,
  Smartphone,
  Mail,
  Share2,
  Check,
  Building,
  Info,
  Radio,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { logPageAction } from "@/lib/pageActions";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/alerts-notifications")({
  head: () => ({
    meta: [
      { title: "Alerts & Notifications · Central Government Affairs · Magnertia ERP" },
      {
        name: "description",
        content:
          "Centralized alerts, deadline reminders, notifications, and escalation messages for Magnertia Private Limited's government affairs operations.",
      },
    ],
  }),
  component: AlertsNotificationsPage,
});

const VALIDATION_CHECKLIST_20 = [
  "Alert purpose and scope defined",
  "Unique alert name and code assigned",
  "Source module and record type identified",
  "Trigger event defined",
  "Trigger threshold verified",
  "Severity and priority assigned",
  "Recipients and roles identified",
  "Notification channels selected",
  "Message template reviewed",
  "Required record fields mapped",
  "Time zone and date rules confirmed",
  "Repeat frequency and duplicate prevention defined",
  "Quiet hours and delivery windows reviewed",
  "Escalation conditions defined",
  "Permissions and recipient access reviewed",
  "Sensitive data exposure minimized",
  "Failure and retry handling defined",
  "Test cases prepared",
  "Test delivery and results reviewed",
  "Owner approval and activation plan recorded",
];

const EVIDENCE_CHECKLIST_16 = [
  "Alert specification",
  "Trigger-condition matrix",
  "Recipient distribution list",
  "Role and permission matrix",
  "Notification message template",
  "Deadline source reference",
  "Workflow configuration reference",
  "Test case record",
  "Test execution result",
  "Sample notification preview",
  "Escalation matrix",
  "Quiet-hours policy",
  "Delivery log reference",
  "Failure / retry test result",
  "Owner approval record",
  "Change history or version record",
];

const ERP_DATA_FIELDS = [
  { group: "Alert identity", purpose: "Alert ID, name, code, type, severity and status" },
  { group: "Source & trigger", purpose: "Source module, record type, event, trigger threshold and condition" },
  { group: "Scheduling", purpose: "Effective dates, repeat frequency, time zone and delivery windows" },
  { group: "Recipient routing", purpose: "Users, roles, departments, distribution groups and escalation recipients" },
  { group: "Channel configuration", purpose: "In-app, email, SMS, calendar, task queue and authorized webhook settings" },
  { group: "Message templates", purpose: "Subject, message body, supported placeholders, localization and template version" },
  { group: "Escalation rules", purpose: "Delay threshold, escalation level, recipient and resolution condition" },
  { group: "Delivery management", purpose: "Attempt ID, timestamp, channel, delivery result, retry count and failure reason" },
  { group: "Validation & approval", purpose: "Test cases, test results, reviewer, activation approval and rollback plan" },
  { group: "Security & audit", purpose: "Permissions, data minimization, access logs, configuration history and retention rules" },
];

const ERP_INTEGRATIONS = [
  { module: "Timeline Tracker", desc: "Alert responsible owners about upcoming, overdue and revised milestones." },
  { module: "Renewal Management", desc: "Provide advance warnings for verified licence and registration expiry dates." },
  { module: "Permit & Approval Management", desc: "Notify assigned reviewers about pending actions or status changes." },
  { module: "Inspection & Audit Management", desc: "Remind teams of scheduled inspections, audit findings and corrective-action due dates." },
  { module: "Reporting & Returns", desc: "Track internal preparation, review and submission deadlines." },
  { module: "Government Correspondence", desc: "Flag pending replies, received responses and follow-up dates." },
  { module: "Workflow Automation", desc: "Use approved trigger-action rules to create internal alerts and escalation tasks." },
  { module: "Document Repository", desc: "Notify owners of document reviews, expiring documents and required version approvals." },
  { module: "Calendar & Task Management", desc: "Coordinate internal reminders, meetings and accountable follow-ups." },
  { module: "Audit Trail & Dashboard", desc: "Monitor delivery success, unresolved alerts, repeated failures and overdue actions." },
];

const IMPLEMENTATION_PRIORITIES = [
  "Standardize alert types, severity levels, event triggers and threshold definitions.",
  "Separate internal target dates from legally mandated deadlines and preserve the source for each official date.",
  "Configure recipient groups using role-based access and least-privilege permissions.",
  "Implement duplicate suppression, bounded retries, failure logging and delivery monitoring.",
  "Define quiet hours, critical-alert exceptions and escalation rules before activation.",
  "Test message templates, field substitutions, permissions, date boundaries and delivery failure scenarios.",
  "Preserve version history and audit records for alert configuration changes and material execution events.",
  "Establish dashboard metrics for active alerts, unresolved alerts, delivery failures and overdue follow-ups.",
];

function AlertsNotificationsPage() {
  const [company, setCompany] = useState("Magnertia Private Limited");
  const [alertName, setAlertName] = useState("");
  const [alertCode, setAlertCode] = useState("");
  const [alertType, setAlertType] = useState("Deadline Reminder");
  const [sourceModule, setSourceModule] = useState("Timeline Tracker");
  const [severity, setSeverity] = useState("High");
  const [description, setDescription] = useState("");

  const [triggerEvent, setTriggerEvent] = useState("Deadline Approaching");
  const [threshold, setThreshold] = useState("");
  const [effectiveFrom, setEffectiveFrom] = useState("");
  const [effectiveUntil, setEffectiveUntil] = useState("");
  const [frequency, setFrequency] = useState("Once per event");

  const [recipientType, setRecipientType] = useState("Assigned Owner");
  const [department, setDepartment] = useState("");
  const [recipientNames, setRecipientNames] = useState("");
  const [channels, setChannels] = useState<string[]>(["In-App Notification", "Email"]);

  const [message, setMessage] = useState(
    "",
  );

  const [escalationRule, setEscalationRule] = useState("Notify Department Head");
  const [escalateAfterDays, setEscalateAfterDays] = useState("");
  const [failureNotes, setFailureNotes] = useState("");

  const [valChecked, setValChecked] = useState<Record<number, boolean>>({});
  const [evChecked, setEvChecked] = useState<Record<number, boolean>>({});

  const toggleChannel = (ch: string) => {
    setChannels((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch],
    );
  };

  const valCount = Object.values(valChecked).filter(Boolean).length;
  const evCount = Object.values(evChecked).filter(Boolean).length;

  const handleCopyData = () => {
    const summary = {
      recordId: "ALT-GOV-AUTO",
      company,
      alertName: alertName || "Not entered",
      alertCode: alertCode || "Not assigned",
      alertType,
      sourceModule,
      trigger: triggerEvent,
      threshold: Number(threshold) || 7,
      severity,
      recipientType,
      department,
      channels: channels.join(", "),
      frequency,
      escalation: escalationRule,
      recordStatus: "Draft",
      testMode: "Enabled",
      checklist: `${valCount}/20`,
      evidenceTypes: `${evCount}/16`,
    };
    navigator.clipboard.writeText(JSON.stringify(summary, null, 2));
    toast.success("Alert Record Data copied to clipboard!");
  };

  const handleReset = () => {
    setAlertName("");
    setAlertCode("");
    setAlertType("Deadline Reminder");
    setSourceModule("Timeline Tracker");
    setSeverity("High");
    setDescription("");
    setTriggerEvent("Deadline Approaching");
    setThreshold("7");
    setFrequency("Once per event");
    setRecipientType("Assigned Owner");
    setChannels(["In-App Notification", "Email"]);
    setMessage(
      "Reminder: {record_title} is approaching its deadline on {due_date}. Please review the required actions and update the record status.",
    );
    setEscalationRule("Notify Department Head");
    setEscalateAfterDays("3");
    setValChecked({});
    setEvChecked({});
    toast.info("Alert Form reset to defaults");
  };

  return (
    <AppShell
      breadcrumb="Central Government"
      title="Alerts & Notifications"
      description="Configure event alerts, deadline reminders, recipients, channels and escalation rules."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6">
        {/* Header Badges */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Alert Configuration
              </span>
              <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                Notification Routing
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                Escalation Control
              </span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Delivery Monitoring
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Module Path: <span className="font-semibold text-foreground">Government Affairs → Central Government → Alerts & Notifications</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Alert Record ID</div>
            <div className="font-mono text-xs font-bold text-primary">Auto-generated on save</div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Record Status: Draft</div>
          </div>
        </div>

        {/* Info Callout */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-300">
          <p className="font-semibold">Notification control:</p>
          <p className="mt-1 leading-relaxed">
            Use verified deadline sources, approved recipient groups, role-based access and duplicate-delivery controls. Treat alerts as operational aids; they do not replace official notices or statutory deadline verification.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form (Col 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Section 1: Alert Identification */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">1</span>
                  Alert Identification
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Company / Legal Entity<RequiredMark /></label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Alert Name<RequiredMark /></label>
                  <input
                    type="text"
                    placeholder="e.g. Statutory Environmental Return Q3 Deadline"
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Alert Code</label>
                  <input
                    type="text"
                    placeholder="e.g. ALT-ENV-001"
                    value={alertCode}
                    onChange={(e) => setAlertCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Alert Type<RequiredMark /></label>
                  <select
                    value={alertType}
                    onChange={(e) => setAlertType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Deadline Reminder</option>
                    <option>Status Change</option>
                    <option>Expiry Warning</option>
                    <option>Inspection Schedule</option>
                    <option>Audit Action</option>
                    <option>Compliance Reporting</option>
                    <option>Milestone Alert</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Source Module<RequiredMark /></label>
                  <select
                    value={sourceModule}
                    onChange={(e) => setSourceModule(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Timeline Tracker</option>
                    <option>Renewal Management</option>
                    <option>Permit & Approval</option>
                    <option>Inspection & Audit</option>
                    <option>Reporting & Returns</option>
                    <option>Government Correspondence</option>
                    <option>Workflow Automation</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Severity / Priority<RequiredMark /></label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-bold text-amber-600 dark:text-amber-400"
                  >
                    <option>Low</option>
                    <option>Normal</option>
                    <option>High</option>
                    <option>Urgent</option>
                    <option>Critical</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Alert Description / Business Purpose</label>
                  <input
                    type="text"
                    placeholder="Brief description of the compliance objective..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Trigger & Timing Rules */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">2</span>
                  Trigger & Timing Rules
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Trigger Event<RequiredMark /></label>
                  <select
                    value={triggerEvent}
                    onChange={(e) => setTriggerEvent(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Deadline Approaching</option>
                    <option>Date Reached</option>
                    <option>Status Changed</option>
                    <option>Record Overdue</option>
                    <option>Escalation Triggered</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Trigger Threshold (days before)</label>
                  <input
                    type="number"
                    value={threshold}
                    onChange={(e) => setThreshold(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Effective From</label>
                  <input
                    type="date"
                    value={effectiveFrom}
                    onChange={(e) => setEffectiveFrom(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Effective Until</label>
                  <input
                    type="date"
                    value={effectiveUntil}
                    onChange={(e) => setEffectiveUntil(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Repeat / Delivery Frequency</label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    "Once per event",
                    "Daily until resolved",
                    "Weekly until resolved",
                    "At defined milestones",
                  ].map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={cn(
                        "rounded-lg border p-2 text-xs font-medium text-center transition-all",
                        frequency === freq
                          ? "border-primary bg-primary/10 text-primary font-bold shadow-sm"
                          : "border-border bg-background text-muted-foreground hover:bg-muted",
                      )}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rule preview callout */}
              <div className="rounded-lg border border-border/80 bg-muted/40 p-3 text-xs space-y-1">
                <div className="font-bold text-foreground uppercase tracking-wider text-[11px]">Rule preview</div>
                <div className="font-mono text-xs text-primary">
                  WHEN: {triggerEvent} | THRESHOLD: {threshold} days | FREQUENCY: {frequency}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Preview only. Actual scheduling requires configured date evaluation, time-zone handling and a notification service.
                </div>
              </div>
            </div>

            {/* Section 3: Recipients & Delivery Channels */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">3</span>
                  Recipients & Delivery Channels
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Recipient Type<RequiredMark /></label>
                  <select
                    value={recipientType}
                    onChange={(e) => setRecipientType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Assigned Owner</option>
                    <option>Department Head</option>
                    <option>Compliance Officer</option>
                    <option>Custom Role/User</option>
                    <option>Escalation Group</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Responsible Department</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Recipient Names / Role IDs</label>
                <input
                  type="text"
                  placeholder="e.g. regulatory-lead@magnertia.com, legal-head@magnertia.com"
                  value={recipientNames}
                  onChange={(e) => setRecipientNames(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Notification Channels<RequiredMark /></label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {[
                    "In-App Notification",
                    "Email",
                    "SMS",
                    "Internal Task Queue",
                    "Calendar Reminder",
                    "Webhook / API",
                  ].map((ch) => {
                    const isChecked = channels.includes(ch);
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => toggleChannel(ch)}
                        className={cn(
                          "flex items-center gap-2 rounded-lg border p-2 text-xs font-semibold transition-all text-left",
                          isChecked
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground hover:bg-muted",
                        )}
                      >
                        <div
                          className={cn(
                            "grid h-4 w-4 shrink-0 place-items-center rounded border",
                            isChecked
                              ? "border-primary bg-primary text-white"
                              : "border-muted-foreground",
                          )}
                        >
                          {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                        </div>
                        <span className="truncate">{ch}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-lg bg-muted/40 p-2.5 text-[11px] text-muted-foreground">
                Respect configured quiet hours for non-critical alerts. SMS, webhooks and external channels require approved integrations, consent or authorization where applicable, and suitable security controls.
              </div>
            </div>

            {/* Section 4: Message Template */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">4</span>
                  Message Template
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Notification Message<RequiredMark /></label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
                <div className="mt-1 text-[11px] text-muted-foreground">
                  Suggested placeholders: <span className="font-mono">{`{record_title}`}</span>, <span className="font-mono">{`{due_date}`}</span>, <span className="font-mono">{`{record_id}`}</span>, <span className="font-mono">{`{assigned_owner}`}</span>, <span className="font-mono">{`{status}`}</span>, <span className="font-mono">{`{action_url}`}</span>.
                </div>
              </div>

              <div className="rounded-lg border border-border bg-muted/30 p-3 space-y-1">
                <div className="text-[11px] font-bold uppercase text-foreground">Message preview</div>
                <div className="text-xs text-foreground italic bg-background/80 p-2 rounded border border-border">
                  {message}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Placeholder values are shown as entered and are not resolved against live ERP records.
                </div>
              </div>
            </div>

            {/* Section 5: Escalation & Exception Handling */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold">5</span>
                  Escalation & Exception Handling
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-foreground">Escalation Rule</label>
                  <select
                    value={escalationRule}
                    onChange={(e) => setEscalationRule(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option>Notify Department Head</option>
                    <option>Escalate to Director</option>
                    <option>Reassign Task</option>
                    <option>Emergency Alert</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">Escalate After (days overdue)</label>
                  <input
                    type="number"
                    value={escalateAfterDays}
                    onChange={(e) => setEscalateAfterDays(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Failure Handling / Operational Notes</label>
                <textarea
                  rows={2}
                  placeholder="Define retry limits, delivery failure logging, recovery route..."
                  value={failureNotes}
                  onChange={(e) => setFailureNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input bg-background p-3 text-xs"
                />
              </div>

              <div className="rounded-lg bg-muted/40 p-2.5 text-[11px] text-muted-foreground">
                Delivery reliability controls: Record delivery attempts and outcomes, suppress duplicate alerts, define retry limits, and provide an internal recovery route for failed or undeliverable notifications.
              </div>
            </div>
          </div>

          {/* Right Column: Checklists & Summary */}
          <div className="space-y-6">
            {/* Section 6: Alert Validation Checklist (0 / 20) */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  6. Alert Validation Checklist
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {valCount} / 20
                </span>
              </div>
              <div className="max-h-72 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                {VALIDATION_CHECKLIST_20.map((item, idx) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={!!valChecked[idx]}
                      onChange={(e) => setValChecked({ ...valChecked, [idx]: e.target.checked })}
                      className="mt-0.5 rounded border-border"
                    />
                    <span className="text-xs text-foreground leading-snug">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 7: Supporting Evidence (0 / 16) */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  7. Supporting Evidence
                </h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  {evCount} / 16
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                {EVIDENCE_CHECKLIST_16.map((item, idx) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={!!evChecked[idx]}
                      onChange={(e) => setEvChecked({ ...evChecked, [idx]: e.target.checked })}
                      className="mt-0.5 rounded border-border"
                    />
                    <span className="text-xs text-foreground leading-snug">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 8: Alert Record Summary Card */}
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-2">
                8. Alert Record Summary
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Alert Name:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{alertName || "Not entered"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Alert Code:</span>
                  <span className="font-mono text-foreground">{alertCode || "Not assigned"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type / Source:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{alertType} / {sourceModule}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Trigger / Days:</span>
                  <span className="font-semibold text-foreground">{triggerEvent} ({threshold}d)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Severity:</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400">{severity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recipient / Dept:</span>
                  <span className="font-semibold text-foreground">{recipientType} ({department})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Channels:</span>
                  <span className="font-semibold text-foreground truncate max-w-[150px]">{channels.join(", ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Frequency:</span>
                  <span className="font-semibold text-foreground">{frequency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status / Test:</span>
                  <span className="font-semibold text-foreground">Draft / Test Mode Enabled</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Checklist / Evidence:</span>
                  <span className="font-mono text-foreground">{valCount}/20 · {evCount}/16</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-primary/20 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleCopyData}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-xs font-bold text-white shadow-sm hover:bg-primary/90 transition-colors"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Alert Data
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => void logPageAction("Create template for Alert Register", { kind: "request" })}
                    className="flex-1 rounded-lg border border-input bg-background py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    Create Register Template
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-1 rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reference Sections: Suggested ERP Data Fields */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">2. Suggested ERP Data Fields</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-2.5">Field group</th>
                  <th className="px-4 py-2.5">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ERP_DATA_FIELDS.map((f) => (
                  <tr key={f.group} className="hover:bg-muted/30">
                    <td className="px-4 py-2 font-semibold text-foreground">{f.group}</td>
                    <td className="px-4 py-2 text-muted-foreground">{f.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3: Recommended ERP Integrations */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">3. Recommended ERP Integrations</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {ERP_INTEGRATIONS.map((item) => (
              <div
                key={item.module}
                className="rounded-lg border border-border bg-muted/20 p-3 text-xs space-y-1"
              >
                <div className="font-semibold text-foreground">{item.module}</div>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Implementation Priorities */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">4. Implementation Priorities</h3>
          <div className="space-y-2">
            {IMPLEMENTATION_PRIORITIES.map((priority, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary font-bold text-[11px]">
                  {idx + 1}
                </span>
                <span className="leading-snug pt-0.5">{priority}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-border text-xs text-muted-foreground">
            <strong>Suggested next module:</strong> Notification Delivery Log Form — track each notification attempt, recipient group, delivery channel, timestamp, status, retry count, failure reason and resolution history.
          </div>
        </div>
      </div>
    </AppShell>
  );
}

