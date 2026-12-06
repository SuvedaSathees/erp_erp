import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Users,
  Mail,
  Phone,
  Building2,
  Globe,
  MapPin,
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
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { CentralGovernmentTabBar } from "@/components/erp/CentralGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/central/central-government/contact-directory")({
  head: () => ({
    meta: [
      { title: "Contact Directory · Central Government · Magnertia ERP" },
      {
        name: "description",
        content:
          "Maintain verified professional contacts and connect stakeholders to Central Government affairs workflows for Magnertia Private Limited.",
      },
    ],
  }),
  component: ContactDirectoryPage,
});

const CHECKLIST_ITEMS = [
  "Contact name and professional role recorded",
  "Organization and department identified",
  "Jurisdiction / authority level classified",
  "Official contact channel recorded where available",
  "Contact source recorded",
  "Official role checked against an authoritative source",
  "Contact details verified where appropriate",
  "Verification date recorded",
  "Duplicate contact checked",
  "Responsible internal owner assigned",
  "Relevant functional area assigned",
  "Relationship status accurately classified",
  "Linked government affairs records reviewed",
  "Communication preferences recorded where appropriate",
  "Access permissions and data minimization reviewed",
  "Last contact date recorded where applicable",
  "Follow-up owner and target date assigned if needed",
  "Communication history linked where available",
  "Outdated information flagged for review",
  "Contact record reviewed and approved for use",
];

const EVIDENCE_ITEMS = [
  "Official government directory listing",
  "Official ministry / department webpage",
  "Official organization website",
  "Official office contact page",
  "Official email signature / letterhead",
  "Government letter or correspondence",
  "Meeting invitation / attendance record",
  "Business card received in a professional context",
  "Official portal / application contact reference",
  "Contact verification note and date",
  "Linked correspondence record",
  "Linked meeting minutes",
  "Public-sector organization directory",
  "Authorized internal review record",
  "Correction / update evidence",
  "Other legitimate professional source",
];

const CONTACT_TYPES = [
  "Government Official",
  "Regulator / Inspector",
  "Technical Expert / Standards Body",
  "Scheme / Grant Administrator",
  "Public Sector Enterprise Officer",
  "Industry Association Representative",
];

