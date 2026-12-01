import { GoonmetricsConfig, StationId, StationPreset } from '../types';

export const STATION_PRESETS: StationPreset[] = [
  {
    id: 'jita-4-4',
    name: 'Jita IV - Moon 4 - Caldari Navy Assembly Plant',
    shortName: 'Jita 4-4',
    systemName: 'Jita',
    regionName: 'The Forge',
    kind: 'npc',
    fuzzworkStationId: 60003760,
    defaultJitaFactor: 1,
    defaultBuybackPct: 100,
  },
  {
    id: 'o4t-dracarys',
    name: 'O4T-Z5 - Dracarys. Prime',
    shortName: 'O4T-Z5 · Dracarys. Prime',
    systemName: 'O4T-Z5',
    regionName: 'Paragon Soul',
    kind: 'alliance-structure',
    defaultGoonmetricsStationId: '1055007547236',
    defaultJitaFactor: 0.9,
    defaultBuybackPct: 90,
  },
  {
    id: 'cj6mt-taj-mahgoon',
    name: "C-J6MT - 1st Taj Mahgoon (DJ's Retirement Fund)",
    shortName: 'C-J6MT · 1st Taj Mahgoon',
    systemName: 'C-J6MT',
    regionName: 'Insmother',
    kind: 'alliance-structure',
    defaultGoonmetricsStationId: '',
    defaultJitaFactor: 0.92,
    defaultBuybackPct: 92,
  },
];

export const STATION_BY_ID: Record<StationId, StationPreset> = {
  'jita-4-4': STATION_PRESETS[0],
  'o4t-dracarys': STATION_PRESETS[1],
  'cj6mt-taj-mahgoon': STATION_PRESETS[2],
};

const ENV_GOONMETRICS_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOONMETRICS_PROXY_URL
    ? String(import.meta.env.VITE_GOONMETRICS_PROXY_URL).trim()
    : 'https://goonmetrics.apps.goonswarm.org/api/price_data/';

const ENV_O4T_ID =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOONMETRICS_O4T_STATION_ID
    ? String(import.meta.env.VITE_GOONMETRICS_O4T_STATION_ID).trim()
    : '1055007547236';

const ENV_CJ6MT_ID =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOONMETRICS_CJ6MT_STATION_ID
    ? String(import.meta.env.VITE_GOONMETRICS_CJ6MT_STATION_ID).trim()
    : '';

export const DEFAULT_GOONMETRICS_CONFIG: GoonmetricsConfig = {
  enabled: true,
  endpointUrl: ENV_GOONMETRICS_URL,
  stationIds: {
    'o4t-dracarys': ENV_O4T_ID,
    'cj6mt-taj-mahgoon': ENV_CJ6MT_ID,
  },
  fallbackFactors: {
    'o4t-dracarys': 0.9,
    'cj6mt-taj-mahgoon': 0.92,
  },
};

/**
 * Extracts a numeric EVE structure/station ID from either a raw number string
 * or an in-game link such as `<a href="showinfo:35834//1055007547236">O4T-Z5 - Dracarys. Prime</a>`.
 */
export function extractStationIdFromInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const showInfoMatch = trimmed.match(/showinfo:\d+\/\/(\d{6,20})/i);
  if (showInfoMatch?.[1]) return showInfoMatch[1];
  const digitsMatch = trimmed.match(/\b(\d{8,20})\b/);
  if (digitsMatch?.[1]) return digitsMatch[1];
  return trimmed.replace(/\D/g, '');
}
