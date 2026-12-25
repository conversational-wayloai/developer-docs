import { readFileSync } from 'node:fs';

import { keyCallable, type Operation, readSpec } from '~/modules/openapi';

const LISTS = './scripts/api/mcp-tools.json';

export interface McpTool {
  /** The least role a person needs; "Not available" for a tool only a key gets. */
  access: string;
  /** Loses something that can't be recovered; the server sets `destructiveHint` on it. */
  destructive: boolean;
  name: string;
  resource: string;
  /** The scopes an API key needs; null for a tool only a person who signed in gets. */
  scopes: string[] | null;
  summary: string;
}

/**
 * The MCP server's tools, by the rule in `mcp-tools.service.ts`: every operation a key may call,
 * minus file transfer, key management and the ones that take an outside address, plus the tools only
 * a person has.
 */
export function mcpTools(): McpTool[] {
  const { destructive, fileTransfer, keyManagement, keyOnly, outsideAddress, personTools } =
    JSON.parse(readFileSync(LISTS, 'utf8')) as {
      destructive: string[];
      fileTransfer: string[];
      keyManagement: string[];
      keyOnly: string[];
      outsideAddress: string[];
      personTools: string[];
    };

  // `pnpm sync:api` writes all six lists; a missing one means a stale or hand-edited file.
  for (const [key, list] of Object.entries({
    destructive,
    fileTransfer,
    keyManagement,
    keyOnly,
    outsideAddress,
    personTools,
  })) {
    if (!Array.isArray(list))
      throw new TypeError(`${LISTS} has no "${key}" list. Run pnpm sync:api.`);
  }

  const tools: McpTool[] = [];

  for (const item of Object.values(readSpec().paths)) {
    for (const operation of Object.values(item) as Operation[]) {
      const name = operation.operationId;

      if (
        !name ||
        fileTransfer.includes(name) ||
        keyManagement.includes(name) ||
        outsideAddress.includes(name)
      )
        continue;
      if (!keyCallable(operation) && !personTools.includes(name)) continue;

      tools.push({
        access: keyOnly.includes(name)
          ? 'Not available'
          : (operation.description?.match(/\*\*Access:\*\*\s*([^·\n]+)/)?.[1]?.trim() ?? ''),
        destructive: destructive.includes(name),
        name,
        resource: operation.tags?.[0] ?? '',
        scopes: keyCallable(operation) ? operation['x-api-scopes']! : null,
        summary: operation.summary ?? '',
      });
    }
  }

  return tools.sort((a, b) => a.resource.localeCompare(b.resource) || a.name.localeCompare(b.name));
}
