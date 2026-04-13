#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadConfig } from "./config.js";
import { ErrorCode, createError } from "./errors.js";
import { LexofficeBackend } from "./backends/lexoffice.js";
import type { IAccountingBackend } from "./backends/types.js";
import { registerContactTools } from "./tools/contacts.js";
import { registerInvoiceTools } from "./tools/invoices.js";
import { registerVoucherTools } from "./tools/vouchers.js";
import { registerQuotationTools } from "./tools/quotations.js";
import { registerSyncTools } from "./tools/sync.js";

// === Backend Registry ===

const backends = new Map<string, IAccountingBackend>();

function getBackend(name?: string): IAccountingBackend {
  const config = loadConfig();
  const backendName = name || config.default_backend;

  // Lazy-initialize backends
  if (!backends.has(backendName)) {
    const backendConfig = config.backends[backendName];
    if (!backendConfig) {
      throw createError(
        ErrorCode.BACKEND_NOT_CONFIGURED,
        `Backend "${backendName}" is not configured. Available: ${Object.keys(config.backends).join(", ")}`,
      );
    }

    switch (backendName) {
      case "lexoffice":
        backends.set(backendName, new LexofficeBackend(backendConfig.api_key));
        break;
      default:
        throw createError(
          ErrorCode.BACKEND_NOT_CONFIGURED,
          `Unknown backend type: "${backendName}". Supported: lexoffice`,
        );
    }
  }

  return backends.get(backendName)!;
}

// === MCP Server ===

const server = new McpServer({
  name: "buchpilot",
  version: "0.1.1",
});

// Register all tools
registerContactTools(server, getBackend);
registerInvoiceTools(server, getBackend);
registerVoucherTools(server, getBackend);
registerQuotationTools(server, getBackend);
registerSyncTools(server, getBackend);

// === Start ===

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("BuchPilot MCP Server running (stdio)");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
