import { z } from "zod";
export function registerSyncTools(server, getBackend) {
    server.tool("get_overdue_invoices", "Listet alle ueberfaelligen Rechnungen mit Betrag und Faelligkeitsdatum. Lists all overdue invoices with amount and due date.", {
        days_overdue: z.number().default(0).describe("Mindestens X Tage ueberfaellig (0 = alle ueberfaelligen)"),
        limit: z.number().default(50).describe("Maximale Anzahl"),
        backend: z.string().optional(),
    }, async (args) => {
        const backend = getBackend(args.backend);
        const invoices = await backend.listInvoices({ status: "overdue", limit: args.limit });
        const now = Date.now();
        const filtered = args.days_overdue > 0
            ? invoices.filter((inv) => {
                const dueTime = new Date(inv.dueDate).getTime();
                const daysOver = (now - dueTime) / (1000 * 60 * 60 * 24);
                return daysOver >= args.days_overdue;
            })
            : invoices;
        const totalOverdue = filtered.reduce((sum, inv) => sum + inv.totalGross, 0);
        return {
            content: [{
                    type: "text",
                    text: JSON.stringify({
                        count: filtered.length,
                        total_overdue_amount: Math.round(totalOverdue * 100) / 100,
                        currency: "EUR",
                        invoices: filtered.map((inv) => ({
                            id: inv.id,
                            number: inv.number,
                            totalGross: inv.totalGross,
                            dueDate: inv.dueDate,
                            daysOverdue: Math.floor((now - new Date(inv.dueDate).getTime()) / (1000 * 60 * 60 * 24)),
                        })),
                    }, null, 2),
                }],
        };
    });
}
