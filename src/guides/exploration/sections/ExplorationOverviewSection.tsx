import {
  AlertTriangle,
  ArrowDown,
  ChevronRight,
  Compass,
  Layers,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  CloneFilter,
  ExplorationModuleGroup,
  ExplorationModuleId,
  VisualMode,
} from '../../../types';
import { getExplorationModuleHref } from '../../../router/useHashRoute';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TacticalGridBackground } from '@/components/ui/TacticalGridBackground';
import { normalizeSearch } from '../../industry/searchIndex';
import { EXPLORATION_GROUP_ORDER } from '../index';
import { DOCTRINE_DISCIPLINE_PILLARS, EXPLORATION_CORE_ACTIVITIES } from '../data';
import { EXPLORATION_MODULE_KEYWORDS } from '../searchIndex';

interface ExplorationOverviewSectionProps {
  cloneFilter: CloneFilter;
  searchQuery: string;
  visualMode: VisualMode;
  onResetSearch: () => void;
}

const GROUPED_ROADMAP: {
  group: ExplorationModuleGroup;
  chapters: {
    id: ExplorationModuleId;
    step: string;
    title: string;
    desc: string;
  }[];
}[] = [
  {
    group: 'Fundamentos & HUD',
    chapters: [
      {
        id: 'interfaces',
        step: 'Cap. 1',
        title: 'Interfaces, Bookmarks & Overview',
        desc: 'Límite de 3 carpetas compartidas, separación de Overview en 2 ventanas, filtro de Sondas de Combate y Asset Safety.',
      },
    ],
  },
  {
    group: 'Escaneo, WH & Rutas',
    chapters: [
      {
        id: 'scanning',
        step: 'Cap. 2',
        title: 'Escaneo de Sondas (Minijuego)',
        desc: 'Triaje ID vs Bookmark, los 5 grados de certeza de señal, doble clic en planos 2D y uso de Ctrl/Shift en firmas Nivel IV-V.',
      },
      {
        id: 'wormholes',
        step: 'Cap. 3',
        title: 'Agujeros de Gusano (Wormholes)',
        desc: 'Lectura de Show Info (tiempo y destino HS/LS/Null/C1–C5), prohibición de MWD/AB al cruzar y marcado de regreso.',
      },
      {
        id: 'navigation',
        step: 'Cap. 4',
        title: 'Navegación Segura, D-Scan & F10',
        desc: 'Trazado de rutas, Avoid System, estadísticas del Mapa Galáctico (F10), safepoints en warp y escaneo de puertas a 14 UA.',
      },
    ],
  },
  {
    group: 'Sitios & Anomalías',
    chapters: [
      {
        id: 'hacking',
        step: 'Cap. 5',
        title: 'Hackeo de Datos & Reliquias',
        desc: 'Dificultad de contenedores por nombre, regla del 1 al 5 en nodos vacíos, prioridad contra Virus Suppressor y 4 utilidades.',
      },
      {
        id: 'deepflow',
        step: 'Cap. 6',
        title: 'Grietas de Flujo Profundo (Deepflow)',
        desc: 'Extracción con 2x Small Tractor Beam I en ciclos de 18 minutos (27 contenedores en Null / 21 en HS) bajo el 33% de inestabilidad.',
      },
    ],
  },
  {
    group: 'Naves, Fittings & Skills',
    chapters: [
      {
        id: 'fittings',
        step: 'Cap. 7',
        title: 'Naves & Fittings EFT',
        desc: 'Los fittings de la doctrina (Heron WH, Heron *CScan Sisters, Magnate Relics y Magnate Data) listos para copiar con Alt + F.',
      },
      {
        id: 'skills',
        step: 'Cap. 8',
        title: 'Biblia de Skills & Herramientas',
        desc: 'Límites Alpha vs. Omega en Astrometrics, Archaeology y Hacking, más herramientas externas de mapeo.',
      },
    ],
  },
];

