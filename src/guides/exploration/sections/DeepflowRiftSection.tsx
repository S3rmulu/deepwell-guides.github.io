import { AlertTriangle, Box, Flame, RotateCcw, Timer } from 'lucide-react';
import { VisualMode } from '../../../types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { normalizeSearch } from '../../industry/searchIndex';
import { DEEPFLOW_RIFT_PARAMETERS } from '../data';
import { EXPLORATION_MODULE_KEYWORDS } from '../searchIndex';

interface DeepflowRiftSectionProps {
  searchQuery: string;
  visualMode: VisualMode;
  onResetSearch: () => void;
}

const DEEPFLOW_STEPS = [
  {
    step: '01',
    title: 'Equipa 2x Small Tractor Beam I (Nunca 3)',
    detail:
      'La Heron *CScan Sisters ya incluye 2x Small Tractor Beam I en sus ranuras altas junto al lanzasondas. Llevar un 3er Tractor Beam es una trampa: acumula activaciones por encima del límite seguro y dispara la inestabilidad de la grieta.',
  },
  {
    step: '02',
    title: 'Tarjetea el Wormhole Interno de la Anomalía y Respeta el Ciclo',
    detail:
      'Al llegar a la anomalía verás una grieta/agujero de gusano inestable y un panel con 3 métricas: Inestabilidad, Contenedores recuperados y Tiempo restante (18 minutos). Fija la grieta como objetivo y activa tus 2x Small Tractor Beam I repetidamente respetando el tiempo de ciclo de los módulos.',
  },
  {
    step: '03',
    title: 'Mantén la Inestabilidad por Debajo del 33%',
    detail:
      'Si solo usas 2x Small Tractor Beam I, la inestabilidad se mantiene controlada y no tendrás que preocuparte por ella. Si por exceso de activaciones la inestabilidad supera el 33%, aumenta la probabilidad de que salgan oleadas de drones NPC agresivos que atacan a cualquiera que se acerque. A la tercera oleada NPC, la grieta colapsa y termina la anomalía.',
  },
  {
    step: '04',
    title: 'Recoge los 27 Contenedores en Null-Sec (o 21 en High-Sec)',
    detail:
      'Cada contenedor expulsado por la grieta contiene cajas que puedes abrir en tu inventario. Dentro encontrarás materiales industriales y componentes para la fabricación de módulos de naves especiales. En High-Sec arroja un máximo de 21 contenedores; en sistemas Null-Sec arroja hasta 27 contenedores.',
  },
];

export function DeepflowRiftSection({
  searchQuery,
  visualMode,
  onResetSearch,
}: DeepflowRiftSectionProps) {
  const q = normalizeSearch(searchQuery);
  const matchesDeepflow = !q || EXPLORATION_MODULE_KEYWORDS.deepflow.includes(q);

  if (!matchesDeepflow) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-200">
          No hay coincidencias en Grietas de Flujo Profundo (Deepflow Rift) para &quot;{searchQuery}&quot;.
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

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* PANEL DE PARÁMETROS TÉCNICOS DE DEEPFLOW RIFT */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Señal Cósmica: Anomalía Deepflow Rift (Grieta de Flujo Profundo)</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Extracción espacial con rayos tractores (&quot;pesca abisal&quot;): parámetros de
            duración, límite de inestabilidad del 33% y rendimiento en High-Sec vs. Null-Sec.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {DEEPFLOW_RIFT_PARAMETERS.map((param) => (
            <SpotlightCard
              key={param.metric}
              tone="amber"
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  {param.metric}
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {param.value}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{param.detail}</p>
            </SpotlightCard>
          ))}
        </div>

        <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-red-200 leading-relaxed">
            <strong>La trampa del 3er Tractor Beam (&gt; 33% de Inestabilidad):</strong> Llevar{' '}
            <code>3x Small Tractor Beam I</code> parece acelerar la extracción, pero acumula
            inestabilidad por encima del <strong>33%</strong>. Al rebasar ese umbral salen oleadas
            de naves NPC hostiles que atacan en grid, y al llegar a la <strong>tercera oleada</strong>{' '}
            la grieta se cierra antes de entregarte los 27 contenedores.
          </div>
        </div>
      </div>

      {/* PROCEDIMIENTO DE EXTRACCIÓN PASO A PASO */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
              <Timer className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Protocolo de Extracción durante los 18 Minutos</span>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Cómo operar los 2x Small Tractor Beam I de tu Heron sin despertar las 3 oleadas NPC.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-amber-300">
            <Box className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span>HS: 21 Contenedores · Null: 27 Contenedores</span>
          </span>
        </div>

        <ol className="divide-y divide-zinc-800/80 rounded-xl border border-zinc-800 bg-zinc-950">
          {DEEPFLOW_STEPS.map((item) => (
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
    </div>
  );
}
