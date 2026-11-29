import {
  AlertOctagon,
  Cpu,
  RotateCcw,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { VisualMode } from '../../../types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { normalizeSearch } from '../../industry/searchIndex';
import {
  CONTAINER_DIFFICULTY_TABLE,
  HACKING_NODES_CATALOG,
  HACKING_UTILITIES_CATALOG,
} from '../data';
import { EXPLORATION_MODULE_KEYWORDS } from '../searchIndex';

interface HackingMinigameSectionProps {
  searchQuery: string;
  visualMode: VisualMode;
  onResetSearch: () => void;
}

export function HackingMinigameSection({
  searchQuery,
  visualMode,
  onResetSearch,
}: HackingMinigameSectionProps) {
  const q = normalizeSearch(searchQuery);
  const visibleCans = CONTAINER_DIFFICULTY_TABLE.filter(
    (c) =>
      !q ||
      normalizeSearch(`${c.dataName} ${c.relicName} ${c.difficulty} ${c.tacticalNote}`).includes(q)
  );
  const visibleNodes = HACKING_NODES_CATALOG.filter(
    (n) =>
      !q ||
      normalizeSearch(
        `${n.name} ${n.category} ${n.statsProfile} ${n.behavior} ${n.counterPlay}`
      ).includes(q)
  );
  const visibleUtils = HACKING_UTILITIES_CATALOG.filter(
    (u) => !q || normalizeSearch(`${u.name} ${u.iconShape} ${u.effect} ${u.bestTarget}`).includes(q)
  );

  const matchesHacking =
    !q ||
    EXPLORATION_MODULE_KEYWORDS.hacking.includes(q) ||
    visibleCans.length > 0 ||
    visibleNodes.length > 0 ||
    visibleUtils.length > 0;

  if (!matchesHacking) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-200">
          No hay coincidencias en Hackeo de Datos & Reliquias para &quot;{searchQuery}&quot;.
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

  const displayedCans = visibleCans.length > 0 ? visibleCans : CONTAINER_DIFFICULTY_TABLE;
  const displayedNodes = visibleNodes.length > 0 ? visibleNodes : HACKING_NODES_CATALOG;
  const displayedUtils = visibleUtils.length > 0 ? visibleUtils : HACKING_UTILITIES_CATALOG;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* REGLAS DE FALLO, DISTANCIA DE 5 KM Y EXCEPCIÓN GHOST/SLEEPER */}
      <div
        className={`border p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier'
            ? 'rounded-lg border-amber-500/40 bg-zinc-950'
            : 'rounded-xl border-zinc-800 bg-zinc-900/60'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Mecánica Base del Minijuego y Consecuencias de Fallar</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            El objetivo es localizar y destruir el <strong>System Core</strong> antes de que la
            coherencia (vida, en la esquina inferior izquierda) de tu virus llegue a cero. Los
            puntos de vida y ataque mejoran con skills (<em>Archaeology / Hacking</em>), rigs
            dedicados (+20 coherencia) y módulos superiores.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
              FRENADO PREVIO (&lt; 5 KM)
            </span>
            <h3 className="text-sm font-bold text-zinc-100">Detén la Nave Antes de Hackear</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Si la ventana del minijuego se cierra (por ejemplo, si tu nave sigue con inercia y se
              aleja a <strong>más de 5 km</strong> del contenedor o si inicias un warp), pierdes el
              intento automáticamente. Frena la fragata (<code className="text-amber-300">Ctrl + Espacio</code>)
              dentro de los 5.000 m antes de activar el analizador.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
              REGLA DE LOS 2 FALLOS
            </span>
            <h3 className="text-sm font-bold text-zinc-100">1er Fallo vs. 2º Fallo</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              En sitios piratas normales de Datos y Reliquias:
              <br />• <strong>Primer fallo:</strong> el contenedor permanece intacto y puedes volver
              a intentarlo.
              <br />• <strong>Segundo fallo:</strong> el contenedor explota y se pierde todo su
              contenido.
            </p>
          </div>

          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-red-300 font-bold">
              ALERTA CRÍTICA
            </span>
            <h3 className="text-sm font-bold text-red-200">No Extrapolar a Ghost Sites / Sleeper</h3>
            <p className="text-xs text-red-200/90 leading-relaxed">
              La regla de los dos intentos <strong>NO aplica en Ghost Sites (Covert Research Facilities) ni en Sleeper Caches</strong>:
              ahí un solo fallo detona el contenedor con daño explosivo letal que destruirá tu
              fragata T1 al instante.
            </p>
          </div>
        </div>
      </div>

      {/* TABLA DE DIFICULTAD DE CONTENEDORES POR NOMBRE */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100">
            Reconocimiento de Dificultad por el Nombre del Contenedor
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Aprende a leer la dificultad antes de abrir el contenedor para saber cuándo reservar la
            máxima concentración.
          </p>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="can-difficulty-caption"
          className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950"
        >
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <caption id="can-difficulty-caption" className="sr-only">
              Dificultad de contenedores de Datos y Reliquias según su nombre en el Overview
            </caption>
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/70 text-[11px] font-mono uppercase tracking-wider text-zinc-300">
                <th scope="col" className="p-3">
                  Contenedor Data
                </th>
                <th scope="col" className="p-3">
                  Contenedor Relic
                </th>
                <th scope="col" className="p-3">
                  Dificultad
                </th>
                <th scope="col" className="p-3">
                  Perfil del Tablero & Nota Táctica
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {displayedCans.map((row) => (
                <tr key={row.dataName} className="hover:bg-zinc-900/40">
                  <th scope="row" className="p-3 font-mono font-bold text-sky-300 whitespace-nowrap">
                    {row.dataName}
                  </th>
                  <td className="p-3 font-mono font-bold text-emerald-300 whitespace-nowrap">
                    {row.relicName}
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <span
                      className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${
                        row.difficulty === 'Difícil'
                          ? 'bg-red-500/15 text-red-300 border-red-500/40'
                          : row.difficulty === 'Media'
                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                          : 'bg-zinc-900 text-zinc-200 border-zinc-700'
                      }`}
                    >
                      {row.difficulty}
                    </span>
                  </td>
                  <td className="p-3 text-zinc-300 text-xs leading-relaxed">
                    <strong className="text-zinc-100">{row.coreCoherenceNote}:</strong>{' '}
                    {row.tacticalNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SISTEMA DE UTILIDADES (LOS 4 SUBSISTEMAS DE APOYO) */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Sistema de Utilidades (Subistemas de Apoyo del Virus)</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Herramientas que recoges al explorar nodos y guardas en tu barra inferior para activarlas
            en el momento exacto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {displayedUtils.map((util) => (
            <SpotlightCard
              key={util.id}
              tone="amber"
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-amber-300">{util.name}</h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                  {util.iconShape}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">{util.effect}</p>
              <p className="text-xs text-zinc-400 leading-relaxed pt-1.5 border-t border-zinc-800/80">
                <strong className="text-emerald-300">Cuándo usarla:</strong> {util.bestTarget}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* TIPOS DE NODO Y PRIORIDAD DE ATAQUE */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Catálogo de Nodos del Tablero, Regla del 4–5 y Prioridad de Eliminación</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Cómo reaccionar ante cada nodo defensivo y cuándo ignorar un camino cuando el nodo vacío
            muestra distancia 4 o 5.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {displayedNodes.map((node) => {
            const isTopPriority = node.id === 'node-suppressor';
            return (
              <div
                key={node.id}
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isTopPriority
                    ? 'border-red-500/50 bg-red-500/5'
                    : 'border-zinc-800 bg-zinc-950'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-zinc-100">{node.name}</h3>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      isTopPriority
                        ? 'bg-red-500/20 text-red-300 border-red-500/40'
                        : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    }`}
                  >
                    {node.priority}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-zinc-400">{node.statsProfile}</div>
                <p className="text-xs text-zinc-300 leading-relaxed">{node.behavior}</p>
                <div className="pt-2 border-t border-zinc-800/80 text-xs text-amber-200 leading-relaxed">
                  <strong>Contra-estrategia:</strong> {node.counterPlay}
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 flex items-start gap-3">
          <AlertOctagon className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-amber-200 leading-relaxed">
            <strong>Regla de lectura en Nodos Vacíos:</strong> Si al abrir un nodo vacío aparece el
            número <strong>4 o 5</strong>, no vale la pena seguir arriesgándose a destapar los nodos
            circundantes de esa esquina; salta a explorar nodos en el lado opuesto del tablero.
          </p>
        </div>
      </div>
    </div>
  );
}
