import {
  AlertOctagon,
  Eye,
  FolderSync,
  LayoutDashboard,
  Radar,
  RotateCcw,
} from 'lucide-react';
import { VisualMode } from '../../../types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { normalizeSearch } from '../../industry/searchIndex';
import { EXPLORATION_INTERFACES, WARP_AND_STAGING_RULES } from '../data';
import { EXPLORATION_MODULE_KEYWORDS } from '../searchIndex';

interface InterfacesBookmarksSectionProps {
  searchQuery: string;
  visualMode: VisualMode;
  onResetSearch: () => void;
}

const ALWAYS_VISIBLE_UNDOCKED = [
  {
    code: 'HUD-01',
    title: 'D-Scan (Escáner Direccional)',
    detail: 'Siempre desplegado a 360° con filtro que incluya Naves y Sondas de Combate.',
  },
  {
    code: 'HUD-02',
    title: 'Lista de Objetivos Warpeables',
    detail: 'Lunas, planetas, cinturones o anomalías a +150 km para saltar a 100 km de inmediato.',
  },
  {
    code: 'HUD-03',
    title: 'Lista de Estaciones y Puntos de Salto (Gates)',
    detail: 'Separada del ruido de combate para atracar o saltar sin buscar entre contenedores.',
  },
];

export function InterfacesBookmarksSection({
  searchQuery,
  visualMode,
  onResetSearch,
}: InterfacesBookmarksSectionProps) {
  const q = normalizeSearch(searchQuery);
  const matchesInterfaces = !q || EXPLORATION_MODULE_KEYWORDS.interfaces.includes(q);

  if (!matchesInterfaces) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-200">
          No hay coincidencias en Interfaces, Bookmarks & Overview para &quot;{searchQuery}&quot;.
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
      {/* RESTRICCIONES DE INTERFAZ AL ESTAR DESACOPLADO */}
      <div
        className={`border p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier'
            ? 'rounded-lg border-amber-500/40 bg-zinc-950'
            : 'rounded-xl border-zinc-800 bg-zinc-900/60'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Eye className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Restricción de HUD: Siempre Visible al Estar Desacoplado</span>
          </h2>
          <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/40">
            OBLIGATORIO EN ESPACIO
          </span>
        </div>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Ninguna ventana de minijuego, mapa solar o inventario debe tapar jamás estos tres paneles
          mientras tu fragata esté fuera de estación:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ALWAYS_VISIBLE_UNDOCKED.map((item) => (
            <div
              key={item.code}
              className="rounded-lg border border-amber-500/35 bg-amber-500/5 p-3.5 space-y-1.5"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                {item.code}
              </span>
              <h3 className="text-sm font-bold text-zinc-100">{item.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3.5 flex items-start gap-3">
          <Radar className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-red-200 leading-relaxed">
            <strong>Filtro obligatorio de &quot;Sondas&quot;:</strong> Configura en tu Overview y en
            tu D-Scan un filtro capaz de mostrar <strong>Sondas de Combate (Combat Scanner Probes)</strong>.
            Ver sondas de núcleo (Core Scanner Probes) significa que hay otro explorador buscando
            anomalías; ver <strong>Sondas de Combate</strong> significa que están triangulando la
            posición exacta de tu nave para caerte encima.
          </div>
        </div>
      </div>

      {/* LAS INTERFACES CLAVE Y SU CONFIGURACIÓN */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Interfaces a Conocer y Configuración Libre de Ruido Visual</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Cómo conectar las carpetas compartidas de la corporación y dividir el Overview para que
            tu PC y tus ojos reaccionen a tiempo.
          </p>
        </div>

        <div className="space-y-3.5">
          {EXPLORATION_INTERFACES.map((win) => (
            <SpotlightCard
              key={win.id}
              tone={win.alwaysVisibleUndocked ? 'amber' : 'zinc'}
              className={`border border-zinc-800 bg-zinc-950 p-4 sm:p-5 space-y-3 ${
                visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-800/80">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-zinc-100">{win.name}</h3>
                  <kbd className="px-2 py-0.5 rounded bg-zinc-900 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold">
                    {win.shortcut}
                  </kbd>
                </div>
                {win.alwaysVisibleUndocked && (
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    SIEMPRE VISIBLE EN VUELO
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{win.purpose}</p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
                {win.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* CONEXIÓN PASO A PASO DE CARPETAS COMPARTIDAS DE BOOKMARKS */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-bold text-zinc-100 flex items-center gap-2">
            <FolderSync className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Cómo Conectar una Carpeta Compartida de Bookmarks Desconectada</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Recuerda que solo puedes tener activas (online) un máximo de <strong>3 carpetas compartidas</strong>{' '}
            a la vez, además de todas las carpetas personales que quieras.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
          <li className="rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 space-y-1">
            <span className="text-[10px] font-mono text-amber-400 font-bold">PASO 01</span>
            <h3 className="font-bold text-zinc-100">Verifica Permisos de Corporación</h3>
            <p className="text-zinc-300 leading-relaxed">
              Solicita acceso a la carpeta compartida de exploración de tu corporación o alianza.
            </p>
          </li>
          <li className="rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 space-y-1">
            <span className="text-[10px] font-mono text-amber-400 font-bold">PASO 02</span>
            <h3 className="font-bold text-zinc-100">Abre Carpetas con Acceso</h3>
            <p className="text-zinc-300 leading-relaxed">
              En la ventana de Ubicaciones (<code className="text-amber-300">L</code>), despliega el
              menú de <em>Carpetas compartidas</em> y entra al submenú de carpetas con acceso /
              administrador.
            </p>
          </li>
          <li className="rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 space-y-1">
            <span className="text-[10px] font-mono text-amber-400 font-bold">PASO 03</span>
            <h3 className="font-bold text-zinc-100">Conecta y Evita Ruido de Subcarpetas</h3>
            <p className="text-zinc-300 leading-relaxed">
              Pulsa conectar sobre la carpeta. Guarda Data, Relic y Combat en la misma subcarpeta y
              usa carpetas personales offline para tus marcadores privados.
            </p>
          </li>
        </ol>
      </div>

      {/* REGLAS DE WARP Y LOGÍSTICA DE ESTACIONES / ASSET SAFETY */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-bold text-zinc-100 flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Reglas de Warp (150 km / 100 km), Staging en Estaciones y Asset Safety</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Distancias mecánicas de activación de warp y riesgo logístico al repartir fragatas en
            estructuras Upwell de Null-Sec.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {WARP_AND_STAGING_RULES.map((rule) => (
            <div
              key={rule.code}
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-zinc-900 text-amber-300 border border-zinc-700">
                  {rule.code}
                </span>
                <span className="text-xs font-mono font-bold text-amber-400">{rule.metric}</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-100">{rule.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{rule.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
