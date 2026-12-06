import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Building,
  ArrowRight,
  Plus,
  Trash2,
  Globe,
  Briefcase,
  AlertCircle,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/erp/AppShell";
import { StateGovernmentTabBar } from "@/components/erp/StateGovernmentTabBar";
import { cn } from "@/lib/utils";
import { RequiredMark } from "@/components/erp/RequiredMark";

export const Route = createFileRoute("/state/state-government/committees")({
  head: () => ({
    meta: [
      { title: "Committees Register · Magnertia ERP" },
      {
        name: "description",
        content:
          "Register and manage state government committees, high-level steering committees, task forces, and ministerial advisory bodies.",
      },
    ],
  }),
  component: CommitteesPage,
});

const SUPPORTING_DOCUMENTS = [
  "Government order / notification constituting committee",
  "Terms of Reference (ToR) and official mandate",
  "Gazette notification / public announcement",
  "Official member list and designation records",
  "Meeting agendas and scheduled sitting dates",
  "Minutes of meetings and interim reports",
  "Submissions / representations made by company",
  "Official recommendations / final action report",
];

const VALIDATION_ITEMS = [
  "State and appointing department confirmed",
  "Official committee name and category verified",
  "Chairperson and key member credentials confirmed",
  "Scope, ToR and decision-making powers verified",
  "Government notification reference recorded",
  "Public / secretarial contact details verified",
  "Representations / business agenda clearly stated",
  "Meeting calendar and submission deadlines tracked",
  "Record owner and engagement actions assigned",
  "Confidentiality and governance review completed",
];

