import {
  BookOpen,
  Compass,
  Cpu,
  Flame,
  LayoutDashboard,
  Navigation,
  Orbit,
  Radar,
  Wrench,
} from 'lucide-react';
import {
  ExplorationModuleGroup,
  ExplorationModuleId,
  GuideModuleMeta,
} from '../../types';

export interface ExplorationModuleItem extends GuideModuleMeta<ExplorationModuleId> {
  icon: React.ReactNode;
}

export const EXPLORATION_GUIDE_TITLE =
  'Exploración en Null-Sec, Relic/Data, Deepflow Rifts & Wormholes';
export const EXPLORATION_GUIDE_AUTHOR = 'Iamigo';
export const EXPLORATION_GUIDE_ALIASES = 'IAmiG0 / KamiG0 / RAmiG0';

export const EXPLORATION_GROUP_ORDER: ExplorationModuleGroup[] = [
  'Fundamentos & HUD',
  'Escaneo, WH & Rutas',
  'Sitios & Anomalías',
  'Naves, Fittings & Skills',
];

export const EXPLORATION_MODULES: ExplorationModuleItem[] = [
  {
    id: 'overview',
    slug: 'resumen',
    label: '0. Doctrina & Preparación',
    shortLabel: '0. Doctrina 3 Fragatas',
    group: 'Fundamentos & HUD',
    icon: <Compass className="w-4 h-4" />,
  },
  {
    id: 'interfaces',
    slug: 'interfaces',
    label: '1. Interfaces, Bookmarks & Overview',
    shortLabel: '1. HUD & Bookmarks',
    group: 'Fundamentos & HUD',
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  {
    id: 'scanning',
    slug: 'sondas',
    label: '2. Escaneo de Sondas (Minijuego)',
    shortLabel: '2. Escaneo & Sondas',
    group: 'Escaneo, WH & Rutas',
    icon: <Radar className="w-4 h-4" />,
  },
  {
    id: 'wormholes',
    slug: 'wormholes',
    label: '3. Agujeros de Gusano (Wormholes)',
    shortLabel: '3. Wormholes (WH)',
    group: 'Escaneo, WH & Rutas',
    icon: <Orbit className="w-4 h-4" />,
  },
  {
    id: 'navigation',
    slug: 'navegacion',
    label: '4. Navegación Segura, D-Scan & F10',
    shortLabel: '4. D-Scan & Rutas',
    group: 'Escaneo, WH & Rutas',
    icon: <Navigation className="w-4 h-4" />,
  },
  {
    id: 'hacking',
    slug: 'hacking',
    label: '5. Hackeo de Datos & Reliquias',
    shortLabel: '5. Hackeo Relic/Data',
    group: 'Sitios & Anomalías',
    icon: <Cpu className="w-4 h-4" />,
  },
  {
    id: 'deepflow',
    slug: 'deepflow',
    label: '6. Grietas de Flujo Profundo (Deepflow)',
    shortLabel: '6. Deepflow Rift',
    group: 'Sitios & Anomalías',
    icon: <Flame className="w-4 h-4" />,
  },
  {
    id: 'fittings',
    slug: 'fittings',
    label: '7. Naves & Fittings EFT',
    shortLabel: '7. Naves & Fittings',
    group: 'Naves, Fittings & Skills',
    icon: <Wrench className="w-4 h-4" />,
  },
  {
    id: 'skills',
    slug: 'skills',
    label: '8. Biblia de Skills & Herramientas',
    shortLabel: '8. Skills & Enlaces',
    group: 'Naves, Fittings & Skills',
    icon: <BookOpen className="w-4 h-4" />,
  },
];
