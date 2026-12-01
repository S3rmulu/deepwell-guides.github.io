export type CloneFilter = 'all' | 'alpha' | 'expert' | 'omega';

export type VisualMode = 'dossier' | 'cards';

export type GuideId = 'mining' | 'industry' | 'exploration';

export type MiningModuleGroup = 'Fundamentos' | 'Flota & Skills' | 'Operaciones & Fittings';
export type IndustryModuleGroup =
  | 'Fundamentos & Planos'
  | 'Producción & Logística'
  | 'Escala T2, Reacciones & Alianza'
  | 'Herramientas & Habilidades';
export type ExplorationModuleGroup =
  | 'Fundamentos & HUD'
  | 'Escaneo, WH & Rutas'
  | 'Sitios & Anomalías'
  | 'Naves, Fittings & Skills';

export type ModuleGroup = MiningModuleGroup | IndustryModuleGroup | ExplorationModuleGroup;

export type MiningModuleId =
  | 'overview'
  | 'mechanics'
  | 'ships'
  | 'skills'
  | 'nullsec'
  | 'specialties'
  | 'fittings';

export type IndustryModuleId =
  | 'overview'
  | 'blueprints'
  | 't1'
  | 'logistics'
  | 'economy'
  | 'workflow'
  | 'reactions'
  | 'alliance'
  | 'tools'
  | 'skills';

export type ExplorationModuleId =
  | 'overview'
  | 'interfaces'
  | 'scanning'
  | 'wormholes'
  | 'navigation'
  | 'hacking'
  | 'deepflow'
  | 'fittings'
  | 'skills';

export type GuideModuleId = MiningModuleId | IndustryModuleId | ExplorationModuleId;

export type ToolId = 'mineral-calculator';

export type WikiRoute =
  | { view: 'hub' }
  | { view: 'tool'; toolId: ToolId }
  | { view: 'guide'; guideId: 'mining'; moduleId: MiningModuleId }
  | { view: 'guide'; guideId: 'industry'; moduleId: IndustryModuleId }
  | { view: 'guide'; guideId: 'exploration'; moduleId: ExplorationModuleId };

export interface GuideModuleMeta<TId extends string = GuideModuleId> {
  id: TId;
  slug: string;
  label: string;
  shortLabel: string;
  group: ModuleGroup;
}

export interface GuideCardItem {
  id: string;
  title: string;
  author?: string;
  category: string;
  status: 'active' | 'coming-soon';
  cloneAccess: 'alpha-omega' | 'omega';
  summary: string;
  readTime: string;
  updatedAt: string;
  tags: string[];
}

export type ShipClass =
  | 'Mining Frigate'
  | 'Mining Destroyer'
  | 'Expedition Frigate'
  | 'Mining Barge'
  | 'Exhumer'
  | 'Industrial Command Ship'
  | 'Capital Industrial Ship'
  | 'Hauler / Logística';

export interface ShipItem {
  name: string;
  typeId: number;
  shipClass: ShipClass;
  secondaryHulls?: { name: string; typeId: number }[];
  tier: string;
  role: string;
  clone: 'alpha-omega' | 'alpha-expert' | 'omega';
  cloneLabel: string;
  cargo: string;
  bonuses: string[];
  requirements: string;
  nullsecNote: string;
}

export interface SkillItem {
  name: string;
  category: string;
  alphaCap: string;
  expertCap?: string;
  omegaCap: string;
  clone: 'alpha-omega' | 'alpha-expert' | 'omega';
  effect: string;
  priority: 'Crítica' | 'Alta' | 'Especializada';
}

export interface FittingItem {
  id: string;
  title: string;
  ship: string;
  typeId: number;
  clone: 'alpha-omega' | 'alpha-expert' | 'omega';
  cloneLabel: string;
  environment: string;
  estimatedCost: string;
  notes: string;
  eft: string;
}

export interface ExpertSystemItem {
  id: string;
  name: string;
  activity: string;
  duration: string;
  plexEstimate: string;
  iskEstimate: string;
  roiNote: string;
  skillsGranted: string[];
  shipsUnlocked: string[];
}

export interface ActivityMatrixItem {
  id: string;
  activity: string;
  iskPerHour: string;
  alphaStatus: string;
  expertStatus: string;
  omegaStatus: string;
  recommendedTier: 'alpha-omega' | 'alpha-expert' | 'omega';
}

export interface ShortcutItem {
  keys: string;
  action: string;
  category: 'Minería & Módulos' | 'Drones' | 'Supervivencia & Navegación' | 'Gestión & Fitting';
  tip: string;
}

export type ShipMiniGuideId = 'crystals' | 'command' | 'stealth' | 'hauling';

export interface MiningCrystalTypeInfo {
  id: 'type-a' | 'type-b' | 'type-c';
  name: string;
  badge: string;
  yieldProfile: string;
  wasteProfile: string;
  bestFor: string;
  warning: string;
}

export interface MiningCrystalGroupItem {
  group: string;
  ores: string;
  skill: string;
  t1Req: string;
  t2Req: string;
  recommendedType: 'Tipo A' | 'Tipo B' | 'Tipo A / B';
  note: string;
}

export interface MiniGuideSkillReq {
  name: string;
  minLevel: string;
  optimalLevel: string;
  clone: 'alpha-omega' | 'alpha-expert' | 'omega';
  role: string;
}

export interface ShipMiniGuideMeta {
  id: ShipMiniGuideId;
  title: string;
  shortLabel: string;
  appliesTo: ShipClass[];
  clone: 'alpha-omega' | 'alpha-expert' | 'omega';
  cloneLabel: string;
  summary: string;
  keyPoints: { title: string; detail: string }[];
  skills: MiniGuideSkillReq[];
  warnings?: string[];
  searchText: string;
}

export interface IndustryStarterProductItem {
  id: string;
  category: 'Drones T1' | 'Munición y Misiles T1' | 'Módulos Frecuentes' | 'Cascos Ligeros T1';
  items: { name: string; typeId: number }[];
  clone: 'alpha-omega' | 'omega';
  rotationNote: string;
  upgradePath: string;
}

export interface IndustryChainTabItem {
  id: 'ham-t2' | 'moon-goo' | 'capitals';
  label: string;
  clone: 'omega';
  title: string;
  inputs: string[];
  facility: string;
  summary: string;
  steps: string[];
}
