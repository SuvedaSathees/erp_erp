import { createServerFn } from "@tanstack/react-start";
import Anthropic from "@anthropic-ai/sdk";
import { prisma } from "./prisma.server";
import { actorStore, currentUserName } from "./actor.server";
import {
  BETAS,
  MODEL,
  NOT_CONFIGURED,
  GeminiError,
  activeProvider,
  gemini,
  geminiErrorMessage,
  geminiText,
  getClient,
} from "./assistantFns.server";
import { AGENT_MAX_BYTES, AGENT_TARGETS, type AgentDocType, type AgentDraft } from "./agent";

/*
 * ERP agent: the person attaches a bill or order (PDF or photo), the AI reads it, decides what kind
 * of document it is and fills a draft entry. Nothing is saved until the person presses Confirm.
 *
 * - readAgentDocumentFn: classify + extract + match the party against existing vendors/customers/suppliers
 *   and flag duplicates. Read-only.
 * - saveAgentEntryFn: writes the confirmed draft to the right register (with the file attached) and an
 *   audit log line. Checks the person has the module the entry belongs to.
 *
 * The model is AI_AGENT_MODEL when set (see docs/ai-agent-cost.html for the comparison), else the
 * assistant's model.
 */

const AGENT_MODEL = process.env.AI_AGENT_MODEL || MODEL;
const MAX_BYTES = AGENT_MAX_BYTES;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export type AgentReadResult =
  | {
      ok: true;
      draft: AgentDraft;
      summary: string;
      warnings: string[];
      /** Existing vendor/customer/supplier with the same name, if any. */
      match: string | null;
      /** A record with this document number already exists. */
      duplicate: string | null;
      canSave: boolean;
    }
  | { ok: false; error: string };

const LINE_SCHEMA = {
  type: "object",
  properties: {
    description: { type: "string" },
    itemCode: { type: "string" },
    quantity: { type: "number" },
    unitPrice: { type: "number" },
    taxRate: { type: "number" },
    amount: { type: "number" },
  },
  required: ["description", "itemCode", "quantity", "unitPrice", "taxRate", "amount"],
  additionalProperties: false,
};

const READ_SCHEMA = {
  type: "object",
  properties: {
    docType: { type: "string", enum: ["vendor_bill", "customer_invoice", "customer_order", "purchase_order", "other"] },
    partyName: { type: "string" },
    partyGstin: { type: "string" },
    partyEmail: { type: "string" },
    partyPhone: { type: "string" },
    documentNo: { type: "string" },
    documentDate: { type: "string" },
    dueDate: { type: "string" },
    paymentTerms: { type: "string" },
    currency: { type: "string" },
    subtotal: { type: "number" },
    taxAmount: { type: "number" },
    total: { type: "number" },
    lines: { type: "array", items: LINE_SCHEMA },
    notes: { type: "string" },
    summary: { type: "string" },
    warnings: { type: "array", items: { type: "string" } },
  },
  required: [
    "docType", "partyName", "partyGstin", "partyEmail", "partyPhone", "documentNo", "documentDate", "dueDate",
    "paymentTerms", "currency", "subtotal", "taxAmount", "total", "lines", "notes", "summary", "warnings",
  ],
  additionalProperties: false,
};

