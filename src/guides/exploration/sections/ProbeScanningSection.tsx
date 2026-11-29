import {
  Crosshair,
  Keyboard,
  MousePointerClick,
  Radar,
  RotateCcw,
} from 'lucide-react';
import { VisualMode } from '../../../types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { normalizeSearch } from '../../industry/searchIndex';
import { PROBE_SIGNAL_STAGES, SCANNING_WORKFLOW_STEPS } from '../data';
import { EXPLORATION_MODULE_KEYWORDS } from '../searchIndex';

interface ProbeScanningSectionProps {
  searchQuery: string;
  visualMode: VisualMode;
  onResetSearch: () => void;
}

export function ProbeScanningSection({
  searchQuery,
  visualMode,
  onResetSearch,
}: ProbeScanningSectionProps) {
  const q = normalizeSearch(searchQuery);
  const visibleStages = PROBE_SIGNAL_STAGES.filter(
    (s) =>
      !q ||
      normalizeSearch(
        `${s.visualIndicator} ${s.certaintyGrade} ${s.meaning} ${s.nextAction}`
      ).includes(q)
  );
  const matchesScanning =
    !q || EXPLORATION_MODULE_KEYWORDS.scanning.includes(q) || visibleStages.length > 0;

  if (!matchesScanning) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-200">
          No hay coincidencias en Escaneo de Sondas para &quot;{searchQuery}&quot;.
        </p>
        <button
          type="button"
          onClick={onResetSearch}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Limpiar búsqueda</span>
        </button>
      </div>
    );
  }

  const displayedStages = visibleStages.length > 0 ? visibleStages : PROBE_SIGNAL_STAGES;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* PROTOCOLO DE 7 PASOS DEL ESCANEO CON SONDAS */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Radar className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Procedimiento de Escaneo del Sistema con 8 Sondas de Núcleo</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Desde el triaje inicial comparando IDs contra Bookmarks hasta el guardado final del
            icono verde al 100%.
          </p>
        </div>

        <ol className="divide-y divide-zinc-800/80 rounded-xl border border-zinc-800 bg-zinc-950">
          {SCANNING_WORKFLOW_STEPS.map((item) => (
            <li key={item.step} className="p-4 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 self-start shrink-0">
                PASO {item.step}
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-zinc-100">{item.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* TABLA / TARJETAS DE LOS 5 GRADOS DE CERTEZA SOBRE LA SEÑAL CÓSMICA */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Crosshair className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Identificación del Grado de Certeza sobre la Señal Cósmica</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Qué significa cada figura geométrica roja en el Mapa del Sistema Solar y cómo corregir
            el volumen y posición del cubo en el siguiente análisis.
          </p>
        </div>

        {visualMode === 'dossier' ? (
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="probe-stages-caption"
            className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950"
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <caption id="probe-stages-caption" className="sr-only">
                Grados de certeza de la señal cósmica y acción correctiva de las sondas
              </caption>
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/70 text-[11px] font-mono uppercase tracking-wider text-zinc-300">
                  <th scope="col" className="p-3">
                    Indicador Visual en el Mapa
                  </th>
                  <th scope="col" className="p-3">
                    Grado de Certeza
                  </th>
                  <th scope="col" className="p-3">
                    Interpretación Geométrica
                  </th>
                  <th scope="col" className="p-3">
                    Corrección para el Próximo Análisis
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {displayedStages.map((stage) => (
                  <tr key={stage.id} className="hover:bg-zinc-900/40 align-top">
                    <th scope="row" className="p-3 font-bold text-amber-300">
                      <span className="font-mono text-[10px] text-zinc-400 block">
                        FASE 0{stage.step}
                      </span>
                      {stage.visualIndicator}
                    </th>
                    <td className="p-3 font-mono text-xs text-zinc-200">{stage.certaintyGrade}</td>
                    <td className="p-3 text-zinc-300 text-xs leading-relaxed">{stage.meaning}</td>
                    <td className="p-3 text-emerald-300 text-xs leading-relaxed font-medium">
                      {stage.nextAction}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {displayedStages.map((stage) => (
              <SpotlightCard
                key={stage.id}
                tone="amber"
                className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    FASE 0{stage.step}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">{stage.certaintyGrade}</span>
                </div>
                <h3 className="text-sm font-bold text-amber-300">{stage.visualIndicator}</h3>
                <p className="text-xs text-zinc-300 leading-relaxed">{stage.meaning}</p>
                <div className="pt-2 border-t border-zinc-800/80 text-xs text-emerald-300 leading-relaxed">
                  <strong className="text-zinc-100">Acción:</strong> {stage.nextAction}
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>

      {/* CONTROLES AVANZADOS DE CÁMARA Y TECLADO PARA SEÑALES NIVEL IV Y V */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Técnicas de Precisión para Señales Cósmicas Nivel IV y V</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Cómo evitar el error de perspectiva en el cubo 3D y exprimir la fuerza de escaneo en
            clones Alpha cuando una anomalía se estanca en el 85%–98%.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <kbd className="px-2 py-0.5 rounded bg-zinc-900 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold">
                Doble Clic (Fondo Vacío)
              </kbd>
              <MousePointerClick className="w-4 h-4 text-amber-400" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-bold text-zinc-100">Alternar Planos 2D sin Mareos</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              En vez de girar la cámara con el ratón continuamente, haz clic en el icono de la señal
              para centrar el pivote y luego da <strong>doble clic en el espacio vacío</strong> del
              mapa solar. Alternarás limpio entre vista superior y vista lateral.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <kbd className="px-2 py-0.5 rounded bg-zinc-900 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold">
                Flechas 1D vs. Caras 2D
              </kbd>
            </div>
            <h3 className="text-sm font-bold text-zinc-100">Control del &quot;Cubo con 6 Flechitas&quot;</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Arrastra siempre desde las <strong>flechas del cubo</strong> para moverlo en un solo
              eje del espacio. Arrastrar las caras mueve el cubo en dos dimensiones a la vez y, si
              la cámara no está a 90° exactos, desajustará la profundidad sin que lo notes.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/40 bg-zinc-950 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <kbd className="px-2 py-0.5 rounded bg-zinc-900 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold">
                Ctrl / Shift + Arrastrar
              </kbd>
            </div>
            <h3 className="text-sm font-bold text-amber-300">Superposición para Firmas Nivel 4–5</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Si al radio mínimo (0.25 UA) la señal se niega a pasar al 100%, mantén{' '}
              <strong>Ctrl</strong> para acercar las 8 sondas aún más entre sí hacia el centro, o
              usa <strong>Shift</strong> para posicionar sondas individuales manualmente encima del
              punto rojo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