export function CommitteesPage() {
  const initialData = {
    company: "Magnertia Private Limited",
    state: "Tamil Nadu",
    committeeType: "High-Level Steering Committee",
    officialName: "",
    department: "",
    chairperson: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
    officeAddress: "",
    source: "Official government website",
    verificationStatus: "Pending Verification",
    mandateSummary: "",
    engagementMatter: "",
    engagementStatus: "Identified",
    priority: "High",
    internalOwner: "",
    nextFollowUpDate: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [checkedReview, setCheckedReview] = useState<Record<number, boolean>>({});
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const toggleDoc = (index: number) => {
    setCheckedDocs((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleReview = (index: number) => {
    setCheckedReview((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const completedDocsCount = Object.values(checkedDocs).filter(Boolean).length;
  const completedReviewCount = Object.values(checkedReview).filter(Boolean).length;

  const handleReset = () => {
    setFormData(initialData);
    setCheckedDocs({});
    setCheckedReview({});
    toast.info("Form reset to defaults.");
  };

  const handleCopyJson = () => {
    const payload = {
      formData,
      supportingDocuments: SUPPORTING_DOCUMENTS.map((doc, idx) => ({
        document: doc,
        completed: !!checkedDocs[idx],
      })),
      validationReview: VALIDATION_ITEMS.map((item, idx) => ({
        item,
        completed: !!checkedReview[idx],
      })),
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    toast.success("Record data copied to clipboard!");
  };

  return (
    <AppShell
      breadcrumb="State Government"
      title="Committees"
      description="Government & Statutory Committees · Standing committees, task forces & official minutes"
      tabs={<StateGovernmentTabBar />}
    >
      <div className="flex flex-col min-h-screen bg-background">
<div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Government Affairs</span>
              <span>&rarr;</span>
              <span>State Government</span>
              <span>&rarr;</span>
              <span className="text-foreground font-medium">Committees</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <Users className="h-6 w-6 text-primary" />
                  Government Committees Register
                </h1>
                <p className="text-sm text-muted-foreground">
                  Steering committees · High-level task forces · Advisory councils
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  {formData.engagementStatus}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border">
                  Tamil Nadu
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Committee Identification */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Building className="h-4 w-4 text-primary" />
                  1. Committee Identification
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Company / Legal Entity<RequiredMark /></label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">State / Union Territory<RequiredMark /></label>
                    <input
                      type="text"
                      value={formData.state}
                      disabled
                      className="w-full h-8 px-2.5 rounded-md border bg-muted text-muted-foreground text-xs"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Official Committee Name<RequiredMark /></label>
                    <input
                      type="text"
                      value={formData.officialName}
                      onChange={(e) => setFormData({ ...formData, officialName: e.target.value })}
                      placeholder="e.g., State Level Steering Committee on EV Infrastructure"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Appointing Department</label>
                    <input
                      type="text"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      placeholder="e.g., Industries, Investment Promotion and Commerce"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Chairperson / Head</label>
                    <input
                      type="text"
                      value={formData.chairperson}
                      onChange={(e) => setFormData({ ...formData, chairperson: e.target.value })}
                      placeholder="e.g., Chief Secretary / Principal Secretary"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Official Email</label>
                    <input
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                      placeholder="committee-sec@tn.gov.in"
                      className="w-full h-8 px-2.5 rounded-md border bg-background text-foreground text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Supporting Documents */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    2. Supporting Documents Checklist
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {completedDocsCount} / {SUPPORTING_DOCUMENTS.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {SUPPORTING_DOCUMENTS.map((doc, idx) => (
                    <button
                      key={doc}
                      type="button"
                      onClick={() => toggleDoc(idx)}
                      className={cn(
                        "flex items-start gap-2.5 p-2 rounded-lg text-left text-xs transition-colors border",
                        checkedDocs[idx]
                          ? "bg-primary/5 border-primary/30 text-foreground"
                          : "bg-background border-border/60 text-muted-foreground hover:bg-muted/50"
                      )}
                    >
                      <div
                        className={cn(
                          "h-4 w-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors",
                          checkedDocs[idx]
                            ? "bg-primary border-primary text-primary-foreground"
                            : "border-muted-foreground/40 bg-background"
                        )}
                      >
                        {checkedDocs[idx] && <CheckCircle2 className="h-3 w-3" />}
                      </div>
                      <span className="leading-snug">{doc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Validation & Internal Review */}
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    3. Validation & Internal Review
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {completedReviewCount} / {VALIDATION_ITEMS.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {VALIDATION_ITEMS.map((item, idx) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleReview(idx)}
                      className={cn(
                        "flex items-start gap-2.5 p-2 rounded-lg text-left text-xs transition-colors border",
                        checkedReview[idx]
                          ? "bg-primary/5 border-primary/30 text-foreground"
                          : "bg-background border-border/60 text-muted-foreground hover:bg-muted/50"
                      )}
                    >
                      <div
                        className={cn(
                          "h-4 w-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors",
                          checkedReview[idx]
                            ? "bg-primary border-primary text-primary-foreground"
                            : "border-muted-foreground/40 bg-background"
                        )}
                      >
                        {checkedReview[idx] && <CheckCircle2 className="h-3 w-3" />}
                      </div>
                      <span className="leading-snug">{item}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Live Summary */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl border bg-card shadow-sm space-y-4 sticky top-6">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 border-b pb-2">
                  <Building2 className="h-4 w-4 text-primary" />
                  Live Committee Record
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Legal Entity</span>
                    <span className="font-medium text-foreground">{formData.company}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">State</span>
                    <span className="font-medium text-foreground">{formData.state}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Committee</span>
                    <span className="font-medium text-foreground truncate max-w-[160px]">
                      {formData.officialName || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Department</span>
                    <span className="font-medium text-foreground truncate max-w-[160px]">
                      {formData.department || "Not entered"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Verification</span>
                    <span className="font-medium text-foreground">{formData.verificationStatus}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Evidence / Review</span>
                    <span className="font-medium text-foreground">
                      {completedDocsCount}/{SUPPORTING_DOCUMENTS.length} · {completedReviewCount}/{VALIDATION_ITEMS.length}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-secondary text-secondary-foreground text-xs font-medium hover:bg-secondary/80 transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy JSON
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                    className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview Record
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="col-span-2 flex items-center justify-center gap-1.5 h-8 px-3 rounded-md border text-muted-foreground text-xs font-medium hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>

                {isPreviewOpen && (
                  <div className="p-3 bg-muted/60 rounded-lg border text-xs space-y-2">
                    <div className="font-semibold text-foreground flex items-center justify-between">
                      <span>Committee Record Preview</span>
                      <button
                        type="button"
                        onClick={() => setIsPreviewOpen(false)}
                        className="text-muted-foreground hover:text-foreground"
                        aria-label="Close preview"
                      >
                        &times;
                      </button>
                    </div>
                    <pre className="max-h-48 overflow-y-auto text-[11px] bg-background p-2 rounded border">
                      {JSON.stringify({ formData, documentsChecked: Object.values(checkedDocs).filter(Boolean).length, reviewItemsChecked: Object.values(checkedReview).filter(Boolean).length }, null, 2)}
                    </pre>
                  </div>
                )}

                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                  <div className="font-semibold flex items-center gap-1.5 mb-1">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    Prototype Notice
                  </div>
                  Entries remain in the current session. Official committee gazettes, memberships, and statutory powers must be verified against government records.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
