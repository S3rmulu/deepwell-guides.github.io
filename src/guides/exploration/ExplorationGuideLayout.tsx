import { AlertTriangle, ArrowLeft, Search, User, X } from 'lucide-react';
import { RefObject } from 'react';
import {
  CloneFilter,
  ExplorationModuleId,
  FittingItem,
  SkillItem,
  VisualMode,
} from '../../types';
import { getExplorationModuleHref, getHubHref } from '../../router/useHashRoute';
import { WikiPager } from '../../components/layout/WikiPager';
import {
  MobileModuleDrawer,
  MobileModuleDrawerHandle,
} from '../../components/layout/MobileModuleDrawer';
import { MobileBottomNav } from '../../components/layout/MobileBottomNav';
import {
  EXPLORATION_GROUP_ORDER,
  EXPLORATION_GUIDE_ALIASES,
  EXPLORATION_GUIDE_AUTHOR,
  EXPLORATION_GUIDE_TITLE,
  EXPLORATION_MODULES,
} from './index';
import { ExplorationOverviewSection } from './sections/ExplorationOverviewSection';
import { InterfacesBookmarksSection } from './sections/InterfacesBookmarksSection';
import { ProbeScanningSection } from './sections/ProbeScanningSection';
import { WormholeProtocolsSection } from './sections/WormholeProtocolsSection';
import { SafeNavigationSection } from './sections/SafeNavigationSection';
import { HackingMinigameSection } from './sections/HackingMinigameSection';
import { DeepflowRiftSection } from './sections/DeepflowRiftSection';
import { ExplorationFittingsSection } from './sections/ExplorationFittingsSection';
import { ExplorationSkillsSection } from './sections/ExplorationSkillsSection';

interface ExplorationGuideLayoutProps {
  activeModule: ExplorationModuleId;
  cloneFilter: CloneFilter;
  searchQuery: string;
  visualMode: VisualMode;
  invalidSlug?: string;
  onDismissInvalidSlug: () => void;
  matchCounts: Record<ExplorationModuleId, number>;
  fittings: FittingItem[];
  skills: SkillItem[];
  copiedId: string | null;
  copyErrorId: string | null;
  onCopyEft: (id: string, title: string, eft: string) => void;
  onResetFilters: () => void;
  onResetSearch: () => void;
  drawerRef: RefObject<MobileModuleDrawerHandle>;
  isDrawerOpen: boolean;
  onOpenDrawer: () => void;
  onDrawerOpenChange: (open: boolean) => void;
}

