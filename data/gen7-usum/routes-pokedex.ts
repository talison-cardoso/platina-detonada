import { RouteGuideArea } from '@/lib/types';

export function getUsumRouteAreas(gameId: string): RouteGuideArea[] {
  const isUm = gameId === 'ultramoon';

  const exclusiveAkala = isUm
    ? { id: 765, name: 'Oranguru', types: ['Normal', 'Psychic'], location: 'Lush Jungle (Akala)', rate: '10%', tip: 'Exclusivo de Ultra Moon.' }
    : { id: 766, name: 'Passimian', types: ['Fighting'], location: 'Lush Jungle (Akala)', rate: '10%', tip: 'Exclusivo de Ultra Sun.' };

  const exclusiveUla = isUm
    ? { id: 780, name: 'Drampa', types: ['Normal', 'Dragon'], location: 'Mount Lanakila (Ula’ula)', rate: '10%', tip: 'Exclusivo de Ultra Moon.' }
    : { id: 776, name: 'Turtonator', types: ['Fire', 'Dragon'], location: 'Blush Mountain (Ula’ula)', rate: '10%', tip: 'Exclusivo de Ultra Sun.' };

  const lycanrocNote = isUm
    ? 'Exclusivo de Ultra Moon (noite): evolua Rockruff no Nv. 25 à noite para forma Midnight.'
    : 'Exclusivo de Ultra Sun (dia): evolua Rockruff no Nv. 25 de dia para forma Midday.';

  const boxMascot = isUm
    ? { id: 792, name: 'Lunala', types: ['Psychic', 'Ghost'], location: 'Mahalo Trail (pós-história)', tip: 'Exclusivo de Ultra Moon; funde com Necrozma em Dawn Wings Necrozma!' }
    : { id: 791, name: 'Solgaleo', types: ['Psychic', 'Steel'], location: 'Mahalo Trail (pós-história)', tip: 'Exclusivo de Ultra Sun; funde com Necrozma em Dusk Mane Necrozma!' };

  const exclusiveUbs = isUm
    ? [
        { pokemonId: 805, name: 'Stakataka', types: ['Rock', 'Steel'], location: 'Poni Grove (2x)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 60', rate: '2x', beginnerTip: 'Nova Ultra Beast exclusiva de Ultra Moon!', priority: 'lendario' as const },
        { pokemonId: 797, name: 'Celesteela', types: ['Steel', 'Flying'], location: 'Ultra Crater / Wormhole (branco)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 60', rate: 'Portal', beginnerTip: 'Exclusivo de Ultra Moon.', priority: 'lendario' as const },
        { pokemonId: 799, name: 'Guzzlord', types: ['Dark', 'Dragon'], location: 'Ultra Ruin / Wormhole (branco)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 60', rate: 'Portal', beginnerTip: 'Exclusivo de Ultra Moon.', priority: 'lendario' as const },
      ]
    : [
        { pokemonId: 806, name: 'Blacephalon', types: ['Fire', 'Ghost'], location: 'Poni Grove (2x)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 60', rate: '2x', beginnerTip: 'Nova Ultra Beast exclusiva de Ultra Sun!', priority: 'lendario' as const },
        { pokemonId: 794, name: 'Buzzwole', types: ['Bug', 'Fighting'], location: 'Ultra Jungle / Wormhole (branco)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 60', rate: 'Portal', beginnerTip: 'Exclusivo de Ultra Sun.', priority: 'lendario' as const },
        { pokemonId: 798, name: 'Kartana', types: ['Grass', 'Steel'], location: 'Ultra Forest / Wormhole (branco)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 60', rate: 'Portal', beginnerTip: 'Exclusivo de Ultra Sun.', priority: 'lendario' as const },
      ];

  return [
    {
      id: 'usum-area-melemele',
      name: 'Melemele Island (Rotas 1–3, Hau’oli & Big Wave Beach)',
      regionGroup: 'Melemele Island',
      unlockedAfter: 'Início da jornada',
      description:
        'Ilha inicial renovada com a Big Wave Beach (Mantine Surf!), novos encontros e Totem Stickers espalhados pela cidade.',
      catchAdvice:
        'Zorua na Trainer’s School é uma aquisição incrível — ajuda até na batalha contra Ultra Necrozma!',
      encounters: [
        { pokemonId: 570, name: 'Zorua', types: ['Dark'], location: 'Trainers’ School (Melemele)', method: 'Grama Alta', levelRange: 'Nv. 7–9', rate: '20%', beginnerTip: 'Illusion disfarçado de tipo Lutador/Venenoso engana a IA de Ultra Necrozma!', priority: 'essencial' },
        { pokemonId: 172, name: 'Pichu', types: ['Electric'], location: 'Rota 1 / Hau’oli City', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: '5%–10%', beginnerTip: 'Evolui para Alolan Raichu (Elétrico/Psíquico).', priority: 'essencial' },
        { pokemonId: 744, name: 'Rockruff', types: ['Rock'], location: 'Ten Carat Hill', method: 'Grama Alta', levelRange: 'Nv. 10–13', rate: '20%', beginnerTip: lycanrocNote, priority: 'essencial' },
        { pokemonId: 745, name: 'Lycanroc', types: ['Rock'], location: isUm ? 'Evolução à noite (UM)' : 'Evolução de dia (US)', method: 'Grama Alta', levelRange: 'Nv. 25+', rate: 'Evolução', beginnerTip: lycanrocNote, priority: 'raro' },
        { pokemonId: 701, name: 'Hawlucha', types: ['Fighting', 'Flying'], location: 'Rota 3 (ou troca em Rota 2)', method: 'Troca no Jogo', levelRange: 'Nv. 8–12', rate: 'Troca', beginnerTip: 'Troque Spearow no Poké Center da Rota 2 pelo lendário Cha (Hawlucha)!', priority: 'essencial' },
      ],
    },
    {
      id: 'usum-area-akala',
      name: 'Akala Island (Rotas 4–9, Heahea Beach & Lush Jungle)',
      regionGroup: 'Akala Island',
      unlockedAfter: 'Grand Trial de Melemele (Hala)',
      description:
        'Provas de Lana (Totem Araquanid!), Kiawe (Totem Alolan Marowak!) e Mallow (Totem Lurantis), além de Mantine Surf e Battle Royal Dome.',
      catchAdvice:
        'Capture Mudbray na Rota 4 e Mareanie na Rota 9 (SOS Call de Corsola) se quiser um time extremamente resistente.',
      encounters: [
        { pokemonId: 749, name: 'Mudbray', types: ['Ground'], location: 'Rotas 4 e 6', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: '20%', beginnerTip: 'Tanque fantástico com Stamina.', priority: 'essencial' },
        { pokemonId: 757, name: 'Salandit', types: ['Poison', 'Fire'], location: 'Wela Volcano Park', method: 'Grama Alta', levelRange: 'Nv. 16–19', rate: '30%', beginnerTip: 'Apenas fêmeas evoluem para Salazzle.', priority: 'essencial' },
        { pokemonId: exclusiveAkala.id, name: exclusiveAkala.name, types: exclusiveAkala.types, location: exclusiveAkala.location, method: 'Grama Alta', levelRange: 'Nv. 18–21', rate: exclusiveAkala.rate, beginnerTip: exclusiveAkala.tip, priority: 'raro' },
        { pokemonId: 747, name: 'Mareanie', types: ['Poison', 'Water'], location: 'Rota 9 / Melemele Sea (SOS)', method: 'Old Rod', levelRange: 'Nv. 12–21', rate: 'SOS de Corsola', beginnerTip: 'Toxapex é uma das melhores muralhas defensivas do jogo.', priority: 'raro' },
      ],
    },
    {
      id: 'usum-area-ulaula',
      name: 'Ula’ula Island (Malie, Mount Hokulani & Mount Lanakila)',
      regionGroup: 'Ula’ula Island',
      unlockedAfter: 'Grand Trial de Akala (Olivia)',
      description:
        'Provas de Sophocles (Totem Togedemaru!) e Acerola (Totem Mimikyu), Team Skull em Po Town e o Mount Lanakila (com captura de Necrozma no pós-história!).',
      catchAdvice:
        'Aproveite a presença de Larvitar (Diglett’s Tunnel), Beldum (Mount Hokulani) e Mimikyu (Thrifty Megamart)!',
      encounters: [
        { pokemonId: 778, name: 'Mimikyu', types: ['Ghost', 'Fairy'], location: 'Thrifty Megamart', method: 'Interior / Prédio', levelRange: 'Nv. 30–33', rate: '5%', beginnerTip: 'Um dos Pokémon mais fortes de toda a 7ª Geração.', priority: 'essencial' },
        { pokemonId: exclusiveUla.id, name: exclusiveUla.name, types: exclusiveUla.types, location: exclusiveUla.location, method: 'Grama Alta', levelRange: 'Nv. 29–44', rate: exclusiveUla.rate, beginnerTip: exclusiveUla.tip, priority: 'raro' },
        { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], location: 'Mount Hokulani', method: 'Grama Alta', levelRange: 'Nv. 25–28', rate: '10%', beginnerTip: 'Metagross é excelente na Elite Four e Rainbow Rocket.', priority: 'raro' },
      ],
    },
    {
      id: 'usum-area-poni',
      name: 'Poni Island (Seafolk, Vast Poni Canyon, Poni Grove & Battle Tree)',
      regionGroup: 'Poni Island',
      unlockedAfter: 'Grand Trial de Ula’ula (Nanu)',
      description:
        'Inclui a prova de Dragão (Totem Kommo-o), a nova prova Fada de Mina (Totem Ribombee!), Poni Grove (Blacephalon/Stakataka!) e a Battle Tree.',
      catchAdvice:
        'Em Poni Grove no pós-game você pode capturar exatamente 2 cópias de Blacephalon (US) ou Stakataka (UM)!',
      encounters: [
        { pokemonId: 782, name: 'Jangmo-o', types: ['Dragon'], location: 'Vast Poni Canyon', method: 'Grama Alta', levelRange: 'Nv. 41–44', rate: '5%', beginnerTip: 'Pseudo-lendário de Alola com Kommonium Z.', priority: 'essencial' },
        { pokemonId: 636, name: 'Larvesta', types: ['Bug', 'Fire'], location: 'Lush Jungle (cave)', method: 'Caverna / Subsolo', levelRange: 'Nv. 35', rate: '1%', beginnerTip: 'Exclusivo de área oculta; evolui para Volcarona no Nv. 59.', priority: 'raro' },
      ],
    },
    {
      id: 'usum-area-wormholes',
      name: 'Necrozma, Poipole, Tapus & Ultra Wormholes',
      regionGroup: 'Lendários & Ultra Beasts',
      unlockedAfter: 'Ultra Megalopolis / Hall of Fame',
      description:
        'Ultra Sun e Ultra Moon concentram a maior lista de lendários capturáveis de toda a série 3DS através do Ultra Warp Ride!',
      catchAdvice:
        'Quanto maior a distância em anos-luz e mais anéis coloridos no portal (1–2 anéis / auroras), maior a chance de encontrar lendários (e shinies!).',
      encounters: [
        { pokemonId: 800, name: 'Necrozma', types: ['Psychic'], location: 'Mount Lanakila (Crater)', method: 'Estático / Lendário', levelRange: 'Nv. 65', rate: '1x', beginnerTip: `Após capturar, funda com ${boxMascot.name} usando N-${isUm ? 'Lunarizer' : 'Solarizer'}!`, priority: 'lendario' },
        { pokemonId: boxMascot.id, name: boxMascot.name, types: boxMascot.types, location: boxMascot.location, method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: boxMascot.tip, priority: 'lendario' },
        { pokemonId: 803, name: 'Poipole', types: ['Poison'], location: 'Ultra Megalopolis (presente)', method: 'Presente / Fóssil', levelRange: 'Nv. 40', rate: '1x', beginnerTip: 'Evolui para Naganadel (Venenoso/Dragão) aprendendo Dragon Pulse!', priority: 'lendario' },
        { pokemonId: 772, name: 'Type: Null', types: ['Normal'], location: 'Ancient Poni Path (Wicke)', method: 'Presente / Fóssil', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Vem com os 17 Memories para Silvally.', priority: 'lendario' },
        { pokemonId: 785, name: 'Tapu Koko', types: ['Electric', 'Fairy'], location: 'Ruins of Conflict (Melemele)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Excelente com Electric Surge.', priority: 'lendario' },
        { pokemonId: 786, name: 'Tapu Lele', types: ['Psychic', 'Fairy'], location: 'Ruins of Life (Akala)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Psychic Surge bloqueia golpes prioritários inimigos.', priority: 'lendario' },
        { pokemonId: 787, name: 'Tapu Bulu', types: ['Grass', 'Fairy'], location: 'Ruins of Abundance (Ula’ula)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Use Dusk Ball.', priority: 'lendario' },
        { pokemonId: 788, name: 'Tapu Fini', types: ['Water', 'Fairy'], location: 'Ruins of Hope (Poni)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Misty Surge protege contra status.', priority: 'lendario' },
        { pokemonId: 789, name: 'Cosmog', types: ['Psychic'], location: `Lake of the ${isUm ? 'Sunne' : 'Moone'}`, method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '1x', beginnerTip: isUm ? 'Entre na fenda de dia em Ultra Moon (noite real).' : 'Entre na fenda de noite em Ultra Sun.', priority: 'lendario' },
        ...exclusiveUbs,
      ],
    },
  ];
}
