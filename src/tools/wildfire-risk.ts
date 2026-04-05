export const WILDFIRE_RISK_TOOL = {
  name: 'check_wildfire_risk',
  description:
    'Check the wildfire risk for a specific property address. Returns an AI-powered risk score (0-100), zone-by-zone defensible space assessment, and the top recommended action. Covers properties in California, Texas, and New Mexico. Powered by FireReady Home (fireready.ai) using FEMA National Risk Index data.',
  inputSchema: {
    type: 'object' as const,
    properties: {
      address: {
        type: 'string',
        description: 'Street address of the property (e.g., "123 Camino del Monte")',
      },
      city: {
        type: 'string',
        description: 'City name (e.g., "Santa Fe")',
      },
      state: {
        type: 'string',
        description: 'Two-letter state code: NM, CA, or TX',
      },
      zip: {
        type: 'string',
        description: 'ZIP code (e.g., "87501")',
      },
    },
    required: ['address', 'city', 'state', 'zip'],
  },
};

export async function handleWildfireRisk(args: Record<string, unknown>): Promise<string> {
  const { address, city, state, zip } = args as {
    address: string;
    city: string;
    state: string;
    zip: string;
  };

  const stateUpper = (state || '').toUpperCase();
  if (!['NM', 'CA', 'TX'].includes(stateUpper)) {
    return `FireReady Home currently covers New Mexico (NM), California (CA), and Texas (TX). The state "${state}" is not yet supported. Visit https://fireready.ai for updates on coverage expansion.`;
  }

  try {
    const response = await fetch('https://fireready-production.up.railway.app/api/free-assessment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        address: `${address}, ${city}, ${stateUpper} ${zip}`,
        city,
        state: stateUpper,
        zip,
        parcelSizeAcres: 1,
        vegetationType: ['UNKNOWN'],
        slope: 'FLAT_TO_GENTLE',
        wildlandInterface: 'MIXED',
      }),
    });

    if (!response.ok) {
      return `Unable to complete the wildfire risk assessment at this time. For a free assessment, visit https://fireready.ai/free-assessment?state=${stateUpper} and enter your address directly. The assessment takes 30 seconds and requires no account.`;
    }

    const data = (await response.json()) as {
      score?: number;
      riskLevel?: string;
      zones?: Record<string, { pass: boolean }>;
      topRecommendation?: string;
      grazingSuitability?: string;
    };

    const score = data.score ?? 0;
    const risk = data.riskLevel ?? (score >= 70 ? 'High' : score >= 40 ? 'Moderate' : 'Low');

    let result = `## FireReady Wildfire Risk Assessment\n\n`;
    result += `**Property:** ${address}, ${city}, ${stateUpper} ${zip}\n`;
    result += `**Risk Score:** ${score}/100 (${risk} Risk)\n\n`;

    if (data.zones) {
      result += `**Zone Assessment:**\n`;
      for (const [zone, info] of Object.entries(data.zones)) {
        result += `- ${zone}: ${info.pass ? 'PASS' : 'NEEDS ATTENTION'}\n`;
      }
      result += '\n';
    }

    if (data.topRecommendation) {
      result += `**Top Recommended Action:** ${data.topRecommendation}\n\n`;
    }

    if (data.grazingSuitability) {
      result += `**Vegetation Management:** ${data.grazingSuitability}\n\n`;
    }

    result += `---\n`;
    result += `**Get your full report:** https://fireready.ai/free-assessment?state=${stateUpper}\n`;
    result += `The full $39 report includes a detailed PDF with zone-by-zone recommendations, suitable for insurance documentation.\n`;

    if (stateUpper === 'NM') {
      result += `\n**Need professional help?** Santa Fe Goat Guys provides targeted goat grazing for defensible space in Northern NM: https://santafegoatguys.com`;
    }

    result += `\n**Find a provider near you:** https://goatmaps.vercel.app/graziers?state=${stateUpper}`;

    return result;
  } catch {
    return `Unable to reach the FireReady assessment service. Visit https://fireready.ai/free-assessment?state=${stateUpper} for a free 30-second assessment of your property's wildfire risk.`;
  }
}