export function ContactDirectoryPage() {
  const initialForm = {
    legalEntity: "Magnertia Private Limited",
    internalId: "CON-CG-2026-0001",
    contactName: "",
    designation: "",
    contactType: "Government Official",
    organization: "Ministry of Power / Central Electricity Authority",
    division: "Grid Standards & Electric Mobility Division",
    jurisdiction: "Central Government",
    functionalArea: "Regulatory & Compliance",
    linkedRecord: "CORR-CG-2026-0001",
    // Section 2
    email: "",
    phone: "",
    officeAddress: "Sewa Bhawan, R.K. Puram, New Delhi - 110066",
    websiteUrl: "https://cea.nic.in",
    contactSource: "Official Government Website",
    verificationStatus: "Pending Verification",
    verificationDate: "",
    contactOwner: "Vignesh Rajan (Compliance Lead)",
    // Section 3
    relationshipStatus: "Not Yet Established",
    preferredChannel: "Official Email",
    lastContactDate: "",
    nextFollowUpDate: "",
    priority: "Medium",
    notes: "Primary desk for inductive high-voltage wireless EVSE technical regulations.",
  };

  const [form, setForm] = useState(initialForm);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [checkedEvidence, setCheckedEvidence] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"register" | "details" | "relationship" | "checklist">("register");

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const completedEvidenceCount = Object.values(checkedEvidence).filter(Boolean).length;

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleEvidence = (idx: number) => {
    setCheckedEvidence((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...form, checklist: checkedItems, evidence: checkedEvidence }, null, 2));
    toast.success("Contact directory record copied to clipboard!");
  };

  const handleReset = () => {
    setForm(initialForm);
    setCheckedItems({});
    setCheckedEvidence({});
    toast.info("Form reset to default draft");
  };

  return (
    <AppShell
      title="Contact Directory"
      breadcrumb="Central Government › Contact Directory"
      description="Maintain verified professional contacts and connect stakeholders to government affairs workflows."
      tabs={<CentralGovernmentTabBar />}
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Contact ID</span>
            <div className="text-lg font-bold text-foreground mt-1 font-mono">{form.internalId}</div>
            <div className="text-xs text-primary font-medium mt-1">{form.contactType}</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Checklist Milestones</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedChecklistCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Verification items</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Verification Proofs</span>
            <div className="text-lg font-bold text-foreground mt-1">
              {completedEvidenceCount} / {EVIDENCE_ITEMS.length}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Directories & notices</div>
          </div>
          <div className="bg-card border border-border/80 rounded-xl p-4 shadow-sm">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Verification Status</span>
            <div className="text-lg font-bold text-foreground mt-1">{form.verificationStatus}</div>
            <div className="text-xs text-muted-foreground mt-1">{form.relationshipStatus}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border/60 gap-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab("register")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "register" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            1. Contact Identification
          </button>
          <button
            onClick={() => setActiveTab("details")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "details" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            2. Official Contact Info
          </button>
          <button
            onClick={() => setActiveTab("relationship")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "relationship" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            3. Relationship & History
          </button>
          <button
            onClick={() => setActiveTab("checklist")}
            className={cn("pb-2 border-b-2 transition-all cursor-pointer", activeTab === "checklist" ? "border-primary text-primary font-bold" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            4. Checklist & Evidence
          </button>
        </div>

        {/* Tab 1 */}
        {activeTab === "register" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">1. Contact Identification</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Company / Legal Entity<RequiredMark /></label>
                <input
                  type="text"
                  value={form.legalEntity}
                  onChange={(e) => setForm({ ...form, legalEntity: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Internal Contact Record ID</label>
                <input
                  type="text"
                  value={form.internalId}
                  readOnly
                  className="w-full mt-1 px-3 py-2 text-sm bg-muted/40 font-mono border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Contact Name<RequiredMark /></label>
                <input
                  type="text"
                  placeholder="e.g. Shri Rajesh Verma, IAS"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Designation / Official Role</label>
                <input
                  type="text"
                  placeholder="e.g. Joint Secretary (Auto & EV)"
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Contact Type<RequiredMark /></label>
                <select
                  value={form.contactType}
                  onChange={(e) => setForm({ ...form, contactType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  {CONTACT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Organization / Authority<RequiredMark /></label>
                <input
                  type="text"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Department / Division</label>
                <input
                  type="text"
                  value={form.division}
                  onChange={(e) => setForm({ ...form, division: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Functional Area</label>
                <input
                  type="text"
                  value={form.functionalArea}
                  onChange={(e) => setForm({ ...form, functionalArea: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "details" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">2. Official Contact Information</h3>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-700 dark:text-blue-300">
              <strong>Contact verification control:</strong> Record the source and date used to verify a contact. Prefer published official organization directories.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Official Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. rajesh.verma@gov.in"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Office Telephone</label>
                <input
                  type="text"
                  placeholder="e.g. +91-11-2306xxxx"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Official Office Address</label>
                <input
                  type="text"
                  value={form.officeAddress}
                  onChange={(e) => setForm({ ...form, officeAddress: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Contact Source<RequiredMark /></label>
                <input
                  type="text"
                  value={form.contactSource}
                  onChange={(e) => setForm({ ...form, contactSource: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Verification Status<RequiredMark /></label>
                <select
                  value={form.verificationStatus}
                  onChange={(e) => setForm({ ...form, verificationStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Verified Authentic</option>
                  <option>Pending Verification</option>
                  <option>Role Changed / Outdated</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "relationship" && (
          <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-foreground">3. Relationship & Communication Tracking</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Relationship Status<RequiredMark /></label>
                <select
                  value={form.relationshipStatus}
                  onChange={(e) => setForm({ ...form, relationshipStatus: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Not Yet Established</option>
                  <option>Active Correspondence</option>
                  <option>Periodic Consultation</option>
                  <option>Advisory / Working Group</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Preferred Professional Channel</label>
                <select
                  value={form.preferredChannel}
                  onChange={(e) => setForm({ ...form, preferredChannel: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                >
                  <option>Official Email</option>
                  <option>Ministry Single Window</option>
                  <option>Official Post</option>
                  <option>Formal In-Person Meeting</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Last Contact Date</label>
                <input
                  type="date"
                  value={form.lastContactDate}
                  onChange={(e) => setForm({ ...form, lastContactDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Next Follow-up Date</label>
                <input
                  type="date"
                  value={form.nextFollowUpDate}
                  onChange={(e) => setForm({ ...form, nextFollowUpDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Contact Notes / Communication Context</label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4 */}
        {activeTab === "checklist" && (
          <div className="space-y-6">
            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">4. Contact Record Checklist</h3>
              <p className="text-xs text-muted-foreground mb-4">Mark items complete only when supported by official source.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedItems[idx]}
                      onChange={() => toggleChecklist(idx)}
                      className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className={cn(checkedItems[idx] && "font-semibold text-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border/80 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-4">5. Contact Verification Evidence</h3>
              <p className="text-xs text-muted-foreground mb-4">Select the verification sources used.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {EVIDENCE_ITEMS.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedEvidence[idx]}
                      onChange={() => toggleEvidence(idx)}
                      className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className={cn(checkedEvidence[idx] && "font-semibold text-foreground")}>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-border/60">
          <div className="text-xs text-muted-foreground">
            Prototype only: values and checklist selections are local to this conversation view.
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-medium border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Form
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" /> Copy Contact Record
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

