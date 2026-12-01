import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Plug,
  RotateCcw,
  Save,
  Server,
  X,
} from 'lucide-react';
import { DEFAULT_GOONMETRICS_CONFIG, extractStationIdFromInput } from '../data/stations';
import { testGoonmetricsConnection } from '../services/marketService';
import { GoonmetricsConfig } from '../types';
import { formatUnitPrice } from '../utils/calculations';

interface AllianceApiModalProps {
  isOpen: boolean;
  config: GoonmetricsConfig;
  onClose: () => void;
  onSave: (nextConfig: GoonmetricsConfig) => void;
}

export function AllianceApiModal({ isOpen, config, onClose, onSave }: AllianceApiModalProps) {
  const [draft, setDraft] = useState<GoonmetricsConfig>(config);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    message: string;
    sampleBuy?: number;
    sampleSell?: number;
    corsLikely?: boolean;
  } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropPointerDownRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(config);
    setTestResult(null);
  }, [isOpen, config]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleStationInput = (key: 'o4t-dracarys' | 'cj6mt-taj-mahgoon', value: string) => {
    const extracted = value.includes('showinfo:') ? extractStationIdFromInput(value) : value.replace(/\s+/g, '');
    setDraft((prev) => ({
      ...prev,
      stationIds: {
        ...prev.stationIds,
        [key]: extracted,
      },
    }));
  };

  const handleFallbackPctChange = (key: 'o4t-dracarys' | 'cj6mt-taj-mahgoon', pctRaw: string) => {
    const num = Number(pctRaw);
    const factor = Number.isFinite(num) && num > 0 ? Math.min(200, num) / 100 : 0.9;
    setDraft((prev) => ({
      ...prev,
      fallbackFactors: {
        ...prev.fallbackFactors,
        [key]: factor,
      },
    }));
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const testId = draft.stationIds['o4t-dracarys'] || draft.stationIds['cj6mt-taj-mahgoon'];
    const res = await testGoonmetricsConnection(draft.endpointUrl, testId);
    setTestResult(res);
    setTesting(false);
  };

  const handleSave = () => {
    const cleaned: GoonmetricsConfig = {
      ...draft,
      endpointUrl: draft.endpointUrl.trim() || DEFAULT_GOONMETRICS_CONFIG.endpointUrl,
      stationIds: {
        'o4t-dracarys': extractStationIdFromInput(draft.stationIds['o4t-dracarys']),
        'cj6mt-taj-mahgoon': extractStationIdFromInput(draft.stationIds['cj6mt-taj-mahgoon']),
      },
    };
    onSave(cleaned);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="Modal"
      aria-labelledby="alliance-api-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (isOpen) onClose();
      }}
      onPointerDown={(e) => {
        backdropPointerDownRef.current = e.target === dialogRef.current;
      }}
      onClick={(e) => {
        const shouldClose = e.target === dialogRef.current && backdropPointerDownRef.current;
        backdropPointerDownRef.current = false;
        if (shouldClose) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl border border-zinc-700 bg-zinc-950 shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        <div className="px-4 sm:px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <h2 id="alliance-api-title" className="text-sm sm:text-base font-bold text-zinc-100">
              Configuración de Goonmetrics &amp; Estructuras Null-Sec
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar configuración"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-5 overflow-y-auto text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-900/60 p-3">
            <div>
              <div className="font-semibold text-zinc-100">Activar consultas a Goonmetrics XML</div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Si falla o hay bloqueo CORS, la calculadora cae automáticamente al % sobre Jita configurado.
              </p>
            </div>
            <label className="inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={draft.enabled}
                onChange={(e) => setDraft((prev) => ({ ...prev, enabled: e.target.checked }))}
                className="sr-only peer"
              />
              <div className="w-10 h-5 bg-zinc-700 rounded-full peer peer-checked:bg-amber-500 relative transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:bg-white after:rounded-full after:transition-all peer-checked:after:translate-x-5" />
            </label>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="gm-endpoint" className="block text-xs font-mono uppercase tracking-wider text-zinc-300">
              URL de Goonmetrics o Cloudflare Worker Proxy
            </label>
            <input
              id="gm-endpoint"
              type="url"
              value={draft.endpointUrl}
              onChange={(e) => setDraft((prev) => ({ ...prev, endpointUrl: e.target.value }))}
              placeholder="https://goonmetrics.apps.goonswarm.org/api/price_data/"
              className="w-full rounded-lg bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 px-3 py-2 text-xs font-mono text-zinc-100"
            />
            <p className="text-[11px] text-zinc-400">
              Si tu navegador bloquea CORS en GitHub Pages, despliega{' '}
              <code className="text-amber-300">workers/goonmetrics-proxy.js</code> en Cloudflare Workers (gratis) y pega
              aquí su URL.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3.5 space-y-3">
              <div>
                <div className="text-xs font-bold text-amber-300">O4T-Z5 - Dracarys. Prime</div>
                <div className="text-[11px] text-zinc-400">Paragon Soul · Keepstar</div>
              </div>
              <div className="space-y-1">
                <label htmlFor="gm-o4t-id" className="block text-[11px] font-mono text-zinc-300">
                  station_id (o pega enlace showinfo:)
                </label>
                <input
                  id="gm-o4t-id"
                  type="text"
                  value={draft.stationIds['o4t-dracarys']}
                  onChange={(e) => handleStationInput('o4t-dracarys', e.target.value)}
                  placeholder="1055007547236"
                  className="w-full rounded-lg bg-zinc-950 border border-zinc-800 focus:border-amber-500/70 px-2.5 py-1.5 text-xs font-mono text-zinc-100"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="gm-o4t-fallback" className="block text-[11px] font-mono text-zinc-300">
                  Fallback sobre Jita (%)
                </label>
                <input
                  id="gm-o4t-fallback"
                  type="number"
                  min={10}
                  max={150}
                  step={1}
                  value={Math.round(draft.fallbackFactors['o4t-dracarys'] * 100)}
                  onChange={(e) => handleFallbackPctChange('o4t-dracarys', e.target.value)}
                  className="w-24 rounded-lg bg-zinc-950 border border-zinc-800 focus:border-amber-500/70 px-2.5 py-1.5 text-xs font-mono text-zinc-100"
                />
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3.5 space-y-3">
              <div>
                <div className="text-xs font-bold text-amber-300">C-J6MT - 1st Taj Mahgoon</div>
                <div className="text-[11px] text-zinc-400">Insmother · DJ&apos;s Retirement Fund</div>
              </div>
              <div className="space-y-1">
                <label htmlFor="gm-cj6mt-id" className="block text-[11px] font-mono text-zinc-300">
                  station_id (o pega enlace showinfo:)
                </label>
                <input
                  id="gm-cj6mt-id"
                  type="text"
                  value={draft.stationIds['cj6mt-taj-mahgoon']}
                  onChange={(e) => handleStationInput('cj6mt-taj-mahgoon', e.target.value)}
                  placeholder="Pega <a href='showinfo:35834//...'>"
                  className="w-full rounded-lg bg-zinc-950 border border-zinc-800 focus:border-amber-500/70 px-2.5 py-1.5 text-xs font-mono text-zinc-100"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="gm-cj6mt-fallback" className="block text-[11px] font-mono text-zinc-300">
                  Fallback sobre Jita (%)
                </label>
                <input
                  id="gm-cj6mt-fallback"
                  type="number"
                  min={10}
                  max={150}
                  step={1}
                  value={Math.round(draft.fallbackFactors['cj6mt-taj-mahgoon'] * 100)}
                  onChange={(e) => handleFallbackPctChange('cj6mt-taj-mahgoon', e.target.value)}
                  className="w-24 rounded-lg bg-zinc-950 border border-zinc-800 focus:border-amber-500/70 px-2.5 py-1.5 text-xs font-mono text-zinc-100"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleTest}
              disabled={testing}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-700 bg-zinc-900 hover:border-amber-500/60 text-xs font-semibold text-zinc-200 transition-colors disabled:opacity-50"
            >
              {testing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" aria-hidden="true" />
              ) : (
                <Plug className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              )}
              <span>Probar conexión con Goonmetrics</span>
            </button>

            <button
              type="button"
              onClick={() => setDraft(DEFAULT_GOONMETRICS_CONFIG)}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restaurar valores por defecto</span>
            </button>
          </div>

          {testResult && (
            <div
              className={`rounded-lg border p-3 text-xs space-y-1 ${
                testResult.ok
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-amber-500/40 bg-amber-500/10 text-amber-200'
              }`}
            >
              <div className="flex items-center gap-1.5 font-semibold">
                {testResult.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                )}
                <span>{testResult.message}</span>
              </div>
              {testResult.ok && (testResult.sampleBuy !== undefined || testResult.sampleSell !== undefined) && (
                <p className="font-mono text-[11px] text-emerald-300/90">
                  Muestra leída — Buy: {formatUnitPrice(testResult.sampleBuy ?? 0)} ISK · Sell:{' '}
                  {formatUnitPrice(testResult.sampleSell ?? 0)} ISK
                </p>
              )}
            </div>
          )}
        </div>

        <div className="px-4 sm:px-5 py-3 border-t border-zinc-800 bg-zinc-900/50 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 rounded-lg border border-zinc-700 bg-zinc-900 text-xs font-semibold text-zinc-300 hover:text-zinc-100 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-xs font-bold text-zinc-950 transition-colors"
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Guardar y actualizar precios</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