export function ExplorationOverviewSection({
  cloneFilter,
  searchQuery,
  visualMode,
  onResetSearch,
}: ExplorationOverviewSectionProps) {
  const q = normalizeSearch(searchQuery);
  const matchesOverview = !q || EXPLORATION_MODULE_KEYWORDS.overview.includes(q);

  if (!matchesOverview) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-200">
          No hay coincidencias en Doctrina & Preparación para &quot;{searchQuery}&quot;.
        </p>
        <p className="text-xs sm:text-sm text-zinc-400">
          Revisa los contadores en los demás capítulos de la guía o limpia el buscador.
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
      {/* BLOQUE 01: DOCTRINA DE LAS 3 FRAGATAS T1 ESPECIALIZADAS */}
      <div
        className={`relative overflow-hidden border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-5 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <TacticalGridBackground />

        <div className="relative z-10 space-y-5">
          <div className="space-y-2">
            <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Doctrina de las 3 Fragatas T1 Especializadas (Clones Alpha en Null-Sec)</span>
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              En lugar de meter toda tu inversión en una sola fragata multiusos que mezcla módulos
              caros de escaneo con analizadores de reliquias y datos, esta guía divide el trabajo en{' '}
              <strong>3 fragatas de exploración Tech I especializadas</strong> según la actividad:
              una para escanear el sistema (y operar Deepflow Rifts), una para abrir Reliquias y
              otra para abrir Datos.
            </p>
          </div>

          <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-bold text-amber-200 leading-relaxed">
              Al distribuir las fragatas por especialidad reduces el riesgo de fallar los
              contenedores (cada casco monta 2 rigs dedicados a su propio virus) y evitas perder tu
              lanzasondas Sisters (~35M–40M ISK) si te emboscan mientras estás quieto hackeando una
              ruina. Reducir el costo del riesgo por las pérdidas + maximizar rendimiento.
            </p>
          </div>

          {/* Las 4 Actividades Desarrolladas en la Guía */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
              Actividades a Desarrollar & Asignación de Casco
            </h3>

            {visualMode === 'dossier' ? (
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="activities-table-caption"
                className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950"
              >
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <caption id="activities-table-caption" className="sr-only">
                    Actividades de exploración en Null-Sec y fragata T1 asignada
                  </caption>
                  <thead>
                    <tr className="border-b border-zinc-800 bg-zinc-900/70 text-[11px] font-mono uppercase tracking-wider text-zinc-300">
                      <th scope="col" className="p-3">
                        Actividad
                      </th>
                      <th scope="col" className="p-3">
                        Casco Especializado
                      </th>
                      <th scope="col" className="p-3">
                        Módulos & Rigs Clave
                      </th>
                      <th scope="col" className="p-3">
                        Objetivo & Control de Riesgo
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80">
                    {EXPLORATION_CORE_ACTIVITIES.map((act) => (
                      <tr key={act.id} className="hover:bg-zinc-900/40 align-top">
                        <th scope="row" className="p-3 font-bold text-zinc-100 whitespace-nowrap">
                          <div className="text-[10px] font-mono text-amber-400">{act.code}</div>
                          <div>{act.title}</div>
                        </th>
                        <td className="p-3 font-mono text-amber-300 text-xs">{act.frigateRole}</td>
                        <td className="p-3 text-zinc-300 text-xs leading-relaxed">
                          {act.keyModules}
                        </td>
                        <td className="p-3 text-zinc-300 text-xs leading-relaxed space-y-1">
                          <p>{act.objective}</p>
                          <p className="text-zinc-400">{act.riskNote}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {EXPLORATION_CORE_ACTIVITIES.map((act) => (
                  <SpotlightCard
                    key={act.id}
                    tone="amber"
                    className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        {act.code}
                      </span>
                      <span className="text-xs font-mono text-amber-400">{act.frigateRole}</span>
                    </div>
                    <h4 className="text-sm font-bold text-zinc-100">{act.title}</h4>
                    <p className="text-xs font-mono text-zinc-300 bg-zinc-900/70 border border-zinc-800 rounded p-2">
                      {act.keyModules}
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {act.objective}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed pt-1 border-t border-zinc-800/80">
                      {act.riskNote}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            )}
          </div>

          {/* Objetivos y Disciplina de Bookmarks */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>Objetivo Primario: Llenar el Bookmark con Disciplina</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {DOCTRINE_DISCIPLINE_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 space-y-1.5"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                    {pillar.code}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-100">{pillar.title}</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Esquema Visual del Flujo Operativo de Exploración */}
          <figure
            aria-labelledby="exploration-flow-caption"
            className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:p-6 space-y-4"
          >
            <figcaption
              id="exploration-flow-caption"
              className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-800/80"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                Esquema Táctico · Ciclo de Exploración con Fragatas Separadas
              </span>
              <span className="text-[11px] font-mono text-zinc-400">
                Escaneo → Bookmark → Cambio de Casco → Hackeo / Extracción
              </span>
            </figcaption>

            <div className="max-w-3xl mx-auto space-y-3">
              <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-3.5 text-center space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                  Fase 1 · Fragata de Exploración (Heron *CScan Sisters)
                </div>
                <p className="text-xs sm:text-sm text-zinc-200 font-semibold">
                  Salta a safepoint (+100 km) → Lanza 8 sondas Sisters → Revela señales al 100% y
                  guárdalas con su ID en la carpeta compartida de Bookmarks
                </p>
              </div>

              <div className="flex justify-center" aria-hidden="true">
                <ArrowDown className="w-4 h-4 text-amber-400" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-3.5 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase text-emerald-300">
                    Si es Sitio de Reliquias
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-100">
                    Magnate **CRelics Core t1
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Cambia a tu Magnate de ~2.2M ISK con 2x Small Emission Scope Sharpener I y haz
                    warp directo al Bookmark.
                  </p>
                </div>

                <div className="rounded-xl border border-sky-500/40 bg-sky-500/5 p-3.5 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase text-sky-300">
                    Si es Sitio de Datos
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-100">
                    Magnate **CData Core t1
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Cambia a tu Magnate con 2x Small Memetic Algorithm Bank I y Data Analyzer I
                    para abrir Mainframes y Databanks.
                  </p>
                </div>

                <div className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-3.5 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase text-amber-300">
                    Si es Deepflow Rift / WH
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-100">
                    Heron Tractores / Heron WH
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Usa los 2x Small Tractor Beam I sobre la Deepflow Rift, o usa la Heron WH T1
                    barata para cruzar y marcar el otro lado del agujero.
                  </p>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>

      {/* ESCALONES DE CLON EN EXPLORACIÓN (ALPHA VS OMEGA) */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Escalones de Clon en Exploración: Alpha vs. Omega</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Por qué un clon Alpha necesita compensar sus topes de skills con módulos de matriz y
            rigs especializados.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 ${
            cloneFilter === 'all' || cloneFilter === 'expert' ? 'md:grid-cols-2' : ''
          } gap-4`}
        >
          {(cloneFilter === 'all' || cloneFilter === 'alpha' || cloneFilter === 'expert') && (
            <SpotlightCard
              tone="zinc"
              className="rounded-xl border border-zinc-700 bg-zinc-950 p-4 sm:p-5 space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-700">
                    EXPLORACIÓN EN CLON ALPHA
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-400">
                    Sin Cloak · Doctrina 3 Fragatas T1
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed list-disc list-inside">
                  <li>
                    <strong>Sin dispositivo de invisibilidad (Cloaking):</strong> Un clon Alpha no
                    puede entrenar <em>Cloaking</em>. Tu defensa al escanear es situarte en un
                    safepoint a +100 km, mantener el D-Scan a 360° y vigilar Sondas de Combate.
                  </li>
                  <li>
                    <strong>Compensación de Fuerza de Escaneo:</strong> Con <em>Astrometrics III</em>{' '}
                    y <em>Rangefinding II</em>, las firmas de Nivel IV y V exigen equipar la Heron
                    con 4x <em>Scan Rangefinding Array I</em>, 2x{' '}
                    <em>Small Gravity Capacitor Upgrade I</em>, lanzador Sisters y usar posicionado
                    manual con <code className="text-amber-300">Ctrl</code> /{' '}
                    <code className="text-amber-300">Shift</code>.
                  </li>
                  <li>
                    <strong>Analizadores Tech I:</strong> Con <em>Archaeology III</em> y{' '}
                    <em>Hacking III</em>, dedicar una Magnate a Reliquias y otra a Datos te da +20
                    puntos de coherencia de virus gracias a los rigs especializados.
                  </li>
                </ul>
              </div>
              <div className="pt-3 border-t border-zinc-800/80">
                <a
                  href={getExplorationModuleHref('fittings')}
                  className="inline-flex items-center gap-1 py-1 text-xs font-semibold text-amber-400 hover:text-amber-300"
                >
                  <span>Ver los 4 Fittings Alpha T1 de la doctrina</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          )}

          {(cloneFilter === 'all' || cloneFilter === 'omega' || cloneFilter === 'expert') && (
            <SpotlightCard
              tone="amber"
              className="rounded-xl border border-amber-500/40 bg-zinc-950 p-4 sm:p-5 space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    EXPLORACIÓN EN CLON OMEGA
                  </h3>
                  <span className="text-[11px] font-mono text-amber-400">
                    Covert Ops · Cloak II · Analizadores T2
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed list-disc list-inside">
                  <li>
                    <strong>Covert Ops Cloaking Device II:</strong> Permite escanear totalmente
                    invisible en un safepoint y warpear entre puertas con el camuflaje activo en
                    fragatas Tech II (<em>Buzzard, Anathema, Helios, Cheetah</em>) o de facción (
                    <em>Astero, Metamorphosis</em>).
                  </li>
                  <li>
                    <strong>Inmunidad a Burbujas:</strong> Las fragatas Covert Ops T2 pueden montar{' '}
                    <em>Interdiction Nullifier I</em> para escapar de burbujas en gatecamps de
                    Null-Sec y Wormholes.
                  </li>
                  <li>
                    <strong>Analizadores Tech II & Astrometrics V:</strong> Desbloquea{' '}
                    <em>Relic/Data Analyzer II</em> (+10 de ataque de virus adicional) y las 4
                    skills de Astrometrics al Nivel V para resolver firmas Nivel V en dos barridos.
                  </li>
                </ul>
              </div>
              <div className="pt-3 border-t border-zinc-800/80">
                <a
                  href={getExplorationModuleHref('skills')}
                  className="inline-flex items-center gap-1 py-1 text-xs font-semibold text-amber-400 hover:text-amber-300"
                >
                  <span>Comparar topes de Skills Alpha vs. Omega</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          )}
        </div>
      </div>

      {/* HOJA DE RUTA DE LOS 8 CAPÍTULOS TÉCNICOS */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-5 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100">
            Hoja de Ruta · Los 8 Capítulos Técnicos de la Guía
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Desde la configuración obligatoria del HUD y Bookmarks hasta escaneo con sondas,
            wormholes, rutas D-Scan/F10, hackeo, Deepflow Rifts y fittings.
          </p>
        </div>

        <div className="space-y-4">
          {EXPLORATION_GROUP_ORDER.map((groupName) => {
            const phase = GROUPED_ROADMAP.find((g) => g.group === groupName);
            if (!phase) return null;

            return (
              <div key={groupName} className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                  {groupName}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {phase.chapters.map((card) => (
                    <a
                      key={card.id}
                      href={getExplorationModuleHref(card.id)}
                      className="group rounded-xl border border-zinc-800 bg-zinc-950 hover:border-amber-500/50 p-4 flex flex-col justify-between gap-2.5 transition-colors"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                          {card.step}
                        </span>
                        <h4 className="text-sm font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                          {card.title}
                        </h4>
                        <p className="text-xs text-zinc-400 leading-relaxed">{card.desc}</p>
                      </div>
                      <span className="text-[11px] font-semibold text-amber-400 inline-flex items-center gap-1 pt-1">
                        <span>Abrir capítulo</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