const instructions = (fileName: string, instruction: string) => `You are the document agent in Magnertia's ERP. Magnertia (Magnertia Technologies, India) makes EV chargers and EV products. A team member attached "${fileName}". Read it completely and prepare one ERP entry from it.

Decide the document type from Magnertia's side:
- vendor_bill: a tax invoice or bill FROM a supplier TO Magnertia (Magnertia must pay). Party = the supplier.
- customer_invoice: an invoice FROM Magnertia TO a customer (Magnertia will be paid). Party = the customer.
- customer_order: a purchase order or order FROM a customer TO Magnertia (Magnertia must deliver). Party = the customer.
- purchase_order: a purchase order FROM Magnertia TO a supplier. Party = the supplier.
- other: anything else (letters, quotations, statements, unreadable files).
${instruction ? `\nThe team member's instruction: "${instruction}". Follow it when it says what the document is or where it should go.\n` : ""}
Rules:
- Copy values exactly as printed. Do not guess. Use "" for text and 0 for numbers the document does not show.
- Dates as YYYY-MM-DD. If there is no due date but payment terms like "Net 30" or "30 days", work the due date out from the document date.
- Amounts as plain numbers in the document's currency, without symbols or commas. currency as a code (INR, USD...).
- documentNo is the invoice / bill / order number. partyGstin is the party's GSTIN, not Magnertia's.
- lines: one per line item. taxRate is the total GST percent on the line (CGST + SGST, or IGST). amount is the line's taxable value.
- subtotal is the taxable total before tax, taxAmount the total tax, total the grand total payable.
- summary: one or two plain sentences saying what the document is.
- warnings: anything a person must check before saving: totals that don't add up, missing GSTIN, blurry or cut-off parts, handwritten changes, a document addressed to some other company. Empty when nothing.`;

function blankDraft(): AgentDraft {
  return {
    docType: "other", partyName: "", partyGstin: "", partyEmail: "", partyPhone: "", documentNo: "", documentDate: "",
    dueDate: "", paymentTerms: "", currency: "INR", subtotal: 0, taxAmount: 0, total: 0, lines: [], notes: "",
  };
}

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v * 100) / 100 : 0);
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function cleanDraft(raw: Record<string, unknown>): AgentDraft {
  const d = blankDraft();
  const type = str(raw.docType);
  d.docType = (["vendor_bill", "customer_invoice", "customer_order", "purchase_order"].includes(type) ? type : "other") as AgentDocType;
  for (const k of ["partyName", "partyGstin", "partyEmail", "partyPhone", "documentNo", "documentDate", "dueDate", "paymentTerms", "notes"] as const) {
    d[k] = str(raw[k]);
  }
  d.currency = str(raw.currency) || "INR";
  d.subtotal = num(raw.subtotal);
  d.taxAmount = num(raw.taxAmount);
  d.total = num(raw.total);
  d.lines = (Array.isArray(raw.lines) ? raw.lines : []).map((l: Record<string, unknown>) => ({
    description: str(l.description),
    itemCode: str(l.itemCode),
    quantity: num(l.quantity),
    unitPrice: num(l.unitPrice),
    taxRate: num(l.taxRate),
    amount: num(l.amount),
  }));
  return d;
}

function viewerCan(module: string) {
  const v = actorStore.getStore();
  return !!v && (v.isAdmin || v.modules.includes(module));
}

async function findParty(type: AgentDocType, name: string): Promise<string | null> {
  if (!name) return null;
  const where = { name: { equals: name, mode: "insensitive" as const } };
  if (type === "vendor_bill") return (await prisma.vendor.findFirst({ where, select: { name: true } }))?.name ?? null;
  if (type === "customer_invoice" || type === "customer_order") return (await prisma.customer.findFirst({ where, select: { name: true } }))?.name ?? null;
  if (type === "purchase_order") return (await prisma.supplier.findFirst({ where, select: { name: true } }))?.name ?? null;
  return null;
}

async function findDuplicate(type: AgentDocType, no: string): Promise<string | null> {
  if (!no) return null;
  if (type === "vendor_bill") {
    const hit = await prisma.payableInvoice.findUnique({ where: { invoiceNo: no }, select: { vendorName: true } });
    return hit ? `Accounts Payable already has invoice ${no} (${hit.vendorName}).` : null;
  }
  if (type === "customer_invoice") {
    const hit = await prisma.receivableInvoice.findUnique({ where: { invoiceNo: no }, select: { customerName: true } });
    return hit ? `Accounts Receivable already has invoice ${no} (${hit.customerName}).` : null;
  }
  if (type === "customer_order") {
    const hit = await prisma.salesOrder.findUnique({ where: { orderNumber: no }, select: { customerName: true } });
    return hit ? `Sales orders already has ${no} (${hit.customerName}).` : null;
  }
  if (type === "purchase_order") {
    const hit = await prisma.purchaseOrder.findUnique({ where: { poNumber: no }, select: { supplierName: true } });
    return hit ? `Purchase orders already has ${no} (${hit.supplierName}).` : null;
  }
  return null;
}

