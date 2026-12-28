import { RouteGuideArea } from '@/lib/types';

export function getSmRouteAreas(gameId: string): RouteGuideArea[] {
  const isMoon = gameId === 'moon';

  const exclusiveAkala = isMoon
    ? {
        id: 765,
        name: 'Oranguru',
        types: ['Normal', 'Psychic'],
        location: 'Lush Jungle (Akala)',
        rate: '10%',
        tip: 'Exclusivo de Pokémon Moon. Excelente suporte em batalhas duplas com Instruct.',
      }
    : {
        id: 766,
        name: 'Passimian',
        types: ['Fighting'],
        location: 'Lush Jungle (Akala)',
        rate: '10%',
        tip: 'Exclusivo de Pokémon Sun. Lutador físico veloz com Close Combat.',
      };

  const exclusiveUla = isMoon
    ? {
        id: 780,
        name: 'Drampa',
        types: ['Normal', 'Dragon'],
        location: 'Mount Lanakila (Ula’ula)',
        rate: '10%',
        tip: 'Exclusivo de Pokémon Moon. Ótimo atacante especial Dragão.',
      }
    : {
        id: 776,
        name: 'Turtonator',
        types: ['Fire', 'Dragon'],
        location: 'Blush Mountain (Ula’ula)',
        rate: '10%',
        tip: 'Exclusivo de Pokémon Sun. Possui o golpe assinatura Shell Trap.',
      };

  const lycanrocNote = isMoon
    ? 'Exclusivo de Pokémon Moon (noite): evolua Rockruff no Nv. 25 à noite em Alola para obter a forma Midnight.'
    : 'Exclusivo de Pokémon Sun (dia): evolua Rockruff no Nv. 25 de dia em Alola para obter a forma Midday.';

  const mascot = isMoon
    ? {
        id: 792,
        name: 'Lunala',
        types: ['Psychic', 'Ghost'],
        location: 'Altar of the Moone (Poni)',
        tip: 'Lendário exclusivo da capa de Pokémon Moon. Horário invertido em 12 horas!',
      }
    : {
        id: 791,
        name: 'Solgaleo',
        types: ['Psychic', 'Steel'],
        location: 'Altar of the Sunne (Poni)',
        tip: 'Lendário exclusivo da capa de Pokémon Sun.',
      };

  const exclusiveUbs = isMoon
    ? [
        { pokemonId: 797, name: 'Celesteela', types: ['Steel', 'Flying'], location: 'Malie Garden / Haina Desert (Looker)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 65', rate: '2x', beginnerTip: 'Exclusivo de Pokémon Moon.', priority: 'lendario' as const },
        { pokemonId: 799, name: 'Guzzlord', types: ['Dark', 'Dragon'], location: 'Resolution Cave (Looker)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Exclusivo de Pokémon Moon.', priority: 'lendario' as const },
      ]
    : [
        { pokemonId: 794, name: 'Buzzwole', types: ['Bug', 'Fighting'], location: 'Melemele Meadow (Looker)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 65', rate: '2x', beginnerTip: 'Exclusivo de Pokémon Sun.', priority: 'lendario' as const },
        { pokemonId: 798, name: 'Kartana', types: ['Grass', 'Steel'], location: 'Malie Garden / Route 17 (Looker)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 60', rate: '4x', beginnerTip: 'Exclusivo de Pokémon Sun.', priority: 'lendario' as const },
      ];

  return [
    {
      id: 'sm-area-melemele',
      name: 'Melemele Island (Rotas 1–3, Hau’oli & Ten Carat Hill)',
      regionGroup: 'Melemele Island',
      unlockedAfter: 'Início da jornada',
      description:
        'Ilha inicial de Alola, onde você conhece o Prof. Kukui, Lillie e Hau, enfrenta a primeira Prova em Verdant Cavern e o Kahuna Hala.',
      catchAdvice:
        'Logo no início vale capturar Grubbin (vira Vikavolt), Pichu (vira Alolan Raichu!) e Rockruff em Ten Carat Hill!',
      encounters: [
        { pokemonId: 731, name: 'Pikipek', types: ['Normal', 'Flying'], location: 'Rotas 1 e 4', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '30%', beginnerTip: 'Vira Toucannon (Normal/Voador) com Skill Link.', priority: 'recomendado' },
        { pokemonId: 736, name: 'Grubbin', types: ['Bug'], location: 'Rotas 1, 4 e 5', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: '20%', beginnerTip: 'Evolui para Vikavolt no Vast Poni Canyon (campo magnético).', priority: 'essencial' },
        { pokemonId: 172, name: 'Pichu', types: ['Electric'], location: 'Rota 1 / Hau’oli City', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: '5%–10%', beginnerTip: 'Em Alola, Pikachu evolui para Alolan Raichu (Elétrico/Psíquico)!', priority: 'essencial' },
        { pokemonId: 744, name: 'Rockruff', types: ['Rock'], location: 'Ten Carat Hill', method: 'Grama Alta', levelRange: 'Nv. 10–13', rate: '20%', beginnerTip: lycanrocNote, priority: 'essencial' },
        { pokemonId: 742, name: 'Cutiefly', types: ['Bug', 'Fairy'], location: 'Melemele Meadow / Rota 2', method: 'Grama Alta', levelRange: 'Nv. 8–12', rate: '30%', beginnerTip: 'Ribombee é rapidíssima e destrói Dragões e Lutadores.', priority: 'essencial' },
        { pokemonId: 745, name: 'Lycanroc', types: ['Rock'], location: isMoon ? 'Evolução à noite (Moon)' : 'Evolução de dia (Sun)', method: 'Grama Alta', levelRange: 'Nv. 25+', rate: 'Evolução', beginnerTip: lycanrocNote, priority: 'raro' },
      ],
    },
    {
      id: 'sm-area-akala',
      name: 'Akala Island (Rotas 4–9, Brooklet Hill & Lush Jungle)',
      regionGroup: 'Akala Island',
      unlockedAfter: 'Grand Trial de Melemele (Hala)',
      description:
        'Segunda ilha de Alola, lar das provas de Lana (Água), Kiawe (Fogo) e Mallow (Planta), além do Royal Avenue e do Battle Royal Dome.',
      catchAdvice:
        'Em Akala aparecem Salandit (só fêmeas evoluem para Salazzle!), Wishiwashi, Mudbray e o exclusivo Oranguru/Passimian!',
      encounters: [
        { pokemonId: 749, name: 'Mudbray', types: ['Ground'], location: 'Rotas 4, 6 e 12', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: '20%', beginnerTip: 'Mudsdale com Stamina é um tanque de Terra absurdo na campanha!', priority: 'essencial' },
        { pokemonId: 757, name: 'Salandit', types: ['Poison', 'Fire'], location: 'Wela Volcano Park', method: 'Grama Alta', levelRange: 'Nv. 16–19', rate: '30%', beginnerTip: 'Apenas fêmeas (12,5%) evoluem para Salazzle no Nv. 33!', priority: 'essencial' },
        { pokemonId: 751, name: 'Dewpider', types: ['Water', 'Bug'], location: 'Brooklet Hill', method: 'Grama Alta', levelRange: 'Nv. 14–17', rate: '20%', beginnerTip: 'Araquanid tem Water Bubble — golpes de Água batem fortíssimo!', priority: 'recomendado' },
        { pokemonId: exclusiveAkala.id, name: exclusiveAkala.name, types: exclusiveAkala.types, location: exclusiveAkala.location, method: 'Grama Alta', levelRange: 'Nv. 18–21', rate: exclusiveAkala.rate, beginnerTip: exclusiveAkala.tip, priority: 'raro' },
        { pokemonId: 759, name: 'Stufful', types: ['Normal', 'Fighting'], location: 'Rota 8 / Akala Outskirts', method: 'Grama Alta', levelRange: 'Nv. 18–20', rate: '20%', beginnerTip: 'Bewear com Fluffy resiste muito bem a ataques físicos.', priority: 'recomendado' },
        { pokemonId: 767, name: 'Wimpod', types: ['Bug', 'Water'], location: 'Rota 8 (areia)', method: 'Grama Alta', levelRange: 'Nv. 17–20', rate: 'Estático', beginnerTip: 'Foge ao se aproximar — use Tauros Charge! Vira Golisopod.', priority: 'raro' },
      ],
    },
    {
      id: 'sm-area-ulaula',
      name: 'Ula’ula Island (Malie, Blush Mountain & Mount Lanakila)',
      regionGroup: 'Ula’ula Island',
      unlockedAfter: 'Grand Trial de Akala (Olivia)',
      description:
        'A maior ilha de Alola, com provas Elétrica e Fantasma, o Po Town da Team Skull, Blush Mountain e o congelante Mount Lanakila (Liga Pokémon).',
      catchAdvice:
        'Na praia de Hano/Rota 14 aparece Mimikyu (Thrifty Megamart) e em Mount Lanakila/Blush Mountain fica o exclusivo Drampa/Turtonator!',
      encounters: [
        { pokemonId: 778, name: 'Mimikyu', types: ['Ghost', 'Fairy'], location: 'Thrifty Megamart (Ula’ula)', method: 'Interior / Prédio', levelRange: 'Nv. 30–33', rate: '5%', beginnerTip: 'Disguise garante 1 turno grátis de setup — um dos melhores da Gen 7!', priority: 'essencial' },
        { pokemonId: exclusiveUla.id, name: exclusiveUla.name, types: exclusiveUla.types, location: exclusiveUla.location, method: 'Grama Alta', levelRange: 'Nv. 29–44', rate: exclusiveUla.rate, beginnerTip: exclusiveUla.tip, priority: 'raro' },
        { pokemonId: 37, name: 'Vulpix (Alola)', types: ['Ice'], location: 'Mount Lanakila (Sun)', method: 'Grama Alta', levelRange: 'Nv. 42–44', rate: '30%', beginnerTip: 'Forma regional de Alola: vira Alolan Ninetales (Gelo/Fada) com Ice Stone.', priority: 'recomendado' },
        { pokemonId: 27, name: 'Sandshrew (Alola)', types: ['Ice', 'Steel'], location: 'Mount Lanakila (Moon)', method: 'Grama Alta', levelRange: 'Nv. 42–44', rate: '30%', beginnerTip: 'Forma regional de Alola: vira Alolan Sandslash (Gelo/Aço) com Ice Stone.', priority: 'recomendado' },
        { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], location: 'Mount Hokulani', method: 'Grama Alta', levelRange: 'Nv. 25–28', rate: '10%', beginnerTip: 'Taxa de captura baixa (use False Swipe + Ghost/status). Vira Metagross!', priority: 'raro' },
      ],
    },
    {
      id: 'sm-area-poni',
      name: 'Poni Island (Seafolk, Vast Poni Canyon & Battle Tree)',
      regionGroup: 'Poni Island',
      unlockedAfter: 'Grand Trial de Ula’ula (Nanu) & Aether Paradise',
      description:
        'Quarta e última ilha de Alola, onde você enfrenta Kommo-o (Totem Dragão), sobe ao Altar para capturar o lendário da capa e acessa a Battle Tree no pós-game.',
      catchAdvice:
        'No fundo do Vast Poni Canyon você captura Jangmo-o (pseudo-lendário de Alola) e já evolui Grubbin/Magneton/Nosepass!',
      encounters: [
        { pokemonId: 782, name: 'Jangmo-o', types: ['Dragon'], location: 'Vast Poni Canyon', method: 'Grama Alta', levelRange: 'Nv. 41–44', rate: '5%', beginnerTip: 'Pseudo-lendário de Alola — evolui para Kommo-o (Dragão/Lutador).', priority: 'essencial' },
        { pokemonId: 781, name: 'Dhelmise', types: ['Ghost', 'Grass'], location: 'Seafolk Village (Steelix boat)', method: 'Good Rod', levelRange: 'Nv. 10–40', rate: '1%–10%', beginnerTip: 'Raro! Use a mancha borbulhante para aumentar a chance.', priority: 'raro' },
      ],
    },
    {
      id: 'sm-area-legendaries',
      name: 'Lendários de Alola, Tapus & Ultra Beasts',
      regionGroup: 'Lendários & Ultra Beasts',
      unlockedAfter: 'Campanha / Hall of Fame',
      description:
        'Mascote da capa, segundo Cosmog, Type: Null, os 4 Guardiões Tapus, Necrozma e a missão completa das Ultra Beasts com Looker e Anabel.',
      catchAdvice:
        'Use Beast Balls (entregues por Looker) nas Ultra Beasts e salve sempre antes de clicar nas estátuas das ruínas dos Tapus!',
      encounters: [
        { pokemonId: mascot.id, name: mascot.name, types: mascot.types, location: mascot.location, method: 'Estático / Lendário', levelRange: 'Nv. 55', rate: '1x (história)', beginnerTip: mascot.tip, priority: 'lendario' },
        { pokemonId: 785, name: 'Tapu Koko', types: ['Electric', 'Fairy'], location: 'Ruins of Conflict (Melemele)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Se derrotado no pós-créditos, retorna após vencer a Liga.', priority: 'lendario' },
        { pokemonId: 786, name: 'Tapu Lele', types: ['Psychic', 'Fairy'], location: 'Ruins of Life (Akala)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Use Machamp Shove na entrada das ruínas.', priority: 'lendario' },
        { pokemonId: 787, name: 'Tapu Bulu', types: ['Grass', 'Fairy'], location: 'Ruins of Abundance (Ula’ula)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Atravesse o Haina Desert para chegar às ruínas.', priority: 'lendario' },
        { pokemonId: 788, name: 'Tapu Fini', types: ['Water', 'Fairy'], location: 'Ruins of Hope (Poni)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Use Dusk Ball ou Timer Ball após enfraquecê-lo.', priority: 'lendario' },
        { pokemonId: 800, name: 'Necrozma', types: ['Psychic'], location: 'Ten Carat Hill (Farthest Hollow)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Desbloqueado após concluir todas as missões das Ultra Beasts.', priority: 'lendario' },
        { pokemonId: 789, name: 'Cosmog', types: ['Psychic'], location: `Lake of the ${isMoon ? 'Sunne' : 'Moone'}`, method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '1x', beginnerTip: isMoon ? 'Entre na fenda de dia em Moon (noite real).' : 'Entre na fenda de noite em Sun.', priority: 'lendario' },
        { pokemonId: 772, name: 'Type: Null', types: ['Normal'], location: 'Aether Paradise (Gladion)', method: 'Presente / Fóssil', levelRange: 'Nv. 40', rate: '1x', beginnerTip: 'Vem com todos os 17 Memories para Silvally.', priority: 'lendario' },
        { pokemonId: 793, name: 'Nihilego', types: ['Rock', 'Poison'], location: 'Diglett’s Tunnel / Wela Volcano', method: 'Estático / Lendário', levelRange: 'Nv. 55', rate: '1x', beginnerTip: 'Primeira Ultra Beast da missão de Looker.', priority: 'lendario' },
        { pokemonId: 796, name: 'Xurkitree', types: ['Electric'], location: 'Lush Jungle / Memorial Hill', method: 'Estático / Lendário', levelRange: 'Nv. 65', rate: '2x', beginnerTip: 'Use Beast Balls para captura facilitada.', priority: 'lendario' },
        ...exclusiveUbs,
      ],
    },
  ];
}
