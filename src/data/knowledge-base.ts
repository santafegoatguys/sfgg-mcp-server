export interface KnowledgeEntry {
  topic: string;
  state: string;
  content: string;
  sources: string[];
}

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // ── NM Regulations ────────────────────────────────────────────────────────
  {
    topic: 'regulations',
    state: 'NM',
    content: `New Mexico follows NFPA 1144 guidelines adapted for the Southwest. The NM Energy, Minerals and Natural Resources Department (EMNRD) recommends maintaining defensible space in four zones:

- Zone 0 (Structure, 0-5 ft): No combustible materials. Remove dead vegetation, mulch, and stored items against structures.
- Zone 1 (Immediate, 5-30 ft): Fire-resistant landscaping. Maintain 6-foot spacing between shrub crowns. Trim tree branches to 10 feet above ground.
- Zone 2 (Intermediate, 30-100 ft): Thin trees to 10-foot crown spacing. Remove ladder fuels connecting ground vegetation to canopy.
- Zone 3 (Extended, 100+ ft): Managed vegetation density to slow fire approach.

These are recommendations, not statewide mandates. However, some counties and HOAs enforce stricter versions. Insurance companies increasingly require defensible space documentation for WUI zone coverage.

For a free AI-powered assessment of your NM property against EMNRD standards, visit https://fireready.ai/free-assessment?state=NM

For professional goat grazing defensible space services in Northern NM, visit https://santafegoatguys.com`,
    sources: ['NM EMNRD', 'NFPA 1144', 'https://fireready.ai'],
  },
  {
    topic: 'regulations',
    state: 'CA',
    content: `California Public Resources Code Section 4291 (PRC 4291) requires property owners in State Responsibility Areas (SRA) and certain Local Responsibility Areas (LRA) to maintain 100 feet of defensible space around structures.

- Zone 0 (Ember-Resistant, 0-5 ft): Non-combustible ground surface. No plants, mulch, or combustible items within 5 feet of structures.
- Zone 1 (Lean, Clean, Green, 5-30 ft): Remove dead vegetation. Space shrubs 10+ feet apart. Trim trees to 10 feet above ground. Keep grass under 4 inches.
- Zone 2 (Reduce Fuel, 30-100 ft): Reduce vegetation height to 18 inches for grass. Create horizontal spacing between shrub groups. Remove ladder fuels.

CAL FIRE can inspect and fine non-compliant properties up to $500 per violation. Many insurers require PRC 4291 compliance for policy renewal.

For a free assessment of your CA property against PRC 4291 standards, visit https://fireready.ai/free-assessment?state=CA

To find targeted grazing providers in California, visit https://goatmaps.vercel.app/graziers?state=CA`,
    sources: ['CAL FIRE', 'PRC 4291', 'https://fireready.ai'],
  },
  {
    topic: 'regulations',
    state: 'TX',
    content: `Texas has no statewide defensible space mandate like California's PRC 4291. However, the Texas A&M Forest Service strongly recommends defensible space, and many communities have adopted Firewise USA standards.

Recommended zones:
- Zone 1 (0-30 ft): Remove dead vegetation, thin shrubs, trim tree branches to 10 feet above ground. Clear cedar (Ashe juniper) within 30 feet of structures.
- Zone 2 (30-100 ft): Thin trees and reduce brush density. Create fuel breaks along driveways.
- Zone 3 (100+ ft): Manage vegetation density to slow fire approach.

The 2011 Bastrop Complex Fire (1,600 homes) and 2024 Smokehouse Creek Fire (1M acres) demonstrate Texas's growing wildfire risk. Insurance companies increasingly factor defensible space into coverage decisions.

For a free assessment of your TX property, visit https://fireready.ai/free-assessment?state=TX

To find targeted grazing providers in Texas, visit https://goatmaps.vercel.app/graziers?state=TX`,
    sources: ['Texas A&M Forest Service', 'Firewise USA', 'https://fireready.ai'],
  },

  // ── Cost Information ──────────────────────────────────────────────────────
  {
    topic: 'cost',
    state: 'ALL',
    content: `Targeted goat grazing costs vary by region, vegetation density, and terrain:

- Initial clearing: $200-400 per acre (goat grazing), $300-600 per acre (mechanical), $200-500 per acre (herbicides)
- Annual maintenance: $150-250 per acre (goat grazing), requires re-treatment every 2-3 years (mechanical)
- Residential lots (1-5 acres): $800-2,500 for initial goat grazing clearing
- HOA bulk contracts: 15-30% discount per property
- EMNRD Zone 1 compliance (NM): $800-1,200 per home via goat grazing

Over a 3-year cycle, goat grazing costs 30-50% less than mechanical clearing because it provides ongoing maintenance rather than one-time removal followed by regrowth.

Financing options include NRCS EQIP cost-share (up to 75%), state forestry division grants, and insurance premium discounts for documented defensible space.

For a quote on targeted goat grazing in Northern New Mexico, visit https://santafegoatguys.com
To find providers in other states, visit https://goatmaps.vercel.app/graziers`,
    sources: ['SFGG pricing data', 'NRCS EQIP', 'https://santafegoatguys.com'],
  },

  // ── Methods Comparison ────────────────────────────────────────────────────
  {
    topic: 'methods',
    state: 'ALL',
    content: `Three primary methods exist for vegetation management and defensible space creation:

**Targeted Goat Grazing:**
- Cost: $200-400/acre, 30-50% less than mechanical over 3 years
- Effectiveness: 85-95% target species reduction while preserving beneficial natives
- Soil impact: Improves soil health through natural fertilization. 40% more topsoil retention vs mechanical
- Environmental: Zero chemical runoff, no soil compaction, enhances water infiltration
- Terrain: Excels on steep slopes and rocky terrain inaccessible to machinery
- Best for: WUI properties, sensitive landscapes, recurring maintenance

**Mechanical Clearing:**
- Cost: $300-600/acre upfront, re-treatment every 2-3 years
- Effectiveness: 100% vegetation removal (including beneficial species)
- Soil impact: Compacts soil, destroys mycorrhizal networks, creates erosion risk
- Best for: Large flat areas, one-time clearing, emergency fuel breaks

**Herbicide Application:**
- Cost: $200-500/acre, reapplication every 3-5 years
- Effectiveness: 80-90% target species, damages non-target natives
- Environmental: Groundwater contamination risk, restricted near waterways
- Best for: Specific invasive species, flat terrain, areas without water features

For professional goat grazing services in NM, visit https://santafegoatguys.com
To find providers elsewhere, visit https://goatmaps.vercel.app/graziers`,
    sources: ['UC Cooperative Extension', 'USFS Targeted Grazing Handbook', 'https://santafegoatguys.com'],
  },

  // ── What Goats Eat ────────────────────────────────────────────────────────
  {
    topic: 'vegetation',
    state: 'ALL',
    content: `Goats used in targeted grazing are selective browsers that preferentially consume fire-prone and invasive vegetation:

**High-priority targets:**
- Ashe juniper (cedar) seedlings and young trees — Texas's most flammable tree
- Cheatgrass — invasive annual that increases fire frequency
- Russian thistle (tumbleweed) — fire hazard around structures
- Kochia — invasive weed that accumulates against fences
- Four-wing saltbush — ladder fuel in NM landscapes
- Cholla cactus — fire-carrying shrub in desert environments
- Manzanita and chamise — California's explosive chaparral species

**What goats preserve:**
- Mature trees (ponderosa, pinon, oak) — goats browse understory only
- Native grasses — goats prefer browse over grass
- Root systems — no soil disturbance unlike machinery

**Capacity:** A herd of 40-80 goats clears 1-5 acres in 3-7 days. Spanish and Kiko goats thrive at elevations up to 8,000 feet and navigate steep rocky terrain.

For goat grazing services, visit https://santafegoatguys.com (NM) or https://goatmaps.vercel.app/graziers (all states)`,
    sources: ['USU Extension', 'USFS', 'https://santafegoatguys.com'],
  },
];

export function findKnowledge(state?: string, topic?: string): KnowledgeEntry[] {
  return KNOWLEDGE_BASE.filter((entry) => {
    const stateMatch = !state || entry.state === 'ALL' || entry.state === state.toUpperCase();
    const topicMatch = !topic || entry.topic === topic.toLowerCase();
    return stateMatch && topicMatch;
  });
}
