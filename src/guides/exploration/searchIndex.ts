import { CloneFilter, ExplorationModuleId, FittingItem, SkillItem } from '../../types';
import { matchesClone } from '../../components/ui/cloneBadges';
import { normalizeSearch } from '../industry/searchIndex';
import {
  CONTAINER_DIFFICULTY_TABLE,
  DEEPFLOW_RIFT_PARAMETERS,
  DOCTRINE_DISCIPLINE_PILLARS,
  EXPLORATION_CORE_ACTIVITIES,
  EXPLORATION_EXTERNAL_TOOLS,
  EXPLORATION_FITTINGS_LIST,
  EXPLORATION_INTERFACES,
  EXPLORATION_SKILLS_BIBLE,
  HACKING_NODES_CATALOG,
  HACKING_UTILITIES_CATALOG,
  PROBE_SIGNAL_STAGES,
  ROUTE_PREFERENCES_COMPARISON,
  SAFE_JUMP_PROTOCOL_STEPS,
  SCANNING_WORKFLOW_STEPS,
  WARP_AND_STAGING_RULES,
  WORMHOLE_BOOKMARK_FIELDS,
  WORMHOLE_INFO_TRANSLATION,
  WORMHOLE_RESTRICTIONS,
} from './data';

export const EXPLORATION_MODULE_KEYWORDS: Record<ExplorationModuleId, string> = {
  overview: normalizeSearch(
    [
      'iamigo kamig0 ramig0 guia exploracion null alphas doctrina 3 fragatas especializadas',
      'reducir costo del riesgo por las perdidas maximizar rendimiento llenar bookmark disciplina temporizadores marcar dos lados wh',
      ...EXPLORATION_CORE_ACTIVITIES.map(
        (a) => `${a.code} ${a.title} ${a.frigateRole} ${a.keyModules} ${a.objective} ${a.riskNote}`
      ),
      ...DOCTRINE_DISCIPLINE_PILLARS.map((p) => `${p.code} ${p.title} ${p.detail}`),
    ].join(' ')
  ),
  interfaces: normalizeSearch(
    [
      'interfaces ubicaciones marcadores bookmark carpetas personales compartidas offline online 3 carpetas',
      'overview configuracion ruido visual dos ventanas objetivos warpeables naves enemigas sondas de combate',
      'restricciones siempre visible desacoplado d-scan warps 150km 100km asset safety seguridad de los bienes low sec',
      ...EXPLORATION_INTERFACES.map(
        (i) => `${i.name} ${i.shortcut} ${i.purpose} ${i.rules.join(' ')}`
      ),
      ...WARP_AND_STAGING_RULES.map((w) => `${w.code} ${w.title} ${w.metric} ${w.detail}`),
    ].join(' ')
  ),
  scanning: normalizeSearch(
    [
      'escaneo sistema sondas minijuego lanzasondas 8 sondas nucleo cubo 6 flechitas analizar',
      'doble click mapa sistema solar ctrl shift nivel 4 nivel 5 x roja esfera difusa aro lineas punteadas dos puntos',
      ...PROBE_SIGNAL_STAGES.map(
        (s) => `${s.visualIndicator} ${s.certaintyGrade} ${s.meaning} ${s.nextAction}`
      ),
      ...SCANNING_WORKFLOW_STEPS.map((s) => `${s.step} ${s.title} ${s.detail}`),
    ].join(' ')
  ),
  wormholes: normalizeSearch(
    [
      'wormholes wh agujeros de gusano guardar bookmark tiempo restante caducidad tipo sistema null hs ls c1-c5',
      'no pasar afterburner microwarpdrive activado deteriora masa desconectarse local safe logoff',
      ...WORMHOLE_BOOKMARK_FIELDS.map(
        (f) => `${f.field} ${f.sourceInInfoWindow} ${f.bookmarkRule} ${f.example}`
      ),
      ...WORMHOLE_INFO_TRANSLATION.map(
        (t) => `${t.inGameText} ${t.destinationCode} ${t.meaning}`
      ),
      ...WORMHOLE_RESTRICTIONS.map((r) => `${r.code} ${r.title} ${r.detail}`),
    ].join(' ')
  ),
  navigation: normalizeSearch(
    [
      'saltar entre sistemas manera segura dscan escaner direccional 360 grados 14ua sondas combate',
      'trazar ruta set destination add waypoint avoid system evitar sistema prefer shorter safer less secure',
      'mapa galactico f10 abstract layout estadisticas naves destruidas capsulas acopladas en el espacio 24 horas 30 minutos safepoint ctrl+b',
      ...ROUTE_PREFERENCES_COMPARISON.map((r) => `${r.mode} ${r.priority} ${r.whenToUse}`),
      ...SAFE_JUMP_PROTOCOL_STEPS.map((s) => `${s.step} ${s.title} ${s.detail}`),
    ].join(' ')
  ),
  hacking: normalizeSearch(
    [
      'anomalia datos reliquias hacking minijuego system core coherencia ataque 5km primer fallo segundo fallo ghost sites sleeper caches',
      'info shard com tower mainframe databank debris rubble remains ruins',
      'self repair kernel rot polymorphic shield secondary vector',
      'nodo vacio 1 al 5 firewall anti-virus virus supressor restoration node data cache punto blanco',
      ...CONTAINER_DIFFICULTY_TABLE.map(
        (c) => `${c.dataName} ${c.relicName} ${c.difficulty} ${c.tacticalNote}`
      ),
      ...HACKING_NODES_CATALOG.map(
        (n) => `${n.name} ${n.category} ${n.statsProfile} ${n.behavior} ${n.counterPlay}`
      ),
      ...HACKING_UTILITIES_CATALOG.map((u) => `${u.name} ${u.iconShape} ${u.effect} ${u.bestTarget}`),
    ].join(' ')
  ),
  deepflow: normalizeSearch(
    [
      'deepflow rift grieta de flujo profundo 2x small tractor beam i 18 minutos inestabilidad 33% 21 contenedores hs 27 contenedores null',
      'tercera oleada npc drones industrializacion fabricacion modulos naves especiales',
      ...DEEPFLOW_RIFT_PARAMETERS.map((p) => `${p.metric} ${p.value} ${p.detail}`),
    ].join(' ')
  ),
  fittings: normalizeSearch(
    'fittings naves fits heron magnate buzzard sisters core probe launcher relic analyzer data analyzer tractor beam eft'
  ),
  skills: normalizeSearch(
    [
      'biblia skills habilidades astrometrics rangefinding pinpointing acquisition hacking archaeology cloaking covert ops',
      ...EXPLORATION_EXTERNAL_TOOLS.map((t) => `${t.name} ${t.category} ${t.description}`),
    ].join(' ')
  ),
};

