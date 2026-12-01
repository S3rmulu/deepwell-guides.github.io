import { ALL_MATERIAL_TYPE_IDS } from '../data/materialsCatalog';
import { DEFAULT_GOONMETRICS_CONFIG, STATION_BY_ID } from '../data/stations';
import { GoonmetricsConfig, PriceQuote, StationId, StationPriceMap } from '../types';

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const CACHE_PREFIX = 'deepwell-market-cache-v1:';
const CONFIG_STORAGE_KEY = 'deepwell-goonmetrics-config-v1';

interface CachedPricePayload {
  fetchedAt: number;
  prices: StationPriceMap;
}

interface FuzzworkStat {
  max?: string | number;
  min?: string | number;
  percentile?: string | number;
  weightedAverage?: string | number;
}

interface FuzzworkResponse {
  [typeId: string]: {
    buy?: FuzzworkStat;
    sell?: FuzzworkStat;
  };
}

function chunkArray<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

function toNumber(value: unknown): number {
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

export function loadGoonmetricsConfig(): GoonmetricsConfig {
  if (typeof window === 'undefined') return DEFAULT_GOONMETRICS_CONFIG;
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_GOONMETRICS_CONFIG;
    const parsed = JSON.parse(raw) as Partial<GoonmetricsConfig>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : DEFAULT_GOONMETRICS_CONFIG.enabled,
      endpointUrl:
        typeof parsed.endpointUrl === 'string' && parsed.endpointUrl.trim()
          ? parsed.endpointUrl.trim()
          : DEFAULT_GOONMETRICS_CONFIG.endpointUrl,
      stationIds: {
        'o4t-dracarys':
          typeof parsed.stationIds?.['o4t-dracarys'] === 'string'
            ? parsed.stationIds['o4t-dracarys']
            : DEFAULT_GOONMETRICS_CONFIG.stationIds['o4t-dracarys'],
        'cj6mt-taj-mahgoon':
          typeof parsed.stationIds?.['cj6mt-taj-mahgoon'] === 'string'
            ? parsed.stationIds['cj6mt-taj-mahgoon']
            : DEFAULT_GOONMETRICS_CONFIG.stationIds['cj6mt-taj-mahgoon'],
      },
      fallbackFactors: {
        'o4t-dracarys':
          typeof parsed.fallbackFactors?.['o4t-dracarys'] === 'number' &&
          parsed.fallbackFactors['o4t-dracarys'] > 0
            ? parsed.fallbackFactors['o4t-dracarys']
            : DEFAULT_GOONMETRICS_CONFIG.fallbackFactors['o4t-dracarys'],
        'cj6mt-taj-mahgoon':
          typeof parsed.fallbackFactors?.['cj6mt-taj-mahgoon'] === 'number' &&
          parsed.fallbackFactors['cj6mt-taj-mahgoon'] > 0
            ? parsed.fallbackFactors['cj6mt-taj-mahgoon']
            : DEFAULT_GOONMETRICS_CONFIG.fallbackFactors['cj6mt-taj-mahgoon'],
      },
    };
  } catch {
    return DEFAULT_GOONMETRICS_CONFIG;
  }
}

export function saveGoonmetricsConfig(config: GoonmetricsConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage errors
  }
}

function readCache(cacheKey: string): CachedPricePayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${cacheKey}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPricePayload;
    if (!parsed || typeof parsed.fetchedAt !== 'number' || !parsed.prices) return null;
    if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(cacheKey: string, prices: StationPriceMap): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: CachedPricePayload = {
      fetchedAt: Date.now(),
      prices,
    };
    window.localStorage.setItem(`${CACHE_PREFIX}${cacheKey}`, JSON.stringify(payload));
  } catch {
    // Ignore quota errors
  }
}

export function clearMarketCache(): void {
  if (typeof window === 'undefined') return;
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(CACHE_PREFIX)) keysToRemove.push(k);
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Fetches live prices for Jita 4-4 from Fuzzwork Market Aggregates API.
 */
