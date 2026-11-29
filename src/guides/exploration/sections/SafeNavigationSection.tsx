import {
  AlertTriangle,
  Compass,
  Map,
  Navigation,
  Radar,
  RotateCcw,
} from 'lucide-react';
import { VisualMode } from '../../../types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { normalizeSearch } from '../../industry/searchIndex';
import { ROUTE_PREFERENCES_COMPARISON, SAFE_JUMP_PROTOCOL_STEPS } from '../data';
import { EXPLORATION_MODULE_KEYWORDS } from '../searchIndex';

interface SafeNavigationSectionProps {
  searchQuery: string;
  visualMode: VisualMode;
  onResetSearch: () => void;
}

const F10_STATISTICS_CHECKLIST = [
  {
    label: 'Naves y Cápsulas Destruidas (1h / 24h)',
    detail:
      'Un pico de cápsulas (pods) destruidas en la última hora suele delatar un gatecamp con burbujas (Interdictors / Smartbombs) en ese sistema.',
  },
  {
    label: 'Jugadores en el Espacio vs. Jugadores Acoplados',
    detail:
      'Compara cuántos pilotos están atracados en estación frente a cuántos están desacoplados en el espacio activo.',
  },
  {
    label: 'Media de Pilotos en los últimos 30 minutos',
    detail:
      'Permite distinguir un sistema habitado de forma permanente de uno donde acaba de cruzar una flota rápida.',
  },
];

