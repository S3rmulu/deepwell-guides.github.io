import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Box,
  Calculator,
  Check,
  ChevronDown,
  ClipboardCopy,
  ClipboardPaste,
  Coins,
  Layers,
  Loader2,
  MapPin,
  RefreshCw,
  RotateCcw,
  Search,
  Settings2,
  Sparkles,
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
  OreRarityTier,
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
import { QuantityStepper } from './components/QuantityStepper';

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

function getRarityBadgeClass(tier?: OreRarityTier): string {
  switch (tier) {
    case 'grade-2':
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
    case 'grade-3':
      return 'bg-sky-500/15 text-sky-300 border-sky-500/35';
    case 'grade-4':
      return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
    default:
      return 'bg-zinc-800/80 text-zinc-300 border-zinc-700';
  }
}

interface DecimalPercentInputProps {
  value: number;
  min: number;
  max: number;
  onCommit: (nextValue: number) => void;
  className?: string;
}

function DecimalPercentInput({ value, min, max, onCommit, className }: DecimalPercentInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [draft, setDraft] = useState('');
  const [isDirty, setIsDirty] = useState(false);
  const skipCommitOnBlurRef = useRef(false);
  const displayValue = Number.isFinite(value) ? String(value) : '0';

  return (
    <input
      type="text"
      inputMode="decimal"
      autoComplete="off"
      spellCheck={false}
      value={isFocused ? draft : displayValue}
      onFocus={(e) => {
        skipCommitOnBlurRef.current = false;
        setIsFocused(true);
        setIsDirty(false);
        setDraft(displayValue);
        e.currentTarget.select();
      }}
      onChange={(e) => {
        const raw = e.target.value;
        if (!/^\d*[.,]?\d*$/.test(raw)) return;
        skipCommitOnBlurRef.current = false;
        setIsDirty(true);
        setDraft(raw);
      }}
      onBlur={() => {
        setIsFocused(false);
        if (skipCommitOnBlurRef.current) {
          skipCommitOnBlurRef.current = false;
          return;
        }
        if (!isDirty) return;
        setIsDirty(false);
        const normalized = draft.trim().replace(',', '.');
        if (normalized === '' || normalized === '.') {
          if (min === 0) onCommit(0);
          return;
        }
        const parsed = Number(normalized);
        if (!Number.isFinite(parsed)) return;
        onCommit(Math.min(max, Math.max(min, parsed)));
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.currentTarget.blur();
        } else if (e.key === 'Escape') {
          skipCommitOnBlurRef.current = true;
          setIsDirty(false);
          setDraft(displayValue);
          e.currentTarget.blur();
        }
      }}
      className={className}
    />
  );
}

interface InlinePriceInputProps {
  unitPrice: number;
  isManualOverride: boolean;
  ariaLabel: string;
  onCommit: (rawValue: string) => void;
}

function InlinePriceInput({
  unitPrice,
  isManualOverride,
  ariaLabel,
  onCommit,
}: InlinePriceInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [draft, setDraft] = useState('');
  const [isDirty, setIsDirty] = useState(false);
  const skipCommitOnBlurRef = useRef(false);
  const formattedExternal = isManualOverride
    ? String(unitPrice)
    : String(Number(unitPrice.toFixed(2)));

  return (
    <input
      type="text"
      inputMode="decimal"
      autoComplete="off"
      spellCheck={false}
      value={isFocused ? draft : formattedExternal}
      aria-label={ariaLabel}
      title="Editable: sobrescribe el precio unitario para esta estación"
      onFocus={(e) => {
        skipCommitOnBlurRef.current = false;
        setIsFocused(true);
        setIsDirty(false);
        setDraft(formattedExternal);
        e.currentTarget.select();
      }}
      onChange={(e) => {
        const raw = e.target.value;
        if (!/^\d*[.,]?\d*$/.test(raw)) return;
        skipCommitOnBlurRef.current = false;
        setIsDirty(true);
        setDraft(raw);
      }}
      onBlur={() => {
        setIsFocused(false);
        if (skipCommitOnBlurRef.current) {
          skipCommitOnBlurRef.current = false;
          return;
        }
        if (!isDirty) return;
        setIsDirty(false);
        const trimmed = draft.trim().replace(',', '.');
        if (trimmed === '.') return;
        onCommit(trimmed);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.currentTarget.blur();
        } else if (e.key === 'Escape') {
          skipCommitOnBlurRef.current = true;
          setIsDirty(false);
          setDraft(formattedExternal);
          e.currentTarget.blur();
        }
      }}
      className={`compact-control w-20 sm:w-24 rounded px-1.5 py-1 text-right font-mono border ${
        isManualOverride
          ? 'bg-purple-500/10 border-purple-500/50 text-purple-200'
          : 'bg-zinc-900 border-zinc-800 focus:border-amber-500/70 text-zinc-200'
      }`}
    />
  );
}

