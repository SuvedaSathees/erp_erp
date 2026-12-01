// Shared by the ERP agent's server functions (agentFns.server.ts) and its panel (AgentPanel.tsx). No secrets here.

export type AgentDocType = "vendor_bill" | "customer_invoice" | "customer_order" | "purchase_order" | "other";

export type AgentLine = { description: string; itemCode: string; quantity: number; unitPrice: number; taxRate: number; amount: number };

export type AgentDraft = {
  docType: AgentDocType;
  partyName: string;
  partyGstin: string;
  partyEmail: string;
  partyPhone: string;
  documentNo: string;
  documentDate: string;
  dueDate: string;
  paymentTerms: string;
  currency: string;
  subtotal: number;
  taxAmount: number;
  total: number;
  lines: AgentLine[];
  notes: string;
};

export type AgentTarget = { label: string; register: string; module: string; path: string; party: string };

/** Where each kind of document is saved, and the module a person needs to save it. */
export const AGENT_TARGETS: Record<Exclude<AgentDocType, "other">, AgentTarget> = {
  vendor_bill: { label: "Vendor bill", register: "Accounts Payable invoice", module: "finance", path: "/management/finance/payables", party: "Vendor" },
  customer_invoice: { label: "Customer invoice", register: "Accounts Receivable invoice", module: "finance", path: "/management/finance/receivables", party: "Customer" },
  customer_order: { label: "Customer order", register: "Sales order", module: "sales", path: "/management/sales-management/sales-orders", party: "Customer" },
  purchase_order: { label: "Purchase order", register: "Purchase order", module: "procurement", path: "/management/procurement-management/purchase-order", party: "Supplier" },
};

export const targetFor = (t: AgentDocType): AgentTarget | null => (t === "other" ? null : AGENT_TARGETS[t]);

/** Largest file the agent reads (the AI limit is higher; this keeps saved attachments a sensible size). */
export const AGENT_MAX_BYTES = 4 * 1024 * 1024;
export const AGENT_ACCEPT = "application/pdf,image/jpeg,image/png,image/webp";
