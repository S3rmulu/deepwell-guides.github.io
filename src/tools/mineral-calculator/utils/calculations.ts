import { MATERIAL_BY_TYPE_ID } from '../data/materialsCatalog';
import {
  BasketItem,
  CalculatedLine,
  ManualOverridesMap,
  PriceQuote,
  PriceSource,
  StationId,
  StationPriceMap,
  StationSummary,
  TaxSettings,
} from '../types';

function clampPct(value: number, min = 0, max = 200): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(min, value));
}

export function resolveUnitPrice(
  stationId: StationId,
  typeId: number,
  saleMode: TaxSettings['saleMode'],
  stationPrices: StationPriceMap,
  manualOverrides: ManualOverridesMap
): { unitPrice: number; source: PriceSource; isManualOverride: boolean } {
  const override = manualOverrides[stationId]?.[typeId];
  // Sell Order and Buyback both use Sell Orders as baseline; Buy Instant uses Buy Orders
  const wantsSell = saleMode === 'sell-order' || saleMode === 'buyback';

  if (override) {
    const manualVal = wantsSell ? override.sell ?? override.buy : override.buy ?? override.sell;
    if (typeof manualVal === 'number' && Number.isFinite(manualVal) && manualVal >= 0) {
      return { unitPrice: manualVal, source: 'manual', isManualOverride: true };
    }
  }

  const quote: PriceQuote | undefined = stationPrices[typeId];
  if (!quote) {
    return { unitPrice: 0, source: 'jita-fallback', isManualOverride: false };
  }

  const unitPrice = wantsSell ? quote.sell : quote.buy;
  return {
    unitPrice: Number.isFinite(unitPrice) && unitPrice > 0 ? unitPrice : 0,
    source: quote.source,
    isManualOverride: false,
  };
}

export function calculateStationSummary(
  stationId: StationId,
  basket: BasketItem[],
  stationPrices: StationPriceMap,
  taxSettings: TaxSettings,
  manualOverrides: ManualOverridesMap
): StationSummary {
  const salesTaxRate = clampPct(taxSettings.salesTaxPct, 0, 50) / 100;
  const brokerFeeRate = clampPct(taxSettings.brokerFeePct, 0, 50) / 100;
  const buybackRate = clampPct(taxSettings.buybackPct, 0, 150) / 100;

  let grossIsk = 0;
  let feeIsk = 0;
  let netIsk = 0;
  let totalVolumeM3 = 0;
  let primarySource: PriceSource = stationId === 'jita-4-4' ? 'fuzzwork' : 'jita-fallback';

  const lines: CalculatedLine[] = [];

  for (const entry of basket) {
    const item = MATERIAL_BY_TYPE_ID.get(entry.typeId);
    if (!item || entry.quantity <= 0) continue;

    const { unitPrice, source, isManualOverride } = resolveUnitPrice(
      stationId,
      entry.typeId,
      taxSettings.saleMode,
      stationPrices,
      manualOverrides
    );

    if (source === 'goonmetrics' || source === 'fuzzwork') {
      primarySource = source;
    }

    const lineGross = unitPrice * entry.quantity;
    let lineFee = 0;
    let lineNet = lineGross;

    if (taxSettings.saleMode === 'buy-instant') {
      lineFee = lineGross * salesTaxRate;
      lineNet = Math.max(0, lineGross - lineFee);
    } else if (taxSettings.saleMode === 'sell-order') {
      lineFee = lineGross * (salesTaxRate + brokerFeeRate);
      lineNet = Math.max(0, lineGross - lineFee);
    } else {
      // Buyback: net is gross * buybackRate; fee represents the buyback discount (or bonus if > 100%)
      lineNet = Math.max(0, lineGross * buybackRate);
      lineFee = lineGross - lineNet;
    }

    const lineVolume = item.volumeM3 * entry.quantity;
    const iskPerM3 = lineVolume > 0 ? lineNet / lineVolume : 0;

    grossIsk += lineGross;
    feeIsk += lineFee;
    netIsk += lineNet;
    totalVolumeM3 += lineVolume;

    lines.push({
      item,
      quantity: entry.quantity,
      unitPrice,
      priceSource: source,
      grossIsk: lineGross,
      feeIsk: lineFee,
      netIsk: lineNet,
      totalVolumeM3: lineVolume,
      iskPerM3,
      isManualOverride,
    });
  }

  return {
    stationId,
    grossIsk,
    feeIsk,
    netIsk,
    totalVolumeM3,
    avgIskPerM3: totalVolumeM3 > 0 ? netIsk / totalVolumeM3 : 0,
    primarySource,
    lines,
  };
}

export function formatIsk(value: number, compact = false): string {
  if (!Number.isFinite(value)) return '0 ISK';
  if (compact) {
    const abs = Math.abs(value);
    if (abs >= 1_000_000_000) {
      return `${(value / 1_000_000_000).toLocaleString('es-ES', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} B ISK`;
    }
    if (abs >= 1_000_000) {
      return `${(value / 1_000_000).toLocaleString('es-ES', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} M ISK`;
    }
    if (abs >= 1_000) {
      return `${(value / 1_000).toLocaleString('es-ES', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })} K ISK`;
    }
  }
  return `${value.toLocaleString('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ISK`;
}

export function formatVolume(value: number): string {
  if (!Number.isFinite(value)) return '0 m³';
  if (value >= 100) {
    return `${value.toLocaleString('es-ES', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 1,
    })} m³`;
  }
  return `${value.toLocaleString('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  })} m³`;
}

export function formatUnitPrice(value: number): string {
  if (!Number.isFinite(value) || value === 0) return '—';
  return value.toLocaleString('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
