import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { z } from "zod";
import { ErrorCode, createError } from "./errors.js";

const BackendConfigSchema = z.object({
  api_key: z.string().min(1, "API key must not be empty"),
});

const ConfigSchema = z.object({
  backends: z.record(z.string(), BackendConfigSchema),
  default_backend: z.string(),
});

export type BuchPilotConfig = z.infer<typeof ConfigSchema>;

export function loadConfig(): BuchPilotConfig {
  const configPaths = [
    process.env.BUCHPILOT_CONFIG,
    join(homedir(), ".buchpilot.json"),
    join(process.cwd(), ".buchpilot.json"),
  ].filter(Boolean) as string[];

  for (const configPath of configPaths) {
    if (existsSync(configPath)) {
      try {
        const raw = readFileSync(configPath, "utf-8");
        const parsed = JSON.parse(raw);
        const validated = ConfigSchema.parse(parsed);

        if (!validated.backends[validated.default_backend]) {
          throw createError(
            ErrorCode.BACKEND_NOT_CONFIGURED,
            `Default backend "${validated.default_backend}" is not configured in backends`,
          );
        }

        return validated;
      } catch (err) {
        if (err && typeof err === "object" && "code" in err) {
          throw err;
        }
        throw createError(
          ErrorCode.CONFIG_MISSING,
          `Invalid config at ${configPath}: ${err instanceof Error ? err.message : String(err)}`,
        );
      }
    }
  }

  throw createError(
    ErrorCode.CONFIG_MISSING,
    "No .buchpilot.json found. Create one at ~/.buchpilot.json or ./.buchpilot.json with your API keys.",
    {
      example: {
        backends: { lexoffice: { api_key: "YOUR_KEY" } },
        default_backend: "lexoffice",
      },
    },
  );
}
