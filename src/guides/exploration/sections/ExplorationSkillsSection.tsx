import { BookOpen, ExternalLink, RotateCcw, Wrench } from 'lucide-react';
import { CloneFilter, SkillItem, VisualMode } from '../../../types';
import { getCloneBadgeClasses, matchesClone } from '../../../components/ui/cloneBadges';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { normalizeSearch } from '../../industry/searchIndex';
import { EXPLORATION_EXTERNAL_TOOLS, EXPLORATION_SKILLS_BIBLE } from '../data';
import { EXPLORATION_MODULE_KEYWORDS } from '../searchIndex';

interface ExplorationSkillsSectionProps {
  skills: SkillItem[];
  cloneFilter: CloneFilter;
  searchQuery: string;
  visualMode: VisualMode;
  onResetFilters: () => void;
}

const SKILL_CATEGORIES = [
  'Escaneo & Sondas',
  'Hackeo (Reliquias & Datos)',
  'Navegación & Cascos',
  'Supervivencia Avanzada (Omega)',
] as const;

export function ExplorationSkillsSection({
  skills,
  cloneFilter,
  searchQuery,
  visualMode,
  onResetFilters,
}: ExplorationSkillsSectionProps) {
  const q = normalizeSearch(searchQuery);
  const matchesSkillsKeyword = Boolean(q) && EXPLORATION_MODULE_KEYWORDS.skills.includes(q);
  const displayedSkills =
    skills.length > 0
      ? skills
      : matchesSkillsKeyword
      ? EXPLORATION_SKILLS_BIBLE.filter((skill) => matchesClone(skill.clone, cloneFilter))
      : [];

  const visibleTools = EXPLORATION_EXTERNAL_TOOLS.filter(
    (t) => !q || normalizeSearch(`${t.name} ${t.category} ${t.description}`).includes(q)
  );

  if (displayedSkills.length === 0 && visibleTools.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-200">
          Ninguna skill o herramienta de exploración coincide con los filtros actuales.
        </p>
        <p className="text-xs sm:text-sm text-zinc-400">
          Cambia el filtro de Clon o limpia el buscador para ver toda la Biblia de Skills.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Limpiar filtros</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* BIBLIA DE SKILLS DE EXPLORACIÓN */}
      {displayedSkills.length > 0 && (
        <div
          className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-5 ${
            visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
          }`}
        >
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Biblia de Habilidades de Exploración (Límites Alpha vs. Omega)</span>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              En clon Alpha, llegar a los topes gratuitos de <em>Astrometrics</em>,{' '}
              <em>Archaeology</em>, <em>Hacking</em> y <em>Caldari/Amarr Frigate IV</em> es
              obligatorio para no quedarte bloqueado en señales Nivel IV.
            </p>
          </div>

          <div className="space-y-5">
            {SKILL_CATEGORIES.map((categoryName) => {
              const groupSkills = displayedSkills.filter((s) => s.category === categoryName);
              if (groupSkills.length === 0) return null;

              return (
                <section key={categoryName} className="space-y-2.5">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                    {categoryName}
                  </h3>

                  {visualMode === 'dossier' ? (
                    <div className="rounded-lg border border-zinc-800 bg-zinc-950 divide-y divide-zinc-800/80">
                      {groupSkills.map((skill) => (
                        <article
                          key={skill.name}
                          className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-6"
                        >
                          <div className="space-y-1 max-w-2xl">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-sm font-bold text-zinc-100">{skill.name}</h4>
                              <span
                                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getCloneBadgeClasses(
                                  skill.clone
                                )}`}
                              >
                                {skill.clone === 'alpha-omega' ? 'ALPHA & OMEGA' : 'SOLO OMEGA'}
                              </span>
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                                  skill.priority === 'Crítica'
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                    : 'bg-zinc-900 text-zinc-300 border border-zinc-700'
                                }`}
                              >
                                Prioridad {skill.priority}
                              </span>
                            </div>
                            <p className="text-sm text-zinc-300 leading-relaxed">{skill.effect}</p>
                          </div>

                          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-1 gap-1.5 shrink-0 text-xs font-mono border-t lg:border-t-0 pt-2.5 lg:pt-0 border-zinc-800 lg:text-right min-w-[13rem]">
                            <span className="text-zinc-300">
                              Alpha: <strong className="text-zinc-100">{skill.alphaCap}</strong>
                            </span>
                            <span className="text-amber-400">
                              Omega: <strong>{skill.omegaCap}</strong>
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {groupSkills.map((skill) => (
                        <SpotlightCard
                          key={skill.name}
                          tone={skill.clone === 'omega' ? 'amber' : 'emerald'}
                          className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-3"
                        >
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="text-sm font-bold text-zinc-100">{skill.name}</h4>
                              <span
                                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getCloneBadgeClasses(
                                  skill.clone
                                )}`}
                              >
                                {skill.clone === 'alpha-omega' ? 'ALPHA & OMEGA' : 'SOLO OMEGA'}
                              </span>
                            </div>
                            <span
                              className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded ${
                                skill.priority === 'Crítica'
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                  : 'bg-zinc-900 text-zinc-300 border border-zinc-700'
                              }`}
                            >
                              Prioridad {skill.priority}
                            </span>
                            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pt-1">
                              {skill.effect}
                            </p>
                          </div>

                          <div className="pt-2.5 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                            <span className="text-zinc-300">
                              Alpha: <strong className="text-zinc-100">{skill.alphaCap}</strong>
                            </span>
                            <span className="text-amber-400">
                              Omega: <strong>{skill.omegaCap}</strong>
                            </span>
                          </div>
                        </SpotlightCard>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* HERRAMIENTAS EXTERNAS COMPLEMENTARIAS PARA EXPLORADORES */}
      <div
        className={`border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6 space-y-4 ${
          visualMode === 'dossier' ? 'rounded-lg' : 'rounded-xl'
        }`}
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Referencias y Herramientas Externas para Exploración</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Recursos web para consultar clases de sistemas Wormhole, verificar killboards en tu ruta
            y tasar el botín de Reliquias, Datos y Deepflow Rifts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {(visibleTools.length > 0 ? visibleTools : EXPLORATION_EXTERNAL_TOOLS).map((tool) => (
            <a
              key={tool.name}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-800 bg-zinc-950 hover:border-amber-500/50 p-4 flex flex-col justify-between gap-2.5 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                    {tool.category}
                  </span>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-zinc-400 group-hover:text-amber-400 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-sm font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed">{tool.description}</p>
              </div>
              <span className="text-[11px] font-mono text-zinc-400 truncate">{tool.url}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