export async function fetchJitaPrices(forceRefresh = false): Promise<{
  prices: StationPriceMap;
  updatedAt: string;
}> {
  const cacheKey = 'jita-4-4';
  if (!forceRefresh) {
    const cached = readCache(cacheKey);
    if (cached) {
      return {
        prices: cached.prices,
        updatedAt: new Date(cached.fetchedAt).toISOString(),
      };
    }
  }

  const stationId = STATION_BY_ID['jita-4-4'].fuzzworkStationId ?? 60003760;
  const chunks = chunkArray(ALL_MATERIAL_TYPE_IDS, 100);
  const nowIso = new Date().toISOString();
  const merged: StationPriceMap = {};

  const chunkResults = await Promise.all(
    chunks.map(async (chunk) => {
      const url = `https://market.fuzzwork.co.uk/aggregates/?station=${stationId}&types=${chunk.join(',')}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Fuzzwork HTTP ${response.status}`);
      }
      const json = (await response.json()) as FuzzworkResponse;
      const chunkMap: StationPriceMap = {};
      for (const [idStr, entry] of Object.entries(json)) {
        const typeId = Number(idStr);
        if (!Number.isFinite(typeId)) continue;
        const buy = toNumber(entry.buy?.max || entry.buy?.percentile || entry.buy?.weightedAverage);
        const sell = toNumber(entry.sell?.min || entry.sell?.percentile || entry.sell?.weightedAverage);
        chunkMap[typeId] = {
          buy,
          sell,
          source: 'fuzzwork',
          updatedAt: nowIso,
        };
      }
      return chunkMap;
    })
  );

  for (const chunkMap of chunkResults) {
    Object.assign(merged, chunkMap);
  }

  writeCache(cacheKey, merged);
  return { prices: merged, updatedAt: nowIso };
}

/**
 * Parses Goonmetrics XML response (`/api/price_data/`).
 * Supports both `<type id="34">` and `<row typeID="34">` structures.
 */
export function parseGoonmetricsXml(xmlText: string, updatedAt: string): StationPriceMap {
  const result: StationPriceMap = {};
  if (typeof DOMParser === 'undefined') return result;

  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');
  if (doc.querySelector('parsererror')) {
    throw new Error('La respuesta XML de Goonmetrics no es válida.');
  }

  const nodes = Array.from(doc.querySelectorAll('type[id], row[typeID], type[typeID]'));
  for (const node of nodes) {
    const rawId = node.getAttribute('id') ?? node.getAttribute('typeID');
    const typeId = Number(rawId);
    if (!Number.isFinite(typeId)) continue;

    const buyNode = node.querySelector('buy');
    const sellNode = node.querySelector('sell');

    const buy = toNumber(
      buyNode?.querySelector('max')?.textContent ??
        buyNode?.querySelector('percentile')?.textContent ??
        buyNode?.querySelector('avg')?.textContent ??
        0
    );
    const sell = toNumber(
      sellNode?.querySelector('min')?.textContent ??
        sellNode?.querySelector('percentile')?.textContent ??
        sellNode?.querySelector('avg')?.textContent ??
        0
    );

    result[typeId] = {
      buy,
      sell,
      source: 'goonmetrics',
      updatedAt,
    };
  }

  return result;
}

