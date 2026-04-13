import { z } from "zod";
import type { IAccountingBackend } from "../backends/types.js";

const lineItemSchema = z.object({
  name: z.string().describe("Positionsname"),
  quantity: z.number().default(1).describe("Menge"),
  unitPrice: z.number().describe("Einzelpreis netto"),
  taxRate: z.number().default(19).describe("Steuersatz in Prozent"),
});

export function registerQuotationTools(
  server: any,
  getBackend: (name?: string) => IAccountingBackend,
) {
  server.tool(
    "create_quotation",
    "Erstellt ein neues Angebot mit Positionen. Creates a new quotation with line items.",
    {
      contactId: z.string().describe("Kontakt-ID"),
      date: z.string().describe("Angebotsdatum (ISO 8601)"),
      lineItems: z.array(lineItemSchema).min(1).describe("Angebotspositionen"),
      expirationDate: z.string().optional().describe("Gueltig bis (ISO 8601)"),
      title: z.string().optional().describe("Angebotstitel"),
      introduction: z.string().optional().describe("Einleitungstext"),
      remark: z.string().optional().describe("Schlusstext"),
      finalize: z.boolean().default(false).describe("Angebot direkt finalisieren"),
      backend: z.string().optional(),
    },
    async (args: any) => {
      const backend = getBackend(args.backend);
      const result = await backend.createQuotation({
        contactId: args.contactId,
        date: args.date,
        lineItems: args.lineItems,
        expirationDate: args.expirationDate,
        title: args.title,
        introduction: args.introduction,
        remark: args.remark,
        finalize: args.finalize,
      });
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "get_quotation",
    "Ruft ein Angebot per ID ab. Gets a quotation by ID.",
    {
      id: z.string().describe("Angebots-ID"),
      backend: z.string().optional(),
    },
    async (args: any) => {
      const backend = getBackend(args.backend);
      const result = await backend.getQuotation(args.id);
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );
}
