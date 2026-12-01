import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Box,
  Calculator,
  Check,
  ClipboardCopy,
  ClipboardPaste,
  Coins,
  Layers,
  Loader2,
  MapPin,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Settings2,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TacticalGridBackground } from '@/components/ui/TacticalGridBackground';
import { getHubHref } from '@/router/useHashRoute';
import { VisualMode } from '@/types';
import {
  getEveIconUrl,
  MATERIAL_CATEGORIES,
  MATERIALS_CATALOG,
} from './data/materialsCatalog';
import { STATION_BY_ID, STATION_PRESETS } from './data/stations';
import {
  buildJitaFallbackPrices,
  clearMarketCache,
  fetchGoonmetricsStationPrices,
  fetchJitaPrices,
  isAllianceStation,
  loadGoonmetricsConfig,
  saveGoonmetricsConfig,
} from './services/marketService';
import {
  BasketItem,
  GoonmetricsConfig,
  ManualOverridesMap,
  MaterialCategory,
  MaterialItem,
  PriceSource,
  SaleMode,
  StationFetchStatus,
  StationId,
  StationPriceMap,
  TaxSettings,
} from './types';
import {
  calculateStationSummary,
  formatIsk,
  formatUnitPrice,
  formatVolume,
  resolveUnitPrice,
} from './utils/calculations';
import { mergeBasketItems } from './utils/eveClipboardParser';
import { AllianceApiModal } from './components/AllianceApiModal';
import { PasteEveModal } from './components/PasteEveModal';

interface MineralCalculatorPageProps {
  visualMode: VisualMode;
}

const BASKET_STORAGE_KEY = 'deepwell-mineral-calc-basket-v1';
const STATION_STORAGE_KEY = 'deepwell-mineral-calc-station-v1';
const TAXES_STORAGE_KEY = 'deepwell-mineral-calc-taxes-v1';
const OVERRIDES_STORAGE_KEY = 'deepwell-mineral-calc-overrides-v1';

