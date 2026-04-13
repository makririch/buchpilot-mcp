import { z } from "zod";
import type { IAccountingBackend } from "../backends/types.js";

const lineItemSchema = z.object({
  name: z.string().describe("Positionsname"),
  quantity: z.number().default(1).describe("Menge"),
  unitPrice: z.number().describe("Einzelpreis netto"),
  taxRate: z.number().default(19).describe("Steuersatz in Prozent"),
});

export const invoiceSchemas = {
  create_invoice: z.object({
    contactId: z.string().describe("Kontakt-ID des Rechnungsempfaengers"),
    date: z.string().describe("Rechnungsdatum (ISO 8601, z.B. 2026-03-18)"),
    lineItems: z.array(lineItemSchema).min(1).describe("Rechnungspositionen"),
    title: z.string().optional().describe("Rechnungstitel"),
    introduction: z.string().optional().describe("Einleitungstext"),
    remark: z.string().optional().describe("Schlusstext"),
    currency: z.string().default("EUR").describe("Waehrung"),
    finalize: z.boolean().default(false).describe("Rechnung direkt finalisieren (nicht mehr editierbar)"),
    backend: z.string().optional(),
  }),
  get_invoice: z.object({
    id: z.string().describe("Rechnungs-ID"),
    backend: z.string().optional(),
  }),
  list_invoices: z.object({
    status: z.enum(["draft", "open", "paid", "overdue"]).optional().describe("Nach Status filtern"),
    contactId: z.string().optional().describe("Nach Kontakt filtern"),
    limit: z.number().default(25).describe("Maximale Anzahl"),
    backend: z.string().optional(),
  }),
  get_invoice_pdf: z.object({
    id: z.string().describe("Rechnungs-ID"),
    backend: z.string().optional(),
  }),
  update_invoice: z.object({
    id: z.string().describe("Rechnungs-ID"),
    title: z.string().optional(),
    introduction: z.string().optional(),
    remark: z.string().optional(),
    backend: z.string().optional(),
  }),
};

export function registerInvoiceTools(
  server: any,
  getBackend: (name?: string) => IAccountingBackend,
) {
  server.tool(
    "create_invoice",
    "Erstellt eine neue Rechnung mit Positionen. Creates a new invoice with line items.",
    invoiceSchemas.create_invoice.shape,
    async (args: z.infer<typeof invoiceSchemas.create_invoice>) => {
      const backend = getBackend(args.backend);
      const result = await backend.createInvoice({
        contactId: args.contactId,
        date: args.date,
        lineItems: args.lineItems,
        title: args.title,
        introduction: args.introduction,
        remark: args.remark,
        currency: args.currency,
        finalize: args.finalize,
      });
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "get_invoice",
    "Ruft eine Rechnung per ID ab. Gets an invoice by ID.",
    invoiceSchemas.get_invoice.shape,
    async (args: z.infer<typeof invoiceSchemas.get_invoice>) => {
      const backend = getBackend(args.backend);
      const result = await backend.getInvoice(args.id);
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "list_invoices",
    "Listet Rechnungen auf. Kann nach Status filtern (draft, open, paid, overdue). Lists invoices with optional status filter.",
    invoiceSchemas.list_invoices.shape,
    async (args: z.infer<typeof invoiceSchemas.list_invoices>) => {
      const backend = getBackend(args.backend);
      const result = await backend.listInvoices({
        status: args.status,
        contactId: args.contactId,
        limit: args.limit,
      });
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "get_invoice_pdf",
    "Laedt eine Rechnung als PDF herunter (Base64-kodiert). Downloads an invoice as PDF (base64-encoded).",
    invoiceSchemas.get_invoice_pdf.shape,
    async (args: z.infer<typeof invoiceSchemas.get_invoice_pdf>) => {
      const backend = getBackend(args.backend);
      const { data, filename } = await backend.getInvoicePdf(args.id);
      return {
        content: [{
          type: "text" as const,
          text: JSON.stringify({
            filename,
            size_bytes: data.length,
            base64: data.toString("base64"),
            hint: "PDF ist base64-kodiert. Zum Speichern: Buffer.from(base64, 'base64') oder als data-URI verwenden.",
          }, null, 2),
        }],
      };
    },
  );

  server.tool(
    "update_invoice",
    "Aktualisiert eine bestehende Rechnung (nur Entwuerfe). Updates a draft invoice.",
    invoiceSchemas.update_invoice.shape,
    async (args: z.infer<typeof invoiceSchemas.update_invoice>) => {
      const backend = getBackend(args.backend);
      const { id, backend: _, ...updateFields } = args;
      const result = await backend.updateInvoice(id, updateFields);
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );
}
