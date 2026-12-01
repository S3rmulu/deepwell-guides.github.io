export type MaterialCategory = 'ore' | 'ice' | 'gas' | 'moon';

export type StationId = 'jita-4-4' | 'o4t-dracarys' | 'cj6mt-taj-mahgoon';

export type SaleMode = 'buy-instant' | 'sell-order' | 'buyback';

export type PriceSource = 'fuzzwork' | 'goonmetrics' | 'jita-fallback' | 'manual';

export type OreRarityTier = 'base' | 'grade-2' | 'grade-3' | 'grade-4';

export interface MaterialItem {
  typeId: number;
  name: string;
  category: MaterialCategory;
  subGroup: string;
  isCompressed: boolean;
  volumeM3: number;
  /** Shared key grouping rarity variants of the same ore (e.g. 'veldspar') */
  familyKey?: string;
  rarityTier?: OreRarityTier;
  rarityLabel?: string;
  /** Optional alternate names accepted by EVE clipboard parser */
  aliases?: string[];
}

export interface StationPreset {
  id: StationId;
  name: string;
  shortName: string;
  systemName: string;
  regionName: string;
  kind: 'npc' | 'alliance-structure';
  fuzzworkStationId?: number;
  defaultGoonmetricsStationId?: string;
  defaultJitaFactor: number;
  defaultBuybackPct: number;
}

export interface PriceQuote {
  buy: number;
  sell: number;
  source: PriceSource;
  updatedAt: string;
}

export type StationPriceMap = Record<number, PriceQuote>;

export interface GoonmetricsConfig {
  enabled: boolean;
  /** Base URL to Goonmetrics price_data endpoint or Cloudflare Worker CORS proxy */
  endpointUrl: string;
  stationIds: Record<'o4t-dracarys' | 'cj6mt-taj-mahgoon', string>;
  /** Fallback multiplier over Jita prices (e.g. 0.90 = 90%) when Goonmetrics is unavailable */
  fallbackFactors: Record<'o4t-dracarys' | 'cj6mt-taj-mahgoon', number>;
}

export interface ManualPriceOverride {
  buy?: number;
  sell?: number;
}

/** stationId -> typeId -> manual override */
export type ManualOverridesMap = Record<string, Record<number, ManualPriceOverride>>;

export interface TaxSettings {
  saleMode: SaleMode;
  salesTaxPct: number;
  brokerFeePct: number;
  buybackPct: number;
}

export interface BasketItem {
  typeId: number;
  quantity: number;
}

export interface CalculatedLine {
  item: MaterialItem;
  quantity: number;
  unitPrice: number;
  priceSource: PriceSource;
  grossIsk: number;
  feeIsk: number;
  netIsk: number;
  totalVolumeM3: number;
  iskPerM3: number;
  isManualOverride: boolean;
}

export interface StationSummary {
  stationId: StationId;
  grossIsk: number;
  feeIsk: number;
  netIsk: number;
  totalVolumeM3: number;
  avgIskPerM3: number;
  primarySource: PriceSource;
  lines: CalculatedLine[];
}

export interface StationFetchStatus {
  loading: boolean;
  lastUpdated: string | null;
  source: PriceSource;
  error?: string;
  corsLikely?: boolean;
}