type ReadInput = { fileName: string; mediaType: string; data: string; instruction?: string };

export const readAgentDocumentFn = createServerFn({ method: "POST" })
  .validator((d: ReadInput) => d)
  .handler(async ({ data }): Promise<AgentReadResult> => {
    const provider = activeProvider();
    if (!provider) return { ok: false, error: NOT_CONFIGURED };
    const isPdf = data.mediaType === "application/pdf";
    const imageType = IMAGE_TYPES.find((t) => t === data.mediaType);
    if (!isPdf && !imageType) return { ok: false, error: "The agent reads PDF files and photos (JPG, PNG, WEBP)." };
    if ((data.data.length * 3) / 4 > MAX_BYTES) return { ok: false, error: "The file is larger than 4 MB. Please attach a smaller scan or photo." };
    const text = instructions(data.fileName, (data.instruction ?? "").slice(0, 500));

    let raw: Record<string, unknown>;
    try {
      const out = provider === "gemini" ? await readWithGemini(data, text) : await readWithClaude(data, text, imageType);
      if (typeof out === "string") return { ok: false, error: out };
      raw = out;
    } catch (e) {
      if (e instanceof SyntaxError) return { ok: false, error: "The AI's answer couldn't be read. Please try again." };
      throw e;
    }

    const draft = cleanDraft(raw);
    const warnings = (Array.isArray(raw.warnings) ? raw.warnings : []).map(str).filter(Boolean);
    const [match, duplicate] = await Promise.all([findParty(draft.docType, draft.partyName), findDuplicate(draft.docType, draft.documentNo)]);
    const target = draft.docType === "other" ? null : AGENT_TARGETS[draft.docType];
    return {
      ok: true,
      draft,
      summary: str(raw.summary),
      warnings,
      match,
      duplicate,
      canSave: !!target && viewerCan(target.module),
    };
  });

async function readWithClaude(
  data: ReadInput,
  text: string,
  imageType: (typeof IMAGE_TYPES)[number] | undefined,
): Promise<Record<string, unknown> | string> {
  const doc: Anthropic.Beta.BetaContentBlockParam = imageType
    ? { type: "image", source: { type: "base64", media_type: imageType, data: data.data } }
    : { type: "document", source: { type: "base64", media_type: "application/pdf", data: data.data }, title: data.fileName };
  try {
    const response = await getClient().beta.messages.create({
      model: AGENT_MODEL,
      max_tokens: 16000,
      output_config: { effort: "medium", format: { type: "json_schema", schema: READ_SCHEMA } },
      betas: BETAS,
      fallbacks: "default",
      messages: [{ role: "user", content: [doc, { type: "text", text }] }],
    });
    console.log(`[agent] read ${response.stop_reason} in=${response.usage.input_tokens} out=${response.usage.output_tokens}`);
    if (response.stop_reason === "refusal") return "The AI couldn't read this document.";
    if (response.stop_reason === "max_tokens") return "The document is too long for one read. Please attach fewer pages.";
    const out = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("");
    return JSON.parse(out) as Record<string, unknown>;
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return "The AI API key isn't valid. Please check ANTHROPIC_API_KEY.";
    if (e instanceof Anthropic.RateLimitError) return "The AI is busy right now. Please try again in a minute.";
    if (e instanceof Anthropic.APIError) return `AI request failed (${e.status ?? "network"}). Please try again.`;
    throw e;
  }
}