export function MineralCalculatorPage({ visualMode }: MineralCalculatorPageProps) {
  const [selectedStation, setSelectedStation] = useState<StationId>(() => {
    const saved = readStorage<StationId>(STATION_STORAGE_KEY, 'jita-4-4');
    return saved in STATION_BY_ID ? saved : 'jita-4-4';
  });
  const [activeCategory, setActiveCategory] = useState<MaterialCategory>('ore');
  const [compressedFilter, setCompressedFilter] = useState<'compressed' | 'raw'>('compressed');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [expandedOreFamilies, setExpandedOreFamilies] = useState<Record<string, boolean>>({});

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

  const toggleOreFamily = useCallback((familyKey: string) => {
    setExpandedOreFamilies((prev) => ({
      ...prev,
      [familyKey]: !prev[familyKey],
    }));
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
          const field =
            taxes.saleMode === 'sell-order' || taxes.saleMode === 'buyback' ? 'sell' : 'buy';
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

  // Group catalog items by familyKey across ALL 4 tabs (ore, ice, gas, moon)
  const catalogFamilies = useMemo(() => {
    const wantCompressed = compressedFilter === 'compressed';
    const q = catalogSearch.trim().toLowerCase();

    const grouped = new Map<string, MaterialItem[]>();
    for (const item of MATERIALS_CATALOG) {
      if (item.category !== activeCategory || item.isCompressed !== wantCompressed) continue;
      const key = item.familyKey ?? String(item.typeId);
      const list = grouped.get(key) ?? [];
      list.push(item);
      grouped.set(key, list);
    }

    const families: { familyKey: string; base: MaterialItem; variants: MaterialItem[]; forceOpen: boolean }[] = [];
    for (const [familyKey, variants] of grouped.entries()) {
      const base = variants[0];
      if (!q) {
        families.push({ familyKey, base, variants, forceOpen: false });
        continue;
      }
      const matchingVariants = variants.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.subGroup.toLowerCase().includes(q) ||
          (v.rarityLabel ? v.rarityLabel.toLowerCase().includes(q) : false)
      );
      if (matchingVariants.length > 0) {
        const matchedNonBase = matchingVariants.some((v) => v.typeId !== base.typeId);
        families.push({ familyKey, base, variants, forceOpen: matchedNonBase });
      }
    }
    return families;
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
        : `Buyback (${taxes.buybackPct}% Sell)`;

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
              <span className="text-[11px] font-mono text-zinc-400">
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
                    <DecimalPercentInput
                      value={taxes.salesTaxPct}
                      min={0}
                      max={20}
                      onCommit={(next) =>
                        setTaxes((prev) => ({
                          ...prev,
                          salesTaxPct: next,
                        }))
                      }
                      className="w-16 rounded-md bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 px-2 py-1 text-xs font-mono text-zinc-100"
                    />
                  </label>
                  {taxes.saleMode === 'sell-order' && (
                    <label className="flex items-center gap-1.5 text-xs text-zinc-300">
                      <span className="text-zinc-400">Broker Fee %</span>
                      <DecimalPercentInput
                        value={taxes.brokerFeePct}
                        min={0}
                        max={20}
                        onCommit={(next) =>
                          setTaxes((prev) => ({
                            ...prev,
                            brokerFeePct: next,
                          }))
                        }
                        className="w-16 rounded-md bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 px-2 py-1 text-xs font-mono text-zinc-100"
                      />
                    </label>
                  )}
                </>
              ) : (
                <label className="flex items-center gap-2 text-xs text-zinc-300">
                  <span className="text-zinc-400">Tasa de Buyback (% sobre Sell)</span>
                  <DecimalPercentInput
                    value={taxes.buybackPct}
                    min={10}
                    max={120}
                    onCommit={(next) =>
                      setTaxes((prev) => ({
                        ...prev,
                        buybackPct: next,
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
                className="compact-control underline font-semibold text-amber-300 hover:text-amber-200 shrink-0"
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
            <search className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative flex-1">
                <Search
                  className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Filtrar material o rareza (ej. Dense, Prime, Monazite...)"
                  aria-label="Filtrar materiales del catálogo"
                  className="w-full rounded-lg bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 pl-8 pr-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-500"
                />
              </div>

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
            </search>
          </div>

          {/* Catalog Items List (Unified with Rarity / Variant Sub-Menu across all 4 tabs) */}
          <div className="divide-y divide-zinc-800/70 max-h-[600px] overflow-y-auto">
            {catalogFamilies.length === 0 ? (
              <div className="p-8 text-center text-xs text-zinc-400">
                No se encontraron materiales con ese filtro.
              </div>
            ) : (
              catalogFamilies.map(({ familyKey, base, variants, forceOpen }) => {
                const baseQty = basketQtyById.get(base.typeId) ?? 0;
                const subVariants = variants.slice(1);
                const hasSubmenu = subVariants.length > 0;
                const isOpen = hasSubmenu && (forceOpen || Boolean(expandedOreFamilies[familyKey]));
                const activeSubCount = subVariants.filter(
                  (v) => (basketQtyById.get(v.typeId) ?? 0) > 0
                ).length;
                const { unitPrice: basePrice } = resolveUnitPrice(
                  selectedStation,
                  base.typeId,
                  taxes.saleMode,
                  pricesByStation[selectedStation],
                  manualOverrides
                );
                const submenuId = `rarities-${familyKey}`;
                const isIce = base.category === 'ice';
                const step = isIce ? 10 : 100;
                const quickSteps = isIce ? [10, 100] : [1000, 10000];
                const submenuLabel =
                  base.category === 'ore' || base.category === 'moon' ? 'Rarezas' : 'Variantes';

                return (
                  <div key={familyKey} className="bg-zinc-950">
                    <div
                      className={`px-3.5 py-3 flex items-center justify-between gap-3 transition-colors ${
                        baseQty > 0 || activeSubCount > 0 ? 'bg-amber-500/5' : 'hover:bg-zinc-900/50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <img
                          src={getEveIconUrl(base.typeId)}
                          alt=""
                          width={34}
                          height={34}
                          loading="lazy"
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-zinc-900 border border-zinc-800 shrink-0 mt-0.5"
                        />
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs sm:text-sm font-semibold text-zinc-100 truncate">
                              {base.name}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-400">
                            <span>{base.subGroup}</span>
                            <span>·</span>
                            <span className="font-mono tabular-nums">{base.volumeM3} m³</span>
                            <span>·</span>
                            <span className="font-mono tabular-nums text-amber-300/90">
                              {formatUnitPrice(basePrice)} ISK
                            </span>
                          </div>
                          {hasSubmenu && (
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              aria-controls={submenuId}
                              onClick={() => toggleOreFamily(familyKey)}
                              className={`compact-control inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-semibold transition-colors ${
                                isOpen || activeSubCount > 0
                                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-300'
                                  : 'border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-zinc-700 hover:text-zinc-100'
                              }`}
                            >
                              <Sparkles className="w-3 h-3 text-amber-400" aria-hidden="true" />
                              <span>
                                {submenuLabel} ({subVariants.length})
                              </span>
                              {activeSubCount > 0 && (
                                <span className="px-1 rounded bg-amber-500 text-zinc-950 text-[10px] font-mono font-bold">
                                  {activeSubCount}
                                </span>
                              )}
                              <ChevronDown
                                className={`w-3 h-3 transition-transform duration-150 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0">
                        <QuantityStepper
                          value={baseQty}
                          step={step}
                          quickSteps={quickSteps}
                          label={`Cantidad de ${base.name}`}
                          onChange={(next) => setItemQuantity(base.typeId, next)}
                        />
                      </div>
                    </div>

                    {isOpen && (
                      <div
                        id={submenuId}
                        className="border-t border-zinc-800/80 bg-zinc-900/45 divide-y divide-zinc-800/60"
                      >
                        {subVariants.map((variant) => {
                          const vQty = basketQtyById.get(variant.typeId) ?? 0;
                          const { unitPrice: vPrice } = resolveUnitPrice(
                            selectedStation,
                            variant.typeId,
                            taxes.saleMode,
                            pricesByStation[selectedStation],
                            manualOverrides
                          );
                          return (
                            <div
                              key={variant.typeId}
                              className={`pl-8 pr-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                                vQty > 0 ? 'bg-amber-500/10' : 'hover:bg-zinc-900/70'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <img
                                  src={getEveIconUrl(variant.typeId)}
                                  alt=""
                                  width={26}
                                  height={26}
                                  loading="lazy"
                                  className="w-6 h-6 rounded bg-zinc-950 border border-zinc-800 shrink-0"
                                />
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span
                                      className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border ${getRarityBadgeClass(
                                        variant.rarityTier
                                      )}`}
                                    >
                                      {variant.rarityLabel}
                                    </span>
                                    <span className="text-xs font-medium text-zinc-100 truncate">
                                      {variant.name}
                                    </span>
                                  </div>
                                  <div className="text-[11px] font-mono tabular-nums text-amber-300/85 mt-0.5">
                                    {formatUnitPrice(vPrice)} ISK · {variant.volumeM3} m³
                                  </div>
                                </div>
                              </div>

                              <div className="shrink-0">
                                <QuantityStepper
                                  value={vQty}
                                  step={step}
                                  quickSteps={quickSteps}
                                  label={`Cantidad de ${variant.name}`}
                                  onChange={(next) => setItemQuantity(variant.typeId, next)}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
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
              <div className="flex items-center gap-3">
                {activeStationOverridesCount > 0 && (
                  <button
                    type="button"
                    onClick={clearStationOverrides}
                    className="compact-control inline-flex items-center gap-1 text-[11px] text-purple-300 hover:text-purple-200 underline"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Restaurar precios manuales ({activeStationOverridesCount})</span>
                  </button>
                )}
                {basket.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setBasket([])}
                    className="compact-control inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] text-zinc-400 hover:text-rose-300 transition-colors"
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
                              <div className="text-[10px] font-mono text-zinc-400">
                                {formatVolume(line.totalVolumeM3)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 px-2 text-right">
                          <QuantityStepper
                            compact
                            value={line.quantity}
                            step={line.item.category === 'ice' ? 10 : 100}
                            label={`Editar cantidad de ${line.item.name}`}
                            onChange={(next) => setItemQuantity(line.item.typeId, next)}
                          />
                        </td>
                        <td className="py-2 px-2 text-right">
                          <InlinePriceInput
                            key={`${selectedStation}-${taxes.saleMode}-${line.item.typeId}`}
                            unitPrice={line.unitPrice}
                            isManualOverride={line.isManualOverride}
                            ariaLabel={`Precio unitario de ${line.item.name}`}
                            onCommit={(rawValue) => handleManualPriceChange(line.item.typeId, rawValue)}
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
                            className="compact-control p-1 rounded text-zinc-400 hover:text-rose-400 transition-colors"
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
