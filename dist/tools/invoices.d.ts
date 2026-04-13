import { z } from "zod";
import type { IAccountingBackend } from "../backends/types.js";
export declare const invoiceSchemas: {
    create_invoice: z.ZodObject<{
        contactId: z.ZodString;
        date: z.ZodString;
        lineItems: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            quantity: z.ZodDefault<z.ZodNumber>;
            unitPrice: z.ZodNumber;
            taxRate: z.ZodDefault<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            quantity: number;
            unitPrice: number;
            taxRate: number;
        }, {
            name: string;
            unitPrice: number;
            quantity?: number | undefined;
            taxRate?: number | undefined;
        }>, "many">;
        title: z.ZodOptional<z.ZodString>;
        introduction: z.ZodOptional<z.ZodString>;
        remark: z.ZodOptional<z.ZodString>;
        currency: z.ZodDefault<z.ZodString>;
        finalize: z.ZodDefault<z.ZodBoolean>;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        date: string;
        lineItems: {
            name: string;
            quantity: number;
            unitPrice: number;
            taxRate: number;
        }[];
        finalize: boolean;
        contactId: string;
        currency: string;
        title?: string | undefined;
        introduction?: string | undefined;
        remark?: string | undefined;
        backend?: string | undefined;
    }, {
        date: string;
        lineItems: {
            name: string;
            unitPrice: number;
            quantity?: number | undefined;
            taxRate?: number | undefined;
        }[];
        contactId: string;
        title?: string | undefined;
        introduction?: string | undefined;
        remark?: string | undefined;
        finalize?: boolean | undefined;
        currency?: string | undefined;
        backend?: string | undefined;
    }>;
    get_invoice: z.ZodObject<{
        id: z.ZodString;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        backend?: string | undefined;
    }, {
        id: string;
        backend?: string | undefined;
    }>;
    list_invoices: z.ZodObject<{
        status: z.ZodOptional<z.ZodEnum<["draft", "open", "paid", "overdue"]>>;
        contactId: z.ZodOptional<z.ZodString>;
        limit: z.ZodDefault<z.ZodNumber>;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        limit: number;
        status?: "draft" | "open" | "paid" | "overdue" | undefined;
        contactId?: string | undefined;
        backend?: string | undefined;
    }, {
        status?: "draft" | "open" | "paid" | "overdue" | undefined;
        contactId?: string | undefined;
        backend?: string | undefined;
        limit?: number | undefined;
    }>;
    get_invoice_pdf: z.ZodObject<{
        id: z.ZodString;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        backend?: string | undefined;
    }, {
        id: string;
        backend?: string | undefined;
    }>;
    update_invoice: z.ZodObject<{
        id: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        introduction: z.ZodOptional<z.ZodString>;
        remark: z.ZodOptional<z.ZodString>;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        title?: string | undefined;
        introduction?: string | undefined;
        remark?: string | undefined;
        backend?: string | undefined;
    }, {
        id: string;
        title?: string | undefined;
        introduction?: string | undefined;
        remark?: string | undefined;
        backend?: string | undefined;
    }>;
};
export declare function registerInvoiceTools(server: any, getBackend: (name?: string) => IAccountingBackend): void;