async function readWithGemini(data: ReadInput, text: string): Promise<Record<string, unknown> | string> {
  try {
    const response = await gemini({
      contents: [{ role: "user", parts: [{ inlineData: { mimeType: data.mediaType, data: data.data } }, { text }] }],
      generationConfig: {
        maxOutputTokens: 16000,
        responseMimeType: "application/json",
        responseJsonSchema: READ_SCHEMA,
        thinkingConfig: { thinkingLevel: "MEDIUM" },
      },
    });
    const candidate = response.candidates?.[0];
    console.log(`[agent] gemini read ${candidate?.finishReason} in=${response.usageMetadata?.promptTokenCount ?? 0} out=${response.usageMetadata?.candidatesTokenCount ?? 0}`);
    const out = geminiText(candidate?.content?.parts ?? []);
    if (!out) return "The AI couldn't read this document.";
    return JSON.parse(out) as Record<string, unknown>;
  } catch (e) {
    if (e instanceof GeminiError) return geminiErrorMessage(e);
    throw e;
  }
}

/* ------------------------------------------------------------------------------------------ */
/* Save the confirmed entry                                                                   */
/* ------------------------------------------------------------------------------------------ */

type SaveInput = {
  draft: AgentDraft;
  file: { name: string; type: string; size: number; dataUrl: string } | null;
};

export type AgentSaveResult = { ok: true; message: string; path: string; label: string } | { ok: false; error: string };