export function SafeNavigationSection({
  searchQuery,
  visualMode,
  onResetSearch,
}: SafeNavigationSectionProps) {
  const q = normalizeSearch(searchQuery);
  const matchesNavigation = !q || EXPLORATION_MODULE_KEYWORDS.navigation.includes(q);

  if (!matchesNavigation) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-200">
          No hay coincidencias en Navegación Segura, D-Scan & F10 para &quot;{searchQuery}&quot;.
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
      {/* POR QUÉ EL OVERVIEW NO BASTA Y PREPARACIÓN DEL D-SCAN */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Radar className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Por qué el Overview no Basta: Preparación del D-Scan (360° / 14 UA)</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Confiar únicamente en el Overview con filtro de jugadores para detectar enemigos no
            tiene sentido en una fragata de exploración T1: <strong>una vez que el cazador aparece en tu Overview y te ha agarrado con disruptor o scrambler, ya no hay nada que hacer</strong>. El Overview sirve para warpear rápido hacia lunas y objetos celestes; tu verdadero radar preventivo es el <strong>Escáner Direccional (D-Scan)</strong> combinado con el <strong>Mapa Galáctico (F10)</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <SpotlightCard
            tone="amber"
            className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-1.5"
          >
            <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
              PARÁMETRO 01
            </div>
            <h3 className="text-sm font-bold text-zinc-100">Ángulo a 360° por Defecto</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Mantén el ángulo en 360° para recibir lecturas de amenazas tanto por delante como por
              detrás de la proa de tu nave.
            </p>
          </SpotlightCard>

          <SpotlightCard
            tone="amber"
            className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-1.5"
          >
            <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
              PARÁMETRO 02
            </div>
            <h3 className="text-sm font-bold text-zinc-100">Filtro de Sondas + Naves</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Configurar los filtros del Overview impacta directamente en el D-Scan. Asegúrate de
              que tu perfil activo muestre siempre <strong>Sondas de Combate</strong> y Naves.
            </p>
          </SpotlightCard>

          <SpotlightCard
            tone="amber"
            className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-1.5"
          >
            <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
              PARÁMETRO 03
            </div>
            <h3 className="text-sm font-bold text-zinc-100">Radio de Perch &lt; 14.3 UA</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Nunca saltes a una Gate a ciegas si hay hostiles en Local: haz warp primero a una luna
              o planeta dentro de las 14 UA de la puerta y escanéala desde allí.
            </p>
          </SpotlightCard>
        </div>
      </div>

      {/* TRAZADO DE RUTAS Y CONFIGURACIÓN DE SEGURIDAD */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Trazar y Gestionar Rutas: Set Destination, Waypoints y Avoid System</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Control manual del recorrido entre sistemas y exclusión automática de cuellos de
            botella peligrosos.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <p>
            Abre el buscador del Mapa Galáctico (<code className="text-amber-300">F10</code>),
            introduce el sistema de destino y pulsa <strong>Set Destination</strong>. Revisa los
            sistemas intermedios de la fila: si necesitas desviar el camino por un punto de control
            tuyo, usa <strong>Add Waypoint</strong> y ordena la secuencia en{' '}
            <strong>Gestionar ruta (Manage Route)</strong>.
          </p>
          <p>
            <strong>Evitar Sistemas, Constelaciones y Regiones (Avoid System):</strong> Haz clic
            derecho sobre cualquier sistema con campamento habitual y selecciona{' '}
            <em>Evitar sistema</em>. Quedará registrado en la pestaña{' '}
            <strong>Sistemas excluidos</strong> de la ventana de Gestión de rutas para que el
            autopiloto nunca te trace camino por ahí.
          </p>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="route-prefs-caption"
          className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950"
        >
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <caption id="route-prefs-caption" className="sr-only">
              Modos de preferencia de seguridad en la gestión de rutas
            </caption>
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/70 text-[11px] font-mono uppercase tracking-wider text-zinc-300">
                <th scope="col" className="p-3">
                  Preferencia de Ruta
                </th>
                <th scope="col" className="p-3">
                  Comportamiento del Trazador
                </th>
                <th scope="col" className="p-3">
                  Uso Recomendado en Exploración
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {ROUTE_PREFERENCES_COMPARISON.map((row) => (
                <tr key={row.mode} className="hover:bg-zinc-900/40">
                  <th scope="row" className="p-3 font-mono font-bold text-amber-300 whitespace-nowrap">
                    {row.mode}
                  </th>
                  <td className="p-3 text-zinc-300 leading-relaxed">{row.priority}</td>
                  <td className="p-3 text-zinc-300 leading-relaxed">{row.whenToUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PREPARACIÓN E INTERPRETACIÓN DEL MAPA GALÁCTICO (F10) */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Map className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Preparación e Interpretación del Mapa Galáctico (F10 · Abstract Layout)</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Cambia la vista a <strong>Abstract Layout</strong> para aplanar las líneas de conexión
            entre sistemas y abre el menú <em>Color → Estadísticas</em> en la parte inferior.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {F10_STATISTICS_CHECKLIST.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-1.5"
            >
              <h3 className="text-sm font-bold text-amber-300">{stat.label}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{stat.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-amber-200 leading-relaxed space-y-1">
            <p className="font-bold">
              Importante sobre la latencia de las estadísticas del Mapa Galáctico:
            </p>
            <p>
              Las estadísticas del mapa <strong>no representan una observación instantánea</strong>.
              Los datos pueden presentar retrasos, y las destrucciones registradas durante las
              últimas 24 horas no demuestran que los responsables de esos enfrentamientos continúen
              presentes. <strong>Tampoco asumas que un sistema sin destrucciones recientes está libre de amenazas.</strong>
            </p>
          </div>
        </div>
      </div>

      {/* PROCEDIMIENTO DE SALTO ENTRE SISTEMAS EN 6 PASOS */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Procedimiento Paso a Paso para Saltar entre Sistemas en Null-Sec</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Secuencia operativa combinando Safepoint en warp, perch a 14 UA y lectura de distancia
            exacta en D-Scan antes de tocar la Gate.
          </p>
        </div>

        <ol className="divide-y divide-zinc-800/80 rounded-xl border border-zinc-800 bg-zinc-950">
          {SAFE_JUMP_PROTOCOL_STEPS.map((step) => (
            <li key={step.step} className="p-4 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 self-start shrink-0">
                PASO {step.step}
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-zinc-100">{step.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
