import { z } from "zod";
import type { IAccountingBackend } from "../backends/types.js";

export const contactSchemas = {
  create_contact: z.object({
    type: z.enum(["person", "company"]).describe("Kontakttyp: Person oder Firma"),
    name: z.string().describe("Nachname (Person) oder Firmenname (Firma)"),
    firstName: z.string().optional().describe("Vorname (nur bei Person)"),
    email: z.string().optional().describe("E-Mail-Adresse"),
    role: z.enum(["customer", "vendor", "both"]).default("customer").describe("Rolle: Kunde, Lieferant, oder beides"),
    backend: z.string().optional().describe("Backend (z.B. 'lexoffice'). Leer = default"),
  }),
  get_contact: z.object({
    id: z.string().describe("Kontakt-ID"),
    backend: z.string().optional(),
  }),
  list_contacts: z.object({
    name: z.string().optional().describe("Nach Name filtern"),
    email: z.string().optional().describe("Nach E-Mail filtern"),
    role: z.enum(["customer", "vendor"]).optional().describe("Nach Rolle filtern"),
    limit: z.number().default(25).describe("Maximale Anzahl"),
    backend: z.string().optional(),
  }),
  update_contact: z.object({
    id: z.string().describe("Kontakt-ID"),
    name: z.string().optional().describe("Neuer Name"),
    firstName: z.string().optional().describe("Neuer Vorname"),
    email: z.string().optional().describe("Neue E-Mail"),
    backend: z.string().optional(),
  }),
};

export function registerContactTools(
  server: any,
  getBackend: (name?: string) => IAccountingBackend,
) {
  server.tool(
    "create_contact",
    "Erstellt einen neuen Kontakt (Person oder Firma) im Buchhaltungssystem. Creates a new contact (person or company).",
    contactSchemas.create_contact.shape,
    async (args: z.infer<typeof contactSchemas.create_contact>) => {
      const backend = getBackend(args.backend);
      const result = await backend.createContact({
        type: args.type,
        name: args.name,
        firstName: args.firstName,
        email: args.email,
        role: args.role,
      });
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "get_contact",
    "Ruft einen Kontakt per ID ab. Gets a contact by ID.",
    contactSchemas.get_contact.shape,
    async (args: z.infer<typeof contactSchemas.get_contact>) => {
      const backend = getBackend(args.backend);
      const result = await backend.getContact(args.id);
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "list_contacts",
    "Listet Kontakte auf mit optionalen Filtern. Lists contacts with optional filters.",
    contactSchemas.list_contacts.shape,
    async (args: z.infer<typeof contactSchemas.list_contacts>) => {
      const backend = getBackend(args.backend);
      const result = await backend.listContacts({
        name: args.name,
        email: args.email,
        role: args.role,
        limit: args.limit,
      });
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );

  server.tool(
    "update_contact",
    "Aktualisiert einen bestehenden Kontakt. Updates an existing contact.",
    contactSchemas.update_contact.shape,
    async (args: z.infer<typeof contactSchemas.update_contact>) => {
      const backend = getBackend(args.backend);
      const { id, backend: _, ...updateFields } = args;
      const result = await backend.updateContact(id, updateFields);
      return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
    },
  );
}
