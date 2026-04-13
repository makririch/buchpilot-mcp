import { z } from "zod";
declare const ConfigSchema: z.ZodObject<{
    backends: z.ZodRecord<z.ZodString, z.ZodObject<{
        api_key: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        api_key: string;
    }, {
        api_key: string;
    }>>;
    default_backend: z.ZodString;
}, "strip", z.ZodTypeAny, {
    backends: Record<string, {
        api_key: string;
    }>;
    default_backend: string;
}, {
    backends: Record<string, {
        api_key: string;
    }>;
    default_backend: string;
}>;
export type BuchPilotConfig = z.infer<typeof ConfigSchema>;
export declare function loadConfig(): BuchPilotConfig;
export {};
