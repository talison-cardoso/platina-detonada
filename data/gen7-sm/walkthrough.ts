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

  return [
    {
      id: 'sm-cap-01',
      number: '01',
      title: 'Melemele Island: Inicial, Ilima & Kahuna Hala',
      regionArea: 'Iki Town → Hau’oli → Verdant Cavern → Ten Carat Hill',
      recommendedLevelRange: 'Nv. 5–16',
      summary:
        'Escolha Rowlet, Litten ou Popplio em Iki Town, conheça Lillie e Nebby, vença a primeira Prova (Normal) em Verdant Cavern e derrote o Kahuna Hala no Grand Trial de Melemele.',
      beginnerNote: isMoon
        ? 'Atenção: em Pokémon Moon o relógio é invertido em 12 horas em relação ao relógio do 3DS (dia real = noite em Alola)!'
        : 'Em Pokémon Sun o relógio segue normalmente o horário do Nintendo 3DS.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-01-starter', title: 'Escolher Rowlet, Litten ou Popplio em Iki Town', description: 'Receba seu inicial com Kahuna Hala e salve Nebby na ponte com Lillie.' },
        { id: 'sm-01-ilima', title: 'Concluir a Prova de Ilima (Verdant Cavern)', description: `Enfrente o Totem Pokémon (${isMoon ? 'Alolan Raticate' : 'Gumshoos'}) e receba o Normalium Z e o Poké Ride do Tauros!` },
        { id: 'sm-01-hala', title: 'Derrotar o Kahuna Hala no Grand Trial', description: 'Supere o especialista em tipo Lutador para ganhar o Fightinium Z e liberar o barco para Akala Island.' },
      ],
      keyEncounters: [
        { pokemonId: 744, name: 'Rockruff', types: ['Rock'], location: 'Ten Carat Hill', method: 'Grama Alta', levelRange: 'Nv. 10–13', rate: '20%', beginnerTip: isMoon ? 'Evolui para Lycanroc Midnight à noite.' : 'Evolui para Lycanroc Midday de dia.', priority: 'essencial' },
      ],
    },
    {
      id: 'sm-cap-02',
      number: '02',
      title: 'Akala Island: Provas de Lana, Kiawe e Mallow',
      regionArea: 'Heahea City → Brooklet Hill → Wela Volcano → Lush Jungle',
      recommendedLevelRange: 'Nv. 17–26',
      summary:
        'Atravesse a segunda ilha de Alola completando as provas de Água (Totem Wishiwashi), Fogo (Totem Salazzle) e Planta (Totem Lurantis), além de visitar o Battle Royal Dome.',
      beginnerNote: 'Use o Poké Ride de Lapras (Surf) em Brooklet Hill e Charizard Glide após vencer Kiawe!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-02-lana', title: 'Prova de Lana em Brooklet Hill (Totem Wishiwashi)', description: 'Receba o Waterium Z e o Poké Ride Lapras Paddle.' },
        { id: 'sm-02-kiawe', title: 'Prova de Kiawe no Wela Volcano (Totem Salazzle)', description: 'Receba o Firium Z e o Poké Ride Charizard Glide (substitui Fly!).' },
        { id: 'sm-02-mallow', title: 'Prova de Mallow na Lush Jungle (Totem Lurantis)', description: 'Colete os ingredientes e receba o Grassium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 749, name: 'Mudbray', types: ['Ground'], location: 'Rota 4 / Paniola Ranch', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: '20%', beginnerTip: 'Excelente contra Kiawe e Olivia.', priority: 'essencial' },
      ],
    },
    {
      id: 'sm-cap-03',
      number: '03',
      title: 'Grand Trial de Akala (Olivia) & Aether Paradise',
      regionArea: 'Diglett’s Tunnel → Konikoni City → Ruins of Life → Aether Paradise',
      recommendedLevelRange: 'Nv. 25–29',
      summary:
        'Vença a Kahuna Olivia (tipo Pedra) para conquistar o Rockium Z e visite pela primeira vez a ilha artificial da Aether Foundation com Hau e Gladion.',
      beginnerNote: 'Um Pokémon de Terra, Água ou Planta vence facilmente o time de Pedra de Olivia.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-03-olivia', title: 'Derrotar a Kahuna Olivia (Grand Trial)', description: 'Receba o Rockium Z em Konikoni City.' },
        { id: 'sm-03-aether', title: 'Visitar o Aether Paradise e conhecer Lusamine', description: 'Presencie a primeira aparição de uma Ultra Beast (Nihilego) e siga para Ula’ula Island.' },
      ],
      keyEncounters: [],
    },
    {
      id: 'sm-cap-04',
      number: '04',
      title: 'Ula’ula Island: Provas de Sophocles e Acerola',
      regionArea: 'Malie City → Mount Hokulani → Thrifty Megamart',
      recommendedLevelRange: 'Nv. 28–36',
      summary:
        'Desvende o quiz sonoro de Sophocles (Totem Vikavolt) em Mount Hokulani e fotografe o Totem Mimikyu no assombrado Thrifty Megamart.',
      beginnerNote: 'Não deixe de capturar o seu próprio Mimikyu dentro do Thrifty Megamart!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-04-sophocles', title: 'Concluir a Prova Elétrica de Sophocles', description: 'Ganhe o Electrium Z no Observatório de Hokulani.' },
        { id: 'sm-04-acerola', title: 'Concluir a Prova Fantasma de Acerola', description: 'Use o Poké Finder no Thrifty Megamart e vença o Totem Mimikyu pelo Ghostium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 778, name: 'Mimikyu', types: ['Ghost', 'Fairy'], location: 'Thrifty Megamart', method: 'Grama Alta', levelRange: 'Nv. 30–33', rate: '5%', beginnerTip: 'Ótimo contra o resto da campanha e na Liga.', priority: 'essencial' },
      ],
    },
    {
      id: 'sm-cap-05',
      number: '05',
      title: 'Po Town (Team Skull) & Grand Trial de Ula’ula (Nanu)',
      regionArea: 'Rota 15–17 → Po Town → Malie City',
      recommendedLevelRange: 'Nv. 36–41',
      summary:
        'Invada a cidade chuvosa dominada pela Team Skull, derrote Guzma na Shady House, vença o Kahuna Nanu (Noturno) e prepare-se para resgatar Lillie.',
      beginnerNote: 'Na Rota 16 (laboratório ao lado de Ula’ula Meadow) fica o Zygarde Assembly Cube para montar Zygarde!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-05-potown', title: 'Invadir Po Town e derrotar Guzma', description: 'Salve o Yungoos da Aether House e conquiste o Buginium Z.' },
        { id: 'sm-05-nanu', title: 'Derrotar o Kahuna Nanu (Grand Trial)', description: 'Supere o líder de tipo Noturno para ganhar o Darkinium Z.' },
      ],
      keyEncounters: [],
    },
    {
      id: 'sm-cap-06',
      number: '06',
      title: 'Resgate no Aether Paradise & Ultra Space',
      regionArea: 'Aether Paradise (Ultra Space)',
      recommendedLevelRange: 'Nv. 40–45',
      summary:
        'Infiltre-se no Aether Paradise ao lado de Hau e Gladion para deter Lusamine e impedir a abertura em massa dos Ultra Wormholes com o poder de Nebby.',
      beginnerNote: 'Na mansão de Lusamine você enfrenta sua equipe fortalecida por Nihilego — tenha cuidado com os boosts de Totem!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-06-infiltrate', title: 'Vencer Faba, Guzma e Lusamine no Aether Paradise', description: 'Impeça a abertura dos portais e receba a Master Ball com Gladion.' },
      ],
      keyEncounters: [],
    },
    {
      id: 'sm-cap-07',
      number: '07',
      title: 'Poni Island: Kahuna Hapu & Prova do Dragão',
      regionArea: 'Seafolk Village → Vast Poni Canyon',
      recommendedLevelRange: 'Nv. 43–49',
      summary:
        'Navegue até a remota Poni Island, enfrente Hapu no 4º Grand Trial e conclua a última Prova da Ilha no fundo do Vast Poni Canyon contra o Totem Kommo-o!',
      beginnerNote: 'Leve golpes de Fada (Ribombee/Mimikyu/Primarina) para facilitar a batalha contra o Totem Kommo-o.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-07-hapu', title: 'Derrotar a Kahuna Hapu (Grand Trial)', description: 'Conquiste o Groundium Z e o Poké Ride Machamp Shove.' },
        { id: 'sm-07-kommoo', title: 'Vencer o Totem Kommo-o no Vast Poni Canyon', description: 'Pegue o Dragonium Z e siga em direção ao altar.' },
      ],
      keyEncounters: [
        { pokemonId: 782, name: 'Jangmo-o', types: ['Dragon'], location: 'Vast Poni Canyon', method: 'Grama Alta', levelRange: 'Nv. 41–44', rate: '5%', beginnerTip: 'Pseudo-lendário de Alola.', priority: 'essencial' },
      ],
    },
    {
      id: 'sm-cap-08',
      number: '08',
      title: `${altar}, Ultra Space & ${mascotName}`,
      regionArea: `${altar} → Ultra Space`,
      recommendedLevelRange: 'Nv. 48–55',
      summary:
        `Toque a Sun/Moon Flute com Lillie no ${altar}, testemunhe a evolução final de Nebby, resgate Lusamine no Ultra Space e capture ${mascotName} (Nv. 55)!`,
      beginnerNote: `A captura de ${mascotName} é obrigatória para avançar — salve antes se quiser buscar Nature específica!`,
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-08-altar', title: `Invocar ${mascotName} no ${altar}`, description: 'Viaje ao Ultra Space para derrotar Lusamine (fusão com Nihilego).' },
        { id: 'sm-08-catch', title: `Capturar ${mascotName} (Nv. 55)`, description: 'Finalize a trama de Nebby e siga para o Mount Lanakila!' },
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
      beginnerNote: 'No pós-game, retorne sempre que quiser à Liga Pokémon para realizar a Defesa do Título contra desafiantes variados.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'sm-09-e4', title: 'Derrotar a Elite Four de Alola', description: 'Hala (Lutador), Olivia (Pedra), Acerola (Fantasma) e Kahili (Voador).' },
        { id: 'sm-09-kukui', title: 'Derrotar o Prof. Kukui e entrar no Hall of Fame', description: 'Torne-se o primeiro Campeão da história de Alola!' },
        { id: 'sm-09-defense', title: 'Completar ao menos uma Defesa do Título', description: 'Volte à Liga para enfrentar desafiantes como Hau, Gladion e Molayne.' },
      ],
      keyEncounters: [],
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
      keyEncounters: [],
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
