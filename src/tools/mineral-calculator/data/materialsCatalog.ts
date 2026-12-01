import { MaterialCategory, MaterialItem } from '../types';

export const MATERIAL_CATEGORIES: { id: MaterialCategory; label: string; shortLabel: string; description: string }[] = [
  {
    id: 'ore',
    label: 'Menas (Ores)',
    shortLabel: 'Menas',
    description: 'Asteroides de High-Sec, Low-Sec, Null-Sec, Mercoxit y Pochven/Triglavian.',
  },
  {
    id: 'ice',
    label: 'Hielo (Ice)',
    shortLabel: 'Hielo',
    description: 'Bloques de hielo estándar, enriquecidos de Null-Sec y variantes de combustible.',
  },
  {
    id: 'gas',
    label: 'Gas',
    shortLabel: 'Gas',
    description: 'Fullerites de Wormhole y nubes Booster Cytoserocin / Mykoserocin.',
  },
  {
    id: 'moon',
    label: 'Moon Ores',
    shortLabel: 'Moon',
    description: 'Menas lunares R4, R8, R16, R32 y R64 (crudo y comprimido).',
  },
];

/**
 * Verified EVE Online SDE Type IDs (including post-2022 1:1 compressed ore/moon/ice IDs)
 * and unit volumes in m³.
 */
