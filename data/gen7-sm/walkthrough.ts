import { WalkthroughChapter } from '@/lib/types';

export function getSmChapters(gameId: string): WalkthroughChapter[] {
  const isMoon = gameId === 'moon';
  const mascotName = isMoon ? 'Lunala' : 'Solgaleo';
  const mascotId = isMoon ? 792 : 791;
  const mascotTypes = isMoon ? ['Psychic', 'Ghost'] : ['Psychic', 'Steel'];
  const altar = isMoon ? 'Altar of the Moone' : 'Altar of the Sunne';
  const exclusiveUbs = isMoon
    ? 'Celesteela e Guzzlord'
    : 'Buzzwole e Kartana';
  const exclusiveMonkey = isMoon
    ? { id: 765, name: 'Oranguru', types: ['Normal', 'Psychic'] }
    : { id: 766, name: 'Passimian', types: ['Fighting'] };
  const exclusiveIce = isMoon
    ? { id: 27, name: 'Sandshrew (Alola)', types: ['Ice', 'Steel'] }
    : { id: 37, name: 'Vulpix (Alola)', types: ['Ice'] };
  const totem1 = isMoon
    ? { id: 20, name: 'Raticate (Alola)', types: ['Dark', 'Normal'] }
    : { id: 735, name: 'Gumshoos', types: ['Normal'] };

  return [
    {
      id: 'sm-cap-01',
      number: '01',
      title: 'Melemele Island: Inicial, Ilima & Kahuna Hala',
      regionArea: 'Iki Town → Hau’oli → Verdant Cavern → Ten Carat Hill',
      recommendedLevelRange: 'Nv. 5–16',
      summary:
        'Escolha Rowlet, Litten ou Popplio em Iki Town, conheça Lillie e Nebby, capture Magnemite na Trainers’ School, vença a primeira Prova (Normal) em Verdant Cavern e derrote o Kahuna Hala no Grand Trial de Melemele.',
      beginnerNote: isMoon
        ? 'Atenção: em Pokémon Moon o relógio é invertido em 12 horas em relação ao relógio do 3DS (dia real = noite em Alola)!'
        : 'Em Pokémon Sun o relógio segue normalmente o horário do Nintendo 3DS. Capture Magnemite na Rota 1 (perto da escola)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-01-starter', title: 'Escolher Rowlet, Litten ou Popplio em Iki Town', description: 'Receba seu inicial com Kahuna Hala, salve Nebby na ponte com Lillie e vença Hau no festival inicial.' },
        { id: 'sm-01-school', title: 'Completar a Trainers’ School e pegar o Exp. Share', description: 'Derrote os 4 alunos e a professora na escola da Rota 1 para receber o Exp. Share e liberar Hau’oli City.' },
        { id: 'sm-01-hauoli', title: 'Explorar Hau’oli City e Rota 2 (Hau’oli Cemetery)', description: 'Pegue o Rotom Dex no laboratório do Prof. Kukui, o Poké Finder e vença a Team Skull pela primeira vez.' },
        { id: 'sm-01-ilima', title: 'Concluir a Prova de Ilima (Verdant Cavern)', description: `Enfrente o Totem Pokémon (${isMoon ? 'Alolan Raticate' : 'Gumshoos'}) e receba o Normalium Z e o Poké Ride do Tauros!` },
        { id: 'sm-01-meadow', title: 'Resgatar Nebby em Melemele Meadow e Seaward Cave', description: 'Atravesse o campo de flores até a caverna costeira (capture Bagon na Rota 3 se tiver paciência — 1%!).' },
        { id: 'sm-01-hala', title: 'Derrotar o Kahuna Hala no Grand Trial', description: 'Supere o especialista em tipo Lutador para ganhar o Fightinium Z e liberar o barco para Akala Island!' },
      ],
      keyEncounters: [
        { pokemonId: 81, name: 'Magnemite', types: ['Electric', 'Steel'], location: 'Rota 1 (Trainers’ School)', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: '20%', beginnerTip: 'Um dos melhores Pokémon de toda a campanha em Alola!', priority: 'essencial' },
        { pokemonId: 744, name: 'Rockruff', types: ['Rock'], location: 'Ten Carat Hill', method: 'Grama Alta', levelRange: 'Nv. 10–13', rate: '20%', beginnerTip: isMoon ? 'Evolui para Lycanroc Midnight à noite.' : 'Evolui para Lycanroc Midday de dia.', priority: 'essencial' },
        { pokemonId: 731, name: 'Pikipek', types: ['Normal', 'Flying'], location: 'Rotas 1–3', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '30%', beginnerTip: 'Evolui para Toucannon — ótimo contra Hala e Mallow.', priority: 'recomendado' },
        { pokemonId: 63, name: 'Abra', types: ['Psychic'], location: 'Hau’oli City / Rota 2', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: '15%', beginnerTip: 'Kadabra/Alakazam destrói o Grand Trial de Hala!', priority: 'recomendado' },
        { pokemonId: 92, name: 'Gastly', types: ['Ghost', 'Poison'], location: 'Hau’oli Cemetery', method: 'Grama Alta', levelRange: 'Nv. 7–10', rate: '30%', beginnerTip: 'Imune a ataques Lutador e Normal.', priority: 'recomendado' },
        { pokemonId: 371, name: 'Bagon', types: ['Dragon'], location: 'Rota 3 (falésia sul)', method: 'Grama Alta', levelRange: 'Nv. 9–12', rate: '1%', beginnerTip: 'Muito raro, mas Salamence é devastador na Liga!', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Kahuna Hala',
        city: 'Iki Town (Melemele)',
        badgeName: 'Fightinium Z (Grand Trial)',
        specialty: 'Lutador (Fighting)',
        recommendedLevel: 15,
        acePokemon: 'Crabrawler (Nv. 15)',
        teamPokemon: [
          { pokemonId: 56, name: 'Mankey', level: 14, types: ['Fighting'], tip: 'Fraco a Voador, Psíquico e Fada.' },
          { pokemonId: 296, name: 'Makuhita', level: 14, types: ['Fighting'], tip: 'Cuidado com Fake Out.' },
          { pokemonId: 739, name: 'Crabrawler', level: 15, types: ['Fighting'], tip: 'Usa All-Out Pummeling (Z-Move) — leve Voador/Fada/Psíquico!' },
        ],
        beginnerCounters: ['Rowlet / Dartrix', 'Popplio / Brionne', 'Trumbeak', 'Kadabra / Gastly'],
        tactic: `Na Verdant Cavern, o Totem é ${totem1.name} (fraco a Lutador); já contra Hala, Voador, Fada e Psíquico dominam.`,
      },
    },
    {
      id: 'sm-cap-02',
      number: '02',
      title: 'Akala Island: Provas de Lana, Kiawe e Mallow',
      regionArea: 'Heahea City → Brooklet Hill → Wela Volcano → Lush Jungle',
      recommendedLevelRange: 'Nv. 17–26',
      summary:
        'Atravesse a segunda ilha de Alola completando as provas de Água (Totem Wishiwashi), Fogo (Totem Salazzle) e Planta (Totem Lurantis), além de visitar o Battle Royal Dome.',
      beginnerNote: 'Use o Poké Ride de Lapras (Surf) em Brooklet Hill e Charizard Glide após vencer Kiawe! Capture Mudbray na Paniola Ranch!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-02-heahea', title: 'Explorar Heahea City, Rota 4 e Paniola Town', description: 'Conheça Sina e Dexio (que entregam o Zygarde Cube!), vença Hau em Paniola Town e capture Mudbray na Paniola Ranch.' },
        { id: 'sm-02-stoutland', title: 'Desbloquear Stoutland Search na Paniola Ranch', description: 'Mallow entrega a montaria farejadora para encontrar itens ocultos por toda Alola.' },
        { id: 'sm-02-lana', title: 'Prova de Lana em Brooklet Hill (Totem Wishiwashi)', description: 'Investigue os pontos na água, vença o Totem Wishiwashi (Nv. 20) e receba Waterium Z, Fishing Rod e Lapras Paddle.' },
        { id: 'sm-02-royal', title: 'Conhecer o Battle Royal Dome (Royal Avenue)', description: 'Enfrente Gladion na Rota 5, conheça Masked Royal e faça a batalha 4-way introdutória.' },
        { id: 'sm-02-kiawe', title: 'Prova de Kiawe no Wela Volcano (Totem Salazzle)', description: 'Descubra as diferenças nas danças dos Marowak, vença Totem Salazzle (Nv. 22) e receba Firium Z e Charizard Glide!' },
        { id: 'sm-02-mallow', title: 'Prova de Mallow na Lush Jungle (Totem Lurantis)', description: 'Colete os 4 ingredientes, derrote o difícil Totem Lurantis (cuidado com Solar Blade!) e ganhe o Grassium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 749, name: 'Mudbray', types: ['Ground'], location: 'Rota 4 / Paniola Ranch', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: '20%', beginnerTip: 'Stamina torna Mudsdale um tanque absurdo contra Kiawe e Olivia!', priority: 'essencial' },
        { pokemonId: 757, name: 'Salandit', types: ['Poison', 'Fire'], location: 'Wela Volcano Park', method: 'Grama Alta', levelRange: 'Nv. 16–19', rate: '20%', beginnerTip: 'Apenas fêmeas evoluem para Salazzle (12,5% de chance!).', priority: 'essencial' },
        { pokemonId: 751, name: 'Dewpider', types: ['Water', 'Bug'], location: 'Brooklet Hill', method: 'Grama Alta', levelRange: 'Nv. 14–17', rate: '20%', beginnerTip: 'Araquanid tem Water Bubble (dobra poder de Água!).', priority: 'recomendado' },
        { pokemonId: 753, name: 'Fomantis', types: ['Grass'], location: 'Rota 5 / Lush Jungle', method: 'Grama Alta', levelRange: 'Nv. 13–21', rate: '20%', beginnerTip: 'Evolui para Lurantis durante o dia.', priority: 'recomendado' },
        { pokemonId: exclusiveMonkey.id, name: exclusiveMonkey.name, types: exclusiveMonkey.types, location: 'Lush Jungle', method: 'Grama Alta', levelRange: 'Nv. 18–21', rate: '5%', beginnerTip: isMoon ? 'Exclusivo de Moon.' : 'Exclusivo de Sun.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Totem Lurantis (Mallow)',
        city: 'Lush Jungle (Akala)',
        badgeName: 'Grassium Z (Prova)',
        specialty: 'Planta (Com Sunny Day + Solar Blade)',
        recommendedLevel: 24,
        acePokemon: 'Totem Lurantis (Nv. 24)',
        teamPokemon: [
          { pokemonId: 754, name: 'Lurantis', level: 24, types: ['Grass'], tip: 'Chama Trumbeak ou Castform (Sunny Day → Solar Blade em 1 turno!).' },
          { pokemonId: 351, name: 'Castform', level: 22, types: ['Normal'], tip: 'Ativa sol para Lurantis — derrote rápido ou use Fogo!' },
        ],
        beginnerCounters: ['Salandit / Salazzle', 'Torracat', 'Toucannon / Trumbeak', 'Crobat'],
        tactic: 'Ataques de Fogo aproveitam o próprio sol (Sunny Day) do Castform inimigo para nocautear Lurantis!',
      },
    },
    {
      id: 'sm-cap-03',
      number: '03',
      title: 'Grand Trial de Akala (Olivia) & Aether Paradise',
      regionArea: 'Diglett’s Tunnel → Konikoni City → Ruins of Life → Aether Paradise',
      recommendedLevelRange: 'Nv. 25–29',
      summary:
        'Vença a Kahuna Olivia (tipo Pedra) para conquistar o Rockium Z e visite pela primeira vez a ilha artificial da Aether Foundation com Hau e Gladion.',
      beginnerNote: 'Um Pokémon de Terra (Mudbray/Mudsdale), Água ou Planta vence facilmente o time de Pedra de Olivia. Pegue também um fóssil (Plume/Cover) em Konikoni City!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-03-research', title: 'Visitar o Dimensional Research Lab em Heahea City', description: 'Encontre Prof. Burnet (esposa de Kukui) e aprenda sobre os Ultra Wormholes.' },
        { id: 'sm-03-diglett', title: 'Atravessar o Diglett’s Tunnel e Rota 9', description: 'Expulse a Team Skull no túnel, conheça a delegacia da Rota 9 e chegue a Konikoni City.' },
        { id: 'sm-03-konikoni', title: 'Visitar a loja de Olivia e a loja de pedras evolutivas', description: 'Pegue a Probopass/Z-Ring atualização e compre Fire/Water/Thunder/Leaf Stones se precisar.' },
        { id: 'sm-03-olivia', title: 'Derrotar a Kahuna Olivia (Grand Trial)', description: 'Supere Nosepass, Boldore e Lycanroc nas Ruins of Life para receber o Rockium Z.' },
        { id: 'sm-03-aether', title: 'Visitar o Aether Paradise e conhecer Lusamine', description: 'Presencie a primeira aparição de uma Ultra Beast (Nihilego) e pegue o TM29 (Psychic) com Wicke antes de seguir para Ula’ula Island.' },
      ],
      keyEncounters: [
        { pokemonId: 50, name: 'Diglett (Alola)', types: ['Ground', 'Steel'], location: 'Diglett’s Tunnel', method: 'Caverna / Subsolo', levelRange: 'Nv. 19–22', rate: '40%', beginnerTip: 'Ótimo tipo Terra/Aço veloz contra Fadas e Pedras.', priority: 'recomendado' },
        { pokemonId: 767, name: 'Wimpod', types: ['Bug', 'Water'], location: 'Rota 8 (correndo na praia)', method: 'Estático / Lendário', levelRange: 'Nv. 17–20', rate: '1x por entrada', beginnerTip: 'Foge rápido — corte o caminho com Tauros Charge! Evolui para Golisopod.', priority: 'essencial' },
        { pokemonId: 769, name: 'Sandygast', types: ['Ghost', 'Ground'], location: 'Hano Beach', method: 'Grama Alta', levelRange: 'Nv. 21–24', rate: '20%', beginnerTip: 'Ótimo tanque defensivo contra tipos Lutador e Elétrico.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Kahuna Olivia',
        city: 'Ruins of Life (Akala)',
        badgeName: 'Rockium Z (Grand Trial)',
        specialty: 'Pedra (Rock)',
        recommendedLevel: 27,
        acePokemon: 'Lycanroc (Nv. 27)',
        teamPokemon: [
          { pokemonId: 299, name: 'Nosepass', level: 26, types: ['Rock'], tip: 'Fraco a Terra, Água e Lutador.' },
          { pokemonId: 525, name: 'Boldore', level: 26, types: ['Rock'], tip: 'Tem Sturdy — use ataques contínuos ou de Água.' },
          { pokemonId: 745, name: 'Lycanroc (Midnight)', level: 27, types: ['Rock'], tip: 'Ataque com Água, Planta ou Terra (Mudsdale).' },
        ],
        beginnerCounters: ['Mudbray / Mudsdale', 'Brionne / Dartrix', 'Araquanid', 'Hariyama'],
        tactic: 'Mudsdale com Stamina absorve qualquer golpe físico de Olivia e revida com Bulldoze/High Horsepower.',
      },
    },
    {
      id: 'sm-cap-04',
      number: '04',
      title: 'Ula’ula Island: Provas de Sophocles e Acerola',
      regionArea: 'Malie City → Mount Hokulani → Thrifty Megamart',
      recommendedLevelRange: 'Nv. 28–36',
      summary:
        'Explore Malie City e Malie Garden, desvende o quiz sonoro de Sophocles (Totem Vikavolt) em Mount Hokulani e fotografe o Totem Mimikyu no assombrado Thrifty Megamart.',
      beginnerNote: 'Não deixe de capturar o seu próprio Mimikyu dentro do Thrifty Megamart — é um dos melhores Pokémon de Alola!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-04-malie', title: 'Explorar Malie City e derrotar Hau', description: 'Conheça Malie Garden, fale com Prof. Kukui no Malie Library e siga de ônibus pela Rota 10 até Mount Hokulani.' },
        { id: 'sm-04-sophocles', title: 'Concluir a Prova Elétrica de Sophocles', description: 'Responda o quiz sonoro no Observatório, vença Totem Vikavolt (Nv. 29) e ganhe o Electrium Z (e Steelium Z com Molayne!).' },
        { id: 'sm-04-route11-14', title: 'Passar pelas Rotas 11–14 e Ula’ula Meadow', description: 'Vença Samson Oak no observatório, derrote Gladion na Rota 12 e siga para Tapu Village.' },
        { id: 'sm-04-acerola', title: 'Concluir a Prova Fantasma de Acerola', description: 'Use o Poké Finder no Thrifty Megamart, fotografe os fantasmas e vença o Totem Mimikyu (Nv. 33) pelo Ghostium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 778, name: 'Mimikyu', types: ['Ghost', 'Fairy'], location: 'Thrifty Megamart', method: 'Interior / Prédio', levelRange: 'Nv. 30–33', rate: '5%', beginnerTip: 'Habilidade Disguise dá 1 turno grátis de setup — essencial!', priority: 'essencial' },
        { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], location: 'Mount Hokulani', method: 'Grama Alta', levelRange: 'Nv. 25–28', rate: '10%', beginnerTip: 'Taxa de captura baixíssima (3) — leve Dusk/Timer Balls!', priority: 'raro' },
        { pokemonId: 774, name: 'Minior', types: ['Rock', 'Flying'], location: 'Mount Hokulani', method: 'Grama Alta', levelRange: 'Nv. 25–28', rate: '15%', beginnerTip: 'Shell Smash torna Minior muito rápido e letal.', priority: 'recomendado' },
        { pokemonId: 215, name: 'Sneasel', types: ['Dark', 'Ice'], location: 'Mount Lanakila (base)', method: 'Grama Alta', levelRange: 'Nv. 42–45', rate: '15%', beginnerTip: 'Evolui para Weavile (Razor Claw).', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Totem Mimikyu (Acerola)',
        city: 'Thrifty Megamart (Ula’ula)',
        badgeName: 'Ghostium Z (Prova)',
        specialty: 'Fantasma / Fada (Com Disguise)',
        recommendedLevel: 34,
        acePokemon: 'Totem Mimikyu (Nv. 33)',
        teamPokemon: [
          { pokemonId: 778, name: 'Mimikyu', level: 33, types: ['Ghost', 'Fairy'], tip: 'Primeiro golpe só quebra Disguise — leve Aço ou Fantasma rápido!' },
          { pokemonId: 93, name: 'Haunter', level: 30, types: ['Ghost', 'Poison'], tip: 'Chama Hypnosis e Shadow Punch.' },
        ],
        beginnerCounters: ['Magnezone (Flash Cannon)', 'Dugtrio (Iron Head)', 'Incineroar', 'Mimikyu'],
        tactic: 'Quebre o Disguise com um golpe fraco ou rápido e finalize Mimikyu com ataque de Aço ou Fantasma (Shadow Claw).',
      },
    },
    {
      id: 'sm-cap-05',
      number: '05',
      title: 'Po Town (Team Skull) & Grand Trial de Ula’ula (Nanu)',
      regionArea: 'Rota 15–17 → Po Town → Malie City',
      recommendedLevelRange: 'Nv. 36–41',
      summary:
        'Invada a cidade chuvosa dominada pela Team Skull, derrote Guzma na Shady House, vença o Kahuna Nanu (Noturno) e prepare-se para resgatar Lillie.',
      beginnerNote: 'Na Rota 16 (laboratório ao lado de Ula’ula Meadow) fica o Zygarde Assembly Cube para montar Zygarde! Na Rota 15 você ganha o Sharpedo Jet (Surf rápido).',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-05-aetherhouse', title: 'Defender a Aether House e ganhar o Sharpedo Jet', description: 'Derrote Plumeria na Rota 15 e use Sharpedo para quebrar rochas marinhas e entrar na Rota 16.' },
        { id: 'sm-05-potown', title: 'Invadir Po Town e derrotar Guzma', description: 'Atravesse a Rota 17 sob chuva até Po Town, salve o Yungoos da Aether House e vença Guzma (Golisopod!) para ganhar o Buginium Z.' },
        { id: 'sm-05-ice-stone', title: 'Pegar Ice Stone dentro da Shady House (opcional)', description: `Ótima para evoluir ${exclusiveIce.name} se capturar em Mount Hokulani/Lanakila.` },
        { id: 'sm-05-nanu', title: 'Derrotar o Kahuna Nanu (Grand Trial)', description: 'Retorne à Aether House, vença Gladion e supere os 3 Pokémon Noturnos de Nanu em Malie City para ganhar o Darkinium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 760, name: 'Bewear', types: ['Normal', 'Fighting'], location: 'Akala / Poni (Stufful)', method: 'Grama Alta', levelRange: 'Nv. 20–42', rate: '15%', beginnerTip: 'Ótimo tipo Lutador contra Nanu!', priority: 'recomendado' },
        { pokemonId: 767, name: 'Wimpod (evol. Golisopod)', types: ['Bug', 'Water'], location: 'Rota 8', method: 'Estático / Lendário', levelRange: 'Nv. 20', rate: '1x', beginnerTip: 'First Impression ajuda muito contra tipos Noturnos!', priority: 'recomendado' },
        { pokemonId: 707, name: 'Klefki', types: ['Steel', 'Fairy'], location: 'Thrifty Megamart', method: 'Interior / Prédio', levelRange: 'Nv. 30–33', rate: '15%', beginnerTip: 'Fada/Aço fantástico contra Nanu.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Kahuna Nanu',
        city: 'Malie City (Ula’ula)',
        badgeName: 'Darkinium Z (Grand Trial)',
        specialty: 'Noturno (Dark)',
        recommendedLevel: 39,
        acePokemon: 'Persian de Alola (Nv. 39)',
        teamPokemon: [
          { pokemonId: 302, name: 'Sableye', level: 38, types: ['Dark', 'Ghost'], tip: 'Única fraqueza é Fada!' },
          { pokemonId: 552, name: 'Krokorok', level: 38, types: ['Ground', 'Dark'], tip: 'Fraco a Água, Planta, Gelo, Lutador e Fada.' },
          { pokemonId: 53, name: 'Persian (Alola)', level: 39, types: ['Dark'], tip: 'Muito rápido com Z-Move Black Hole Eclipse!' },
        ],
        beginnerCounters: ['Primarina', 'Mimikyu', 'Ribombee', 'Bewear'],
        tactic: 'Um bom Pokémon Fada (Primarina, Mimikyu ou Ribombee) derrota todos os três de Nanu rapidamente.',
      },
    },
    {
      id: 'sm-cap-06',
      number: '06',
      title: 'Resgate no Aether Paradise & Ultra Space',
      regionArea: 'Aether Paradise (Ultra Space)',
      recommendedLevelRange: 'Nv. 40–45',
      summary:
        'Infiltre-se no Aether Paradise ao lado de Hau e Gladion para deter Lusamine e impedir a abertura em massa dos Ultra Wormholes com o poder de Nebby.',
      beginnerNote: 'Na mansão de Lusamine você enfrenta sua equipe fortalecida por Nihilego — tenha cuidado com os boosts de Totem e leve Max Potions!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-06-faba', title: 'Invadir os subsolos e vencer Faba', description: 'Derrote os funcionários da Aether Foundation com Hau e Gladion para liberar o elevador até a residência de Lusamine.' },
        { id: 'sm-06-guzma', title: 'Derrotar Guzma e recuperar Lillie', description: 'Superar Golisopod e Masquerain abre o portal que leva à dimensão paralela.' },
        { id: 'sm-06-infiltrate', title: 'Enfrentar Lusamine no Ultra Space', description: 'Vença os 5 Pokémon buffados de Lusamine (Clefable, Lilligant, Mismagius, Milotic, Bewear), salve Nebby e receba a Master Ball!' },
      ],
      keyEncounters: [
        { pokemonId: 137, name: 'Porygon (pós-liga)', types: ['Normal'], location: 'Aether House (Rota 15)', method: 'Presente / Fóssil', levelRange: 'Nv. 30', rate: '1x', beginnerTip: 'Presente pós-jogo de um funcionário da Aether House.', priority: 'raro' },
      ],
    },
    {
      id: 'sm-cap-07',
      number: '07',
      title: 'Poni Island: Kahuna Hapu & Prova do Dragão',
      regionArea: 'Seafolk Village → Exeggutor Island → Vast Poni Canyon',
      recommendedLevelRange: 'Nv. 43–49',
      summary:
        'Navegue até a remota Poni Island, pegue a Sun/Moon Flute na Exeggutor Island, enfrente Hapu no 4º Grand Trial e conclua a última Prova da Ilha no fundo do Vast Poni Canyon contra o Totem Kommo-o!',
      beginnerNote: 'Leve golpes de Fada (Ribombee/Mimikyu/Primarina) para facilitar a batalha contra o Totem Kommo-o (4x fraqueza a Fada!).',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-07-seafolk', title: 'Chegar a Seafolk Village e pegar Aerodactyl (opcional)', description: 'Você ganha um Aerodactyl gratuito na casa em formato de barco Steelix!' },
        { id: 'sm-07-exeggutor', title: 'Navegar até Exeggutor Island e pegar a Flute', description: 'Capture Exeggutor de Alola (Planta/Dragão) e recue a flauta ancestral com Lillie.' },
        { id: 'sm-07-hapu', title: 'Derrotar a Kahuna Hapu (Grand Trial)', description: 'Conquiste o Groundium Z e o Poké Ride Machamp Shove.' },
        { id: 'sm-07-kommoo', title: 'Vencer o Totem Kommo-o no Vast Poni Canyon', description: 'Pegue o Dragonium Z no fundo do cânion e evolua Magnemite/Charjabug se precisar (campo magnético especial aqui!).' },
      ],
      keyEncounters: [
        { pokemonId: 782, name: 'Jangmo-o', types: ['Dragon'], location: 'Vast Poni Canyon', method: 'Grama Alta', levelRange: 'Nv. 41–44', rate: '5%', beginnerTip: 'Pseudo-lendário de Alola.', priority: 'essencial' },
        { pokemonId: 103, name: 'Exeggutor (Alola)', types: ['Grass', 'Dragon'], location: 'Exeggutor Island', method: 'Grama Alta', levelRange: 'Nv. 40–43', rate: '20%', beginnerTip: 'Excelente Sp. Atk e visual clássico de Alola!', priority: 'recomendado' },
        { pokemonId: 142, name: 'Aerodactyl', types: ['Rock', 'Flying'], location: 'Seafolk Village', method: 'Presente / Fóssil', levelRange: 'Nv. 40', rate: '1x', beginnerTip: 'Presente gratuito dentro da casa Steelix.', priority: 'recomendado' },
        { pokemonId: 749, name: 'Mudsdale', types: ['Ground'], location: 'Poni Plains / Canyon', method: 'Grama Alta', levelRange: 'Nv. 40–44', rate: '15%', beginnerTip: 'Útil caso não tenha treinado Mudbray desde Akala.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Totem Kommo-o / Hapu',
        city: 'Vast Poni Canyon (Poni)',
        badgeName: 'Dragonium Z (Prova)',
        specialty: 'Dragão / Lutador',
        recommendedLevel: 47,
        acePokemon: 'Totem Kommo-o (Nv. 45)',
        teamPokemon: [
          { pokemonId: 784, name: 'Kommo-o', level: 45, types: ['Dragon', 'Fighting'], tip: 'Fraqueza 4x a Fada! Chama Hakamo-o/Scizor de apoio.' },
          { pokemonId: 750, name: 'Mudsdale (Hapu)', level: 47, types: ['Ground'], tip: 'No Grand Trial de Hapu, use Água/Planta/Gelo.' },
        ],
        beginnerCounters: ['Primarina', 'Mimikyu', 'Ribombee', 'Alolan Ninetales (Sun)'],
        tactic: 'Um único golpe de Fada derruba Totem Kommo-o quase instantaneamente (4x dano)!',
      },
    },
    {
      id: 'sm-cap-08',
      number: '08',
      title: `${altar}, Ultra Space & ${mascotName}`,
      regionArea: `${altar} → Ultra Space`,
      recommendedLevelRange: 'Nv. 48–55',
      summary:
        `Toque a Sun/Moon Flute com Lillie no ${altar}, testemunhe a evolução final de Nebby, capture ${mascotName} (Nv. 55) e parta para o Mount Lanakila!`,
      beginnerNote: `A captura de ${mascotName} é obrigatória para avançar — salve antes se quiser buscar Nature específica!`,
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-08-altar', title: `Invocar ${mascotName} no ${altar}`, description: 'Suba os degraus com Lillie, toque as duas flautas e testemunhe a transformação de Cosmoem.' },
        { id: 'sm-08-catch', title: `Capturar ${mascotName} (Nv. 55)`, description: 'Salve antes da batalha e use Timer Balls / Ultra Balls (taxa de captura amigável!).' },
      ],
      keyEncounters: [
        { pokemonId: mascotId, name: mascotName, types: mascotTypes, location: altar, method: 'Estático / Lendário', levelRange: 'Nv. 55', rate: '1x (história)', beginnerTip: `Mascote exclusivo de Pokémon ${isMoon ? 'Moon' : 'Sun'}.`, priority: 'lendario' },
      ],
    },
    {
      id: 'sm-cap-09',
      number: '09',
      title: 'Mount Lanakila, Liga de Alola & Defesa do Título',
      regionArea: 'Mount Lanakila → Pokémon League',
      recommendedLevelRange: 'Nv. 54–62',
      summary:
        'Derrote Gladion, suba o Mount Lanakila, vença Hala, Olivia, Acerola e Kahili na Elite Four e supere o Prof. Kukui para se tornar o primeiro Campeão de Alola!',
      beginnerNote: 'No pós-game, retorne sempre que quiser à Liga Pokémon para realizar a Defesa do Título contra desafiantes variados (Hau, Gladion, Molayne, Plumeria...).',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-09-lanakila', title: 'Subir Mount Lanakila e derrotar Gladion', description: `Capture ${exclusiveIce.name} ou Absols/Sneasels na neve e vença Silvally/Zoroark de Gladion.` },
        { id: 'sm-09-e4', title: 'Derrotar a Elite Four de Alola', description: 'Hala (Lutador), Olivia (Pedra), Acerola (Fantasma) e Kahili (Voador) em ordem livre.' },
        { id: 'sm-09-kukui', title: 'Derrotar o Prof. Kukui e entrar no Hall of Fame', description: 'Vença Lycanroc, Ninetales-Alola, Braviary, Magnezone, Snorlax e o inicial forte contra o seu!' },
        { id: 'sm-09-defense', title: 'Completar ao menos uma Defesa do Título', description: 'Volte à Liga para enfrentar desafiantes como Hau, Gladion e Molayne.' },
      ],
      keyEncounters: [
        { pokemonId: exclusiveIce.id, name: exclusiveIce.name, types: exclusiveIce.types, location: 'Mount Lanakila', method: 'Grama Alta', levelRange: 'Nv. 44–47', rate: '30%', beginnerTip: isMoon ? 'Exclusivo de Moon (Gelo/Aço).' : 'Exclusivo de Sun (Gelo/Fada ao evoluir!).', priority: 'essencial' },
        { pokemonId: 359, name: 'Absol', types: ['Dark'], location: 'Mount Lanakila', method: 'Grama Alta', levelRange: 'Nv. 44–47', rate: '20%', beginnerTip: 'Bom atacante Noturno contra Acerola.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Prof. Kukui (Campeão)',
        city: 'Pokémon League (Lanakila)',
        badgeName: 'Campeão de Alola',
        specialty: 'Equipe Mista (Nv. 56–58)',
        recommendedLevel: 58,
        acePokemon: 'Inicial Op. (Nv. 58)',
        teamPokemon: [
          { pokemonId: 745, name: 'Lycanroc (Midday)', level: 57, types: ['Rock'], tip: 'Usa Stealth Rock — use Água/Terra/Lutador.' },
          { pokemonId: 38, name: 'Ninetales (Alola)', level: 56, types: ['Ice', 'Fairy'], tip: 'Fraqueza 4x a Aço!' },
          { pokemonId: 143, name: 'Snorlax', level: 56, types: ['Normal'], tip: 'Use Lutador forte.' },
          { pokemonId: 462, name: 'Magnezone', level: 56, types: ['Electric', 'Steel'], tip: 'Fraqueza 4x a Terra!' },
        ],
        beginnerCounters: ['Mudsdale', 'Magnezone', 'Mimikyu', 'Solgaleo / Lunala'],
        tactic: 'Terra derruba Magnezone e Lycanroc; Aço liquida Ninetales de Alola rapidamente.',
      },
    },
    {
      id: 'sm-cap-10',
      number: '10',
      title: 'Pokédex de Alola (302), Formas de Alola & Shiny Charm',
      regionArea: 'Alola Completa → Heahea City (Game Freak)',
      recommendedLevelRange: 'Pós-Game',
      summary:
        'Conclua os 302 registros da Pokédex de Alola (incluindo todas as formas regionais) e receba o Shiny Charm com o diretor da Game Freak em Heahea City.',
      beginnerNote: 'Em Sun e Moon o Shiny Charm exige apenas a Pokédex de Alola (não há Pokédex Nacional no jogo!).',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-10-aloladex', title: 'Registrar todas as 302 espécies e formas de Alola', description: 'Use a GTS/trocas para exclusivos da versão oposta e evoluções por troca.' },
        { id: 'sm-10-charm', title: 'Receber o Shiny Charm em Heahea City', description: 'Visite o escritório da Game Freak acima do centro turístico.' },
      ],
      keyEncounters: [],
    },
    {
      id: 'sm-cap-11',
      number: '11',
      title: 'Tapus, Missão das Ultra Beasts, Necrozma, Cosmog & Zygarde',
      regionArea: 'Ruínas de Alola · Ten Carat Hill · Aether · Rota 16',
      recommendedLevelRange: 'Nv. 40–75',
      summary:
        `Conclua a investigação das Ultra Beasts com Looker e Anabel (capturando ${exclusiveUbs}), pegue Type: Null com Gladion, o segundo Cosmog, os 4 Tapus, Necrozma (Nv. 75) e monte Zygarde 100%!`,
      beginnerNote: 'Use Beast Balls nas Ultra Beasts (entregues gratuitamente por Looker).',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-11-ubs', title: 'Completar a missão das Ultra Beasts (Looker)', description: `Capture Nihilego, Pheromosa/Buzzwole, Xurkitree, Celesteela/Kartana e Guzzlord (${exclusiveUbs}).` },
        { id: 'sm-11-necrozma', title: 'Capturar Necrozma na Ten Carat Hill', description: 'Disponível após o fim das missões de Looker (Farthest Hollow).' },
        { id: 'sm-11-tapus', title: 'Capturar os 4 Tapus, Type: Null e segundo Cosmog', description: `Para Cosmog, atravesse a fenda do ${altar} no horário invertido.` },
        { id: 'sm-11-zygarde', title: 'Reunir 100 células/núcleos e montar Zygarde 100%', description: 'Combine tudo na Rota 16 para ativar Power Construct.' },
      ],
      keyEncounters: [
        { pokemonId: 785, name: 'Tapu Koko', types: ['Electric', 'Fairy'], location: 'Ruins of Conflict', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Ótimo atacante veloz com Electric Surge.', priority: 'lendario' },
        { pokemonId: 786, name: 'Tapu Lele', types: ['Psychic', 'Fairy'], location: 'Ruins of Life', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Psychic Surge bloqueia golpes de prioridade!', priority: 'lendario' },
        { pokemonId: 793, name: 'Nihilego', types: ['Rock', 'Poison'], location: 'Wela Volcano / Diglett’s Tunnel', method: 'Estático / Lendário', levelRange: 'Nv. 55', rate: '1x (Missão Looker)', beginnerTip: 'Use Beast Balls!', priority: 'lendario' },
        { pokemonId: 800, name: 'Necrozma', types: ['Psychic'], location: 'Ten Carat Hill (Farthest Hollow)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Salve antes — taxa de captura é 3!', priority: 'lendario' },
        { pokemonId: 772, name: 'Type: Null', types: ['Normal'], location: 'Aether Paradise (Gladion)', method: 'Presente / Fóssil', levelRange: 'Nv. 40', rate: '1x', beginnerTip: 'Evolui para Silvally por amizade!', priority: 'lendario' },
      ],
    },
    {
      id: 'sm-cap-12',
      number: '12',
      title: '100% Alola: Battle Tree, Battle Royal, Z-Crystals & Extras',
      regionArea: 'Poni Gauntlet · Royal Avenue · Festival Plaza · Poké Pelago',
      recommendedLevelRange: 'Nv. 50–100',
      summary:
        'Finalize os últimos marcos de Sun e Moon vencendo os líderes da Battle Tree, dominando o Battle Royal Dome, reunindo todos os Z-Crystals, evoluindo Festival Plaza e Poké Pelago e capturando todos os Pokémon de Island Scan.',
      beginnerNote:
        'Fontes de referência do guia de Alola: Pokémon Mythology (pokemythology.net/detonados/detonado-sun-moon/) e Wiki de Pokémon.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-12-tree', title: 'Vencer os líderes da Battle Tree (Single, Double e Multi)', description: 'Derrote Red e Blue nos 3 modos principais.' },
        { id: 'sm-12-royal', title: 'Rank máximo no Battle Royal Dome', description: 'Conquiste o Master Rank na arena 4-way.' },
        { id: 'sm-12-extras', title: 'Z-Crystals, Festival Plaza, Poké Pelago e Island Scan', description: 'Marque cada marco na aba "Marcos" conforme concluir cada extra.' },
      ],
      keyEncounters: [],
    },
  ];
}