const toDate = (s: string, fallback: Date) => {
  const d = s ? new Date(s) : fallback;
  return Number.isNaN(d.getTime()) ? fallback : d;
};
const sizeLabel = (n: number) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const money = (n: number, cur: string) => `${cur === "INR" ? "₹" : `${cur} `}${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

/** Totals the person sees are the ones saved; when the document gave none, work them out from the lines. */
function totals(d: AgentDraft) {
  const lineSub = d.lines.reduce((s, l) => s + (l.amount || l.quantity * l.unitPrice), 0);
  const lineTax = d.lines.reduce((s, l) => s + (l.amount || l.quantity * l.unitPrice) * (l.taxRate / 100), 0);
  const subtotal = d.subtotal || Math.round(lineSub * 100) / 100;
  const taxAmount = d.taxAmount || Math.round(lineTax * 100) / 100;
  const total = d.total || Math.round((subtotal + taxAmount) * 100) / 100;
  return { subtotal, taxAmount, total, taxRate: subtotal > 0 ? Math.round((taxAmount / subtotal) * 10000) / 100 : 0 };
}

async function nextCode(prefix: string, count: () => Promise<number>, exists: (c: string) => Promise<boolean>) {
  let n = (await count()) + 101;
  let c = `${prefix}-${String(n).padStart(3, "0")}`;
  while (await exists(c)) c = `${prefix}-${String(++n).padStart(3, "0")}`;
  return c;
}

/** Keep the original file on the page the entry lands on (its Files list), for registers without an attachments table. */
async function keepFileOnPage(path: string, title: string, file: NonNullable<SaveInput["file"]>, action: string, details: Record<string, string>) {
  const recordCode = `dataset:page:${path}`;
  const existing = await prisma.developmentRecord.findUnique({ where: { recordCode }, select: { formData: true } });
  const stored = (existing?.formData as Record<string, unknown>) ?? {};
  const at = new Date().toISOString();
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const files = [{ id, name: file.name, size: file.size, type: file.type, uploadedAt: at, dataUrl: file.dataUrl }, ...(Array.isArray(stored.files) ? stored.files : [])].slice(0, 50);
  const activity = [{ id: `${id}a`, code: "AGT", at, action, kind: "action", details }, ...(Array.isArray(stored.activity) ? stored.activity : [])].slice(0, 500);
  const formData = { ...stored, files, activity };
  await prisma.developmentRecord.upsert({
    where: { recordCode },
    update: { formData: formData as object },
    create: { moduleType: recordCode, recordCode, formCode: `page:${path}`, projectName: title, ownerName: "System", workflowStatus: "Active", formData: formData as object },
  });
}

export const saveAgentEntryFn = createServerFn({ method: "POST" })
  .validator((d: SaveInput) => d)
  .handler(async ({ data }): Promise<AgentSaveResult> => {
    const d = cleanDraft(data.draft as unknown as Record<string, unknown>);
    if (d.docType === "other") return { ok: false, error: "Choose what this document is before saving." };
    const target = AGENT_TARGETS[d.docType];
    if (!viewerCan(target.module)) return { ok: false, error: `You don't have access to ${target.register}s. Ask an admin to add the module.` };
    if (!d.partyName) return { ok: false, error: `${target.party} name is required.` };
    if (!d.documentNo) return { ok: false, error: "Document number is required." };
    const dup = await findDuplicate(d.docType, d.documentNo);
    if (dup) return { ok: false, error: dup };
    const file = data.file && data.file.dataUrl.length <= MAX_BYTES * 1.4 ? data.file : null;

    const user = currentUserName();
    const t = totals(d);
    const today = new Date();
    const docDate = toDate(d.documentDate, today);
    const dueDate = toDate(d.dueDate, new Date(docDate.getTime() + 30 * 86400000));
    const overdue = dueDate.getTime() < new Date(today.toDateString()).getTime();
    const note = [d.notes, d.partyGstin && `GSTIN ${d.partyGstin}`, file && `Source document: ${file.name}`].filter(Boolean).join(" · ");
    let entityId = "";

    if (d.docType === "vendor_bill") {
      let vendor = await prisma.vendor.findFirst({ where: { name: { equals: d.partyName, mode: "insensitive" } } });
      if (!vendor) {
        const vendorCode = await nextCode("VND", () => prisma.vendor.count(), async (c) => !!(await prisma.vendor.findUnique({ where: { vendorCode: c } })));
        vendor = await prisma.vendor.create({
          data: { vendorCode, name: d.partyName, category: "General Vendor", email: d.partyEmail || null, phone: d.partyPhone || null, paymentTerms: d.paymentTerms || "Net 30" },
        });
      }
      const created = await prisma.payableInvoice.create({
        data: {
          invoiceNo: d.documentNo,
          vendorId: vendor.id,
          vendorName: vendor.name,
          invoiceDate: docDate,
          dueDate,
          amount: t.total,
          dueAmount: t.total,
          status: overdue ? "Overdue" : "DueSoon",
          subtotal: t.subtotal,
          taxAmount: t.taxAmount,
          taxRate: t.taxRate,
          attachments: file
            ? { create: { fileName: file.name, fileType: file.type, documentType: "Vendor Bill", uploadedBy: user, fileSize: sizeLabel(file.size), downloadUrl: file.dataUrl } }
            : undefined,
          activities: {
            create: {
              user,
              action: "Invoice Created",
              description: `Created from ${file?.name ?? "an attached bill"} by the ERP agent and confirmed by ${user}. Total ${money(t.total, d.currency)}.`,
              newStatus: overdue ? "Overdue" : "Due Soon",
            },
          },
        },
      });
      entityId = created.id;
    } else if (d.docType === "customer_invoice") {
      let customer = await prisma.customer.findFirst({ where: { name: { equals: d.partyName, mode: "insensitive" } } });
      if (!customer) {
        const customerCode = await nextCode("CUS", () => prisma.customer.count(), async (c) => !!(await prisma.customer.findUnique({ where: { customerCode: c } })));
        customer = await prisma.customer.create({
          data: { customerCode, name: d.partyName, category: "General Customer", email: d.partyEmail || null, phone: d.partyPhone || null, paymentTerms: d.paymentTerms || "Net 30" },
        });
      }
      const created = await prisma.receivableInvoice.create({
        data: {
          invoiceNo: d.documentNo,
          customerId: customer.id,
          customerName: customer.name,
          invoiceDate: docDate,
          dueDate,
          amount: t.total,
          dueAmount: t.total,
          status: overdue ? "Overdue" : "DueSoon",
          subtotal: t.subtotal,
          taxAmount: t.taxAmount,
          taxRate: t.taxRate,
          attachments: file
            ? { create: { fileName: file.name, fileType: file.type, documentType: "Customer Invoice", uploadedBy: user, fileSize: sizeLabel(file.size), downloadUrl: file.dataUrl } }
            : undefined,
          activities: {
            create: {
              user,
              action: "Invoice Created",
              description: `Created from ${file?.name ?? "an attached invoice"} by the ERP agent and confirmed by ${user}. Total ${money(t.total, d.currency)}.`,
              newStatus: overdue ? "Overdue" : "Due Soon",
            },
          },
        },
      });
      entityId = created.id;
    } else if (d.docType === "customer_order") {
      const customer = await prisma.customer.findFirst({ where: { name: { equals: d.partyName, mode: "insensitive" } } });
      const created = await prisma.salesOrder.create({
        data: {
          orderNumber: d.documentNo,
          orderDate: docDate,
          customerName: customer?.name ?? d.partyName,
          customerCode: customer?.customerCode,
          status: "Draft",
          subtotal: t.subtotal,
          taxAmount: t.taxAmount,
          totalAmount: t.total,
          paymentTerms: d.paymentTerms || "Net 30",
          deliveryDate: d.dueDate ? dueDate : undefined,
          notes: note || undefined,
          lines: {
            create: d.lines.map((l, i) => ({
              lineNumber: i + 1,
              productCode: l.itemCode || `LINE-${i + 1}`,
              productName: l.description || `Line ${i + 1}`,
              quantity: Math.max(1, Math.round(l.quantity) || 1),
              unitPrice: l.unitPrice,
              taxRate: l.taxRate,
              lineTotal: l.amount || l.quantity * l.unitPrice,
            })),
          },
        },
      });
      entityId = created.id;
    } else {
      const supplier = await prisma.supplier.findFirst({ where: { name: { equals: d.partyName, mode: "insensitive" } } });
      const created = await prisma.purchaseOrder.create({
        data: {
          poNumber: d.documentNo,
          orderDate: docDate,
          expectedDate: d.dueDate ? dueDate : undefined,
          status: "Draft",
          supplierId: supplier?.id,
          supplierName: supplier?.name ?? d.partyName,
          subtotal: t.subtotal,
          taxAmount: t.taxAmount,
          totalAmount: t.total,
          paymentTerms: d.paymentTerms || "Net 30",
          requestedBy: user,
          notes: note || undefined,
          lines: {
            create: d.lines.map((l, i) => ({
              lineNumber: i + 1,
              itemCode: l.itemCode || `LINE-${i + 1}`,
              itemName: l.description || `Line ${i + 1}`,
              quantity: Math.max(1, Math.round(l.quantity) || 1),
              unitPrice: l.unitPrice,
              taxRate: l.taxRate,
              lineTotal: l.amount || l.quantity * l.unitPrice,
            })),
          },
        },
      });
      entityId = created.id;
    }

    if (file && (d.docType === "customer_order" || d.docType === "purchase_order")) {
      await keepFileOnPage(target.path, `${target.register}s`, file, `${target.register} ${d.documentNo} created by the ERP agent from ${file.name}`, {
        [target.party]: d.partyName,
        Number: d.documentNo,
        Total: money(t.total, d.currency),
      });
    }

    await prisma.auditLog.create({
      data: {
        action: "Agent entry confirmed",
        module: target.module,
        entity: target.register,
        entityId,
        description: `${target.register} ${d.documentNo} for ${d.partyName}, ${money(t.total, d.currency)}, read from ${file?.name ?? "an attached document"} by the ERP agent.`,
        performedBy: user,
        newValue: JSON.stringify({ ...d, ...t }),
      },
    });

    return {
      ok: true,
      message: `${target.register} ${d.documentNo} saved for ${d.partyName} (${money(t.total, d.currency)}).`,
      path: target.path,
      label: `Open ${target.register}s`,
    };
  });
