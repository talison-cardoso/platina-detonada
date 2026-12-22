export interface RbyVersionDifferenceItem {
  id: string;
  category:
    | 'Exclusivos Red × Blue × Yellow'
    | 'Presentes, Iniciais & Trocas'
    | 'Ginásios, Liga & Mecânicas Gen 1';
  red: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  blue: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  yellow: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const RBY_VERSION_DIFFERENCES: RbyVersionDifferenceItem[] = [
  {
    id: 'rby-ekans-sandshrew',
    category: 'Exclusivos Red × Blue × Yellow',
    red: {
      pokemonId: 23,
      label: 'Ekans / Arbok',
      detail: 'Rotas 4, 8, 9, 10, 11 e 23 (Arbok na Rota 23 / Cerulean Cave).',
    },
    blue: {
      pokemonId: 27,
      label: 'Sandshrew / Sandslash',
      detail: 'Rotas 4, 8, 9, 10, 11 e 23 (Sandslash na Rota 23 / Cerulean Cave).',
    },
    yellow: {
      pokemonId: 27,
      label: 'Sandshrew selvagem (sem Ekans)',
      detail: 'Mt. Moon (Nv. 12) e Rota 4; Sandslash aparece na Rota 23. Ekans/Arbok NÃO existem em Yellow.',
    },
  },
  {
    id: 'rby-oddish-bellsprout',
    category: 'Exclusivos Red × Blue × Yellow',
    red: {
      pokemonId: 43,
      label: 'Oddish / Gloom / Vileplume',
      detail: 'Rotas 5, 6, 7, 12–15, 24 e 25.',
    },
    blue: {
      pokemonId: 69,
      label: 'Bellsprout / Weepinbell / Victreebel',
      detail: 'Rotas 5, 6, 7, 12–15, 24 e 25.',
    },
    yellow: {
      pokemonId: 43,
      label: 'AMBOS disponíveis (Oddish + Bellsprout)',
      detail: 'Oddish/Gloom e Bellsprout/Weepinbell aparecem selvagens nas Rotas 12–15, 24 e 25!',
    },
  },
  {
    id: 'rby-mankey-meowth',
    category: 'Exclusivos Red × Blue × Yellow',
    red: {
      pokemonId: 56,
      label: 'Mankey / Primeape',
      detail: 'Rotas 5, 6, 7 e 8 (ausente em Blue).',
    },
    blue: {
      pokemonId: 52,
      label: 'Meowth / Persian',
      detail: 'Rotas 5, 6, 7 e 8 (exclusivo exclusivo de Blue na Gen 1!).',
    },
    yellow: {
      pokemonId: 56,
      label: 'Mankey na Rota 22 (sem Meowth)',
      detail: 'Mankey aparece logo cedo na Rota 22 (Nv. 2–5) para vencer Brock! Meowth NÃO existe em Yellow.',
    },
  },
  {
    id: 'rby-growlithe-vulpix',
    category: 'Exclusivos Red × Blue × Yellow',
    red: {
      pokemonId: 58,
      label: 'Growlithe / Arcanine',
      detail: 'Rotas 7, 8 e Pokémon Mansion.',
    },
    blue: {
      pokemonId: 37,
      label: 'Vulpix / Ninetales',
      detail: 'Rotas 7, 8 e Pokémon Mansion.',
    },
    yellow: {
      pokemonId: 37,
      label: 'AMBOS disponíveis (Growlithe + Vulpix)',
      detail: 'Growlithe aparece na Pokémon Mansion (e troca por Dewgong) e Vulpix no Game Corner (1.000 fichas).',
    },
  },
  {
    id: 'rby-scyther-pinsir',
    category: 'Exclusivos Red × Blue × Yellow',
    red: {
      pokemonId: 123,
      label: 'Scyther',
      detail: 'Safari Zone (Área 1/Centro) ou Celadon Game Corner (5.500 fichas).',
    },
    blue: {
      pokemonId: 127,
      label: 'Pinsir',
      detail: 'Safari Zone (Área 1/Centro) ou Celadon Game Corner (2.500 fichas).',
    },
    yellow: {
      pokemonId: 123,
      label: 'AMBOS na Safari Zone & Cassino',
      detail: 'Scyther (6.500 fichas / Safari) e Pinsir (6.500 fichas / Safari) são capturáveis em Yellow!',
    },
  },
  {
    id: 'rby-electabuzz-magmar',
    category: 'Exclusivos Red × Blue × Yellow',
    red: {
      pokemonId: 125,
      label: 'Electabuzz',
      detail: 'Power Plant (5% na grama).',
    },
    blue: {
      pokemonId: 126,
      label: 'Magmar',
      detail: 'Pokémon Mansion em Cinnabar (diferente de LeafGreen, na Gen 1 já fica na Mansion!).',
    },
    yellow: {
      pokemonId: 26,
      label: 'Sem Electabuzz, Magmar, Weedle, Koffing e Jynx',
      detail: 'Yellow não possui Weedle/Beedrill, Raichu (Pikachu recusa Thunderstone), Ekans, Meowth, Koffing, Jynx, Electabuzz nem Magmar.',
    },
  },
  {
    id: 'rby-starters-pikachu',
    category: 'Presentes, Iniciais & Trocas',
    red: {
      pokemonId: 1,
      label: 'Escolha 1 inicial (Bulbasaur, Charmander ou Squirtle)',
      detail: 'Prof. Oak entrega 1 dos 3 iniciais; Rival pega o de vantagem. Pikachu aparece selvagem (Viridian Forest / Power Plant).',
    },
    blue: {
      pokemonId: 7,
      label: 'Escolha 1 inicial (Bulbasaur, Charmander ou Squirtle)',
      detail: 'Mesma escolha de Red, mas com lista própria de desafios RA (Times mono-tipo, 124 Pokémon, Porygon 9.999 fichas).',
    },
    yellow: {
      pokemonId: 25,
      label: 'Pikachu inicial + TODOS os 3 iniciais de presente!',
      detail: 'Bulbasaur (Cerulean c/ amizade do Pikachu ≥ 147), Charmander (Rota 24) e Squirtle (Officer Jenny em Vermilion após vencer Lt. Surge).',
    },
  },
  {
    id: 'rby-game-corner-trades',
    category: 'Presentes, Iniciais & Trocas',
    red: {
      pokemonId: 137,
      label: '9 Trocas internas · Porygon 9.999 fichas · Dratini 2.800',
      detail: 'Trocas de Red/Blue incluem Poliwhirl → Jynx (Cerulean), Nidoran♂ → ♀ (Rota 5) e Raichu → Electrode (Cinnabar).',
    },
    blue: {
      pokemonId: 147,
      label: '9 Trocas internas · Porygon 9.999 fichas · Dratini 4.600',
      detail: 'Trocas idênticas às de Red (9 no total). Abra custa apenas 150 fichas em Blue (vs. 180 em Red).',
    },
    yellow: {
      pokemonId: 137,
      label: '7 Trocas exclusivas · Porygon 9.999 · Nidoran Double Kick Nv. 12',
      detail: 'Trocas próprias (Cubone→Machoke, Lickitung→Dugtrio, Tangela→Parasect, Kangaskhan→Muk, Growlithe→Dewgong, Golduck→Rhydon). Nidoran aprende Double Kick no Nv. 12 (vs. Nv. 43 em R/B)!',
    },
  },
  {
    id: 'rby-gyms-mechanics',
    category: 'Ginásios, Liga & Mecânicas Gen 1',
    red: {
      pokemonId: 131,
      label: 'Times clássicos de R/B · Desafios RA Set Mode',
      detail: 'Sem tipos Dark/Steel (Magnemite é Elétrico puro, Bite é Normal), sem Abilities/Held Items e Special único. RA de Red cobra Set Mode + sem itens + nível máx. nos ginásios.',
    },
    blue: {
      pokemonId: 94,
      label: 'Times clássicos de R/B · Desafios RA Mono-Tipo',
      detail: 'Mesmos líderes de Red (Surge com Voltorb/Pikachu/Raichu; Sabrina c/ Kadabra/Mr. Mime/Venomoth/Alakazam). RA de Blue exige vencer líderes com 1 único tipo!',
    },
    yellow: {
      pokemonId: 135,
      label: 'Times do Anime · Jessie & James · Evolução do Eevee do Rival',
      detail: 'Surge usa apenas Raichu Nv. 28; Koga usa 3 Venonat + Venomoth 50; Jessie & James substituem Rockets chave. Eevee do Rival vira Jolteon (2 vitórias no Lab+Rota 22), Flareon (1) ou Vaporeon (0)!',
    },
  },
];
