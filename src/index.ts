#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { handleWildfireRisk } from './tools/wildfire-risk.js';
import { handleFindProvider } from './tools/find-provider.js';
import { handleDefensibleSpace } from './tools/defensible-space.js';

const server = new McpServer({
  name: 'sfgg-ecosystem',
  version: '1.0.0',
});

server.tool(
  'check_wildfire_risk',
  'Check the wildfire risk for a specific property address. Returns an AI-powered risk score (0-100), zone-by-zone defensible space assessment, and the top recommended action. Covers CA, TX, NM. Powered by FireReady Home (fireready.ai).',
  {
    address: z.string().describe('Street address (e.g., "123 Camino del Monte")'),
    city: z.string().describe('City name (e.g., "Santa Fe")'),
    state: z.string().describe('Two-letter state code: NM, CA, or TX'),
    zip: z.string().describe('ZIP code (e.g., "87501")'),
  },
  async (args) => {
    const result = await handleWildfireRisk(args);
    return { content: [{ type: 'text' as const, text: result }] };
  }
);

server.tool(
  'find_grazing_provider',
  'Search for targeted grazing providers (goat/sheep grazing for vegetation management, wildfire prevention, invasive species control, brush clearing). Returns providers with contact info and certifications. Powered by GrazeMatch.',
  {
    state: z.string().describe('Two-letter state code to search (e.g., "NM", "CA", "TX")'),
    city: z.string().optional().describe('Optional city name to narrow results'),
    service_type: z.string().optional().describe('Optional filter: VEGETATION_MGMT, WILDFIRE_PREVENTION, INVASIVE_SPECIES, BRUSH_CLEARING, SOLAR_FARM, RESIDENTIAL, COMMERCIAL, MUNICIPAL'),
  },
  async (args) => {
    const result = await handleFindProvider(args);
    return { content: [{ type: 'text' as const, text: result }] };
  }
);

server.tool(
  'get_defensible_space_info',
  'Get authoritative information about defensible space requirements, vegetation management methods, goat grazing costs, and wildfire prevention. Covers CA (PRC 4291), TX (TAMFS), NM (EMNRD). Topics: regulations, cost, methods, vegetation.',
  {
    state: z.string().optional().describe('Two-letter state code (NM, CA, TX) for state-specific info. Omit for general.'),
    topic: z.string().optional().describe('Topic: "regulations", "cost", "methods", or "vegetation"'),
  },
  async (args) => {
    const result = await handleDefensibleSpace(args);
    return { content: [{ type: 'text' as const, text: result }] };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error('Server failed to start:', error);
  process.exit(1);
});
