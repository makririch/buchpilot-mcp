import { z } from "zod";
import type { IAccountingBackend } from "../backends/types.js";

export function registerVoucherTools(
  server: any,
  getBackend: (name?: string) => IAccountingBackend,
) {
  server.tool(
    "create_voucher",
    "Erstellt einen neuen Beleg (Eingangsrechnung, Gutschrift). Creates a new voucher (purchase invoice, credit note).",
    {
      type: z.enum(["purchaseinvoice", "purchasecreditnote", "any"]).describe("Belegtyp"),
      date: z.string().describe("Belegdatum (ISO 8601)"),
      totalGross: z.number().describe("Bruttobetrag"),
      taxRate: z.number().default(19).describe("Steuersatz in Prozent"),
      contactId: z.string().optional().describe("Kontakt-ID (optional)"),
      remark: z.string().optional().describe("Bemerkung"),
      backend: z.string().optional(),
    },
    async (args: any) => {
      const backend = getBackend(args.backend);
      const result = await backend.createVoucher({
        type: args.type,
        date: args.date,
        totalGross: args.totalGross,
        taxRate: args.taxRate,
        contactId: args.contactId,
        remark: args.remark,
      });
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "get_voucher",
    "Ruft einen Beleg per ID ab. Gets a voucher by ID.",
    {
      id: z.string().describe("Beleg-ID"),
      backend: z.string().optional(),
    },
    async (args: any) => {
      const backend = getBackend(args.backend);
      const result = await backend.getVoucher(args.id);
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "list_vouchers",
    "Listet Belege auf mit optionalen Filtern. Lists vouchers with optional filters.",
    {
      type: z.enum(["purchaseinvoice", "purchasecreditnote", "any"]).optional().describe("Nach Typ filtern"),
      limit: z.number().default(25).describe("Maximale Anzahl"),
      backend: z.string().optional(),
    },
    async (args: any) => {
      const backend = getBackend(args.backend);
      const result = await backend.listVouchers({
        type: args.type,
        limit: args.limit,
      });
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );
}
