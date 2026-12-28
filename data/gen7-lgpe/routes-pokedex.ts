import { RouteGuideArea } from '@/lib/types';

export function getLgpeRouteAreas(gameId: string): RouteGuideArea[] {
  const isEevee = gameId === 'letsgoeevee';

  const exclusiveEarlyGrass = isEevee
    ? {
        pokemonId: 69,
        name: 'Bellsprout',
        types: ['Grass', 'Poison'],
        location: 'Rotas 1, 2, 12, 13, 14, 15 & Viridian Forest',
        method: 'Grama Alta' as const,
        levelRange: 'Nv. 3–30',
        rate: 'Comum (exclusivo Eevee)',
        beginnerTip: 'Exclusivo principal de Let’s Go, Eevee! Excelente contra Brock e Misty.',
        priority: 'essencial' as const,
      }
    : {
        pokemonId: 43,
        name: 'Oddish',
        types: ['Grass', 'Poison'],
        location: 'Rotas 1, 2, 12, 13, 14, 15 & Viridian Forest',
        method: 'Grama Alta' as const,
        levelRange: 'Nv. 3–30',
        rate: 'Comum (exclusivo Pikachu)',
        beginnerTip: 'Exclusivo principal de Let’s Go, Pikachu! Ótimo contra Brock e Misty.',
        priority: 'essencial' as const,
      };

  const exclusiveGround = isEevee
    ? {
        pokemonId: 23,
        name: 'Ekans',
        types: ['Poison'],
        location: 'Rotas 3 e 4 (exclusivo Eevee)',
        method: 'Grama Alta' as const,
        levelRange: 'Nv. 6–12',
        rate: 'Comum (exclusivo Eevee)',
        beginnerTip: 'Exclusivo de Let’s Go, Eevee! Evolui para Arbok no Nv. 22.',
        priority: 'raro' as const,
      }
    : {
        pokemonId: 27,
        name: 'Sandshrew',
        types: ['Ground'],
        location: 'Rotas 3 e 4 (exclusivo Pikachu)',
        method: 'Grama Alta' as const,
        levelRange: 'Nv. 6–12',
        rate: 'Comum (exclusivo Pikachu)',
        beginnerTip: 'Exclusivo principal de Let’s Go, Pikachu! Excelente contra Lt. Surge (+ troca Alola em Celadon).',
        priority: 'essencial' as const,
      };

  const exclusiveMid = isEevee
    ? [
        {
          pokemonId: 52,
          name: 'Meowth',
          types: ['Normal'],
          location: 'Rotas 5, 6, 7, 8, 24 e 25',
          method: 'Grama Alta' as const,
          levelRange: 'Nv. 11–28',
          rate: 'Comum (exclusivo Eevee)',
          beginnerTip: 'Exclusivo principal de Let’s Go, Eevee! Também possui troca por Alolan Meowth em Cinnabar.',
          priority: 'essencial' as const,
        },
        {
          pokemonId: 37,
          name: 'Vulpix',
          types: ['Fire'],
          location: 'Rotas 5, 6, 7 e 8',
          method: 'Grama Alta' as const,
          levelRange: 'Nv. 11–28',
          rate: 'Comum (exclusivo Eevee)',
          beginnerTip: 'Exclusivo principal de Let’s Go, Eevee! Use Fire Stone para Ninetales (+ Alolan Vulpix em Celadon).',
          priority: 'essencial' as const,
        },
      ]
    : [
        {
          pokemonId: 56,
          name: 'Mankey',
          types: ['Fighting'],
          location: 'Rotas 3, 4, 22 e 23',
          method: 'Grama Alta' as const,
          levelRange: 'Nv. 4–12',
          rate: 'Comum (exclusivo Pikachu)',
          beginnerTip: 'Exclusivo de Let’s Go, Pikachu! Aprende Low Kick contra Brock.',
          priority: 'recomendado' as const,
        },
        {
          pokemonId: 58,
          name: 'Growlithe',
          types: ['Fire'],
          location: 'Rotas 5, 6, 7 e 8',
          method: 'Grama Alta' as const,
          levelRange: 'Nv. 11–28',
          rate: 'Comum (exclusivo Pikachu)',
          beginnerTip: 'Exclusivo principal de Let’s Go, Pikachu! Evolui para Arcanine com Fire Stone (e um NPC de Vermilion dá 1 Arcanine após pegar 5 Meowth!).',
          priority: 'essencial' as const,
        },
      ];

  const exclusiveLate = isEevee
    ? [
        {
          pokemonId: 109,
          name: 'Koffing',
          types: ['Poison'],
          location: 'Pokémon Mansion (Cinnabar)',
          method: 'Interior / Prédio' as const,
          levelRange: 'Nv. 38–42',
          rate: 'Comum (exclusivo Eevee)',
          beginnerTip: 'Exclusivo de Let’s Go, Eevee! Substitui Grimer na Pokémon Mansion.',
          priority: 'raro' as const,
        },
        {
          pokemonId: 127,
          name: 'Pinsir',
          types: ['Bug'],
          location: 'Rotas 14 e 15 (raro)',
          method: 'Grama Alta' as const,
          levelRange: 'Nv. 32–36',
          rate: 'Raro (aumenta com Combo)',
          beginnerTip: 'Exclusivo de Let’s Go, Eevee! Possui Mega Evolução no pós-game.',
          priority: 'raro' as const,
        },
      ]
    : [
        {
          pokemonId: 88,
          name: 'Grimer',
          types: ['Poison'],
          location: 'Power Plant & Pokémon Mansion',
          method: 'Interior / Prédio' as const,
          levelRange: 'Nv. 38–42',
          rate: 'Comum (exclusivo Pikachu)',
          beginnerTip: 'Exclusivo de Let’s Go, Pikachu! Também tem troca por Alolan Grimer em Cinnabar.',
          priority: 'raro' as const,
        },
        {
          pokemonId: 123,
          name: 'Scyther',
          types: ['Bug', 'Flying'],
          location: 'Rotas 14 e 15 (raro)',
          method: 'Grama Alta' as const,
          levelRange: 'Nv. 32–36',
          rate: 'Raro (aumenta com Combo)',
          beginnerTip: 'Exclusivo de Let’s Go, Pikachu! Muito veloz e forte para a campanha.',
          priority: 'raro' as const,
        },
      ];

  return [
    {
      id: 'lgpe-area-west',
      name: 'Kanto Oeste (Pallet, Viridian Forest & Mt. Moon)',
      regionGroup: 'Kanto Oeste',
      unlockedAfter: 'Início da jornada',
      description:
        'Região inicial de Kanto até Cerulean City. Todos os encontros selvagens aparecem visíveis no mapa (Overworld) e o Catch Combo melhora IVs e chance de spawns raros.',
      catchAdvice: isEevee
        ? 'Capture Bellsprout na Viridian Forest e Ekans nas Rotas 3–4; os 3 iniciais clássicos aparecem como spawns raros com Catch Combo!'
        : 'Capture Oddish na Viridian Forest e Sandshrew/Mankey nas Rotas 3–4; aproveite para treinar seu Pikachu parceiro!',
      encounters: [
        isEevee
          ? { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Pallet Town (Parceiro) & Rota 17', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '1x Inicial', beginnerTip: 'Seu parceiro Eevee recusa pedras evolutivas, tem stats máximos perfeitos e aprende 8 golpes exclusivos poderosíssimos!', priority: 'essencial' }
          : { pokemonId: 25, name: 'Pikachu', types: ['Electric'], location: 'Pallet Town (Parceiro) & Viridian Forest', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '1x Inicial', beginnerTip: 'Seu parceiro Pikachu recusa Thunder Stone, tem stats máximos perfeitos e aprende Zippy Zap, Splishy Splash e Floaty Fall!', priority: 'essencial' },
        exclusiveEarlyGrass,
        exclusiveGround,
        { pokemonId: 1, name: 'Bulbasaur', types: ['Grass', 'Poison'], location: 'Viridian Forest (raro) & Cerulean City (presente após 30 capturas)', method: 'Presente / Fóssil', levelRange: 'Nv. 12', rate: 'Presente / Raro', beginnerTip: 'Receba gratuitamente em Cerulean City após registrar 30 Pokémon capturados na Pokédex!', priority: 'essencial' },
        { pokemonId: 35, name: 'Clefairy', types: ['Fairy'], location: 'Mt. Moon', method: 'Caverna / Subsolo', levelRange: 'Nv. 9–12', rate: '10%–20%', beginnerTip: 'Em Let’s Go possui tipo Fada puro! Evolui com Moon Stone achada no Mt. Moon.', priority: 'recomendado' },
      ],
    },
    {
      id: 'lgpe-area-central',
      name: 'Kanto Central (Cerulean, Vermilion, Celadon & Saffron)',
      regionGroup: 'Kanto Central',
      unlockedAfter: '1º Ginásio (Brock)',
      description:
        'Coração de Kanto com as rotas centrais, presentes canônicos de Charmander e Squirtle, esconderijo da Team Rocket e trocas regionais de Alola.',
      catchAdvice:
        'Fale com os NPCs certos: você ganha Charmander na Rota 24 (50 capturas), Squirtle em Vermilion (60 capturas) e Lapras na Silph Co.!',
      encounters: [
        ...exclusiveMid,
        { pokemonId: 4, name: 'Charmander', types: ['Fire'], location: 'Rota 24 (presente) & Rotas 3–4 / Rock Tunnel (raro)', method: 'Presente / Fóssil', levelRange: 'Nv. 14', rate: 'Presente (50 capturas)', beginnerTip: 'Pegue grátis com o treinador no norte de Cerulean (Rota 24) após capturar 50 Pokémon!', priority: 'essencial' },
        { pokemonId: 7, name: 'Squirtle', types: ['Water'], location: 'Vermilion City (Officer Jenny) & Seafoam Islands (raro)', method: 'Presente / Fóssil', levelRange: 'Nv. 16', rate: 'Presente (60 capturas)', beginnerTip: 'Officer Jenny entrega Squirtle em Vermilion após você capturar 60 Pokémon!', priority: 'essencial' },
        { pokemonId: 63, name: 'Abra', types: ['Psychic'], location: 'Rotas 5, 6, 7 e 8', method: 'Grama Alta', levelRange: 'Nv. 12–20', rate: '15%', beginnerTip: 'Evolua para Kadabra/Alakazam e use a Alakazite no pós-game!', priority: 'essencial' },
        { pokemonId: 131, name: 'Lapras', types: ['Water', 'Ice'], location: 'Silph Co. (Saffron) & Rota 19–20 (raro)', method: 'Presente / Fóssil', levelRange: 'Nv. 34', rate: 'Presente', beginnerTip: 'Você recebe Lapras de um funcionário no prédio da Silph Co. — ótimo contra Lance!', priority: 'essencial' },
      ],
    },
    {
      id: 'lgpe-area-south',
      name: 'Kanto Sul & Costa (Fuchsia, GO Park, Seafoam & Cinnabar)',
      regionGroup: 'Kanto Sul & Costa',
      unlockedAfter: 'Poké Flute (Rota 12/16)',
      description:
        'Área litorânea e sul de Kanto até Cinnabar Island e o GO Park Complex em Fuchsia City (onde fica a Safari Zone nos jogos antigos).',
      catchAdvice:
        'No GO Park você transfere Pokémon do Pokémon GO (incluindo Meltan e Melmetal!) e nas águas do sul encontra Staryu, Horsea e Snorlax.',
      encounters: [
        ...exclusiveLate,
        { pokemonId: 143, name: 'Snorlax', types: ['Normal'], location: 'Rotas 12 e 16 (Estático) & Cerulean Cave', method: 'Estático / Lendário', levelRange: 'Nv. 34', rate: '2x Estáticos', beginnerTip: 'Vença em batalha antes de capturar após tocar a Poké Flute ganha do Mr. Fuji!', priority: 'essencial' },
        { pokemonId: 120, name: 'Staryu', types: ['Water'], location: 'Rotas 18, 19 e 21 (Água)', method: 'Surf', levelRange: 'Nv. 36–40', rate: '20%', beginnerTip: 'Starmie (Water Stone) tem altíssima Velocidade e cobertura Elétrica/Psíquica/Gelo.', priority: 'essencial' },
        { pokemonId: 147, name: 'Dratini', types: ['Dragon'], location: 'Rota 10 (Água ao lado da Power Plant)', method: 'Surf', levelRange: 'Nv. 36–40', rate: '4% (sobe com Combo)', beginnerTip: 'Evolui para Dragonite no Nv. 55! Muito mais fácil achar fazendo Catch Combo na Rota 10.', priority: 'raro' },
      ],
    },
    {
      id: 'lgpe-area-legendary',
      name: 'Lendários, Míticos & Cerulean Cave (Pós-Game)',
      regionGroup: 'Lendários & Pós-Game',
      unlockedAfter: 'Sea Skim / Hall of Fame',
      description:
        'Encontra todas as Aves Lendárias (Nv. 50), Mewtwo na Cerulean Cave (Nv. 70), Mew via Poké Ball Plus e Meltan/Melmetal via Pokémon GO.',
      catchAdvice:
        'Lembre-se de salvar sempre antes dos encontros lendários! Você precisa derrotá-los dentro de 5 minutos antes da tela de captura.',
      encounters: [
        { pokemonId: 144, name: 'Articuno', types: ['Ice', 'Flying'], location: 'Seafoam Islands (Subsolo)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Fraqueza 4x a Pedra; excelente contra os Dragões de Lance.', priority: 'lendario' },
        { pokemonId: 145, name: 'Zapdos', types: ['Electric', 'Flying'], location: 'Power Plant (Rota 10 — Sea Skim)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Pode ser capturado logo após aprender Sea Skim em Fuchsia City!', priority: 'lendario' },
        { pokemonId: 146, name: 'Moltres', types: ['Fire', 'Flying'], location: 'Victory Road (2F)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Dentro da Victory Road a caminho do Indigo Plateau.', priority: 'lendario' },
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Cerulean Cave (Pós-Game)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Liberado após vencer a Elite Four! Capture e depois enfrente Green no mesmo andar.', priority: 'lendario' },
        { pokemonId: 151, name: 'Mew', types: ['Psychic'], location: 'Poké Ball Plus (Misterioso Presente)', method: 'Presente / Fóssil', levelRange: 'Nv. 1', rate: '1x', beginnerTip: 'Incluído na meta de 153 da Pokédex, porém não obrigatório para o Shiny Charm.', priority: 'lendario' },
        { pokemonId: 808, name: 'Meltan', types: ['Steel'], location: 'Pokémon GO → Mystery Box → GO Park', method: 'Presente / Fóssil', levelRange: 'Variável', rate: 'GO Park', beginnerTip: 'Conecte o Pokémon GO ao GO Park Complex de Fuchsia para receber a Mystery Box e capturar Meltan.', priority: 'lendario' },
        { pokemonId: 809, name: 'Melmetal', types: ['Steel'], location: 'Evolução de Meltan no Pokémon GO (400 Candies) → GO Park', method: 'Presente / Fóssil', levelRange: 'Variável', rate: 'GO Park', beginnerTip: 'Evolua Meltan com 400 Candies no Pokémon GO e transfira Melmetal pronto para o GO Park!', priority: 'lendario' },
      ],
    },
  ];
}