export function ExplorationGuideLayout({
  activeModule,
  cloneFilter,
  searchQuery,
  visualMode,
  invalidSlug,
  onDismissInvalidSlug,
  matchCounts,
  fittings,
  skills,
  copiedId,
  copyErrorId,
  onCopyEft,
  onResetFilters,
  onResetSearch,
  drawerRef,
  isDrawerOpen,
  onOpenDrawer,
  onDrawerOpenChange,
}: ExplorationGuideLayoutProps) {
  const hasSearch = searchQuery.trim().length > 0;
  const currentMatches = matchCounts[activeModule] ?? 0;
  const otherModuleMatches = EXPLORATION_MODULES.filter(
    (m) => m.id !== activeModule && (matchCounts[m.id] ?? 0) > 0
  );

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Breadcrumb & Guide Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-zinc-800">
        <div className="space-y-1">
          <a
            href={getHubHref()}
            className="inline-flex items-center gap-1.5 py-1 text-xs text-zinc-400 hover:text-amber-400 transition-colors mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Volver al Índice de Guías</span>
          </a>
          <h1
            className="font-extrabold tracking-tight text-zinc-100 leading-tight"
            style={{ fontSize: 'clamp(1.375rem, 1.05rem + 1.6vw, 1.875rem)' }}
          >
            Exploración en Null-Sec, Relic/Data, Deepflow Rifts &{' '}
            <span className="text-amber-400">Wormholes</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Doctrina de 3 fragatas T1 para jugadores Alpha y Omega: bookmarks, escaneo con sondas,
            wormholes, rutas D-Scan/F10, hackeo y grietas de flujo profundo.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-amber-500/35 bg-amber-500/10 text-xs text-zinc-200 self-start sm:self-center shrink-0">
          <User className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
          <span>
            Guía creada por <strong className="text-amber-300">{EXPLORATION_GUIDE_AUTHOR}</strong>{' '}
            <span className="text-zinc-400 font-mono text-[11px]">({EXPLORATION_GUIDE_ALIASES})</span>
          </span>
        </div>
      </div>

      {/* Aviso si la URL tenía un capítulo desconocido */}
      {invalidSlug && (
        <div
          role="status"
          className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span>
              No existe el capítulo <code className="text-amber-300">{invalidSlug}</code>. Mostrando{' '}
              <strong>{EXPLORATION_MODULES[0].label}</strong>.
            </span>
          </div>
          <button
            type="button"
            onClick={onDismissInvalidSlug}
            aria-label="Cerrar aviso"
            className="compact-control p-1 text-amber-300 hover:text-amber-100 rounded"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Banner de coincidencias transversales cuando hay búsqueda activa */}
      {hasSearch && (otherModuleMatches.length > 0 || currentMatches === 0) && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex flex-wrap items-center gap-2 text-zinc-300">
            <Search className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>
              Coincidencias para <strong className="text-amber-300">&quot;{searchQuery}&quot;</strong>:
            </span>
            {otherModuleMatches.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {otherModuleMatches.map((m) => (
                  <a
                    key={m.id}
                    href={getExplorationModuleHref(m.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-700 hover:border-amber-500/60 text-zinc-200 hover:text-amber-300 transition-colors"
                  >
                    <span>{m.shortLabel}</span>
                    <span className="font-mono tabular-nums text-amber-400">
                      ({matchCounts[m.id]})
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <span className="text-zinc-400">0 resultados en toda la guía.</span>
            )}
          </div>
          <button
            type="button"
            onClick={onResetSearch}
            className="compact-control text-amber-400 hover:text-amber-300 underline font-semibold"
          >
            Limpiar búsqueda
          </button>
        </div>
      )}

      {/* Layout: Sidebar Modular Agrupado (desktop) + Panel de Contenido */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-zinc-950 border border-zinc-800/90 rounded-xl p-3 lg:sticky lg:top-20">
          <nav aria-label="Módulos de la guía de exploración" className="space-y-4">
            {EXPLORATION_GROUP_ORDER.map((groupName) => {
              const items = EXPLORATION_MODULES.filter((m) => m.group === groupName);
              return (
                <div key={groupName} className="space-y-1">
                  <div className="px-3 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    {groupName}
                  </div>
                  <ul className="space-y-1">
                    {items.map((mod) => {
                      const isActive = activeModule === mod.id;
                      const count = matchCounts[mod.id] ?? 0;
                      return (
                        <li key={mod.id}>
                          <a
                            href={getExplorationModuleHref(mod.id)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-left transition-all ${
                              isActive
                                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                                : 'text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100 border border-transparent'
                            }`}
                          >
                            <span
                              className={
                                isActive ? 'text-amber-400 shrink-0' : 'text-zinc-400 shrink-0'
                              }
                              aria-hidden="true"
                            >
                              {mod.icon}
                            </span>
                            <span className="truncate flex-1">{mod.label}</span>
                            {hasSearch && (
                              <span
                                className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded ${
                                  count > 0
                                    ? 'bg-amber-500/20 text-amber-300'
                                    : 'bg-zinc-900 text-zinc-400'
                                }`}
                              >
                                {count}
                              </span>
                            )}
                            {isActive && (
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"
                              />
                            )}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        <section className="lg:col-span-9 space-y-5 sm:space-y-6 min-w-0">
          {activeModule === 'overview' && (
            <ExplorationOverviewSection
              cloneFilter={cloneFilter}
              searchQuery={searchQuery}
              visualMode={visualMode}
              onResetSearch={onResetSearch}
            />
          )}
          {activeModule === 'interfaces' && (
            <InterfacesBookmarksSection
              searchQuery={searchQuery}
              visualMode={visualMode}
              onResetSearch={onResetSearch}
            />
          )}
          {activeModule === 'scanning' && (
            <ProbeScanningSection
              searchQuery={searchQuery}
              visualMode={visualMode}
              onResetSearch={onResetSearch}
            />
          )}
          {activeModule === 'wormholes' && (
            <WormholeProtocolsSection
              searchQuery={searchQuery}
              visualMode={visualMode}
              onResetSearch={onResetSearch}
            />
          )}
          {activeModule === 'navigation' && (
            <SafeNavigationSection
              searchQuery={searchQuery}
              visualMode={visualMode}
              onResetSearch={onResetSearch}
            />
          )}
          {activeModule === 'hacking' && (
            <HackingMinigameSection
              searchQuery={searchQuery}
              visualMode={visualMode}
              onResetSearch={onResetSearch}
            />
          )}
          {activeModule === 'deepflow' && (
            <DeepflowRiftSection
              searchQuery={searchQuery}
              visualMode={visualMode}
              onResetSearch={onResetSearch}
            />
          )}
          {activeModule === 'fittings' && (
            <ExplorationFittingsSection
              fittings={fittings}
              copiedId={copiedId}
              copyErrorId={copyErrorId}
              visualMode={visualMode}
              onCopyEft={onCopyEft}
              onResetFilters={onResetFilters}
            />
          )}
          {activeModule === 'skills' && (
            <ExplorationSkillsSection
              skills={skills}
              cloneFilter={cloneFilter}
              searchQuery={searchQuery}
              visualMode={visualMode}
              onResetFilters={onResetFilters}
            />
          )}

          <WikiPager
            guideId="exploration"
            modules={EXPLORATION_MODULES}
            activeModule={activeModule}
          />
        </section>
      </div>

      <MobileBottomNav
        guideId="exploration"
        modules={EXPLORATION_MODULES}
        activeModule={activeModule}
        isDrawerOpen={isDrawerOpen}
        onOpenDrawer={onOpenDrawer}
      />

      <MobileModuleDrawer
        ref={drawerRef}
        guideId="exploration"
        groupOrder={EXPLORATION_GROUP_ORDER}
        modules={EXPLORATION_MODULES}
        activeModule={activeModule}
        guideTitle={EXPLORATION_GUIDE_TITLE}
        searchQuery={searchQuery}
        matchCounts={matchCounts}
        onOpenChange={onDrawerOpenChange}
      />
    </div>
  );
}
