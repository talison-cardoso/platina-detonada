import { ViewTab } from './types';

export function parseViewTabParam(raw?: string | null): ViewTab | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'rotas' || normalized === 'capturas' || normalized === 'routes') {
    return 'rotas';
  }
  if (normalized === 'pokedex' || normalized === 'dex') {
    return 'pokedex';
  }
  if (
    normalized === 'comparativo' ||
    normalized === 'comparacoes' ||
    normalized === 'comparacao' ||
    normalized === 'diferencas' ||
    normalized === 'versoes'
  ) {
    return 'diferencas';
  }
  return null;
}

export function viewTabToParam(tab: ViewTab): string {
  if (tab === 'pokedex') return 'pokedex';
  if (tab === 'diferencas') return 'comparativo';
  return 'rotas';
}

export function getRegionBadgeClasses(regionGroup: string): string {
  const lower = regionGroup.toLowerCase();
  if (lower.includes('oeste') || lower.includes('inicial')) {
    return 'border-red-200/70 bg-red-50 text-red-700';
  }
  if (lower.includes('sevii') || lower.includes('pós') || lower.includes('pos')) {
    return 'border-amber-200/70 bg-amber-50 text-amber-800';
  }
  return 'border-slate-200/80 bg-slate-100 text-slate-700';
}

export function getGameShortName(activeGameId: string): string {
  return activeGameId === 'red'
    ? 'Red'
    : activeGameId === 'blue'
    ? 'Blue'
    : activeGameId === 'yellow'
    ? 'Yellow'
    : activeGameId === 'gold'
    ? 'Gold'
    : activeGameId === 'silver'
    ? 'Silver'
    : activeGameId === 'crystal'
    ? 'Crystal'
    : activeGameId === 'heartgold'
    ? 'HeartGold'
    : activeGameId === 'soulsilver'
    ? 'SoulSilver'
    : activeGameId === 'ruby'
    ? 'Ruby'
    : activeGameId === 'sapphire'
    ? 'Sapphire'
    : activeGameId === 'emerald'
    ? 'Emerald'
    : activeGameId === 'diamond'
    ? 'Diamond'
    : activeGameId === 'pearl'
    ? 'Pearl'
    : activeGameId === 'platinum'
    ? 'Platinum'
    : activeGameId === 'black'
    ? 'Black'
    : activeGameId === 'white'
    ? 'White'
    : activeGameId === 'black2'
    ? 'Black 2'
    : activeGameId === 'white2'
    ? 'White 2'
    : activeGameId === 'x'
    ? 'X'
    : activeGameId === 'y'
    ? 'Y'
    : activeGameId === 'omegaruby'
    ? 'Omega Ruby'
    : activeGameId === 'alphasapphire'
    ? 'Alpha Sapphire'
    : activeGameId === 'sun'
    ? 'Sun'
    : activeGameId === 'moon'
    ? 'Moon'
    : activeGameId === 'ultrasun'
    ? 'Ultra Sun'
    : activeGameId === 'ultramoon'
    ? 'Ultra Moon'
    : activeGameId === 'letsgopikachu'
    ? "Let's Go, Pikachu!"
    : activeGameId === 'letsgoeevee'
    ? "Let's Go, Eevee!"
    : activeGameId === 'sword'
    ? 'Sword'
    : activeGameId === 'shield'
    ? 'Shield'
    : activeGameId === 'brilliantdiamond'
    ? 'Brilliant Diamond'
    : activeGameId === 'shiningpearl'
    ? 'Shining Pearl'
    : activeGameId === 'legendsarceus'
    ? 'Legends: Arceus'
    : activeGameId === 'scarlet'
    ? 'Scarlet'
    : activeGameId === 'violet'
    ? 'Violet'
    : activeGameId === 'legendsza'
    ? 'Legends: Z-A'
    : activeGameId === 'leafgreen'
    ? 'LeafGreen'
    : 'FireRed';
}