function buildGoonmetricsUrl(endpointUrl: string, stationId: string, typeIds: number[]): string {
  const base = endpointUrl.trim().replace(/\?$/, '');
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}station_id=${encodeURIComponent(stationId)}&type_id=${typeIds.join(',')}`;
}

/**
 * Fetches prices from Goonmetrics XML API (or configured CORS proxy) in chunks of 50 type IDs.
 */
export async function fetchGoonmetricsStationPrices(
  stationKey: 'o4t-dracarys' | 'cj6mt-taj-mahgoon',
  config: GoonmetricsConfig,
  typeIds: number[] = ALL_MATERIAL_TYPE_IDS,
  forceRefresh = false
): Promise<{
  prices: StationPriceMap;
  updatedAt: string;
}> {
  const gmStationId = config.stationIds[stationKey]?.trim();
  if (!gmStationId) {
    throw new Error('Falta configurar el station_id de esta estructura.');
  }

  const cacheKey = `gm:${stationKey}:${gmStationId}:${config.endpointUrl}`;
  if (!forceRefresh) {
    const cached = readCache(cacheKey);
    if (cached) {
      return {
        prices: cached.prices,
        updatedAt: new Date(cached.fetchedAt).toISOString(),
      };
    }
  }

  // Goonmetrics allows up to 50 type_ids per request
  const chunks = chunkArray(typeIds, 50);
  const batches = chunkArray(chunks, 3);
  const nowIso = new Date().toISOString();
  const merged: StationPriceMap = {};

  for (const batch of batches) {
    const batchResults = await Promise.all(
      batch.map(async (chunk) => {
        const url = buildGoonmetricsUrl(config.endpointUrl, gmStationId, chunk);
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Goonmetrics HTTP ${response.status}`);
        }
        const contentType = response.headers.get('content-type') ?? '';
        const text = await response.text();

        if (contentType.includes('application/json') || text.trim().startsWith('{')) {
          const json = JSON.parse(text) as Record<string, { buy?: number; sell?: number }>;
          const chunkMap: StationPriceMap = {};
          for (const [idStr, entry] of Object.entries(json)) {
            const typeId = Number(idStr);
            if (!Number.isFinite(typeId)) continue;
            chunkMap[typeId] = {
              buy: toNumber(entry.buy),
              sell: toNumber(entry.sell),
              source: 'goonmetrics',
              updatedAt: nowIso,
            };
          }
          return chunkMap;
        }
        return parseGoonmetricsXml(text, nowIso);
      })
    );

    for (const chunkMap of batchResults) {
      Object.assign(merged, chunkMap);
    }
  }

  writeCache(cacheKey, merged);
  return { prices: merged, updatedAt: nowIso };
}

/**
 * Generates fallback prices for an alliance structure from Jita prices * factor.
 */
export function buildJitaFallbackPrices(
  jitaPrices: StationPriceMap,
  factor: number,
  updatedAt: string
): StationPriceMap {
  const result: StationPriceMap = {};
  for (const [idStr, quote] of Object.entries(jitaPrices)) {
    const typeId = Number(idStr);
    result[typeId] = {
      buy: quote.buy * factor,
      sell: quote.sell * factor,
      source: 'jita-fallback',
      updatedAt,
    };
  }
  return result;
}

/**
 * Quick single-item connection test for the Goonmetrics modal (uses Compressed Veldspar 62516 & Veldspar 1230).
 */
export async function testGoonmetricsConnection(
  endpointUrl: string,
  stationId: string
): Promise<{ ok: boolean; message: string; sampleBuy?: number; sampleSell?: number; corsLikely?: boolean }> {
  const cleanId = stationId.trim();
  if (!cleanId) {
    return { ok: false, message: 'Introduce un station_id válido primero.' };
  }
  try {
    const url = buildGoonmetricsUrl(endpointUrl, cleanId, [62516, 1230, 34]);
    const res = await fetch(url);
    if (!res.ok) {
      return { ok: false, message: `El servidor respondió HTTP ${res.status}.` };
    }
    const text = await res.text();
    const nowIso = new Date().toISOString();
    const parsed = text.trim().startsWith('{')
      ? (JSON.parse(text) as Record<string, PriceQuote>)
      : parseGoonmetricsXml(text, nowIso);
    const sample = parsed[62516] ?? parsed[1230] ?? parsed[34];
    const count = Object.keys(parsed).length;
    if (count === 0) {
      return {
        ok: false,
        message: 'Conexión exitosa pero la respuesta no contiene precios reconocibles para ese station_id.',
      };
    }
    return {
      ok: true,
      message: `Conexión correcta (${count} ítems leídos).`,
      sampleBuy: sample?.buy,
      sampleSell: sample?.sell,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const corsLikely = msg.toLowerCase().includes('failed to fetch') || msg.toLowerCase().includes('networkerror');
    return {
      ok: false,
      corsLikely,
      message: corsLikely
        ? 'Bloqueado por CORS o red. Despliega el Cloudflare Worker incluido (workers/goonmetrics-proxy.js) y pega aquí su URL.'
        : `Error de conexión: ${msg}`,
    };
  }
}

export function isAllianceStation(stationId: StationId): stationId is 'o4t-dracarys' | 'cj6mt-taj-mahgoon' {
  return stationId === 'o4t-dracarys' || stationId === 'cj6mt-taj-mahgoon';
}