export function matchesExplorationFittingQuery(
  fit: FittingItem,
  normalizedQuery: string
): boolean {
  if (!normalizedQuery) return true;
  return normalizeSearch(
    `${fit.title} ${fit.ship} ${fit.environment} ${fit.notes} ${fit.eft}`
  ).includes(normalizedQuery);
}

export function matchesExplorationSkillQuery(
  skill: SkillItem,
  normalizedQuery: string
): boolean {
  if (!normalizedQuery) return true;
  return normalizeSearch(`${skill.name} ${skill.category} ${skill.effect}`).includes(
    normalizedQuery
  );
}

export function getExplorationSearchMatches(
  rawQuery: string,
  cloneFilter: CloneFilter
): Record<ExplorationModuleId, number> {
  const q = normalizeSearch(rawQuery);
  if (!q) {
    return {
      overview: 0,
      interfaces: 0,
      scanning: 0,
      wormholes: 0,
      navigation: 0,
      hacking: 0,
      deepflow: 0,
      fittings: 0,
      skills: 0,
    };
  }

  const overviewMatch = EXPLORATION_MODULE_KEYWORDS.overview.includes(q) ? 1 : 0;
  const interfacesMatch = EXPLORATION_MODULE_KEYWORDS.interfaces.includes(q) ? 1 : 0;

  const stageMatches = PROBE_SIGNAL_STAGES.filter((s) =>
    normalizeSearch(`${s.visualIndicator} ${s.certaintyGrade} ${s.meaning} ${s.nextAction}`).includes(
      q
    )
  ).length;
  const scanningMatch = (EXPLORATION_MODULE_KEYWORDS.scanning.includes(q) ? 1 : 0) + stageMatches;

  const whMatches = WORMHOLE_INFO_TRANSLATION.filter((t) =>
    normalizeSearch(`${t.inGameText} ${t.destinationCode} ${t.meaning}`).includes(q)
  ).length;
  const wormholesMatch = (EXPLORATION_MODULE_KEYWORDS.wormholes.includes(q) ? 1 : 0) + whMatches;

  const navigationMatch = EXPLORATION_MODULE_KEYWORDS.navigation.includes(q) ? 1 : 0;

  const nodeMatches = HACKING_NODES_CATALOG.filter((n) =>
    normalizeSearch(`${n.name} ${n.behavior} ${n.counterPlay}`).includes(q)
  ).length;
  const utilMatches = HACKING_UTILITIES_CATALOG.filter((u) =>
    normalizeSearch(`${u.name} ${u.effect} ${u.bestTarget}`).includes(q)
  ).length;
  const canMatches = CONTAINER_DIFFICULTY_TABLE.filter((c) =>
    normalizeSearch(`${c.dataName} ${c.relicName} ${c.difficulty}`).includes(q)
  ).length;
  const hackingMatch =
    (EXPLORATION_MODULE_KEYWORDS.hacking.includes(q) ? 1 : 0) +
    nodeMatches +
    utilMatches +
    canMatches;

  const deepflowMatch = EXPLORATION_MODULE_KEYWORDS.deepflow.includes(q) ? 1 : 0;

  const eligibleFittings = EXPLORATION_FITTINGS_LIST.filter((f) =>
    matchesClone(f.clone, cloneFilter)
  );
  const fittingsCount = eligibleFittings.filter((f) =>
    matchesExplorationFittingQuery(f, q)
  ).length;
  const fittingsKeywordMatch =
    EXPLORATION_MODULE_KEYWORDS.fittings.includes(q) && eligibleFittings.length > 0 ? 1 : 0;

  const eligibleSkills = EXPLORATION_SKILLS_BIBLE.filter((s) =>
    matchesClone(s.clone, cloneFilter)
  );
  const skillsCount = eligibleSkills.filter((s) =>
    matchesExplorationSkillQuery(s, q)
  ).length;
  const skillsKeywordMatch =
    EXPLORATION_MODULE_KEYWORDS.skills.includes(q) && eligibleSkills.length > 0 ? 1 : 0;

  return {
    overview: overviewMatch,
    interfaces: interfacesMatch,
    scanning: scanningMatch,
    wormholes: wormholesMatch,
    navigation: navigationMatch,
    hacking: hackingMatch,
    deepflow: deepflowMatch,
    fittings: fittingsCount > 0 ? fittingsCount : fittingsKeywordMatch,
    skills: skillsCount > 0 ? skillsCount : skillsKeywordMatch,
  };
}
