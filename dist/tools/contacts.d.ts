import { z } from "zod";
import type { IAccountingBackend } from "../backends/types.js";
export declare const contactSchemas: {
    create_contact: z.ZodObject<{
        type: z.ZodEnum<["person", "company"]>;
        name: z.ZodString;
        firstName: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodString>;
        role: z.ZodDefault<z.ZodEnum<["customer", "vendor", "both"]>>;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        type: "person" | "company";
        name: string;
        role: "customer" | "vendor" | "both";
        firstName?: string | undefined;
        email?: string | undefined;
        backend?: string | undefined;
    }, {
        type: "person" | "company";
        name: string;
        firstName?: string | undefined;
        email?: string | undefined;
        role?: "customer" | "vendor" | "both" | undefined;
        backend?: string | undefined;
    }>;
    get_contact: z.ZodObject<{
        id: z.ZodString;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        backend?: string | undefined;
    }, {
        id: string;
        backend?: string | undefined;
    }>;
    list_contacts: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodString>;
        role: z.ZodOptional<z.ZodEnum<["customer", "vendor"]>>;
        limit: z.ZodDefault<z.ZodNumber>;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        limit: number;
        email?: string | undefined;
        name?: string | undefined;
        role?: "customer" | "vendor" | undefined;
        backend?: string | undefined;
    }, {
        email?: string | undefined;
        name?: string | undefined;
        role?: "customer" | "vendor" | undefined;
        backend?: string | undefined;
        limit?: number | undefined;
    }>;
    update_contact: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodOptional<z.ZodString>;
        firstName: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodString>;
        backend: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        firstName?: string | undefined;
        email?: string | undefined;
        name?: string | undefined;
        backend?: string | undefined;
    }, {
        id: string;
        firstName?: string | undefined;
        email?: string | undefined;
        name?: string | undefined;
        backend?: string | undefined;
    }>;
};
export declare function registerContactTools(server: any, getBackend: (name?: string) => IAccountingBackend): void;
