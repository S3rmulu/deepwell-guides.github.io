import { AlertTriangle, BookmarkCheck, Orbit, RotateCcw, ShieldAlert } from 'lucide-react';
import { VisualMode } from '../../../types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { normalizeSearch } from '../../industry/searchIndex';
import {
  WORMHOLE_BOOKMARK_FIELDS,
  WORMHOLE_INFO_TRANSLATION,
  WORMHOLE_RESTRICTIONS,
} from '../data';
import { EXPLORATION_MODULE_KEYWORDS } from '../searchIndex';

interface WormholeProtocolsSectionProps {
  searchQuery: string;
  visualMode: VisualMode;
  onResetSearch: () => void;
}

export function WormholeProtocolsSection({
  searchQuery,
  visualMode,
  onResetSearch,
}: WormholeProtocolsSectionProps) {
  const q = normalizeSearch(searchQuery);
  const visibleTranslations = WORMHOLE_INFO_TRANSLATION.filter(
    (t) =>
      !q ||
      normalizeSearch(`${t.inGameText} ${t.destinationCode} ${t.meaning}`).includes(q)
  );
  const matchesWh =
    !q || EXPLORATION_MODULE_KEYWORDS.wormholes.includes(q) || visibleTranslations.length > 0;

  if (!matchesWh) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-200">
          No hay coincidencias en Agujeros de Gusano (Wormholes) para &quot;{searchQuery}&quot;.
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

  const displayedTranslations =
    visibleTranslations.length > 0 ? visibleTranslations : WORMHOLE_INFO_TRANSLATION;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* CÓMO GUARDAR UN WORMHOLE CON INFORMACIÓN REAL (SHOW INFO) */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <BookmarkCheck className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Cómo Guardar un Wormhole en el Bookmark Compartido</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Guardar un agujero de gusano desde el escáner de sondas no basta: hay que warpear a
            100 km hasta verlo en el Overview y abrir su <strong>Ventana de Información (Show Info)</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {WORMHOLE_BOOKMARK_FIELDS.map((item) => (
            <SpotlightCard
              key={item.field}
              tone="amber"
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2.5"
            >
              <h3 className="text-sm font-bold text-amber-300">{item.field}</h3>
              <p className="text-[11px] font-mono text-zinc-400 bg-zinc-900/70 border border-zinc-800 rounded p-2">
                {item.sourceInInfoWindow}
              </p>
              <p className="text-xs text-zinc-300 leading-relaxed">{item.bookmarkRule}</p>
              <div className="pt-2 border-t border-zinc-800/80 text-[11px] font-mono text-emerald-300">
                {item.example}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* TABLA DE TRADUCCIÓN DE LA VENTANA DE INFORMACIÓN DEL WH */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Orbit className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Traducción de Destinos en la Ventana &quot;Show Info&quot; del Wormhole</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Qué etiqueta escribir en el nombre del marcador (conservando el ID de 3 letras y
            borrando &quot;Unstable Wormhole&quot;) según el texto de información.
          </p>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wh-translation-caption"
          className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950"
        >
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <caption id="wh-translation-caption" className="sr-only">
              Traducción del texto de la ventana de información del agujero de gusano a etiquetas de
              Bookmark
            </caption>
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/70 text-[11px] font-mono uppercase tracking-wider text-zinc-300">
                <th scope="col" className="p-3">
                  Texto en Ventana de Información (Show Info)
                </th>
                <th scope="col" className="p-3">
                  Etiqueta en Bookmark
                </th>
                <th scope="col" className="p-3">
                  Tipo de Sistema del Otro Lado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {displayedTranslations.map((row) => (
                <tr key={row.inGameText} className="hover:bg-zinc-900/40">
                  <th scope="row" className="p-3 font-mono text-zinc-200">
                    &quot;...leads into <span className="text-amber-300">{row.inGameText}</span>&quot;
                  </th>
                  <td className="p-3 font-mono font-bold text-amber-400 whitespace-nowrap">
                    {row.destinationCode}
                  </td>
                  <td className="p-3 text-zinc-300 leading-relaxed">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RESTRICCIONES ESTRICTAS EN WORMHOLES */}
      <div
        className={`border p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier'
            ? 'rounded-lg border-amber-500/40 bg-zinc-950'
            : 'rounded-xl border-zinc-800 bg-zinc-900/60'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Restricciones Operativas al Cruzar Agujeros de Gusano</span>
          </h2>
          <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/40">
            DISCIPLINA WH
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {WORMHOLE_RESTRICTIONS.map((rule) => (
            <div
              key={rule.code}
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2"
            >
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                {rule.code}
              </span>
              <h3 className="text-sm font-bold text-zinc-100">{rule.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{rule.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-amber-200 leading-relaxed">
            <strong>Regla de oro al saltar un WH:</strong> Nunca pases al otro lado con el{' '}
            <em>Afterburner</em> ni el <em>Microwarpdrive</em> encendidos (deterioran la masa del
            agujero), y guarda en el Bookmark el punto exacto del WH de regreso{' '}
            <strong>antes de realizar cualquier movimiento</strong> que te aleje de él.
          </p>
        </div>
      </div>
    </div>
  );
}
