export interface HgssVersionExclusivePair {
  id: string;
  category:
    | 'Lendários da História & Pós-Game'
    | 'Johto (Selvagem)'
    | 'Kanto (Selvagem)'
    | 'Swarms & Fósseis';
  heartgold: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  soulsilver: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const HGSS_VERSION_DIFFERENCES: HgssVersionExclusivePair[] = [
  {
    id: 'hooh-lugia',
    category: 'Lendários da História & Pós-Game',
    heartgold: {
      pokemonId: 250,
      label: 'Ho-Oh (Nv. 45) → Lugia (Nv. 70)',
      detail: 'Ho-Oh na Bell Tower durante a história; Lugia nas Whirl Islands após Pewter',
    },
    soulsilver: {
      pokemonId: 249,
      label: 'Lugia (Nv. 45) → Ho-Oh (Nv. 70)',
      detail: 'Lugia nas Whirl Islands durante a história; Ho-Oh na Bell Tower após Pewter',
    },
  },
  {
    id: 'groudon-kyogre',
    category: 'Lendários da História & Pós-Game',
    heartgold: {
      pokemonId: 383,
      label: 'Groudon (Nv. 50)',
      detail: 'Embedded Tower (Rota 47) com a Red Orb após derrotar Red',
    },
    soulsilver: {
      pokemonId: 382,
      label: 'Kyogre (Nv. 50)',
      detail: 'Embedded Tower (Rota 47) com a Blue Orb após derrotar Red',
    },
  },
  {
    id: 'latios-latias',
    category: 'Lendários da História & Pós-Game',
    heartgold: {
      pokemonId: 381,
      label: 'Latios (Nv. 35)',
      detail: 'Vagueia por Kanto após devolver a boneca da Copycat (Steven Stone)',
    },
    soulsilver: {
      pokemonId: 380,
      label: 'Latias (Nv. 35)',
      detail: 'Vagueia por Kanto após devolver a boneca da Copycat (Steven Stone)',
    },
  },
  {
    id: 'growlithe-vulpix',
    category: 'Johto (Selvagem)',
    heartgold: {
      pokemonId: 58,
      label: 'Growlithe / Arcanine',
      detail: 'Rotas 7, 8, 36, 37 e 48',
    },
    soulsilver: {
      pokemonId: 37,
      label: 'Vulpix / Ninetales',
      detail: 'Rotas 7, 8, 36, 37 e 48',
    },
  },
  {
    id: 'spinarak-ledyba',
    category: 'Johto (Selvagem)',
    heartgold: {
      pokemonId: 167,
      label: 'Spinarak / Ariados',
      detail: 'Rotas 2, 30, 31 e 37 (à noite)',
    },
    soulsilver: {
      pokemonId: 165,
      label: 'Ledyba / Ledian',
      detail: 'Rotas 2, 30, 31 e 37 (manhã/dia)',
    },
  },
  {
    id: 'gligar-teddiursa',
    category: 'Johto (Selvagem)',
    heartgold: {
      pokemonId: 207,
      label: 'Gligar / Gliscor',
      detail: 'Rota 45',
    },
    soulsilver: {
      pokemonId: 216,
      label: 'Teddiursa / Ursaring',
      detail: 'Dark Cave, Rota 45, Mt. Silver e Victory Road',
    },
  },
  {
    id: 'phanpy-delibird',
    category: 'Johto (Selvagem)',
    heartgold: {
      pokemonId: 231,
      label: 'Phanpy / Donphan',
      detail: 'Rota 45, Rota 46 e Mt. Silver',
    },
    soulsilver: {
      pokemonId: 225,
      label: 'Delibird',
      detail: 'Ice Path',
    },
  },
  {
    id: 'mantine-skarmory',
    category: 'Johto (Selvagem)',
    heartgold: {
      pokemonId: 226,
      label: 'Mantine / Mantyke',
      detail: 'Rota 41 (Surf)',
    },
    soulsilver: {
      pokemonId: 227,
      label: 'Skarmory',
      detail: 'Rota 45',
    },
  },
  {
    id: 'mankey-meowth',
    category: 'Kanto (Selvagem)',
    heartgold: {
      pokemonId: 56,
      label: 'Mankey / Primeape',
      detail: 'Rotas 9 e 42 (e Caterpie na Viridian Forest)',
    },
    soulsilver: {
      pokemonId: 52,
      label: 'Meowth / Persian',
      detail: 'Rotas 5, 7 e 8 (e Weedle na Viridian Forest)',
    },
  },
  {
    id: 'swarms-hgss',
    category: 'Swarms & Fósseis',
    heartgold: {
      pokemonId: 302,
      label: 'Sableye (Rota 9) · Baltoy (Rota 3)',
      detail: 'Exclusivos via Swarm diário (Rádio do Prof. Oak após National Dex)',
    },
    soulsilver: {
      pokemonId: 303,
      label: 'Mawile (Rota 9) · Gulpin (Rota 3)',
      detail: 'Exclusivos via Swarm diário (Rádio do Prof. Oak após National Dex)',
    },
  },
  {
    id: 'fossils-hgss',
    category: 'Swarms & Fósseis',
    heartgold: {
      pokemonId: 138,
      label: 'Omanyte (Helix) · Anorith (Claw)',
      detail: 'Rock Smash nas Ruins of Alph (Helix) e Cliff Cave (Claw); ambos acham Old Amber',
    },
    soulsilver: {
      pokemonId: 140,
      label: 'Kabuto (Dome) · Lileep (Root)',
      detail: 'Rock Smash nas Ruins of Alph (Dome) e Cliff Cave (Root); ambos acham Old Amber',
    },
  },
];