export const MATERIALS_CATALOG: MaterialItem[] = [
  // =========================================================================
  // MENAS (ASTEROID ORES) — COMPRESSED (1:1 compression, ~1/100 volume)
  // =========================================================================
  { typeId: 62516, name: 'Compressed Veldspar', category: 'ore', subGroup: 'High-Sec', isCompressed: true, volumeM3: 0.001 },
  { typeId: 62520, name: 'Compressed Scordite', category: 'ore', subGroup: 'High-Sec', isCompressed: true, volumeM3: 0.0015 },
  { typeId: 62524, name: 'Compressed Pyroxeres', category: 'ore', subGroup: 'High-Sec', isCompressed: true, volumeM3: 0.003 },
  { typeId: 62528, name: 'Compressed Plagioclase', category: 'ore', subGroup: 'High-Sec', isCompressed: true, volumeM3: 0.0035 },
  { typeId: 62532, name: 'Compressed Omber', category: 'ore', subGroup: 'Low-Sec', isCompressed: true, volumeM3: 0.006 },
  { typeId: 62536, name: 'Compressed Kernite', category: 'ore', subGroup: 'Low-Sec', isCompressed: true, volumeM3: 0.012 },
  { typeId: 62540, name: 'Compressed Jaspet', category: 'ore', subGroup: 'Low-Sec', isCompressed: true, volumeM3: 0.02 },
  { typeId: 62544, name: 'Compressed Hemorphite', category: 'ore', subGroup: 'Low-Sec', isCompressed: true, volumeM3: 0.03 },
  { typeId: 62548, name: 'Compressed Hedbergite', category: 'ore', subGroup: 'Low-Sec', isCompressed: true, volumeM3: 0.03 },
  { typeId: 62552, name: 'Compressed Gneiss', category: 'ore', subGroup: 'Null-Sec / WH', isCompressed: true, volumeM3: 0.05 },
  { typeId: 62556, name: 'Compressed Dark Ochre', category: 'ore', subGroup: 'Null-Sec / WH', isCompressed: true, volumeM3: 0.08 },
  { typeId: 62560, name: 'Compressed Crokite', category: 'ore', subGroup: 'Null-Sec / WH', isCompressed: true, volumeM3: 0.16 },
  { typeId: 62564, name: 'Compressed Bistot', category: 'ore', subGroup: 'Null-Sec', isCompressed: true, volumeM3: 0.16 },
  { typeId: 62568, name: 'Compressed Arkonor', category: 'ore', subGroup: 'Null-Sec', isCompressed: true, volumeM3: 0.16 },
  { typeId: 62572, name: 'Compressed Spodumain', category: 'ore', subGroup: 'Null-Sec', isCompressed: true, volumeM3: 0.16 },
  { typeId: 62586, name: 'Compressed Mercoxit', category: 'ore', subGroup: 'Null-Sec (Morphite)', isCompressed: true, volumeM3: 0.4 },
  { typeId: 62576, name: 'Compressed Bezdnacine', category: 'ore', subGroup: 'Triglavian / Null', isCompressed: true, volumeM3: 0.16 },
  { typeId: 62579, name: 'Compressed Rakovene', category: 'ore', subGroup: 'Triglavian / Null', isCompressed: true, volumeM3: 0.16 },
  { typeId: 62582, name: 'Compressed Talassonite', category: 'ore', subGroup: 'Triglavian / Null', isCompressed: true, volumeM3: 0.16 },
  { typeId: 75275, name: 'Compressed Mordunium', category: 'ore', subGroup: 'Sov Null-Sec', isCompressed: true, volumeM3: 0.001 },

  // =========================================================================
  // MENAS (ASTEROID ORES) — RAW
  // =========================================================================
  { typeId: 1230, name: 'Veldspar', category: 'ore', subGroup: 'High-Sec', isCompressed: false, volumeM3: 0.1 },
  { typeId: 1228, name: 'Scordite', category: 'ore', subGroup: 'High-Sec', isCompressed: false, volumeM3: 0.15 },
  { typeId: 1224, name: 'Pyroxeres', category: 'ore', subGroup: 'High-Sec', isCompressed: false, volumeM3: 0.3 },
  { typeId: 18, name: 'Plagioclase', category: 'ore', subGroup: 'High-Sec', isCompressed: false, volumeM3: 0.35 },
  { typeId: 1227, name: 'Omber', category: 'ore', subGroup: 'Low-Sec', isCompressed: false, volumeM3: 0.6 },
  { typeId: 20, name: 'Kernite', category: 'ore', subGroup: 'Low-Sec', isCompressed: false, volumeM3: 1.2 },
  { typeId: 1226, name: 'Jaspet', category: 'ore', subGroup: 'Low-Sec', isCompressed: false, volumeM3: 2.0 },
  { typeId: 1231, name: 'Hemorphite', category: 'ore', subGroup: 'Low-Sec', isCompressed: false, volumeM3: 3.0 },
  { typeId: 21, name: 'Hedbergite', category: 'ore', subGroup: 'Low-Sec', isCompressed: false, volumeM3: 3.0 },
  { typeId: 1229, name: 'Gneiss', category: 'ore', subGroup: 'Null-Sec / WH', isCompressed: false, volumeM3: 5.0 },
  { typeId: 1232, name: 'Dark Ochre', category: 'ore', subGroup: 'Null-Sec / WH', isCompressed: false, volumeM3: 8.0 },
  { typeId: 1225, name: 'Crokite', category: 'ore', subGroup: 'Null-Sec / WH', isCompressed: false, volumeM3: 16.0 },
  { typeId: 1223, name: 'Bistot', category: 'ore', subGroup: 'Null-Sec', isCompressed: false, volumeM3: 16.0 },
  { typeId: 22, name: 'Arkonor', category: 'ore', subGroup: 'Null-Sec', isCompressed: false, volumeM3: 16.0 },
  { typeId: 19, name: 'Spodumain', category: 'ore', subGroup: 'Null-Sec', isCompressed: false, volumeM3: 16.0 },
  { typeId: 11396, name: 'Mercoxit', category: 'ore', subGroup: 'Null-Sec (Morphite)', isCompressed: false, volumeM3: 40.0 },
  { typeId: 52316, name: 'Bezdnacine', category: 'ore', subGroup: 'Triglavian / Null', isCompressed: false, volumeM3: 16.0 },
  { typeId: 52315, name: 'Rakovene', category: 'ore', subGroup: 'Triglavian / Null', isCompressed: false, volumeM3: 16.0 },
  { typeId: 52306, name: 'Talassonite', category: 'ore', subGroup: 'Triglavian / Null', isCompressed: false, volumeM3: 16.0 },
  { typeId: 74521, name: 'Mordunium', category: 'ore', subGroup: 'Sov Null-Sec', isCompressed: false, volumeM3: 0.1 },

  // =========================================================================
  // HIELO (ICE) — COMPRESSED (100 m³)
  // =========================================================================
  { typeId: 28434, name: 'Compressed Clear Icicle', category: 'ice', subGroup: 'Empire (Amarr)', isCompressed: true, volumeM3: 100 },
  { typeId: 28438, name: 'Compressed Glacial Mass', category: 'ice', subGroup: 'Empire (Minmatar)', isCompressed: true, volumeM3: 100 },
  { typeId: 28433, name: 'Compressed Blue Ice', category: 'ice', subGroup: 'Empire (Gallente)', isCompressed: true, volumeM3: 100 },
  { typeId: 28444, name: 'Compressed White Glaze', category: 'ice', subGroup: 'Empire (Caldari)', isCompressed: true, volumeM3: 100 },
  { typeId: 28436, name: 'Compressed Enriched Clear Icicle', category: 'ice', subGroup: 'Null-Sec (Amarr)', isCompressed: true, volumeM3: 100 },
  { typeId: 28442, name: 'Compressed Smooth Glacial Mass', category: 'ice', subGroup: 'Null-Sec (Minmatar)', isCompressed: true, volumeM3: 100 },
  { typeId: 28443, name: 'Compressed Thick Blue Ice', category: 'ice', subGroup: 'Null-Sec (Gallente)', isCompressed: true, volumeM3: 100 },
  { typeId: 28441, name: 'Compressed Pristine White Glaze', category: 'ice', subGroup: 'Null-Sec (Caldari)', isCompressed: true, volumeM3: 100 },
  { typeId: 28439, name: 'Compressed Glare Crust', category: 'ice', subGroup: 'Especial', isCompressed: true, volumeM3: 100 },
  { typeId: 28435, name: 'Compressed Dark Glitter', category: 'ice', subGroup: 'Especial', isCompressed: true, volumeM3: 100 },
  { typeId: 28437, name: 'Compressed Gelidus', category: 'ice', subGroup: 'Especial', isCompressed: true, volumeM3: 100 },
  { typeId: 28440, name: 'Compressed Krystallos', category: 'ice', subGroup: 'Especial (Null)', isCompressed: true, volumeM3: 100 },

  // =========================================================================
  // HIELO (ICE) — RAW (1,000 m³)
  // =========================================================================
  { typeId: 16262, name: 'Clear Icicle', category: 'ice', subGroup: 'Empire (Amarr)', isCompressed: false, volumeM3: 1000 },
  { typeId: 16263, name: 'Glacial Mass', category: 'ice', subGroup: 'Empire (Minmatar)', isCompressed: false, volumeM3: 1000 },
  { typeId: 16264, name: 'Blue Ice', category: 'ice', subGroup: 'Empire (Gallente)', isCompressed: false, volumeM3: 1000 },
  { typeId: 16265, name: 'White Glaze', category: 'ice', subGroup: 'Empire (Caldari)', isCompressed: false, volumeM3: 1000 },
  { typeId: 17978, name: 'Enriched Clear Icicle', category: 'ice', subGroup: 'Null-Sec (Amarr)', isCompressed: false, volumeM3: 1000 },
  { typeId: 17977, name: 'Smooth Glacial Mass', category: 'ice', subGroup: 'Null-Sec (Minmatar)', isCompressed: false, volumeM3: 1000 },
  { typeId: 17975, name: 'Thick Blue Ice', category: 'ice', subGroup: 'Null-Sec (Gallente)', isCompressed: false, volumeM3: 1000 },
  { typeId: 17976, name: 'Pristine White Glaze', category: 'ice', subGroup: 'Null-Sec (Caldari)', isCompressed: false, volumeM3: 1000 },
  { typeId: 16266, name: 'Glare Crust', category: 'ice', subGroup: 'Especial', isCompressed: false, volumeM3: 1000 },
  { typeId: 16267, name: 'Dark Glitter', category: 'ice', subGroup: 'Especial', isCompressed: false, volumeM3: 1000 },
  { typeId: 16268, name: 'Gelidus', category: 'ice', subGroup: 'Especial', isCompressed: false, volumeM3: 1000 },
  { typeId: 16269, name: 'Krystallos', category: 'ice', subGroup: 'Especial (Null)', isCompressed: false, volumeM3: 1000 },

  // =========================================================================
  // GAS — FULLERITES (WH) & BOOSTER GAS (CYTOSEROCIN / MYKOSEROCIN)
  // =========================================================================
  { typeId: 30375, name: 'Fullerite-C28', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 2 },
  { typeId: 30376, name: 'Fullerite-C32', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 5 },
  { typeId: 30370, name: 'Fullerite-C50', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 1 },
  { typeId: 30371, name: 'Fullerite-C60', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 1 },
  { typeId: 30372, name: 'Fullerite-C70', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 1 },
  { typeId: 30373, name: 'Fullerite-C72', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 2 },
  { typeId: 30374, name: 'Fullerite-C84', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 2 },
  { typeId: 30377, name: 'Fullerite-C320', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 5 },
  { typeId: 30378, name: 'Fullerite-C540', category: 'gas', subGroup: 'Fullerite (WH)', isCompressed: false, volumeM3: 10 },
  { typeId: 25268, name: 'Amber Cytoserocin', category: 'gas', subGroup: 'Cytoserocin (Null)', isCompressed: false, volumeM3: 10 },
  { typeId: 25279, name: 'Azure Cytoserocin', category: 'gas', subGroup: 'Cytoserocin (Null)', isCompressed: false, volumeM3: 10 },
  { typeId: 25275, name: 'Celadon Cytoserocin', category: 'gas', subGroup: 'Cytoserocin (Null)', isCompressed: false, volumeM3: 10 },
  { typeId: 25273, name: 'Golden Cytoserocin', category: 'gas', subGroup: 'Cytoserocin (Null)', isCompressed: false, volumeM3: 10 },
  { typeId: 25277, name: 'Lime Cytoserocin', category: 'gas', subGroup: 'Cytoserocin (Null)', isCompressed: false, volumeM3: 10 },
  { typeId: 25276, name: 'Malachite Cytoserocin', category: 'gas', subGroup: 'Cytoserocin (Null)', isCompressed: false, volumeM3: 10 },
  {
    typeId: 25278,
    name: 'Vermilion Cytoserocin',
    category: 'gas',
    subGroup: 'Cytoserocin (Null)',
    isCompressed: false,
    volumeM3: 10,
    aliases: ['Vermillion Cytoserocin'],
  },
  { typeId: 25274, name: 'Viridian Cytoserocin', category: 'gas', subGroup: 'Cytoserocin (Null)', isCompressed: false, volumeM3: 10 },
  { typeId: 28694, name: 'Amber Mykoserocin', category: 'gas', subGroup: 'Mykoserocin (Low/High)', isCompressed: false, volumeM3: 10 },
  { typeId: 28695, name: 'Azure Mykoserocin', category: 'gas', subGroup: 'Mykoserocin (Low/High)', isCompressed: false, volumeM3: 10 },
  { typeId: 28696, name: 'Celadon Mykoserocin', category: 'gas', subGroup: 'Mykoserocin (Low/High)', isCompressed: false, volumeM3: 10 },
  { typeId: 28697, name: 'Golden Mykoserocin', category: 'gas', subGroup: 'Mykoserocin (Low/High)', isCompressed: false, volumeM3: 10 },
  { typeId: 28698, name: 'Lime Mykoserocin', category: 'gas', subGroup: 'Mykoserocin (Low/High)', isCompressed: false, volumeM3: 10 },
  { typeId: 28699, name: 'Malachite Mykoserocin', category: 'gas', subGroup: 'Mykoserocin (Low/High)', isCompressed: false, volumeM3: 10 },
  {
    typeId: 28700,
    name: 'Vermilion Mykoserocin',
    category: 'gas',
    subGroup: 'Mykoserocin (Low/High)',
    isCompressed: false,
    volumeM3: 10,
    aliases: ['Vermillion Mykoserocin'],
  },
  { typeId: 28701, name: 'Viridian Mykoserocin', category: 'gas', subGroup: 'Mykoserocin (Low/High)', isCompressed: false, volumeM3: 10 },

  // =========================================================================
  // MOON ORES — COMPRESSED (0.1 m³)
  // =========================================================================
  { typeId: 62454, name: 'Compressed Bitumens', category: 'moon', subGroup: 'R4 (Ubiquitous)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62457, name: 'Compressed Coesite', category: 'moon', subGroup: 'R4 (Ubiquitous)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62460, name: 'Compressed Sylvite', category: 'moon', subGroup: 'R4 (Ubiquitous)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62463, name: 'Compressed Zeolites', category: 'moon', subGroup: 'R4 (Ubiquitous)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62474, name: 'Compressed Cobaltite', category: 'moon', subGroup: 'R8 (Common)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62471, name: 'Compressed Euxenite', category: 'moon', subGroup: 'R8 (Common)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62467, name: 'Compressed Scheelite', category: 'moon', subGroup: 'R8 (Common)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62477, name: 'Compressed Titanite', category: 'moon', subGroup: 'R8 (Common)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62480, name: 'Compressed Chromite', category: 'moon', subGroup: 'R16 (Uncommon)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62483, name: 'Compressed Otavite', category: 'moon', subGroup: 'R16 (Uncommon)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62486, name: 'Compressed Sperrylite', category: 'moon', subGroup: 'R16 (Uncommon)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62489, name: 'Compressed Vanadinite', category: 'moon', subGroup: 'R16 (Uncommon)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62492, name: 'Compressed Carnotite', category: 'moon', subGroup: 'R32 (Rare)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62495, name: 'Compressed Cinnabar', category: 'moon', subGroup: 'R32 (Rare)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62498, name: 'Compressed Pollucite', category: 'moon', subGroup: 'R32 (Rare)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62501, name: 'Compressed Zircon', category: 'moon', subGroup: 'R32 (Rare)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62504, name: 'Compressed Loparite', category: 'moon', subGroup: 'R64 (Exceptional)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62507, name: 'Compressed Monazite', category: 'moon', subGroup: 'R64 (Exceptional)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62510, name: 'Compressed Xenotime', category: 'moon', subGroup: 'R64 (Exceptional)', isCompressed: true, volumeM3: 0.1 },
  { typeId: 62513, name: 'Compressed Ytterbite', category: 'moon', subGroup: 'R64 (Exceptional)', isCompressed: true, volumeM3: 0.1 },

  // =========================================================================
  // MOON ORES — RAW (10 m³)
  // =========================================================================
  { typeId: 45492, name: 'Bitumens', category: 'moon', subGroup: 'R4 (Ubiquitous)', isCompressed: false, volumeM3: 10 },
  { typeId: 45493, name: 'Coesite', category: 'moon', subGroup: 'R4 (Ubiquitous)', isCompressed: false, volumeM3: 10 },
  { typeId: 45491, name: 'Sylvite', category: 'moon', subGroup: 'R4 (Ubiquitous)', isCompressed: false, volumeM3: 10 },
  { typeId: 45490, name: 'Zeolites', category: 'moon', subGroup: 'R4 (Ubiquitous)', isCompressed: false, volumeM3: 10 },
  { typeId: 45494, name: 'Cobaltite', category: 'moon', subGroup: 'R8 (Common)', isCompressed: false, volumeM3: 10 },
  { typeId: 45495, name: 'Euxenite', category: 'moon', subGroup: 'R8 (Common)', isCompressed: false, volumeM3: 10 },
  { typeId: 45497, name: 'Scheelite', category: 'moon', subGroup: 'R8 (Common)', isCompressed: false, volumeM3: 10 },
  { typeId: 45496, name: 'Titanite', category: 'moon', subGroup: 'R8 (Common)', isCompressed: false, volumeM3: 10 },
  { typeId: 45501, name: 'Chromite', category: 'moon', subGroup: 'R16 (Uncommon)', isCompressed: false, volumeM3: 10 },
  { typeId: 45498, name: 'Otavite', category: 'moon', subGroup: 'R16 (Uncommon)', isCompressed: false, volumeM3: 10 },
  { typeId: 45499, name: 'Sperrylite', category: 'moon', subGroup: 'R16 (Uncommon)', isCompressed: false, volumeM3: 10 },
  { typeId: 45500, name: 'Vanadinite', category: 'moon', subGroup: 'R16 (Uncommon)', isCompressed: false, volumeM3: 10 },
  { typeId: 45502, name: 'Carnotite', category: 'moon', subGroup: 'R32 (Rare)', isCompressed: false, volumeM3: 10 },
  { typeId: 45506, name: 'Cinnabar', category: 'moon', subGroup: 'R32 (Rare)', isCompressed: false, volumeM3: 10 },
  { typeId: 45504, name: 'Pollucite', category: 'moon', subGroup: 'R32 (Rare)', isCompressed: false, volumeM3: 10 },
  { typeId: 45503, name: 'Zircon', category: 'moon', subGroup: 'R32 (Rare)', isCompressed: false, volumeM3: 10 },
  { typeId: 45512, name: 'Loparite', category: 'moon', subGroup: 'R64 (Exceptional)', isCompressed: false, volumeM3: 10 },
  { typeId: 45511, name: 'Monazite', category: 'moon', subGroup: 'R64 (Exceptional)', isCompressed: false, volumeM3: 10 },
  { typeId: 45510, name: 'Xenotime', category: 'moon', subGroup: 'R64 (Exceptional)', isCompressed: false, volumeM3: 10 },
  { typeId: 45513, name: 'Ytterbite', category: 'moon', subGroup: 'R64 (Exceptional)', isCompressed: false, volumeM3: 10 },
];

export const MATERIAL_BY_TYPE_ID: ReadonlyMap<number, MaterialItem> = new Map(
  MATERIALS_CATALOG.map((item) => [item.typeId, item])
);

export const ALL_MATERIAL_TYPE_IDS: number[] = MATERIALS_CATALOG.map((item) => item.typeId);

export function getEveIconUrl(typeId: number): string {
  return `https://images.evetech.net/types/${typeId}/icon?size=64`;
}
