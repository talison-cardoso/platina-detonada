import { WalkthroughChapter } from '@/lib/types';

export function getUsumChapters(gameId: string): WalkthroughChapter[] {
  const isUm = gameId === 'ultramoon';
  const mascot = isUm ? 'Dawn Wings Necrozma' : 'Dusk Mane Necrozma';
  const boxLegendary = isUm ? 'Lunala' : 'Solgaleo';
  const altar = isUm ? 'Altar of the Moone' : 'Altar of the Sunne';
  const exclusiveUbs = isUm
    ? 'Celesteela, Guzzlord e Stakataka'
    : 'Buzzwole, Kartana e Blacephalon';
  const exclusiveIce = isUm
    ? { id: 27, name: 'Sandshrew (Alola)', types: ['Ice', 'Steel'] }
    : { id: 37, name: 'Vulpix (Alola)', types: ['Ice'] };

  return [
    {
      id: 'usum-cap-01',
      number: '01',
      title: 'Melemele Island: Inicial, Ilima & Kahuna Hala',
      regionArea: 'Iki Town → Hau’oli → Verdant Cavern → Ten Carat Hill',
      recommendedLevelRange: 'Nv. 5–16',
      summary:
        'Escolha Rowlet, Litten ou Popplio, conheça o Ultra Recon Squad logo em Melemele, capture Zorua na Trainers’ School, conclua a prova de Ilima e derrote o Kahuna Hala!',
      beginnerNote: isUm
        ? 'Atenção: em Pokémon Ultra Moon o horário do jogo é invertido em 12 horas em relação ao relógio do console!'
        : 'Em Pokémon Ultra Sun o horário do jogo acompanha normalmente o relógio do Nintendo 3DS.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-01-starter', title: 'Escolher seu inicial e conhecer o Ultra Recon Squad', description: 'Escolha Rowlet, Litten ou Popplio e receba o Rotom Pokédex (agora com Roto Loto para bônus de EXP/captura!).' },
        { id: 'usum-01-school', title: 'Passar pela Trainers’ School e pegar Exp. Share', description: 'Capture Zorua (essencial contra Ultra Necrozma!) e Magnemite no gramado da escola.' },
        { id: 'usum-01-hauoli', title: 'Explorar Hau’oli City, Photo Club e Rota 2', description: 'Conheça o novo Alola Photo Club e espante a Team Skull antes da Verdant Cavern.' },
        { id: 'usum-01-ilima', title: 'Prova de Ilima (Verdant Cavern)', description: `Enfrente o Totem (${isUm ? 'Alolan Raticate' : 'Gumshoos'}) e receba o Normalium Z e Tauros Charge!` },
        { id: 'usum-01-hala', title: 'Derrotar o Kahuna Hala (Grand Trial)', description: 'Receba o Fightinium Z e libere o Mantine Surf em Big Wave Beach para viajar a Akala!' },
      ],
      keyEncounters: [
        { pokemonId: 570, name: 'Zorua', types: ['Dark'], location: 'Trainers’ School', method: 'Grama Alta', levelRange: 'Nv. 7–9', rate: '20%', beginnerTip: 'Ótima estratégia contra Ultra Necrozma usando Illusion!', priority: 'essencial' },
        { pokemonId: 81, name: 'Magnemite', types: ['Electric', 'Steel'], location: 'Rota 1 (Trainers’ School)', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: '20%', beginnerTip: 'Excelente cobertura defensiva e ofensiva.', priority: 'essencial' },
        { pokemonId: 744, name: 'Rockruff', types: ['Rock'], location: 'Ten Carat Hill', method: 'Grama Alta', levelRange: 'Nv. 10–13', rate: '20%', beginnerTip: 'Evolui para Lycanroc (Midday/Midnight conforme versão).', priority: 'recomendado' },
        { pokemonId: 63, name: 'Abra', types: ['Psychic'], location: 'Hau’oli City / Rota 2', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: '15%', beginnerTip: 'Resolve Hala com muita facilidade.', priority: 'recomendado' },
        { pokemonId: 731, name: 'Pikipek', types: ['Normal', 'Flying'], location: 'Rotas 1–3', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '30%', beginnerTip: 'Ótimo tipo Voador inicial.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Kahuna Hala',
        city: 'Iki Town (Melemele)',
        badgeName: 'Fightinium Z (Grand Trial)',
        specialty: 'Lutador (Fighting)',
        recommendedLevel: 16,
        acePokemon: 'Crabrawler (Nv. 16)',
        teamPokemon: [
          { pokemonId: 66, name: 'Machop', level: 15, types: ['Fighting'], tip: 'Fraco a Voador, Psíquico e Fada.' },
          { pokemonId: 296, name: 'Makuhita', level: 15, types: ['Fighting'], tip: 'Cuidado com Fake Out.' },
          { pokemonId: 739, name: 'Crabrawler', level: 16, types: ['Fighting'], tip: 'Usa Z-Move Lutador — finalize com Voador/Fada!' },
        ],
        beginnerCounters: ['Rowlet / Dartrix', 'Popplio / Brionne', 'Trumbeak', 'Kadabra'],
        tactic: 'Ataques Voadores e Fada derrotam rapidamente toda a equipe de Hala.',
      },
    },
    {
      id: 'usum-cap-02',
      number: '02',
      title: 'Akala Island: Mantine Surf, Provas & Totem Marowak',
      regionArea: 'Heahea Beach → Brooklet Hill → Wela Volcano → Lush Jungle',
      recommendedLevelRange: 'Nv. 17–26',
      summary:
        'Chegue a Akala surfando de Mantine, vença as provas renovadas de Lana (Totem Araquanid), Kiawe (Totem Alolan Marowak!) e Mallow (Totem Lurantis).',
      beginnerNote: 'O Totem Alolan Marowak em Wela Volcano (Fogo/Fantasma) é bem desafiador — leve um Pokémon de Água ou Terra (Mudbray)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-02-surf-rancho', title: 'Chegar via Mantine Surf e explorar Paniola Ranch', description: 'Receba o Stoutland Search com Mallow e capture Mudbray e Eevee (ovo da Nursery!).' },
        { id: 'usum-02-lana', title: 'Prova de Lana em Brooklet Hill (Totem Araquanid)', description: 'Enfrente o perigoso Araquanid na chuva e receba o Waterium Z + Fishing Rod.' },
        { id: 'usum-02-royal', title: 'Visitar o Battle Royal Dome e enfrentar Gladion', description: 'Conheça o Masked Royal na Royal Avenue antes de subir o vulcão.' },
        { id: 'usum-02-kiawe', title: 'Prova de Kiawe no Wela Volcano (Totem Marowak)', description: 'Derrote Alolan Marowak (Nv. 22) e Salazzle para ganhar Firium Z e Charizard Glide!' },
        { id: 'usum-02-mallow', title: 'Prova de Mallow na Lush Jungle (Totem Lurantis)', description: 'Reúna os ingredientes e vença Lurantis + Comfey/Kecleon para conquistar o Grassium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 749, name: 'Mudbray', types: ['Ground'], location: 'Rota 4 / Paniola Ranch', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: '20%', beginnerTip: 'Stamina domina Kiawe e Olivia!', priority: 'essencial' },
        { pokemonId: 751, name: 'Dewpider', types: ['Water', 'Bug'], location: 'Brooklet Hill', method: 'Grama Alta', levelRange: 'Nv. 14–17', rate: '20%', beginnerTip: 'Araquanid com Water Bubble bate absurdo!', priority: 'essencial' },
        { pokemonId: 133, name: 'Eevee (Ovo)', types: ['Normal'], location: 'Paniola Ranch (Nursery)', method: 'Presente / Fóssil', levelRange: 'Nv. 1', rate: '1x Ovo', beginnerTip: 'Ótimo para evoluir em Sylveon ou Espeon/Umbreon!', priority: 'recomendado' },
        { pokemonId: 757, name: 'Salandit', types: ['Poison', 'Fire'], location: 'Wela Volcano Park', method: 'Grama Alta', levelRange: 'Nv. 16–19', rate: '20%', beginnerTip: 'Capture fêmea para evoluir em Salazzle.', priority: 'recomendado' },
        { pokemonId: 179, name: 'Mareep', types: ['Electric'], location: 'Paniola Ranch', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: '15%', beginnerTip: 'Ampharos cobre muito bem a prova de Lana.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Totem Alolan Marowak (Kiawe)',
        city: 'Wela Volcano Park (Akala)',
        badgeName: 'Firium Z (Prova)',
        specialty: 'Fogo / Fantasma',
        recommendedLevel: 23,
        acePokemon: 'Totem Alolan Marowak (Nv. 22)',
        teamPokemon: [
          { pokemonId: 105, name: 'Marowak (Alola)', level: 22, types: ['Fire', 'Ghost'], tip: 'Segura Thick Club (dano físico dobrado)! Use Água ou Terra.' },
          { pokemonId: 758, name: 'Salazzle', level: 18, types: ['Poison', 'Fire'], tip: 'Fraqueza 4x a Terra!' },
        ],
        beginnerCounters: ['Brionne / Primarina', 'Araquanid', 'Mudbray', 'Lycanroc'],
        tactic: 'Ataques de Terra/Água derrubam Marowak e Salazzle (4x) com segurança.',
      },
    },
    {
      id: 'usum-cap-03',
      number: '03',
      title: 'Grand Trial de Akala (Olivia) & Aether Paradise',
      regionArea: 'Konikoni City → Ruins of Life → Aether Paradise',
      recommendedLevelRange: 'Nv. 25–30',
      summary: 'Vença a Kahuna Olivia e conheça a nova trama da Aether Foundation com foco na ameaça de Necrozma.',
      beginnerNote: 'Em Heahea Beach visite Samson Oak para trocar Totem Stickers por Pokémon Totem gigantes (Gumshoos/Raticate, Marowak, Araquanid, Lurantis, etc.)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-03-stickers', title: 'Trocar Totem Stickers com Samson Oak (Heahea Beach)', description: 'Você ganha um Pokémon Totem conforme junta 20, 40, 50, 70, 80 e 100 Stickers.' },
        { id: 'usum-03-diglett', title: 'Atravessar Diglett’s Tunnel até Konikoni City', description: 'Capture Diglett-Alola/Larvitar (USUM!) e derrote os recrutas Skull.' },
        { id: 'usum-03-olivia', title: 'Derrotar Olivia no Grand Trial de Akala', description: 'Vença Anorith, Lileep e Lycanroc para receber o Rockium Z!' },
        { id: 'usum-03-aether', title: 'Primeira visita ao Aether Paradise', description: 'Conheça Lusamine e enfrente a primeira Ultra Beast (Nihilego).' },
      ],
      keyEncounters: [
        { pokemonId: 246, name: 'Larvitar', types: ['Rock', 'Ground'], location: 'Diglett’s Tunnel', method: 'Caverna / Subsolo', levelRange: 'Nv. 19–22', rate: '15%', beginnerTip: 'Disponível na campanha principal em Ultra Sun/Ultra Moon!', priority: 'essencial' },
        { pokemonId: 767, name: 'Wimpod', types: ['Bug', 'Water'], location: 'Rota 8', method: 'Estático / Lendário', levelRange: 'Nv. 17–20', rate: '1x por entrada', beginnerTip: 'Golisopod é muito forte no mid-game.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Kahuna Olivia',
        city: 'Ruins of Life (Akala)',
        badgeName: 'Rockium Z (Grand Trial)',
        specialty: 'Pedra (Anorith / Lileep / Lycanroc)',
        recommendedLevel: 28,
        acePokemon: 'Lycanroc (Nv. 28)',
        teamPokemon: [
          { pokemonId: 347, name: 'Anorith', level: 27, types: ['Rock', 'Bug'], tip: 'Fraco a Água, Pedra e Aço.' },
          { pokemonId: 345, name: 'Lileep', level: 27, types: ['Rock', 'Grass'], tip: 'Fraco a Lutador, Aço, Gelo e Inseto.' },
          { pokemonId: 745, name: 'Lycanroc', level: 28, types: ['Rock'], tip: 'Água, Planta ou Terra resolvem rápido.' },
        ],
        beginnerCounters: ['Mudsdale', 'Brionne', 'Araquanid', 'Hariyama'],
        tactic: 'Mudsdale com Stamina e um tipo Água/Lutador vencem facilmente.',
      },
    },
    {
      id: 'usum-cap-04',
      number: '04',
      title: 'Ula’ula Island: Sophocles (Togedemaru) & Acerola',
      regionArea: 'Malie City → Mount Hokulani → Thrifty Megamart',
      recommendedLevelRange: 'Nv. 29–37',
      summary: 'Conclua a nova prova Elétrica de Sophocles (Totem Togedemaru!) e a prova Fantasma de Acerola (Totem Mimikyu).',
      beginnerNote: 'O Totem Togedemaru tem Spiky Shield e Iron Head — mas sofre fraqueza 4x a Terra (Mudsdale)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-04-malie', title: 'Explorar Malie City e pegar o ônibus para Hokulani', description: 'Derrote Hau em Malie Garden e siga pela Rota 10.' },
        { id: 'usum-04-sophocles', title: 'Prova de Sophocles (Totem Togedemaru)', description: 'Alinhe o puzzle do Charjabug e vença Togedemaru (fraqueza 4x a Terra!) pelo Electrium Z.' },
        { id: 'usum-04-acerola', title: 'Prova de Acerola (Totem Mimikyu)', description: 'Use o Poké Finder no Thrifty Megamart e vença Mimikyu (Nv. 35) pelo Ghostium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 778, name: 'Mimikyu', types: ['Ghost', 'Fairy'], location: 'Thrifty Megamart', method: 'Interior / Prédio', levelRange: 'Nv. 30–33', rate: '5%', beginnerTip: 'Essencial na campanha!', priority: 'essencial' },
        { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], location: 'Mount Hokulani', method: 'Grama Alta', levelRange: 'Nv. 25–28', rate: '10%', beginnerTip: 'Metagross é excelente na Liga e Rainbow Rocket.', priority: 'raro' },
        { pokemonId: 702, name: 'Dedenne / Togedemaru', types: ['Electric', 'Steel'], location: 'Blush Mountain', method: 'Grama Alta', levelRange: 'Nv. 27–30', rate: '15%', beginnerTip: 'Blush Mountain é ótimo para evoluir Charjabug/Magnemite.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Totem Togedemaru (Sophocles)',
        city: 'Mount Hokulani (Ula’ula)',
        badgeName: 'Electrium Z (Prova)',
        specialty: 'Elétrico / Aço',
        recommendedLevel: 34,
        acePokemon: 'Totem Togedemaru (Nv. 33)',
        teamPokemon: [
          { pokemonId: 777, name: 'Togedemaru', level: 33, types: ['Electric', 'Steel'], tip: 'Fraqueza 4x a Terra! Cuidado com Spiky Shield.' },
          { pokemonId: 227, name: 'Skarmory', level: 30, types: ['Steel', 'Flying'], tip: 'Chama apoio com Tailwind — ataque com Fogo/Elétrico.' },
        ],
        beginnerCounters: ['Mudsdale', 'Dugtrio (Alola)', 'Salazzle', 'Incineroar'],
        tactic: 'Mudsdale com High Horsepower/Bulldoze liquida Togedemaru por causa da fraqueza 4x a Terra!',
      },
    },
    {
      id: 'usum-cap-05',
      number: '05',
      title: 'Po Town (Team Skull) & Grand Trial de Ula’ula (Nanu)',
      regionArea: 'Rota 15–17 → Po Town → Malie City',
      recommendedLevelRange: 'Nv. 37–42',
      summary: 'Invada Po Town, vença Guzma e supere o Kahuna Nanu em Malie City.',
      beginnerNote: 'Em Ula’ula Meadow e Rota 16 existem vários Totem Stickers e itens raros. Na Rota 15 você recebe o Sharpedo Jet!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-05-potown', title: 'Invadir Po Town e vencer Guzma', description: 'Ganhe o Sharpedo Jet na Rota 15, atravesse a chuva da Rota 17 e vença Guzma na Shady House pelo Buginium Z.' },
        { id: 'usum-05-nanu', title: 'Derrotar o Kahuna Nanu (Grand Trial)', description: 'Derrote Sableye, Krokorok e Alolan Persian em Malie City pelo Darkinium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 760, name: 'Bewear', types: ['Normal', 'Fighting'], location: 'Akala / Poni', method: 'Grama Alta', levelRange: 'Nv. 20–42', rate: '15%', beginnerTip: 'Forte contra o time Noturno de Nanu.', priority: 'recomendado' },
      ],
    },
    {
      id: 'usum-cap-06',
      number: '06',
      title: 'Aether Paradise: Batalha com Lusamine & Master Ball',
      regionArea: 'Aether Paradise',
      recommendedLevelRange: 'Nv. 41–46',
      summary: 'Infiltre-se no Aether Paradise, enfrente Guzma e Lusamine e descubra o verdadeiro papel de Necrozma e do Ultra Recon Squad.',
      beginnerNote: 'Pegue a Master Ball com Gladion/Faba antes de partir para Poni Island!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-06-faba', title: 'Vencer Faba e invadir o laboratório', description: 'Enfrente os funcionários Aether ao lado de Hau e Gladion.' },
        { id: 'usum-06-aether', title: 'Concluir o arco do Aether Paradise', description: 'Derrote Guzma e Lusamine e parta para Poni Island (recebendo a Master Ball depois).' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-07',
      number: '07',
      title: 'Poni Island: Hapu, Totem Kommo-o & Prova Fada de Mina',
      regionArea: 'Seafolk Village → Vast Poni Canyon → Exeggutor Island',
      recommendedLevelRange: 'Nv. 45–52',
      summary: 'Conclua o Grand Trial de Hapu, supere o Totem Kommo-o no Vast Poni Canyon e depois complete a inédita Prova Fada de Mina (Totem Ribombee)!',
      beginnerNote: 'A prova de Mina percorre todas as ilhas em busca das 7 pétalas e é liberada após o clímax de Necrozma.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-07-seafolk', title: 'Explorar Seafolk Village e Exeggutor Island', description: 'Pegue Aerodactyl grátis no barco Steelix e a Flute em Exeggutor Island.' },
        { id: 'usum-07-hapu', title: 'Derrotar a Kahuna Hapu (Grand Trial)', description: 'Ganhe o Groundium Z e o Machamp Shove.' },
        { id: 'usum-07-kommoo', title: 'Vencer o Totem Kommo-o no Vast Poni Canyon', description: 'Ganhe o Dragonium Z (use Fada para dano 4x!).' },
        { id: 'usum-07-mina', title: 'Concluir a nova Prova Fada de Mina (Totem Ribombee)', description: 'Reúna as 7 pétalas com os Capitães das ilhas e derrote Ribombee (Nv. 55) pelo Fairium Z!' },
      ],
      keyEncounters: [
        { pokemonId: 782, name: 'Jangmo-o', types: ['Dragon'], location: 'Vast Poni Canyon', method: 'Grama Alta', levelRange: 'Nv. 41–44', rate: '5%', beginnerTip: 'Pseudo-lendário de Alola.', priority: 'essencial' },
        { pokemonId: 103, name: 'Exeggutor (Alola)', types: ['Grass', 'Dragon'], location: 'Exeggutor Island', method: 'Grama Alta', levelRange: 'Nv. 40–43', rate: '20%', beginnerTip: 'Ótimo tipo Planta/Dragão.', priority: 'recomendado' },
        { pokemonId: 714, name: 'Noibat', types: ['Flying', 'Dragon'], location: 'Verdant Cavern (USUM)', method: 'Caverna / Subsolo', levelRange: 'Nv. 11–13', rate: '20%', beginnerTip: 'Evolui para Noivern no Nv. 48.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Totem Ribombee (Mina)',
        city: 'Seafolk Village (Poni)',
        badgeName: 'Fairium Z (Prova)',
        specialty: 'Inseto / Fada (+2 em todos os stats)',
        recommendedLevel: 55,
        acePokemon: 'Totem Ribombee (Nv. 55)',
        teamPokemon: [
          { pokemonId: 743, name: 'Ribombee', level: 55, types: ['Bug', 'Fairy'], tip: 'Começa com +2 em TODOS os stats e sabe Quiver Dance — use Aço/Fogo/Pedra!' },
          { pokemonId: 279, name: 'Pelipper', level: 52, types: ['Water', 'Flying'], tip: 'Chama Drizzle e Hurricane.' },
        ],
        beginnerCounters: ['Magnezone', 'Metagross', 'Incineroar / Salazzle', 'Lycanroc'],
        tactic: 'Ataques de Aço ou Pedra super efetivos quebram o boost antes que Ribombee use Quiver Dance.',
      },
    },
    {
      id: 'usum-cap-08',
      number: '08',
      title: `${mascot}, Ultra Megalopolis & Ultra Necrozma`,
      regionArea: `${altar} → Ultra Warp Ride → Ultra Megalopolis`,
      recommendedLevelRange: 'Nv. 50–60',
      summary:
        `Presencie a fusão de Necrozma em ${mascot} no ${altar}, monte em ${boxLegendary} pelo Ultra Warp Ride até Ultra Megalopolis e enfrente o lendário Ultra Necrozma (Nv. 60)!`,
      beginnerNote: 'Ultra Necrozma é a luta mais difícil da história Pokémon! Dica: use Zoroark disfarçado de tipo Lutador ou Venenoso na última posição da equipe — a IA usará Photon Geyser em vão!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-08-fusion', title: `Enfrentar ${mascot} no ${altar}`, description: 'A luz de Alola é absorvida por Necrozma após sua batalha.' },
        { id: 'usum-08-warpride', title: `Viajar no Ultra Warp Ride com ${boxLegendary}`, description: 'Aprenda a pilotar pelas fendas dimensionais até o portal branco.' },
        { id: 'usum-08-ultranecrozma', title: 'Derrotar Ultra Necrozma em Ultra Megalopolis', description: 'Restaure a luz de Alola e receba Poipole de presente do Ultra Recon Squad!' },
      ],
      keyEncounters: [
        { pokemonId: 803, name: 'Poipole', types: ['Poison'], location: 'Ultra Megalopolis (presente)', method: 'Presente / Fóssil', levelRange: 'Nv. 40', rate: '1x', beginnerTip: 'Você pode recusar agora e voltar no pós-game para Shiny Hunt!', priority: 'lendario' },
      ],
      gymStrategy: {
        leader: 'Ultra Necrozma',
        city: 'Ultra Megalopolis',
        badgeName: 'Luz de Alola',
        specialty: 'Psíquico / Dragão (+1 em TODOS os stats)',
        recommendedLevel: 60,
        acePokemon: 'Ultra Necrozma (Nv. 60)',
        teamPokemon: [
          { pokemonId: 800, name: 'Ultra Necrozma', level: 60, types: ['Psychic', 'Dragon'], tip: 'Photon Geyser, Power Gem, Smart Strike, Dragon Pulse — fraqueza a Fada, Gelo, Dragão, Inseto, Fantasma e Noturno.' },
        ],
        beginnerCounters: ['Zoroark (Illusion + Lutador/Veneno no fundo)', 'Mimikyu (Toxic + Disguise)', 'Primarina'],
        tactic: 'Truque infalível: coloque um Pokémon Lutador/Veneno no 6º slot e lidere com Zoroark — Ultra Necrozma só vai tentar Photon Geyser e não causa dano!',
      },
    },
    {
      id: 'usum-cap-09',
      number: '09',
      title: 'Mount Lanakila, Liga de Alola (Hau) & Defesa do Título',
      regionArea: 'Mount Lanakila → Pokémon League',
      recommendedLevelRange: 'Nv. 55–63',
      summary:
        'Capture Necrozma (Nv. 65) no topo do Mount Lanakila, derrote Molayne, Olivia, Acerola e Kahili na Elite Four e vença Hau para se tornar Campeão!',
      beginnerNote: 'Logo após capturar Necrozma, Colress entrega o N-Solarizer/N-Lunarizer e o Ultranecrozium Z!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-09-necrozma', title: 'Capturar Necrozma (Nv. 65) no Mount Lanakila', description: 'Receba os itens de fusão N-Solarizer/N-Lunarizer e Ultranecrozium Z com Colress.' },
        { id: 'usum-09-e4-hau', title: 'Derrotar Elite Four (Molayne/Olivia/Acerola/Kahili) e Hau', description: 'Molayne substitui Hala (tipo Aço!). Entre no Hall of Fame e libere a Defesa do Título!' },
      ],
      keyEncounters: [
        { pokemonId: 800, name: 'Necrozma', types: ['Psychic'], location: 'Mount Lanakila', method: 'Estático / Lendário', levelRange: 'Nv. 65', rate: '1x', beginnerTip: 'Permite ativar Dusk Mane / Dawn Wings / Ultra Necrozma!', priority: 'lendario' },
        { pokemonId: exclusiveIce.id, name: exclusiveIce.name, types: exclusiveIce.types, location: 'Mount Lanakila', method: 'Grama Alta', levelRange: 'Nv. 44–47', rate: '30%', beginnerTip: isUm ? 'Exclusivo de Ultra Moon.' : 'Exclusivo de Ultra Sun.', priority: 'essencial' },
      ],
    },
    {
      id: 'usum-cap-10',
      number: '10',
      title: 'Pós-Game: Episódio Team Rainbow Rocket!',
      regionArea: 'Aether Paradise (Castelo Rainbow Rocket)',
      recommendedLevelRange: 'Nv. 62–70',
      summary:
        'Defenda Alola da maior reunião de vilões da história Pokémon: derrote Archie, Maxie, Cyrus, Lysandre, Ghetsis e o líder Giovanni (Mega Mewtwo)!',
      beginnerNote: 'Salve após cada chefe do castelo — Giovanni usa Mega Mewtwo X (US) ou Mega Mewtwo Y (UM)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-10-open', title: 'Derrotar as primeiras Ultra Beasts em Poni Grove', description: 'Capture Blacephalon (US) ou Stakataka (UM) com Hau e depois responda ao chamado na Festival Plaza.' },
        { id: 'usum-10-bosses', title: 'Derrotar Archie, Maxie, Cyrus, Lysandre e Ghetsis', description: 'Cada vilão usa o lendário de capa da sua região (Kyogre/Groudon, Dialga/Palkia, Xerneas/Yveltal, Reshiram/Zekrom)!' },
        { id: 'usum-10-giovanni', title: 'Derrotar Giovanni e salvar o Aether Paradise', description: 'Vença Mega Mewtwo X/Y para concluir o arco pós-game e receber 55 Big Nuggets de recompensa!' },
      ],
      keyEncounters: [
        { pokemonId: isUm ? 805 : 806, name: isUm ? 'Stakataka' : 'Blacephalon', types: isUm ? ['Rock', 'Steel'] : ['Fire', 'Ghost'], location: 'Poni Grove', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '2x exclusivos', beginnerTip: `Exclusivo de ${isUm ? 'Ultra Moon' : 'Ultra Sun'}!`, priority: 'lendario' },
      ],
      gymStrategy: {
        leader: 'Giovanni (Rainbow Rocket)',
        city: 'Castelo Rainbow Rocket',
        badgeName: 'Salvador de Alola',
        specialty: 'Equipe Mista + Mega Mewtwo',
        recommendedLevel: 70,
        acePokemon: isUm ? 'Mega Mewtwo Y (Nv. 70)' : 'Mega Mewtwo X (Nv. 70)',
        teamPokemon: [
          { pokemonId: 51, name: 'Dugtrio', level: 68, types: ['Ground'], tip: 'Rápido, frágil.' },
          { pokemonId: 34, name: 'Nidoking', level: 68, types: ['Poison', 'Ground'], tip: 'Fraco a Água/Terra/Gelo.' },
          { pokemonId: 150, name: 'Mewtwo', level: 70, types: isUm ? ['Psychic'] : ['Psychic', 'Fighting'], tip: 'Leve Mimikyu, Lunala ou Zoroark!' },
        ],
        beginnerCounters: ['Mimikyu', 'Lunala / Solgaleo', 'Necrozma', 'Primarina'],
        tactic: 'Guarde Mimikyu (Disguise + Shadow Sneak) ou seu lendário para segurar o Mega Mewtwo final de Giovanni!',
      },
    },
    {
      id: 'usum-cap-11',
      number: '11',
      title: 'Pokédex (403), Tapus, Poipole, Cosmog & Ultra Wormholes',
      regionArea: 'Alola · Ultra Wormholes · Poni Grove',
      recommendedLevelRange: 'Nv. 40–75',
      summary:
        `Complete os 403 registros de Alola (Shiny Charm!), capture os 4 Tapus, Poipole/Naganadel, segundo Cosmog, Type: Null, as novas Ultra Beasts (${exclusiveUbs}) e todos os lendários dos Ultra Wormholes!`,
      beginnerNote: 'Use Beast Balls nas Ultra Beasts e procure anéis duplos/brancos nos Ultra Wormholes para maiores chances de lendários (e Shinies!).',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-11-dex', title: 'Completar a Pokédex de Alola (403) e pegar Shiny Charm', description: 'Visite o escritório da Game Freak em Heahea City.' },
        { id: 'usum-11-poipole-cosmog', title: 'Obter Poipole, Type: Null, segundo Cosmog e os 4 Tapus', description: 'Evolua Poipole para Naganadel ensinando Dragon Pulse no Move Reminder.' },
        { id: 'usum-11-wormholes', title: 'Caçar todos os lendários nos Ultra Wormholes', description: 'Entre nos portais com auroras coloridas (Vermelho, Azul, Amarelo, Verde) para capturar dezenas de lendários de gerações anteriores!' },
      ],
      keyEncounters: [
        { pokemonId: 804, name: 'Naganadel', types: ['Poison', 'Dragon'], location: 'Evolução de Poipole', method: 'Presente / Fóssil', levelRange: 'Nv. 41+', rate: 'Dragon Pulse', beginnerTip: 'Altíssima Velocidade e Special Attack!', priority: 'lendario' },
        { pokemonId: 785, name: 'Tapu Koko / Lele / Bulu / Fini', types: ['Electric', 'Fairy'], location: '4 Ruínas de Alola', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x cada', beginnerTip: 'Salve antes de cada guardião.', priority: 'lendario' },
        { pokemonId: 772, name: 'Type: Null', types: ['Normal'], location: 'Ancient Poni Path (Wicke)', method: 'Presente / Fóssil', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Em USUM Wicke entrega perto de Poni Grove.', priority: 'lendario' },
      ],
    },
    {
      id: 'usum-cap-12',
      number: '12',
      title: '100% Alola: Battle Tree, Agency, Stickers & Mantine Surf',
      regionArea: 'Battle Tree · Festival Plaza · 4 Praias · Poké Pelago',
      recommendedLevelRange: 'Nv. 50–100',
      summary:
        'Finalize os marcos de Ultra Sun e Ultra Moon: líderes da Battle Tree, Grade 50 na Battle Agency, Battle Royal Dome, todos os Z-Crystals, 100 Totem Stickers, Mantine Surf nas 4 praias, Festival Plaza, Poké Pelago e Island Scan.',
      beginnerNote:
        'Fontes de referência do guia de Ultra Sun/Ultra Moon: Pokémon Mythology (pokemythology.net/conteudo/detonados/detonado_usum.htm) e Wiki de Pokémon.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-12-battle', title: 'Battle Tree (3 modos), Battle Agency (Grade 50) e Battle Royal Dome', description: 'Domine todas as arenas de batalha de Alola.' },
        { id: 'usum-12-extras', title: 'Z-Crystals, 100 Totem Stickers, Mantine Surf, Plaza, Pelago e Island Scan', description: 'Marque cada marco na aba "Marcos" conforme concluir.' },
      ],
      keyEncounters: [],
    },
  ];
}
