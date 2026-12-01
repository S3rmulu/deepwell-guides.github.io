import { MaterialCategory, MaterialItem, OreRarityTier } from '../types';

export const MATERIAL_CATEGORIES: { id: MaterialCategory; label: string; shortLabel: string; description: string }[] = [
  {
    id: 'ore',
    label: 'Menas (Ores)',
    shortLabel: 'Menas',
    description: 'Asteroides de High-Sec, Low-Sec, Null-Sec, Mercoxit y Triglavian con rarezas (+5%, +10%, +15%).',
  },
  {
    id: 'ice',
    label: 'Hielo (Ice)',
    shortLabel: 'Hielo',
    description: 'Bloques de hielo Empire con sus variantes enriquecidas de Null-Sec y hielos especiales.',
  },
  {
    id: 'gas',
    label: 'Gas',
    shortLabel: 'Gas',
    description: 'Fullerites de Wormhole y nubes Booster (Mykoserocin / Cytoserocin), crudos y comprimidos.',
  },
  {
    id: 'moon',
    label: 'Moon Ores',
    shortLabel: 'Moon',
    description: 'Menas lunares R4, R8, R16, R32 y R64 con rarezas (+15% y +100%), crudo y comprimido.',
  },
];

interface VariantSpec {
  typeId: number;
  name: string;
  rarityTier: OreRarityTier;
  rarityLabel: string;
  volumeM3?: number;
  subGroup?: string;
  aliases?: string[];
}

function buildFamily(
  category: MaterialCategory,
  familyKey: string,
  subGroup: string,
  isCompressed: boolean,
  defaultVolumeM3: number,
  variants: VariantSpec[]
): MaterialItem[] {
  return variants.map((v) => ({
    typeId: v.typeId,
    name: v.name,
    category,
    subGroup: v.subGroup ?? subGroup,
    isCompressed,
    volumeM3: v.volumeM3 ?? defaultVolumeM3,
    familyKey,
    rarityTier: v.rarityTier,
    rarityLabel: v.rarityLabel,
    aliases: v.aliases,
  }));
}

