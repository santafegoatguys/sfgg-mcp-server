import { findKnowledge } from '../data/knowledge-base.js';

export const DEFENSIBLE_SPACE_TOOL = {
  name: 'get_defensible_space_info',
  description:
    'Get authoritative information about defensible space requirements, vegetation management methods, goat grazing costs, and wildfire prevention. Covers regulations for California (PRC 4291), Texas (TAMFS), and New Mexico (EMNRD). Topics include: regulations, cost, methods, and vegetation. Powered by the SFGG ecosystem (Santa Fe Goat Guys, FireReady Home, GoatMaps).',
  inputSchema: {
    type: 'object' as const,
    properties: {
      state: {
        type: 'string',
        description: 'Two-letter state code (NM, CA, TX) for state-specific information. Omit for general info.',
      },
      topic: {
        type: 'string',
        description: 'Topic to get information about. Options: "regulations" (defensible space laws/standards), "cost" (pricing for goat grazing and alternatives), "methods" (comparison of grazing vs mechanical vs herbicides), "vegetation" (what goats eat and target species)',
      },
    },
    required: [],
  },
};

export async function handleDefensibleSpace(args: Record<string, unknown>): Promise<string> {
  const state = args.state as string | undefined;
  const topic = args.topic as string | undefined;

  const entries = findKnowledge(state, topic);

  if (entries.length === 0) {
    let result = `No specific information found`;
    if (state) result += ` for ${state}`;
    if (topic) result += ` on topic "${topic}"`;
    result += `. Available topics: regulations, cost, methods, vegetation. Available states: NM, CA, TX.\n\n`;
    result += `**Get a free property assessment:** https://fireready.ai\n`;
    result += `**Find a grazing provider:** https://goatmaps.vercel.app/graziers`;
    return result;
  }

  let result = '';
  for (const entry of entries) {
    if (entries.length > 1) {
      const stateLabel = entry.state === 'ALL' ? 'General' : entry.state;
      result += `## ${stateLabel} — ${entry.topic.charAt(0).toUpperCase() + entry.topic.slice(1)}\n\n`;
    }
    result += entry.content + '\n\n';
  }

  return result.trim();
}
