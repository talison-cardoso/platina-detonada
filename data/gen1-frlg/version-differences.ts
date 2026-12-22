export interface VersionExclusivePair {
  id: string;
  category: 'Kanto (Selvagem)' | 'Safari & Cassino' | 'Ilhas Sevii (Pós-Game)' | 'Outras Diferenças';
  firered: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  leafgreen: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const FRLG_VERSION_DIFFERENCES: VersionExclusivePair[] = [
  {
    id: 'ekans-sandshrew',
    category: 'Kanto (Selvagem)',
    firered: {
      pokemonId: 23,
      label: 'Ekans / Arbok',
      detail: 'Rotas 4, 8, 9, 10, 11 e 23',
    },
    leafgreen: {
      pokemonId: 27,
      label: 'Sandshrew / Sandslash',
      detail: 'Rotas 4, 8, 9, 10, 11 e 23',
    },
  },
  {
    id: 'oddish-bellsprout',
    category: 'Kanto (Selvagem)',
    firered: {
      pokemonId: 43,
      label: 'Oddish / Gloom / Vileplume',
      detail: 'Rotas 5, 6, 7, 12–15, 24, 25 e Sevii',
    },
    leafgreen: {
      pokemonId: 69,
      label: 'Bellsprout / Weepinbell / Victreebel',
      detail: 'Rotas 5, 6, 7, 12–15, 24, 25 e Sevii',
    },
  },
  {
    id: 'growlithe-vulpix',
    category: 'Kanto (Selvagem)',
    firered: {
      pokemonId: 58,
      label: 'Growlithe / Arcanine',
      detail: 'Rotas 7, 8 e Pokémon Mansion',
    },
    leafgreen: {
      pokemonId: 37,
      label: 'Vulpix / Ninetales',
      detail: 'Rotas 7, 8 e Pokémon Mansion',
    },
  },
  {
    id: 'psyduck-slowpoke',
    category: 'Kanto (Selvagem)',
    firered: {
      pokemonId: 54,
      label: 'Psyduck / Golduck',
      detail: 'Surf / Super Rod em Kanto e Sevii',
    },
    leafgreen: {
      pokemonId: 79,
      label: 'Slowpoke / Slowbro / Slowking',
      detail: 'Surf / Super Rod em Kanto e Sevii',
    },
  },
  {
    id: 'shellder-staryu',
    category: 'Kanto (Selvagem)',
    firered: {
      pokemonId: 90,
      label: 'Shellder / Cloyster',
      detail: 'Super Rod (Rotas 19–21, Vermilion, Cinnabar)',
    },
    leafgreen: {
      pokemonId: 120,
      label: 'Staryu / Starmie',
      detail: 'Super Rod (Rotas 19–21, Vermilion, Cinnabar)',
    },
  },
  {
    id: 'electabuzz-magmar',
    category: 'Kanto (Selvagem)',
    firered: {
      pokemonId: 125,
      label: 'Electabuzz',
      detail: 'Power Plant (5% na grama)',
    },
    leafgreen: {
      pokemonId: 126,
      label: 'Magmar',
      detail: 'Mt. Ember — Ilha 1 (grama da base)',
    },
  },
  {
    id: 'scyther-pinsir',
    category: 'Safari & Cassino',
    firered: {
      pokemonId: 123,
      label: 'Scyther',
      detail: 'Safari Zone (4%) ou Game Corner (5.500 fichas)',
    },
    leafgreen: {
      pokemonId: 127,
      label: 'Pinsir',
      detail: 'Safari Zone (4%) ou Game Corner (2.500 fichas)',
    },
  },
  {
    id: 'game-corner-prices',
    category: 'Safari & Cassino',
    firered: {
      pokemonId: 137,
      label: 'Porygon (9.999) · Dratini (2.800)',
      detail: 'Dratini mais barato no cassino de Celadon',
    },
    leafgreen: {
      pokemonId: 147,
      label: 'Porygon (6.500) · Dratini (4.600)',
      detail: 'Porygon bem mais acessível no cassino',
    },
  },
  {
    id: 'skarmory-mantine',
    category: 'Ilhas Sevii (Pós-Game)',
    firered: {
      pokemonId: 227,
      label: 'Skarmory · Murkrow · Delibird · Qwilfish',
      detail: 'Sevault Canyon, Lost Cave, Icefall Cave e água Sevii',
    },
    leafgreen: {
      pokemonId: 226,
      label: 'Mantine · Misdreavus · Sneasel · Remoraid',
      detail: 'Tanoby Ruins, Lost Cave, Icefall Cave e água Sevii',
    },
  },
  {
    id: 'nidoran-rates',
    category: 'Outras Diferenças',
    firered: {
      pokemonId: 32,
      label: 'Nidoran♂ comum (14%) · Nidoran♀ raro (1%) na Rota 3',
      detail: 'Rota 3 (Nv. 6–7): Nidoran♀ tem apenas 1% (também aparece na Safari Zone ou via troca Nidoran♂ → ♀ na Rota 5).',
    },
    leafgreen: {
      pokemonId: 29,
      label: 'Nidoran♀ comum (14%) · Nidoran♂ raro (1%) na Rota 3',
      detail: 'Rota 3 (Nv. 6–7): Nidoran♂ tem apenas 1% (também aparece na Safari Zone ou via troca Nidoran♀ → ♂ na Rota 5).',
    },
  },
];