// =========================================================================
// MENAS (ASTEROID ORES) — COMPRESSED & RAW
// =========================================================================
const COMPRESSED_ORES: MaterialItem[] = [
  ...buildFamily('ore', 'veldspar', 'High-Sec', true, 0.001, [
    { typeId: 62516, name: 'Compressed Veldspar', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62517, name: 'Compressed Concentrated Veldspar', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Veldspar II-Grade'] },
    { typeId: 62518, name: 'Compressed Dense Veldspar', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Veldspar III-Grade'] },
    { typeId: 62519, name: 'Compressed Stable Veldspar', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Veldspar IV-Grade'] },
  ]),
  ...buildFamily('ore', 'scordite', 'High-Sec', true, 0.0015, [
    { typeId: 62520, name: 'Compressed Scordite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62521, name: 'Compressed Condensed Scordite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Scordite II-Grade'] },
    { typeId: 62522, name: 'Compressed Massive Scordite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Scordite III-Grade'] },
    { typeId: 62523, name: 'Compressed Glossy Scordite', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Scordite IV-Grade'] },
  ]),
  ...buildFamily('ore', 'pyroxeres', 'High-Sec', true, 0.003, [
    { typeId: 62524, name: 'Compressed Pyroxeres', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62525, name: 'Compressed Solid Pyroxeres', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Pyroxeres II-Grade'] },
    { typeId: 62526, name: 'Compressed Viscous Pyroxeres', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Pyroxeres III-Grade'] },
    { typeId: 62527, name: 'Compressed Opulent Pyroxeres', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Pyroxeres IV-Grade'] },
  ]),
  ...buildFamily('ore', 'plagioclase', 'High-Sec', true, 0.0035, [
    { typeId: 62528, name: 'Compressed Plagioclase', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62529, name: 'Compressed Azure Plagioclase', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Plagioclase II-Grade'] },
    { typeId: 62530, name: 'Compressed Rich Plagioclase', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Plagioclase III-Grade'] },
    { typeId: 62531, name: 'Compressed Sparkling Plagioclase', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Plagioclase IV-Grade'] },
  ]),
  ...buildFamily('ore', 'omber', 'Low-Sec', true, 0.006, [
    { typeId: 62532, name: 'Compressed Omber', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62533, name: 'Compressed Silvery Omber', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Omber II-Grade'] },
    { typeId: 62534, name: 'Compressed Golden Omber', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Omber III-Grade'] },
    { typeId: 62535, name: 'Compressed Platinoid Omber', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Omber IV-Grade'] },
  ]),
  ...buildFamily('ore', 'kernite', 'Low-Sec', true, 0.012, [
    { typeId: 62536, name: 'Compressed Kernite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62537, name: 'Compressed Luminous Kernite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Kernite II-Grade'] },
    { typeId: 62538, name: 'Compressed Fiery Kernite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Kernite III-Grade'] },
    { typeId: 62539, name: 'Compressed Resplendent Kernite', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Kernite IV-Grade'] },
  ]),
  ...buildFamily('ore', 'jaspet', 'Low-Sec', true, 0.02, [
    { typeId: 62540, name: 'Compressed Jaspet', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62541, name: 'Compressed Pure Jaspet', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Jaspet II-Grade'] },
    { typeId: 62542, name: 'Compressed Pristine Jaspet', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Jaspet III-Grade'] },
    { typeId: 62543, name: 'Compressed Immaculate Jaspet', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Jaspet IV-Grade'] },
  ]),
  ...buildFamily('ore', 'hemorphite', 'Low-Sec', true, 0.03, [
    { typeId: 62544, name: 'Compressed Hemorphite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62545, name: 'Compressed Vivid Hemorphite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Hemorphite II-Grade'] },
    { typeId: 62546, name: 'Compressed Radiant Hemorphite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Hemorphite III-Grade'] },
    { typeId: 62547, name: 'Compressed Scintillating Hemorphite', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Hemorphite IV-Grade'] },
  ]),
  ...buildFamily('ore', 'hedbergite', 'Low-Sec', true, 0.03, [
    { typeId: 62548, name: 'Compressed Hedbergite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62549, name: 'Compressed Vitric Hedbergite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Hedbergite II-Grade'] },
    { typeId: 62550, name: 'Compressed Glazed Hedbergite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Hedbergite III-Grade'] },
    { typeId: 62551, name: 'Compressed Lustrous Hedbergite', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Hedbergite IV-Grade'] },
  ]),
  ...buildFamily('ore', 'gneiss', 'Null-Sec / WH', true, 0.05, [
    { typeId: 62552, name: 'Compressed Gneiss', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62553, name: 'Compressed Iridescent Gneiss', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Gneiss II-Grade'] },
    { typeId: 62554, name: 'Compressed Prismatic Gneiss', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Gneiss III-Grade'] },
    { typeId: 62555, name: 'Compressed Brilliant Gneiss', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Gneiss IV-Grade'] },
  ]),
  ...buildFamily('ore', 'dark-ochre', 'Null-Sec / WH', true, 0.08, [
    { typeId: 62556, name: 'Compressed Dark Ochre', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62557, name: 'Compressed Onyx Ochre', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Dark Ochre II-Grade'] },
    { typeId: 62558, name: 'Compressed Obsidian Ochre', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Dark Ochre III-Grade'] },
    { typeId: 62559, name: 'Compressed Jet Ochre', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Dark Ochre IV-Grade'] },
  ]),
  ...buildFamily('ore', 'crokite', 'Null-Sec / WH', true, 0.16, [
    { typeId: 62560, name: 'Compressed Crokite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62561, name: 'Compressed Sharp Crokite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Crokite II-Grade'] },
    { typeId: 62562, name: 'Compressed Crystalline Crokite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Crokite III-Grade'] },
    { typeId: 62563, name: 'Compressed Pellucid Crokite', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Crokite IV-Grade'] },
  ]),
  ...buildFamily('ore', 'bistot', 'Null-Sec', true, 0.16, [
    { typeId: 62564, name: 'Compressed Bistot', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62565, name: 'Compressed Triclinic Bistot', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Bistot II-Grade'] },
    { typeId: 62566, name: 'Compressed Monoclinic Bistot', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Bistot III-Grade'] },
    { typeId: 62567, name: 'Compressed Cubic Bistot', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Bistot IV-Grade'] },
  ]),
  ...buildFamily('ore', 'arkonor', 'Null-Sec', true, 0.16, [
    { typeId: 62568, name: 'Compressed Arkonor', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62569, name: 'Compressed Crimson Arkonor', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Arkonor II-Grade'] },
    { typeId: 62570, name: 'Compressed Prime Arkonor', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Arkonor III-Grade'] },
    { typeId: 62571, name: 'Compressed Flawless Arkonor', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Arkonor IV-Grade'] },
  ]),
  ...buildFamily('ore', 'spodumain', 'Null-Sec', true, 0.16, [
    { typeId: 62572, name: 'Compressed Spodumain', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62573, name: 'Compressed Bright Spodumain', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Spodumain II-Grade'] },
    { typeId: 62574, name: 'Compressed Gleaming Spodumain', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Spodumain III-Grade'] },
    { typeId: 62575, name: 'Compressed Dazzling Spodumain', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Spodumain IV-Grade'] },
  ]),
  ...buildFamily('ore', 'mercoxit', 'Null-Sec (Morphite)', true, 0.4, [
    { typeId: 62586, name: 'Compressed Mercoxit', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62587, name: 'Compressed Magma Mercoxit', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Mercoxit II-Grade'] },
    { typeId: 62588, name: 'Compressed Vitreous Mercoxit', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Mercoxit III-Grade'] },
  ]),
  ...buildFamily('ore', 'bezdnacine', 'Triglavian / Null', true, 0.16, [
    { typeId: 62576, name: 'Compressed Bezdnacine', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62577, name: 'Compressed Abyssal Bezdnacine', rarityTier: 'grade-2', rarityLabel: '+5%' },
    { typeId: 62578, name: 'Compressed Hadal Bezdnacine', rarityTier: 'grade-3', rarityLabel: '+10%' },
  ]),
  ...buildFamily('ore', 'rakovene', 'Triglavian / Null', true, 0.16, [
    { typeId: 62579, name: 'Compressed Rakovene', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62580, name: 'Compressed Abyssal Rakovene', rarityTier: 'grade-2', rarityLabel: '+5%' },
    { typeId: 62581, name: 'Compressed Hadal Rakovene', rarityTier: 'grade-3', rarityLabel: '+10%' },
  ]),
  ...buildFamily('ore', 'talassonite', 'Triglavian / Null', true, 0.16, [
    { typeId: 62582, name: 'Compressed Talassonite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 62583, name: 'Compressed Abyssal Talassonite', rarityTier: 'grade-2', rarityLabel: '+5%' },
    { typeId: 62584, name: 'Compressed Hadal Talassonite', rarityTier: 'grade-3', rarityLabel: '+10%' },
  ]),
  ...buildFamily('ore', 'mordunium', 'Sov Null-Sec', true, 0.001, [
    { typeId: 75275, name: 'Compressed Mordunium', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 75276, name: 'Compressed Mordunium II-Grade', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Compressed Plum Mordunium'] },
    { typeId: 75277, name: 'Compressed Mordunium III-Grade', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Compressed Prize Mordunium'] },
    { typeId: 75278, name: 'Compressed Mordunium IV-Grade', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Compressed Plunder Mordunium'] },
  ]),
];

const RAW_ORES: MaterialItem[] = [
  ...buildFamily('ore', 'veldspar', 'High-Sec', false, 0.1, [
    { typeId: 1230, name: 'Veldspar', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17470, name: 'Concentrated Veldspar', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Veldspar II-Grade'] },
    { typeId: 17471, name: 'Dense Veldspar', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Veldspar III-Grade'] },
    { typeId: 46689, name: 'Stable Veldspar', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Veldspar IV-Grade'] },
  ]),
  ...buildFamily('ore', 'scordite', 'High-Sec', false, 0.15, [
    { typeId: 1228, name: 'Scordite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17463, name: 'Condensed Scordite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Scordite II-Grade'] },
    { typeId: 17464, name: 'Massive Scordite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Scordite III-Grade'] },
    { typeId: 46687, name: 'Glossy Scordite', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Scordite IV-Grade'] },
  ]),
  ...buildFamily('ore', 'pyroxeres', 'High-Sec', false, 0.3, [
    { typeId: 1224, name: 'Pyroxeres', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17459, name: 'Solid Pyroxeres', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Pyroxeres II-Grade'] },
    { typeId: 17460, name: 'Viscous Pyroxeres', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Pyroxeres III-Grade'] },
    { typeId: 46686, name: 'Opulent Pyroxeres', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Pyroxeres IV-Grade'] },
  ]),
  ...buildFamily('ore', 'plagioclase', 'High-Sec', false, 0.35, [
    { typeId: 18, name: 'Plagioclase', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17455, name: 'Azure Plagioclase', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Plagioclase II-Grade'] },
    { typeId: 17456, name: 'Rich Plagioclase', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Plagioclase III-Grade'] },
    { typeId: 46685, name: 'Sparkling Plagioclase', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Plagioclase IV-Grade'] },
  ]),
  ...buildFamily('ore', 'omber', 'Low-Sec', false, 0.6, [
    { typeId: 1227, name: 'Omber', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17867, name: 'Silvery Omber', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Omber II-Grade'] },
    { typeId: 17868, name: 'Golden Omber', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Omber III-Grade'] },
  ]),
  ...buildFamily('ore', 'kernite', 'Low-Sec', false, 1.2, [
    { typeId: 20, name: 'Kernite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17452, name: 'Luminous Kernite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Kernite II-Grade'] },
    { typeId: 17453, name: 'Fiery Kernite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Kernite III-Grade'] },
  ]),
  ...buildFamily('ore', 'jaspet', 'Low-Sec', false, 2.0, [
    { typeId: 1226, name: 'Jaspet', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17448, name: 'Pure Jaspet', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Jaspet II-Grade'] },
    { typeId: 17449, name: 'Pristine Jaspet', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Jaspet III-Grade'] },
  ]),
  ...buildFamily('ore', 'hemorphite', 'Low-Sec', false, 3.0, [
    { typeId: 1231, name: 'Hemorphite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17444, name: 'Vivid Hemorphite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Hemorphite II-Grade'] },
    { typeId: 17445, name: 'Radiant Hemorphite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Hemorphite III-Grade'] },
  ]),
  ...buildFamily('ore', 'hedbergite', 'Low-Sec', false, 3.0, [
    { typeId: 21, name: 'Hedbergite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17440, name: 'Vitric Hedbergite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Hedbergite II-Grade'] },
    { typeId: 17441, name: 'Glazed Hedbergite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Hedbergite III-Grade'] },
  ]),
  ...buildFamily('ore', 'gneiss', 'Null-Sec / WH', false, 5.0, [
    { typeId: 1229, name: 'Gneiss', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17865, name: 'Iridescent Gneiss', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Gneiss II-Grade'] },
    { typeId: 17866, name: 'Prismatic Gneiss', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Gneiss III-Grade'] },
    { typeId: 46679, name: 'Brilliant Gneiss', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Gneiss IV-Grade'] },
  ]),
  ...buildFamily('ore', 'dark-ochre', 'Null-Sec / WH', false, 8.0, [
    { typeId: 1232, name: 'Dark Ochre', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17436, name: 'Onyx Ochre', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Dark Ochre II-Grade'] },
    { typeId: 17437, name: 'Obsidian Ochre', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Dark Ochre III-Grade'] },
    { typeId: 46675, name: 'Jet Ochre', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Dark Ochre IV-Grade'] },
  ]),
  ...buildFamily('ore', 'crokite', 'Null-Sec / WH', false, 16.0, [
    { typeId: 1225, name: 'Crokite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17432, name: 'Sharp Crokite', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Crokite II-Grade'] },
    { typeId: 17433, name: 'Crystalline Crokite', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Crokite III-Grade'] },
    { typeId: 46677, name: 'Pellucid Crokite', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Crokite IV-Grade'] },
  ]),
  ...buildFamily('ore', 'bistot', 'Null-Sec', false, 16.0, [
    { typeId: 1223, name: 'Bistot', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17428, name: 'Triclinic Bistot', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Bistot II-Grade'] },
    { typeId: 17429, name: 'Monoclinic Bistot', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Bistot III-Grade'] },
    { typeId: 46676, name: 'Cubic Bistot', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Bistot IV-Grade'] },
  ]),
  ...buildFamily('ore', 'arkonor', 'Null-Sec', false, 16.0, [
    { typeId: 22, name: 'Arkonor', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17425, name: 'Crimson Arkonor', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Arkonor II-Grade'] },
    { typeId: 17426, name: 'Prime Arkonor', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Arkonor III-Grade'] },
    { typeId: 46678, name: 'Flawless Arkonor', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Arkonor IV-Grade'] },
  ]),
  ...buildFamily('ore', 'spodumain', 'Null-Sec', false, 16.0, [
    { typeId: 19, name: 'Spodumain', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17466, name: 'Bright Spodumain', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Spodumain II-Grade'] },
    { typeId: 17467, name: 'Gleaming Spodumain', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Spodumain III-Grade'] },
    { typeId: 46688, name: 'Dazzling Spodumain', rarityTier: 'grade-4', rarityLabel: '+15%', aliases: ['Spodumain IV-Grade'] },
  ]),
  ...buildFamily('ore', 'mercoxit', 'Null-Sec (Morphite)', false, 40.0, [
    { typeId: 11396, name: 'Mercoxit', rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: 17869, name: 'Magma Mercoxit', rarityTier: 'grade-2', rarityLabel: '+5%', aliases: ['Mercoxit II-Grade'] },
    { typeId: 17870, name: 'Vitreous Mercoxit', rarityTier: 'grade-3', rarityLabel: '+10%', aliases: ['Mercoxit III-Grade'] },
  ]),
  ...buildFamily('ore', 'bezdnacine', 'Triglavian / Null', false, 16.0, [
    { typeId: 52316, name: 'Bezdnacine', rarityTier: 'base', rarityLabel: 'Base (0%)' },
  ]),
  ...buildFamily('ore', 'rakovene', 'Triglavian / Null', false, 16.0, [
    { typeId: 52315, name: 'Rakovene', rarityTier: 'base', rarityLabel: 'Base (0%)' },
  ]),
  ...buildFamily('ore', 'talassonite', 'Triglavian / Null', false, 16.0, [
    { typeId: 52306, name: 'Talassonite', rarityTier: 'base', rarityLabel: 'Base (0%)' },
  ]),
  ...buildFamily('ore', 'mordunium', 'Sov Null-Sec', false, 0.1, [
    { typeId: 74521, name: 'Mordunium', rarityTier: 'base', rarityLabel: 'Base (0%)' },
  ]),
];

// =========================================================================
// HIELO (ICE) — COMPRESSED (100 m³) & RAW (1,000 m³)
// =========================================================================
const COMPRESSED_ICE: MaterialItem[] = [
  ...buildFamily('ice', 'ice-amarr', 'Amarr (Helium)', true, 100, [
    { typeId: 28434, name: 'Compressed Clear Icicle', rarityTier: 'base', rarityLabel: 'Empire' },
    { typeId: 28436, name: 'Compressed Enriched Clear Icicle', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
  ]),
  ...buildFamily('ice', 'ice-minmatar', 'Minmatar (Hydrogen)', true, 100, [
    { typeId: 28438, name: 'Compressed Glacial Mass', rarityTier: 'base', rarityLabel: 'Empire' },
    { typeId: 28442, name: 'Compressed Smooth Glacial Mass', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
  ]),
  ...buildFamily('ice', 'ice-gallente', 'Gallente (Oxygen)', true, 100, [
    { typeId: 28433, name: 'Compressed Blue Ice', rarityTier: 'base', rarityLabel: 'Empire' },
    { typeId: 28443, name: 'Compressed Thick Blue Ice', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
  ]),
  ...buildFamily('ice', 'ice-caldari', 'Caldari (Nitrogen)', true, 100, [
    { typeId: 28444, name: 'Compressed White Glaze', rarityTier: 'base', rarityLabel: 'Empire' },
    { typeId: 28441, name: 'Compressed Pristine White Glaze', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
  ]),
  ...buildFamily('ice', 'ice-special', 'Hielo Especial (Combustible / Stront)', true, 100, [
    { typeId: 28439, name: 'Compressed Glare Crust', rarityTier: 'base', rarityLabel: 'Base' },
    { typeId: 28435, name: 'Compressed Dark Glitter', rarityTier: 'grade-2', rarityLabel: 'Low / Null' },
    { typeId: 28437, name: 'Compressed Gelidus', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
    { typeId: 28440, name: 'Compressed Krystallos', rarityTier: 'grade-4', rarityLabel: 'Raro (Null)' },
  ]),
];

const RAW_ICE: MaterialItem[] = [
  ...buildFamily('ice', 'ice-amarr', 'Amarr (Helium)', false, 1000, [
    { typeId: 16262, name: 'Clear Icicle', rarityTier: 'base', rarityLabel: 'Empire' },
    { typeId: 17978, name: 'Enriched Clear Icicle', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
  ]),
  ...buildFamily('ice', 'ice-minmatar', 'Minmatar (Hydrogen)', false, 1000, [
    { typeId: 16263, name: 'Glacial Mass', rarityTier: 'base', rarityLabel: 'Empire' },
    { typeId: 17977, name: 'Smooth Glacial Mass', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
  ]),
  ...buildFamily('ice', 'ice-gallente', 'Gallente (Oxygen)', false, 1000, [
    { typeId: 16264, name: 'Blue Ice', rarityTier: 'base', rarityLabel: 'Empire' },
    { typeId: 17975, name: 'Thick Blue Ice', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
  ]),
  ...buildFamily('ice', 'ice-caldari', 'Caldari (Nitrogen)', false, 1000, [
    { typeId: 16265, name: 'White Glaze', rarityTier: 'base', rarityLabel: 'Empire' },
    { typeId: 17976, name: 'Pristine White Glaze', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
  ]),
  ...buildFamily('ice', 'ice-special', 'Hielo Especial (Combustible / Stront)', false, 1000, [
    { typeId: 16266, name: 'Glare Crust', rarityTier: 'base', rarityLabel: 'Base' },
    { typeId: 16267, name: 'Dark Glitter', rarityTier: 'grade-2', rarityLabel: 'Low / Null' },
    { typeId: 16268, name: 'Gelidus', rarityTier: 'grade-3', rarityLabel: 'Null-Sec' },
    { typeId: 16269, name: 'Krystallos', rarityTier: 'grade-4', rarityLabel: 'Raro (Null)' },
  ]),
];

// =========================================================================
// GAS — COMPRESSED (1/10 volume) & RAW
// =========================================================================
const COMPRESSED_GAS: MaterialItem[] = [
  ...buildFamily('gas', 'gas-fullerite-low', 'Fullerite WH (C50 / C60 / C70)', true, 0.1, [
    { typeId: 62399, name: 'Compressed Fullerite-C50', rarityTier: 'base', rarityLabel: 'C50', volumeM3: 0.1 },
    { typeId: 62397, name: 'Compressed Fullerite-C60', rarityTier: 'grade-2', rarityLabel: 'C60', volumeM3: 0.1 },
    { typeId: 62398, name: 'Compressed Fullerite-C70', rarityTier: 'grade-3', rarityLabel: 'C70', volumeM3: 0.1 },
  ]),
  ...buildFamily('gas', 'gas-fullerite-mid', 'Fullerite WH (C28 / C32 / C72 / C84)', true, 0.2, [
    { typeId: 62402, name: 'Compressed Fullerite-C28', rarityTier: 'base', rarityLabel: 'C28', volumeM3: 0.2 },
    { typeId: 62403, name: 'Compressed Fullerite-C72', rarityTier: 'grade-2', rarityLabel: 'C72', volumeM3: 0.2 },
    { typeId: 62400, name: 'Compressed Fullerite-C84', rarityTier: 'grade-3', rarityLabel: 'C84', volumeM3: 0.2 },
    { typeId: 62404, name: 'Compressed Fullerite-C32', rarityTier: 'grade-4', rarityLabel: 'C32', volumeM3: 0.5 },
  ]),
  ...buildFamily('gas', 'gas-fullerite-high', 'Fullerite WH (C320 / C540 · C5-C6)', true, 0.5, [
    { typeId: 62406, name: 'Compressed Fullerite-C320', rarityTier: 'grade-3', rarityLabel: 'C320', volumeM3: 0.5 },
    { typeId: 62405, name: 'Compressed Fullerite-C540', rarityTier: 'grade-4', rarityLabel: 'C540', volumeM3: 1.0 },
  ]),
  ...buildFamily('gas', 'gas-amber', 'Booster Gas · Amber', true, 1.0, [
    { typeId: 62377, name: 'Compressed Amber Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 62396, name: 'Compressed Amber Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-azure', 'Booster Gas · Azure', true, 1.0, [
    { typeId: 62379, name: 'Compressed Azure Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 62386, name: 'Compressed Azure Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-celadon', 'Booster Gas · Celadon', true, 1.0, [
    { typeId: 62380, name: 'Compressed Celadon Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 62387, name: 'Compressed Celadon Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-golden', 'Booster Gas · Golden', true, 1.0, [
    { typeId: 62381, name: 'Compressed Golden Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 62390, name: 'Compressed Golden Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-lime', 'Booster Gas · Lime', true, 1.0, [
    { typeId: 62382, name: 'Compressed Lime Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 62391, name: 'Compressed Lime Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-malachite', 'Booster Gas · Malachite', true, 1.0, [
    { typeId: 62383, name: 'Compressed Malachite Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 62392, name: 'Compressed Malachite Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-vermilion', 'Booster Gas · Vermilion', true, 1.0, [
    { typeId: 62384, name: 'Compressed Vermilion Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)', aliases: ['Compressed Vermillion Mykoserocin'] },
    { typeId: 62393, name: 'Compressed Vermilion Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)', aliases: ['Compressed Vermillion Cytoserocin'] },
  ]),
  ...buildFamily('gas', 'gas-viridian', 'Booster Gas · Viridian', true, 1.0, [
    { typeId: 62385, name: 'Compressed Viridian Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 62394, name: 'Compressed Viridian Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
];

const RAW_GAS: MaterialItem[] = [
  ...buildFamily('gas', 'gas-fullerite-low', 'Fullerite WH (C50 / C60 / C70)', false, 1, [
    { typeId: 30370, name: 'Fullerite-C50', rarityTier: 'base', rarityLabel: 'C50', volumeM3: 1 },
    { typeId: 30371, name: 'Fullerite-C60', rarityTier: 'grade-2', rarityLabel: 'C60', volumeM3: 1 },
    { typeId: 30372, name: 'Fullerite-C70', rarityTier: 'grade-3', rarityLabel: 'C70', volumeM3: 1 },
  ]),
  ...buildFamily('gas', 'gas-fullerite-mid', 'Fullerite WH (C28 / C32 / C72 / C84)', false, 2, [
    { typeId: 30375, name: 'Fullerite-C28', rarityTier: 'base', rarityLabel: 'C28', volumeM3: 2 },
    { typeId: 30373, name: 'Fullerite-C72', rarityTier: 'grade-2', rarityLabel: 'C72', volumeM3: 2 },
    { typeId: 30374, name: 'Fullerite-C84', rarityTier: 'grade-3', rarityLabel: 'C84', volumeM3: 2 },
    { typeId: 30376, name: 'Fullerite-C32', rarityTier: 'grade-4', rarityLabel: 'C32', volumeM3: 5 },
  ]),
  ...buildFamily('gas', 'gas-fullerite-high', 'Fullerite WH (C320 / C540 · C5-C6)', false, 5, [
    { typeId: 30377, name: 'Fullerite-C320', rarityTier: 'grade-3', rarityLabel: 'C320', volumeM3: 5 },
    { typeId: 30378, name: 'Fullerite-C540', rarityTier: 'grade-4', rarityLabel: 'C540', volumeM3: 10 },
  ]),
  ...buildFamily('gas', 'gas-amber', 'Booster Gas · Amber', false, 10, [
    { typeId: 28694, name: 'Amber Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 25268, name: 'Amber Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-azure', 'Booster Gas · Azure', false, 10, [
    { typeId: 28695, name: 'Azure Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 25279, name: 'Azure Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-celadon', 'Booster Gas · Celadon', false, 10, [
    { typeId: 28696, name: 'Celadon Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 25275, name: 'Celadon Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-golden', 'Booster Gas · Golden', false, 10, [
    { typeId: 28697, name: 'Golden Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 25273, name: 'Golden Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-lime', 'Booster Gas · Lime', false, 10, [
    { typeId: 28698, name: 'Lime Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 25277, name: 'Lime Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-malachite', 'Booster Gas · Malachite', false, 10, [
    { typeId: 28699, name: 'Malachite Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 25276, name: 'Malachite Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
  ...buildFamily('gas', 'gas-vermilion', 'Booster Gas · Vermilion', false, 10, [
    { typeId: 28700, name: 'Vermilion Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)', aliases: ['Vermillion Mykoserocin'] },
    { typeId: 25278, name: 'Vermilion Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)', aliases: ['Vermillion Cytoserocin'] },
  ]),
  ...buildFamily('gas', 'gas-viridian', 'Booster Gas · Viridian', false, 10, [
    { typeId: 28701, name: 'Viridian Mykoserocin', rarityTier: 'base', rarityLabel: 'Myko (Low/High)' },
    { typeId: 25274, name: 'Viridian Cytoserocin', rarityTier: 'grade-4', rarityLabel: 'Cyto (Null)' },
  ]),
];

// =========================================================================
// MOON ORES — COMPRESSED (0.1 m³) & RAW (10 m³) WITH +15% & +100% RARITIES
// =========================================================================
interface MoonFamilySpec {
  key: string;
  baseName: string;
  subGroup: string;
  plus15Prefix: string;
  plus100Prefix: string;
  compressedBaseId: number;
  rawBaseId: number;
  rawPlus15Id: number;
  rawPlus100Id: number;
}

const MOON_FAMILIES: MoonFamilySpec[] = [
  // R4 (Ubiquitous)
  { key: 'bitumens', baseName: 'Bitumens', subGroup: 'R4 (Ubiquitous)', plus15Prefix: 'Brimful', plus100Prefix: 'Glistening', compressedBaseId: 62454, rawBaseId: 45492, rawPlus15Id: 46284, rawPlus100Id: 46285 },
  { key: 'coesite', baseName: 'Coesite', subGroup: 'R4 (Ubiquitous)', plus15Prefix: 'Brimful', plus100Prefix: 'Glistening', compressedBaseId: 62457, rawBaseId: 45493, rawPlus15Id: 46286, rawPlus100Id: 46287 },
  { key: 'sylvite', baseName: 'Sylvite', subGroup: 'R4 (Ubiquitous)', plus15Prefix: 'Brimful', plus100Prefix: 'Glistening', compressedBaseId: 62460, rawBaseId: 45491, rawPlus15Id: 46282, rawPlus100Id: 46283 },
  { key: 'zeolites', baseName: 'Zeolites', subGroup: 'R4 (Ubiquitous)', plus15Prefix: 'Brimful', plus100Prefix: 'Glistening', compressedBaseId: 62463, rawBaseId: 45490, rawPlus15Id: 46280, rawPlus100Id: 46281 },
  // R8 (Common)
  { key: 'cobaltite', baseName: 'Cobaltite', subGroup: 'R8 (Common)', plus15Prefix: 'Copious', plus100Prefix: 'Twinkling', compressedBaseId: 62474, rawBaseId: 45494, rawPlus15Id: 46288, rawPlus100Id: 46289 },
  { key: 'euxenite', baseName: 'Euxenite', subGroup: 'R8 (Common)', plus15Prefix: 'Copious', plus100Prefix: 'Twinkling', compressedBaseId: 62471, rawBaseId: 45495, rawPlus15Id: 46290, rawPlus100Id: 46291 },
  { key: 'scheelite', baseName: 'Scheelite', subGroup: 'R8 (Common)', plus15Prefix: 'Copious', plus100Prefix: 'Twinkling', compressedBaseId: 62467, rawBaseId: 45497, rawPlus15Id: 46294, rawPlus100Id: 46295 },
  { key: 'titanite', baseName: 'Titanite', subGroup: 'R8 (Common)', plus15Prefix: 'Copious', plus100Prefix: 'Twinkling', compressedBaseId: 62477, rawBaseId: 45496, rawPlus15Id: 46292, rawPlus100Id: 46293 },
  // R16 (Uncommon)
  { key: 'chromite', baseName: 'Chromite', subGroup: 'R16 (Uncommon)', plus15Prefix: 'Lavish', plus100Prefix: 'Shimmering', compressedBaseId: 62480, rawBaseId: 45501, rawPlus15Id: 46302, rawPlus100Id: 46303 },
  { key: 'otavite', baseName: 'Otavite', subGroup: 'R16 (Uncommon)', plus15Prefix: 'Lavish', plus100Prefix: 'Shimmering', compressedBaseId: 62483, rawBaseId: 45498, rawPlus15Id: 46296, rawPlus100Id: 46297 },
  { key: 'sperrylite', baseName: 'Sperrylite', subGroup: 'R16 (Uncommon)', plus15Prefix: 'Lavish', plus100Prefix: 'Shimmering', compressedBaseId: 62486, rawBaseId: 45499, rawPlus15Id: 46298, rawPlus100Id: 46299 },
  { key: 'vanadinite', baseName: 'Vanadinite', subGroup: 'R16 (Uncommon)', plus15Prefix: 'Lavish', plus100Prefix: 'Shimmering', compressedBaseId: 62489, rawBaseId: 45500, rawPlus15Id: 46300, rawPlus100Id: 46301 },
  // R32 (Rare)
  { key: 'carnotite', baseName: 'Carnotite', subGroup: 'R32 (Rare)', plus15Prefix: 'Replete', plus100Prefix: 'Glowing', compressedBaseId: 62492, rawBaseId: 45502, rawPlus15Id: 46304, rawPlus100Id: 46305 },
  { key: 'cinnabar', baseName: 'Cinnabar', subGroup: 'R32 (Rare)', plus15Prefix: 'Replete', plus100Prefix: 'Glowing', compressedBaseId: 62495, rawBaseId: 45506, rawPlus15Id: 46310, rawPlus100Id: 46311 },
  { key: 'pollucite', baseName: 'Pollucite', subGroup: 'R32 (Rare)', plus15Prefix: 'Replete', plus100Prefix: 'Glowing', compressedBaseId: 62498, rawBaseId: 45504, rawPlus15Id: 46308, rawPlus100Id: 46309 },
  { key: 'zircon', baseName: 'Zircon', subGroup: 'R32 (Rare)', plus15Prefix: 'Replete', plus100Prefix: 'Glowing', compressedBaseId: 62501, rawBaseId: 45503, rawPlus15Id: 46306, rawPlus100Id: 46307 },
  // R64 (Exceptional)
  { key: 'loparite', baseName: 'Loparite', subGroup: 'R64 (Exceptional)', plus15Prefix: 'Bountiful', plus100Prefix: 'Shining', compressedBaseId: 62504, rawBaseId: 45512, rawPlus15Id: 46316, rawPlus100Id: 46317 },
  { key: 'monazite', baseName: 'Monazite', subGroup: 'R64 (Exceptional)', plus15Prefix: 'Bountiful', plus100Prefix: 'Shining', compressedBaseId: 62507, rawBaseId: 45511, rawPlus15Id: 46314, rawPlus100Id: 46315 },
  { key: 'xenotime', baseName: 'Xenotime', subGroup: 'R64 (Exceptional)', plus15Prefix: 'Bountiful', plus100Prefix: 'Shining', compressedBaseId: 62510, rawBaseId: 45510, rawPlus15Id: 46312, rawPlus100Id: 46313 },
  { key: 'ytterbite', baseName: 'Ytterbite', subGroup: 'R64 (Exceptional)', plus15Prefix: 'Bountiful', plus100Prefix: 'Shining', compressedBaseId: 62513, rawBaseId: 45513, rawPlus15Id: 46318, rawPlus100Id: 46319 },
];

const COMPRESSED_MOON: MaterialItem[] = MOON_FAMILIES.flatMap((m) =>
  buildFamily('moon', `moon-${m.key}`, m.subGroup, true, 0.1, [
    { typeId: m.compressedBaseId, name: `Compressed ${m.baseName}`, rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: m.compressedBaseId + 1, name: `Compressed ${m.plus15Prefix} ${m.baseName}`, rarityTier: 'grade-3', rarityLabel: '+15%' },
    { typeId: m.compressedBaseId + 2, name: `Compressed ${m.plus100Prefix} ${m.baseName}`, rarityTier: 'grade-4', rarityLabel: '+100%' },
  ])
);

const RAW_MOON: MaterialItem[] = MOON_FAMILIES.flatMap((m) =>
  buildFamily('moon', `moon-${m.key}`, m.subGroup, false, 10, [
    { typeId: m.rawBaseId, name: m.baseName, rarityTier: 'base', rarityLabel: 'Base (0%)' },
    { typeId: m.rawPlus15Id, name: `${m.plus15Prefix} ${m.baseName}`, rarityTier: 'grade-3', rarityLabel: '+15%' },
    { typeId: m.rawPlus100Id, name: `${m.plus100Prefix} ${m.baseName}`, rarityTier: 'grade-4', rarityLabel: '+100%' },
  ])
);

/**
 * Verified EVE Online SDE Type IDs (including post-2022 1:1 compressed ore/moon/ice/gas IDs)
 * and unit volumes in m³.
 */
export const MATERIALS_CATALOG: MaterialItem[] = [
  ...COMPRESSED_ORES,
  ...RAW_ORES,
  ...COMPRESSED_ICE,
  ...RAW_ICE,
  ...COMPRESSED_GAS,
  ...RAW_GAS,
  ...COMPRESSED_MOON,
  ...RAW_MOON,
];

export const MATERIAL_BY_TYPE_ID: ReadonlyMap<number, MaterialItem> = new Map(
  MATERIALS_CATALOG.map((item) => [item.typeId, item])
);

export const ALL_MATERIAL_TYPE_IDS: number[] = MATERIALS_CATALOG.map((item) => item.typeId);

export function getEveIconUrl(typeId: number): string {
  return `https://images.evetech.net/types/${typeId}/icon?size=64`;
}