const DEFAULT_TAXES: TaxSettings = {
  saleMode: 'buy-instant',
  salesTaxPct: 3.6,
  brokerFeePct: 3.0,
  buybackPct: 90,
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

function formatTimeShort(iso: string | null): string {
  if (!iso) return 'Sin actualizar';
  try {
    return new Date(iso).toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Actualizado';
  }
}

function getSourceBadgeMeta(source: PriceSource): { label: string; className: string } {
  switch (source) {
    case 'fuzzwork':
      return {
        label: 'Fuzzwork Live',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      };
    case 'goonmetrics':
      return {
        label: 'Goonmetrics Live',
        className: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      };
    case 'manual':
      return {
        label: 'Manual',
        className: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
      };
    default:
      return {
        label: 'Est. % Jita',
        className: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      };
  }
}

export function MineralCalculatorPage({ visualMode }: MineralCalculatorPageProps) {
  const [selectedStation, setSelectedStation] = useState<StationId>(() => {
    const saved = readStorage<StationId>(STATION_STORAGE_KEY, 'jita-4-4');
    return saved in STATION_BY_ID ? saved : 'jita-4-4';
  });
  const [activeCategory, setActiveCategory] = useState<MaterialCategory>('ore');
  const [compressedFilter, setCompressedFilter] = useState<'compressed' | 'raw'>('compressed');
  const [catalogSearch, setCatalogSearch] = useState('');

  const [basket, setBasket] = useState<BasketItem[]>(() =>
    readStorage<BasketItem[]>(BASKET_STORAGE_KEY, [])
  );
  const [taxes, setTaxes] = useState<TaxSettings>(() =>
    readStorage<TaxSettings>(TAXES_STORAGE_KEY, DEFAULT_TAXES)
  );
  const [manualOverrides, setManualOverrides] = useState<ManualOverridesMap>(() =>
    readStorage<ManualOverridesMap>(OVERRIDES_STORAGE_KEY, {})
  );
  const [gmConfig, setGmConfig] = useState<GoonmetricsConfig>(() => loadGoonmetricsConfig());

  const [pricesByStation, setPricesByStation] = useState<Record<StationId, StationPriceMap>>({
    'jita-4-4': {},
    'o4t-dracarys': {},
    'cj6mt-taj-mahgoon': {},
  });
  const [statusByStation, setStatusByStation] = useState<Record<StationId, StationFetchStatus>>({
    'jita-4-4': { loading: true, lastUpdated: null, source: 'fuzzwork' },
    'o4t-dracarys': { loading: false, lastUpdated: null, source: 'jita-fallback' },
    'cj6mt-taj-mahgoon': { loading: false, lastUpdated: null, source: 'jita-fallback' },
  });

  const [isPasteOpen, setIsPasteOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Persist user state
  useEffect(() => writeStorage(BASKET_STORAGE_KEY, basket), [basket]);
  useEffect(() => writeStorage(STATION_STORAGE_KEY, selectedStation), [selectedStation]);
  useEffect(() => writeStorage(TAXES_STORAGE_KEY, taxes), [taxes]);
  useEffect(() => writeStorage(OVERRIDES_STORAGE_KEY, manualOverrides), [manualOverrides]);

  const loadAllPrices = useCallback(
    async (configToUse: GoonmetricsConfig, forceRefresh = false) => {
      setStatusByStation((prev) => ({
        'jita-4-4': { ...prev['jita-4-4'], loading: true, error: undefined },
        'o4t-dracarys': { ...prev['o4t-dracarys'], loading: configToUse.enabled, error: undefined },
        'cj6mt-taj-mahgoon': {
          ...prev['cj6mt-taj-mahgoon'],
          loading: configToUse.enabled && Boolean(configToUse.stationIds['cj6mt-taj-mahgoon']),
          error: undefined,
        },
      }));

      let jitaMap: StationPriceMap = {};
      let jitaUpdatedAt = new Date().toISOString();

      try {
        const jitaRes = await fetchJitaPrices(forceRefresh);
        jitaMap = jitaRes.prices;
        jitaUpdatedAt = jitaRes.updatedAt;
        setPricesByStation((prev) => ({
          ...prev,
          'jita-4-4': jitaMap,
        }));
        setStatusByStation((prev) => ({
          ...prev,
          'jita-4-4': {
            loading: false,
            lastUpdated: jitaUpdatedAt,
            source: 'fuzzwork',
          },
        }));
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error al cargar precios de Jita.';
        setStatusByStation((prev) => ({
          ...prev,
          'jita-4-4': {
            loading: false,
            lastUpdated: prev['jita-4-4'].lastUpdated,
            source: 'fuzzwork',
            error: `No se pudieron cargar precios en vivo de Fuzzwork (${msg}).`,
          },
        }));
      }

      // Alliance structures (O4T-Z5 and C-J6MT)
      const allianceStations: ('o4t-dracarys' | 'cj6mt-taj-mahgoon')[] = [
        'o4t-dracarys',
        'cj6mt-taj-mahgoon',
      ];

      await Promise.all(
        allianceStations.map(async (stationKey) => {
          const fallbackFactor = configToUse.fallbackFactors[stationKey] ?? 0.9;
          const fallbackMap = buildJitaFallbackPrices(jitaMap, fallbackFactor, jitaUpdatedAt);
          const gmId = configToUse.stationIds[stationKey]?.trim();

          if (!configToUse.enabled || !gmId) {
            setPricesByStation((prev) => ({ ...prev, [stationKey]: fallbackMap }));
            setStatusByStation((prev) => ({
              ...prev,
              [stationKey]: {
                loading: false,
                lastUpdated: jitaUpdatedAt,
                source: 'jita-fallback',
                error: !gmId
                  ? 'Sin station_id de Goonmetrics: usando estimación % Jita.'
                  : undefined,
              },
            }));
            return;
          }

          try {
            const gmRes = await fetchGoonmetricsStationPrices(
              stationKey,
              configToUse,
              undefined,
              forceRefresh
            );
            // Merge with fallback so any item with 0 orders in null-sec still displays Jita fallback cleanly if absent
            const merged: StationPriceMap = { ...fallbackMap };
            for (const [idStr, quote] of Object.entries(gmRes.prices)) {
              const typeId = Number(idStr);
              if (quote.buy > 0 || quote.sell > 0) {
                merged[typeId] = quote;
              }
            }
            setPricesByStation((prev) => ({ ...prev, [stationKey]: merged }));
            setStatusByStation((prev) => ({
              ...prev,
              [stationKey]: {
                loading: false,
                lastUpdated: gmRes.updatedAt,
                source: 'goonmetrics',
              },
            }));
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            const corsLikely =
              msg.toLowerCase().includes('failed to fetch') ||
              msg.toLowerCase().includes('networkerror');
            setPricesByStation((prev) => ({ ...prev, [stationKey]: fallbackMap }));
            setStatusByStation((prev) => ({
              ...prev,
              [stationKey]: {
                loading: false,
                lastUpdated: jitaUpdatedAt,
                source: 'jita-fallback',
                corsLikely,
                error: corsLikely
                  ? 'Goonmetrics bloqueó CORS desde el navegador: usando fallback % Jita (puedes configurar un Cloudflare Worker proxy).'
                  : `Goonmetrics no disponible (${msg}): usando fallback % Jita.`,
              },
            }));
          }
        })
      );
    },
    []
  );

  useEffect(() => {
    void loadAllPrices(gmConfig, false);
  }, [gmConfig, loadAllPrices]);

  const handleRefreshPrices = () => {
    clearMarketCache();
    void loadAllPrices(gmConfig, true);
  };

  const handleSaveConfig = (nextConfig: GoonmetricsConfig) => {
    saveGoonmetricsConfig(nextConfig);
    clearMarketCache();
    setGmConfig(nextConfig);
  };

  // Basket manipulation
  const basketQtyById = useMemo(() => {
    const map = new Map<number, number>();
    for (const entry of basket) {
      map.set(entry.typeId, entry.quantity);
    }
    return map;
  }, [basket]);

  const setItemQuantity = useCallback((typeId: number, quantity: number) => {
    const safeQty = Number.isFinite(quantity) ? Math.max(0, Math.round(quantity)) : 0;
    setBasket((prev) => {
      if (safeQty <= 0) {
        return prev.filter((item) => item.typeId !== typeId);
      }
      const exists = prev.some((item) => item.typeId === typeId);
      if (exists) {
        return prev.map((item) => (item.typeId === typeId ? { ...item, quantity: safeQty } : item));
      }
      return [...prev, { typeId, quantity: safeQty }];
    });
  }, []);

  const incrementItem = useCallback((typeId: number, delta: number) => {
    setBasket((prev) => {
      const current = prev.find((item) => item.typeId === typeId)?.quantity ?? 0;
      const next = Math.max(0, current + delta);
      if (next <= 0) return prev.filter((item) => item.typeId !== typeId);
      if (current > 0) {
        return prev.map((item) => (item.typeId === typeId ? { ...item, quantity: next } : item));
      }
      return [...prev, { typeId, quantity: next }];
    });
  }, []);

  const handlePasteImport = useCallback(
    (items: { item: MaterialItem; quantity: number }[], mode: 'append' | 'replace') => {
      setBasket((prev) => mergeBasketItems(prev, items, mode));
    },
    []
  );

  const handleManualPriceChange = useCallback(
    (typeId: number, rawValue: string) => {
      const trimmed = rawValue.trim();
      setManualOverrides((prev) => {
        const stationOverrides = { ...(prev[selectedStation] ?? {}) };
        if (trimmed === '') {
          delete stationOverrides[typeId];
        } else {
          const parsed = Number(trimmed.replace(',', '.'));
          if (!Number.isFinite(parsed) || parsed < 0) return prev;
          const field = taxes.saleMode === 'sell-order' ? 'sell' : 'buy';
          stationOverrides[typeId] = {
            ...(stationOverrides[typeId] ?? {}),
            [field]: parsed,
          };
        }
        return { ...prev, [selectedStation]: stationOverrides };
      });
    },
    [selectedStation, taxes.saleMode]
  );

  const clearStationOverrides = useCallback(() => {
    setManualOverrides((prev) => {
      const next = { ...prev };
      delete next[selectedStation];
      return next;
    });
  }, [selectedStation]);

  // Filtered catalog items
  const filteredCatalog = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    return MATERIALS_CATALOG.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (activeCategory !== 'gas') {
        const wantCompressed = compressedFilter === 'compressed';
        if (item.isCompressed !== wantCompressed) return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subGroup.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, compressedFilter, catalogSearch]);

  // Summaries for all 3 stations (for active display + comparison table)
  const summariesByStation = useMemo(() => {
    return {
      'jita-4-4': calculateStationSummary(
        'jita-4-4',
        basket,
        pricesByStation['jita-4-4'],
        taxes,
        manualOverrides
      ),
      'o4t-dracarys': calculateStationSummary(
        'o4t-dracarys',
        basket,
        pricesByStation['o4t-dracarys'],
        taxes,
        manualOverrides
      ),
      'cj6mt-taj-mahgoon': calculateStationSummary(
        'cj6mt-taj-mahgoon',
        basket,
        pricesByStation['cj6mt-taj-mahgoon'],
        taxes,
        manualOverrides
      ),
    };
  }, [basket, pricesByStation, taxes, manualOverrides]);

  const activeSummary = summariesByStation[selectedStation];
  const activeStationMeta = STATION_BY_ID[selectedStation];
  const activeStatus = statusByStation[selectedStation];
  const activeStationOverridesCount = Object.keys(manualOverrides[selectedStation] ?? {}).length;

  const handleCopySummary = async () => {
    if (activeSummary.lines.length === 0) return;
    const modeLabel =
      taxes.saleMode === 'buy-instant'
        ? `Venta Instantánea (Tax ${taxes.salesTaxPct}%)`
        : taxes.saleMode === 'sell-order'
        ? `Orden de Venta (Tax ${taxes.salesTaxPct}% + Broker ${taxes.brokerFeePct}%)`
        : `Buyback (${taxes.buybackPct}%)`;

    const textLines = [
      `DeepwellGuides · Calculadora de Minerales`,
      `Estación: ${activeStationMeta.name} (${modeLabel})`,
      `Total Neto: ${formatIsk(activeSummary.netIsk)} | Volumen: ${formatVolume(activeSummary.totalVolumeM3)}`,
      '---',
      ...activeSummary.lines.map(
        (line) =>
          `${line.item.name} × ${line.quantity.toLocaleString('es-ES')} = ${formatIsk(line.netIsk)}`
      ),
    ];

    try {
      await navigator.clipboard.writeText(textLines.join('\n'));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Tactical Hero Header */}
      <section
        className={`border border-zinc-800 p-4 sm:p-6 relative overflow-hidden ${
          visualMode === 'dossier'
            ? 'rounded-lg bg-zinc-950'
            : 'rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900'
        }`}
      >
        <TacticalGridBackground />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={getHubHref()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-amber-300 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Volver al índice</span>
              </a>
              <span className="text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-mono uppercase tracking-wider">
                <Calculator className="w-3 h-3" aria-hidden="true" />
                Herramienta de Mercado
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-100">
              Calculadora de Venta de <span className="text-amber-400">Minerales y Recursos</span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Valora Menas, Hielo, Gas y Moon Ores (crudos o comprimidos) con precios de{' '}
              <strong className="text-zinc-100">Jita 4-4</strong> (Fuzzwork) y estructuras de alianza vía{' '}
              <strong className="text-zinc-100">Goonmetrics</strong>, impuestos editables y comparativa de retorno por estación.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPasteOpen(true)}
              className="tactical-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-colors"
            >
              <ClipboardPaste className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pegar desde EVE</span>
            </button>
            <button
              type="button"
              onClick={() => setIsConfigOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-700 bg-zinc-900 hover:border-amber-500/60 text-zinc-200 text-xs font-semibold transition-colors"
            >
              <Settings2 className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>Configurar Goonmetrics</span>
            </button>
            <button
              type="button"
              onClick={handleRefreshPrices}
              disabled={activeStatus.loading}
              aria-label="Actualizar precios ahora"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-600 text-zinc-300 text-xs font-semibold transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${activeStatus.loading ? 'animate-spin text-amber-400' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Actualizar</span>
            </button>
          </div>
        </div>
      </section>

      {/* Station Selector & Financial Controls */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Stations */}
          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                Estación de venta
              </span>
              <span className="text-[11px] font-mono text-zinc-500">
                Actualizado: {formatTimeShort(activeStatus.lastUpdated)}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {STATION_PRESETS.map((station) => {
                const isSelected = station.id === selectedStation;
                const stStatus = statusByStation[station.id];
                const badge = getSourceBadgeMeta(stStatus.source);
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setSelectedStation(station.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-2.5 rounded-lg border transition-all ${
                      isSelected
                        ? 'border-amber-500/70 bg-amber-500/10 shadow-sm'
                        : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-xs font-bold truncate ${
                          isSelected ? 'text-amber-300' : 'text-zinc-100'
                        }`}
                      >
                        {station.shortName}
                      </span>
                      {stStatus.loading && (
                        <Loader2 className="w-3 h-3 animate-spin text-amber-400 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <div className="text-[11px] text-zinc-400 truncate mt-0.5">
                      {station.regionName}
                    </div>
                    <div className="mt-1.5">
                      <span
                        className={`inline-block text-[10px] font-mono px-1.5 py-0.5 rounded border ${badge.className}`}
                      >
                        {badge.label}
                        {stStatus.source === 'jita-fallback' && isAllianceStation(station.id)
                          ? ` (${Math.round((gmConfig.fallbackFactors[station.id] ?? 0.9) * 100)}%)`
                          : ''}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sale Mode & Taxes */}
          <div className="lg:col-span-5 space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              Modalidad e Impuestos
            </span>
            <div
              className="grid grid-cols-3 rounded-lg bg-zinc-900 p-1 border border-zinc-800"
              role="group"
              aria-label="Modo de venta"
            >
              {(
                [
                  { id: 'buy-instant', label: 'Buy (Instant)' },
                  { id: 'sell-order', label: 'Sell Order' },
                  { id: 'buyback', label: 'Buyback %' },
                ] as { id: SaleMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={taxes.saleMode === m.id}
                  onClick={() => setTaxes((prev) => ({ ...prev, saleMode: m.id }))}
                  className={`px-2 py-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                    taxes.saleMode === m.id
                      ? 'bg-amber-500 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {taxes.saleMode !== 'buyback' ? (
                <>
                  <label className="flex items-center gap-1.5 text-xs text-zinc-300">
                    <span className="text-zinc-400">Sales Tax %</span>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      step={0.1}
                      value={taxes.salesTaxPct}
                      onChange={(e) =>
                        setTaxes((prev) => ({
                          ...prev,
                          salesTaxPct: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-16 rounded-md bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 px-2 py-1 text-xs font-mono text-zinc-100"
                    />
                  </label>
                  {taxes.saleMode === 'sell-order' && (
                    <label className="flex items-center gap-1.5 text-xs text-zinc-300">
                      <span className="text-zinc-400">Broker Fee %</span>
                      <input
                        type="number"
                        min={0}
                        max={20}
                        step={0.1}
                        value={taxes.brokerFeePct}
                        onChange={(e) =>
                          setTaxes((prev) => ({
                            ...prev,
                            brokerFeePct: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                        className="w-16 rounded-md bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 px-2 py-1 text-xs font-mono text-zinc-100"
                      />
                    </label>
                  )}
                </>
              ) : (
                <label className="flex items-center gap-2 text-xs text-zinc-300">
                  <span className="text-zinc-400">Tasa de Buyback (% sobre Buy)</span>
                  <input
                    type="number"
                    min={10}
                    max={120}
                    step={1}
                    value={taxes.buybackPct}
                    onChange={(e) =>
                      setTaxes((prev) => ({
                        ...prev,
                        buybackPct: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-16 rounded-md bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 px-2 py-1 text-xs font-mono text-zinc-100"
                  />
                </label>
              )}
            </div>
          </div>
        </div>

        {activeStatus.error && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{activeStatus.error}</span>
            </div>
            {isAllianceStation(selectedStation) && (
              <button
                type="button"
                onClick={() => setIsConfigOpen(true)}
                className="underline font-semibold text-amber-300 hover:text-amber-200 shrink-0"
              >
                Ajustar Goonmetrics / Proxy
              </button>
            )}
          </div>
        )}
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left Column: Material Catalog */}
        <section className="xl:col-span-6 rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden">
          <div className="p-3.5 sm:p-4 border-b border-zinc-800 space-y-3">
            {/* Category Tabs */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
              role="tablist"
              aria-label="Categorías de materiales"
            >
              {MATERIAL_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${
                      isActive
                        ? 'bg-amber-500 text-zinc-950 border-amber-400'
                        : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:text-zinc-100'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Search & Compressed/Raw Toggle */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative flex-1">
                <Search
                  className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Filtrar material (ej. Veldspar, Monazite, C540...)"
                  aria-label="Filtrar materiales del catálogo"
                  className="w-full rounded-lg bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 pl-8 pr-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-500"
                />
              </div>

              {activeCategory !== 'gas' && (
                <div
                  className="inline-flex rounded-lg bg-zinc-900 p-1 border border-zinc-800 shrink-0"
                  role="group"
                  aria-label="Formato de compresión"
                >
                  <button
                    type="button"
                    aria-pressed={compressedFilter === 'compressed'}
                    onClick={() => setCompressedFilter('compressed')}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                      compressedFilter === 'compressed'
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    Comprimido
                  </button>
                  <button
                    type="button"
                    aria-pressed={compressedFilter === 'raw'}
                    onClick={() => setCompressedFilter('raw')}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                      compressedFilter === 'raw'
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    Crudo
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Catalog Items List */}
          <div className="divide-y divide-zinc-800/70 max-h-[560px] overflow-y-auto">
            {filteredCatalog.length === 0 ? (
              <div className="p-8 text-center text-xs text-zinc-400">
                No se encontraron materiales con ese filtro.
              </div>
            ) : (
              filteredCatalog.map((item) => {
                const qty = basketQtyById.get(item.typeId) ?? 0;
                const { unitPrice } = resolveUnitPrice(
                  selectedStation,
                  item.typeId,
                  taxes.saleMode,
                  pricesByStation[selectedStation],
                  manualOverrides
                );
                return (
                  <div
                    key={item.typeId}
                    className={`px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                      qty > 0 ? 'bg-amber-500/5' : 'hover:bg-zinc-900/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={getEveIconUrl(item.typeId)}
                        alt=""
                        width={32}
                        height={32}
                        loading="lazy"
                        className="w-8 h-8 rounded-md bg-zinc-900 border border-zinc-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-zinc-100 truncate">
                          {item.name}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-400">
                          <span>{item.subGroup}</span>
                          <span>·</span>
                          <span className="font-mono">{item.volumeM3} m³</span>
                          <span>·</span>
                          <span className="font-mono text-amber-300/90">
                            {formatUnitPrice(unitPrice)} ISK
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <input
                        type="number"
                        min={0}
                        step={item.category === 'ice' ? 10 : 100}
                        value={qty === 0 ? '' : qty}
                        placeholder="0"
                        aria-label={`Cantidad de ${item.name}`}
                        onChange={(e) => setItemQuantity(item.typeId, Number(e.target.value))}
                        className="w-20 sm:w-24 rounded-md bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 px-2 py-1 text-right text-xs font-mono text-zinc-100 placeholder-zinc-600"
                      />
                      <button
                        type="button"
                        onClick={() => incrementItem(item.typeId, item.category === 'ice' ? 10 : 1000)}
                        title={item.category === 'ice' ? 'Añadir +10' : 'Añadir +1,000'}
                        aria-label={`Añadir unidades de ${item.name}`}
                        className="p-1.5 rounded-md border border-zinc-800 bg-zinc-900 hover:border-amber-500/60 hover:text-amber-300 text-zinc-300 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Right Column: Summary, Basket & Station Comparison */}
        <div className="xl:col-span-6 space-y-5">
          {/* KPI Summary */}
          <SpotlightCard
            tone="amber"
            className="rounded-xl border border-amber-500/40 bg-zinc-950 p-4 sm:p-5 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                  Retorno Neto Estimado · {activeStationMeta.shortName}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-zinc-100 mt-1">
                  {formatIsk(activeSummary.netIsk)}
                </div>
              </div>
              <button
                type="button"
                disabled={activeSummary.lines.length === 0}
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 hover:border-amber-500/60 disabled:opacity-40 text-xs font-semibold text-zinc-200 transition-colors"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Copiado</span>
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    <span>Copiar resumen</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-zinc-800/90">
              <div className="rounded-lg bg-zinc-900/70 border border-zinc-800 p-2.5">
                <div className="text-[10px] font-mono uppercase text-zinc-400">Bruto</div>
                <div className="text-xs sm:text-sm font-mono font-bold text-zinc-100 mt-0.5">
                  {formatIsk(activeSummary.grossIsk, true)}
                </div>
              </div>
              <div className="rounded-lg bg-zinc-900/70 border border-zinc-800 p-2.5">
                <div className="text-[10px] font-mono uppercase text-zinc-400">
                  {taxes.saleMode === 'buyback' ? 'Descuento' : 'Impuestos'}
                </div>
                <div className="text-xs sm:text-sm font-mono font-bold text-rose-300 mt-0.5">
                  -{formatIsk(activeSummary.feeIsk, true)}
                </div>
              </div>
              <div className="rounded-lg bg-zinc-900/70 border border-zinc-800 p-2.5">
                <div className="text-[10px] font-mono uppercase text-zinc-400 flex items-center gap-1">
                  <Box className="w-3 h-3 text-amber-400" aria-hidden="true" />
                  Volumen
                </div>
                <div className="text-xs sm:text-sm font-mono font-bold text-zinc-100 mt-0.5">
                  {formatVolume(activeSummary.totalVolumeM3)}
                </div>
              </div>
              <div className="rounded-lg bg-zinc-900/70 border border-zinc-800 p-2.5">
                <div className="text-[10px] font-mono uppercase text-zinc-400 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                  ISK / m³
                </div>
                <div className="text-xs sm:text-sm font-mono font-bold text-emerald-300 mt-0.5">
                  {activeSummary.avgIskPerM3 > 0
                    ? `${Math.round(activeSummary.avgIskPerM3).toLocaleString('es-ES')}`
                    : '—'}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Selected Materials Basket */}
          <section className="rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <h2 className="text-xs sm:text-sm font-bold text-zinc-100">
                  Cesta de Venta ({activeSummary.lines.length})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {activeStationOverridesCount > 0 && (
                  <button
                    type="button"
                    onClick={clearStationOverrides}
                    className="inline-flex items-center gap-1 text-[11px] text-purple-300 hover:text-purple-200 underline"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Restaurar precios manuales ({activeStationOverridesCount})</span>
                  </button>
                )}
                {basket.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setBasket([])}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] text-zinc-400 hover:text-rose-300 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                    <span>Vaciar</span>
                  </button>
                )}
              </div>
            </div>

            {activeSummary.lines.length === 0 ? (
              <div className="p-6 sm:p-8 text-center space-y-2.5">
                <p className="text-sm font-semibold text-zinc-200">
                  Aún no has seleccionado materiales
                </p>
                <p className="text-xs text-zinc-400 max-w-md mx-auto">
                  Elige Menas, Hielo, Gas o Moon Ores en el panel izquierdo o usa{' '}
                  <strong className="text-amber-300">Pegar desde EVE</strong> para importar directamente tu Mining Hold.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900/70 text-[10px] font-mono uppercase text-zinc-400 border-b border-zinc-800">
                    <tr>
                      <th className="py-2 pl-3.5 pr-2">Material</th>
                      <th className="py-2 px-2 text-right">Cant.</th>
                      <th className="py-2 px-2 text-right">Precio u. (ISK)</th>
                      <th className="py-2 px-2 text-right">Neto</th>
                      <th className="py-2 pl-1 pr-3 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/70">
                    {activeSummary.lines.map((line) => (
                      <tr key={line.item.typeId} className="hover:bg-zinc-900/40">
                        <td className="py-2 pl-3.5 pr-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={getEveIconUrl(line.item.typeId)}
                              alt=""
                              width={22}
                              height={22}
                              className="w-5 h-5 rounded shrink-0 bg-zinc-900"
                              loading="lazy"
                            />
                            <div className="min-w-0">
                              <div className="font-semibold text-zinc-100 truncate max-w-[140px] sm:max-w-[190px]">
                                {line.item.name}
                              </div>
                              <div className="text-[10px] font-mono text-zinc-500">
                                {formatVolume(line.totalVolumeM3)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 px-2 text-right">
                          <input
                            type="number"
                            min={0}
                            value={line.quantity}
                            aria-label={`Editar cantidad de ${line.item.name}`}
                            onChange={(e) => setItemQuantity(line.item.typeId, Number(e.target.value))}
                            className="w-16 sm:w-20 rounded bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 px-1.5 py-1 text-right font-mono text-zinc-100"
                          />
                        </td>
                        <td className="py-2 px-2 text-right">
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={
                              line.isManualOverride
                                ? line.unitPrice
                                : Number(line.unitPrice.toFixed(2))
                            }
                            aria-label={`Precio unitario de ${line.item.name}`}
                            title="Editable: sobrescribe el precio unitario para esta estación"
                            onChange={(e) => handleManualPriceChange(line.item.typeId, e.target.value)}
                            className={`w-20 sm:w-24 rounded px-1.5 py-1 text-right font-mono border ${
                              line.isManualOverride
                                ? 'bg-purple-500/10 border-purple-500/50 text-purple-200'
                                : 'bg-zinc-900 border-zinc-800 focus:border-amber-500/70 text-zinc-200'
                            }`}
                          />
                        </td>
                        <td className="py-2 px-2 text-right font-mono font-semibold text-amber-300 whitespace-nowrap">
                          {formatIsk(line.netIsk, true)}
                        </td>
                        <td className="py-2 pl-1 pr-3 text-right">
                          <button
                            type="button"
                            onClick={() => setItemQuantity(line.item.typeId, 0)}
                            aria-label={`Quitar ${line.item.name}`}
                            className="p-1 rounded text-zinc-500 hover:text-rose-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Multi-Station Comparison */}
          <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs sm:text-sm font-bold text-zinc-100">
                Comparativa Rápida entre Estaciones
              </h2>
              <span className="text-[11px] font-mono text-zinc-400">
                Misma cesta y modalidad
              </span>
            </div>

            <div className="divide-y divide-zinc-800/80 rounded-lg border border-zinc-800 overflow-hidden">
              {STATION_PRESETS.map((station) => {
                const summary = summariesByStation[station.id];
                const isSelected = station.id === selectedStation;
                const diff = summary.netIsk - activeSummary.netIsk;
                const diffPct =
                  activeSummary.netIsk > 0 ? (diff / activeSummary.netIsk) * 100 : 0;
                const badge = getSourceBadgeMeta(statusByStation[station.id].source);

                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setSelectedStation(station.id)}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                      isSelected ? 'bg-amber-500/10' : 'bg-zinc-950 hover:bg-zinc-900/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold truncate ${
                            isSelected ? 'text-amber-300' : 'text-zinc-200'
                          }`}
                        >
                          {station.shortName}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        {station.name}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs sm:text-sm font-mono font-bold text-zinc-100">
                        {formatIsk(summary.netIsk, true)}
                      </div>
                      {!isSelected && activeSummary.netIsk > 0 ? (
                        <div
                          className={`text-[11px] font-mono ${
                            diff >= 0 ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {diff >= 0 ? '+' : ''}
                          {diffPct.toFixed(1)}%
                        </div>
                      ) : (
                        <div className="text-[10px] font-mono text-amber-400">
                          {isSelected ? 'ACTIVA' : '—'}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Modals */}
      <PasteEveModal
        isOpen={isPasteOpen}
        onClose={() => setIsPasteOpen(false)}
        onImport={handlePasteImport}
      />
      <AllianceApiModal
        isOpen={isConfigOpen}
        config={gmConfig}
        onClose={() => setIsConfigOpen(false)}
        onSave={handleSaveConfig}
      />
    </div>
  );
}
