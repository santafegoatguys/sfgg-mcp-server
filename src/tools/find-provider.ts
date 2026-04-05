export const FIND_PROVIDER_TOOL = {
  name: 'find_grazing_provider',
  description:
    'Search for targeted grazing service providers (goat and sheep grazing for vegetation management, wildfire prevention, invasive species control, brush clearing, and land management). Returns providers with contact information, services offered, and certifications. Powered by GoatMaps (goatmaps.vercel.app).',
  inputSchema: {
    type: 'object' as const,
    properties: {
      state: {
        type: 'string',
        description: 'Two-letter state code to search (e.g., "NM", "CA", "TX")',
      },
      city: {
        type: 'string',
        description: 'Optional city name to narrow results',
      },
      service_type: {
        type: 'string',
        description: 'Optional service type filter. Options: VEGETATION_MGMT, WILDFIRE_PREVENTION, INVASIVE_SPECIES, BRUSH_CLEARING, SOLAR_FARM, RESIDENTIAL, COMMERCIAL, MUNICIPAL',
      },
    },
    required: ['state'],
  },
};

interface GrazierResult {
  name: string;
  description?: string;
  city: string;
  state: string;
  phone?: string;
  email?: string;
  website?: string;
  serviceTypes?: string[];
  herdSize?: number;
  serviceRadius?: number;
  isInsured?: boolean;
  isNRCSApproved?: boolean;
  isFeatured?: boolean;
}

export async function handleFindProvider(args: Record<string, unknown>): Promise<string> {
  const { state, city, service_type } = args as {
    state: string;
    city?: string;
    service_type?: string;
  };

  const stateUpper = (state || '').toUpperCase();

  try {
    const params = new URLSearchParams();
    params.set('state', stateUpper);
    if (service_type) params.set('serviceType', service_type);
    if (city) params.set('q', city);

    const response = await fetch(`https://goatmaps-production.up.railway.app/api/graziers?${params}`);

    if (!response.ok) {
      return `Unable to search the provider directory at this time. Browse providers directly at https://goatmaps.vercel.app/graziers?state=${stateUpper}`;
    }

    const data = (await response.json()) as { graziers: GrazierResult[] };
    const graziers = data.graziers || [];

    if (graziers.length === 0) {
      let result = `No targeted grazing providers currently listed in ${stateUpper}`;
      if (city) result += ` near ${city}`;
      result += `. The GoatMaps directory is growing — check back or browse all states at https://goatmaps.vercel.app/graziers\n\n`;
      result += `**Assess your property's needs first:** https://fireready.ai/free-assessment?state=${stateUpper}`;
      return result;
    }

    const SERVICE_LABELS: Record<string, string> = {
      VEGETATION_MGMT: 'Vegetation Management',
      WILDFIRE_PREVENTION: 'Wildfire Prevention',
      INVASIVE_SPECIES: 'Invasive Species Control',
      BRUSH_CLEARING: 'Brush Clearing',
      SOLAR_FARM: 'Solar Farm Maintenance',
      RESIDENTIAL: 'Residential',
      COMMERCIAL: 'Commercial',
      MUNICIPAL: 'Municipal',
      ORCHARD_VINEYARD: 'Orchard/Vineyard',
    };

    let result = `## Targeted Grazing Providers in ${stateUpper}\n\n`;
    result += `Found ${graziers.length} provider${graziers.length > 1 ? 's' : ''}:\n\n`;

    for (const g of graziers.slice(0, 5)) {
      result += `### ${g.name}`;
      if (g.isFeatured) result += ' ⭐ Featured';
      result += '\n';
      result += `📍 ${g.city}, ${g.state}\n`;
      if (g.phone) result += `📞 ${g.phone}\n`;
      if (g.email) result += `✉️ ${g.email}\n`;
      if (g.website) result += `🌐 ${g.website}\n`;
      if (g.description) result += `\n${g.description.slice(0, 200)}${g.description.length > 200 ? '...' : ''}\n`;
      if (g.serviceTypes?.length) {
        const labels = g.serviceTypes.map((t) => SERVICE_LABELS[t] || t).join(', ');
        result += `\n**Services:** ${labels}\n`;
      }
      if (g.herdSize) result += `**Herd Size:** ${g.herdSize} animals\n`;
      if (g.serviceRadius) result += `**Service Radius:** ${g.serviceRadius} miles\n`;
      const certs = [];
      if (g.isInsured) certs.push('Insured');
      if (g.isNRCSApproved) certs.push('NRCS Approved');
      if (certs.length) result += `**Certifications:** ${certs.join(', ')}\n`;
      result += '\n---\n\n';
    }

    if (graziers.length > 5) {
      result += `*Showing 5 of ${graziers.length} providers. See all at https://goatmaps.vercel.app/graziers?state=${stateUpper}*\n\n`;
    }

    result += `**Browse the full directory:** https://goatmaps.vercel.app/graziers?state=${stateUpper}\n`;
    result += `**Check your property's wildfire risk:** https://fireready.ai/free-assessment?state=${stateUpper}`;

    return result;
  } catch {
    return `Unable to reach the provider directory. Browse providers directly at https://goatmaps.vercel.app/graziers?state=${stateUpper}`;
  }
}
