import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const SM_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários e Ultra Beasts',
  'Batalha',
  'Coleção e extras',
];

export function getSmObjectives(gameId: string): GameObjective[] {
  const isMoon = gameId === 'moon';
  const mascot = isMoon ? 'Lunala' : 'Solgaleo';
  const altar = isMoon ? 'Altar of the Moone' : 'Altar of the Sunne';
  const exclusiveUbs = isMoon
    ? 'Celesteela e Guzzlord'
    : 'Buzzwole e Kartana';
  const versionLycanroc = isMoon
    ? 'Lycanroc forma Midnight (noite)'
    : 'Lycanroc forma Midday (dia)';

  return [
    // História (4)
    {
      id: 'sm-obj-hist-trials',
      title: 'Concluir as Provas das 4 ilhas e os 4 Kahunas',
      description:
        'Complete o Island Challenge em Melemele, Akala, Ula’ula e Poni derrotando todos os Totem Pokémon e os Kahunas Hala, Olivia, Nanu e Hapu.',
      category: 'História',
      version: 'ambas',
      chapterId: 'sm-cap-07',
      tip: isMoon
        ? 'Lembre-se: em Pokémon Moon o relógio é invertido em 12 horas em relação ao console!'
        : 'Em Pokémon Sun o horário do jogo acompanha normalmente o relógio do Nintendo 3DS.',
    },
    {
      id: 'sm-obj-hist-aether',
      title: isMoon
        ? 'Derrotar a Aether Foundation e capturar Lunala'
        : 'Derrotar a Aether Foundation e capturar Solgaleo',
      description: `Impeça os planos de Lusamine no Aether Paradise e no Ultra Space, veja Nebby evoluir no ${altar} e capture ${mascot} (Nv. 55).`,
      category: 'História',
      version: isMoon ? 'Moon' : 'Sun',
      chapterId: 'sm-cap-08',
      tip: `Salve antes de interagir com ${mascot} se quiser resetar Nature ou IVs.`,
    },
    {
      id: 'sm-obj-hist-league',
      title: 'Vencer a Liga de Alola e o Campeão Prof. Kukui',
      description:
        'Suba o Mount Lanakila, derrote Hala, Olivia, Acerola e Kahili na Elite Four e vença o Prof. Kukui para se tornar o primeiro Campeão de Alola!',
      category: 'História',
      version: 'ambas',
      chapterId: 'sm-cap-09',
      tip: 'A batalha final contra Kukui inclui o inicial forte contra o seu no Nv. 58.',
    },
    {
      id: 'sm-obj-hist-defense',
      title: 'Realizar a defesa do título contra os desafiantes',
      description:
        'Retorne à Liga Pokémon de Alola no pós-game e vença a Elite Four novamente para defender seu trono contra um desafiante aleatório (Hau, Gladion, Kukui, Faba, Molayne e outros).',
      category: 'História',
      version: 'ambas',
      chapterId: 'sm-cap-09',
      tip: 'A cada defesa de título o desafiante final muda — é também a melhor forma de ganhar dinheiro e EXP no pós-game!',
    },

    // Pokédex (3)
    {
      id: 'sm-obj-dex-alola',
      title: 'Completar a Pokédex de Alola (302)',
      description:
        'Registre todas as 302 espécies da Pokédex regional de Alola (Melemele, Akala, Ula’ula e Poni).',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'sm-cap-10',
      tip: 'Marque os exclusivos da versão oposta (Sun: Passimian/Turtonator/Buzzwole/Kartana; Moon: Oranguru/Drampa/Celesteela/Guzzlord) via troca.',
    },
    {
      id: 'sm-obj-dex-shinycharm',
      title: 'Obter o Shiny Charm em Heahea City',
      description:
        'Com os 302 registros de Alola concluídos (exceto míticos de evento), visite o escritório da Game Freak em Heahea City (Akala) para receber o Shiny Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'sm-cap-10',
      tip: 'Em Sun e Moon não existe Pokédex Nacional dentro do jogo — basta fechar a Pokédex de Alola (sem Magearna/Marshadow)!',
    },
    {
      id: 'sm-obj-dex-forms',
      title: 'Registrar todas as formas de Alola na Pokédex',
      description:
        'Capture e evolua todas as formas regionais de Alola: Rattata/Raticate, Raichu, Sandshrew/Sandslash, Vulpix/Ninetales, Diglett/Dugtrio, Meowth/Persian, Geodude/Graveler/Golem, Grimer/Muk, Exeggutor e Marowak.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'sm-cap-10',
      tip: `Para completar a Pokédex com o Rockruff, lembre que sua versão evolui naturalmente para ${versionLycanroc}.`,
    },

    // Lendários e Ultra Beasts (6)
    {
      id: 'sm-obj-leg-tapus',
      title: 'Capturar os 4 Guardiões das Ilhas (Tapus)',
      description:
        'Capture Tapu Koko (Ruins of Conflict), Tapu Lele (Ruins of Life), Tapu Bulu (Ruins of Abundance) e Tapu Fini (Ruins of Hope).',
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'sm-cap-11',
      tip: 'Se você derrotar Tapu Koko na cena pós-créditos, ele reaparece nas Ruins of Conflict depois de vencer a Liga novamente.',
    },
    {
      id: 'sm-obj-leg-necrozma',
      title: 'Capturar Necrozma na Ten Carat Hill',
      description:
        'Após concluir todas as missões das Ultra Beasts com Looker, procure Necrozma (Nv. 75) no gramado de Farthest Hollow (Ten Carat Hill, Melemele).',
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'sm-cap-11',
      tip: 'Use Max Repel com um Pokémon entre Nv. 60 e 75 na liderança para encontrar Necrozma rapidamente.',
    },
    {
      id: 'sm-obj-leg-cosmog',
      title: 'Obter o segundo Cosmog (Lake of the Sunne/Moone)',
      description: `Com ${mascot} na equipe durante o horário invertido no ${altar}, atravesse a fenda dimensional para o mundo oposto e pegue o segundo Cosmog (Nv. 5) no Lake of the ${isMoon ? 'Sunne' : 'Moone'}.`,
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'sm-cap-11',
      tip: isMoon
        ? 'Em Moon a fenda abre durante o dia no jogo (noite na vida real!).'
        : 'Em Sun a fenda abre durante a noite no jogo.',
    },
    {
      id: 'sm-obj-leg-typenull',
      title: 'Receber Type: Null com Gladion (Aether Paradise)',
      description:
        'Após entrar no Hall of Fame, encontre Gladion no Conservation Area do Aether Paradise para receber Type: Null (Nv. 40) e todos os 17 Memories.',
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'sm-cap-11',
      tip: 'Type: Null evolui para Silvally subindo de nível com amizade alta.',
    },
    {
      id: 'sm-obj-leg-ubs',
      title: 'Concluir a missão das Ultra Beasts com Looker',
      description: `Complete todas as etapas de investigação com Looker e Anabel para capturar Nihilego, Pheromosa/Buzzwole, Xurkitree, Celesteela/Kartana e Guzzlord (exclusivos desta versão: ${exclusiveUbs}).`,
      category: 'Lendários e Ultra Beasts',
      version: isMoon ? 'Moon' : 'Sun',
      chapterId: 'sm-cap-11',
      tip: 'Você recebe Beast Balls gratuitas de Looker durante a missão — elas têm taxa de captura 5× maior contra Ultra Beasts!',
    },
    {
      id: 'sm-obj-leg-zygarde',
      title: 'Montar Zygarde 100% (100 células e núcleos)',
      description:
        'Colete todas as 95 Zygarde Cells e 5 Zygarde Cores espalhadas pelas 4 ilhas (algumas só de dia ou de noite!) e monte Zygarde com Power Construct na Rota 16.',
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'sm-cap-11',
      tip: 'Ao combinar todas as 100 peças no laboratório da Rota 16, seu Zygarde ganha a habilidade Power Construct (que ativa a forma Complete!).',
    },

    // Batalha (2)
    {
      id: 'sm-obj-bat-tree',
      title: 'Vencer os líderes da Battle Tree (Single, Double e Multi)',
      description:
        'Alcance as batalhas contra Red e Blue (Single/Double na 20ª ou Super na 50ª vitória) e conquiste os modos Single, Double e Multi na Battle Tree em Poni Island.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'sm-cap-12',
      tip: 'Você também pode recrutar aliados lendários (como Cynthia, Wally, Red e Blue) após vencê-los no modo Super!',
    },
    {
      id: 'sm-obj-bat-royal',
      title: 'Atingir o rank máximo no Battle Royal Dome',
      description:
        'Vença os tiers Normal, Super, Hyper e Master Rank na arena de batalha 4-way em Royal Avenue (Akala Island).',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'sm-cap-12',
      tip: 'Use Protect com sabedoria e foque em finalizar o Pokémon que está com menos HP para garantir nocautes!',
    },

    // Coleção e extras (4)
    {
      id: 'sm-obj-col-zcrystals',
      title: 'Coletar todos os Z-Crystals disponíveis',
      description:
        'Reúna os 18 Z-Crystals de tipo e os Z-Crystals exclusivos de Pokémon (como Decidium Z/Incinium Z/Primarium Z, Aloraichium Z, Tapunium Z e Eevium Z).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'sm-cap-12',
      tip: 'O Tapunium Z é obtido vencendo Tapu Koko após a Liga; o Eevium Z exige derrotar todos os 8 treinadores de Eeveelutions em Alola.',
    },
    {
      id: 'sm-obj-col-plaza',
      title: 'Evoluir a Festival Plaza ao rank máximo',
      description:
        'Acumule Festival Coins (FC) atendendo visitantes e jogando missões globais para desbloquear todas as funções (Hyper Training no rank 30 e facilities 5 estrelas até o rank 100+).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'sm-cap-12',
      tip: 'No rank 30 você já desbloqueia a troca de cor do castelo e o acesso completo às barracas raras de treinamento de EV/IV.',
    },
    {
      id: 'sm-obj-col-pelago',
      title: 'Maximizar todas as 5 ilhas do Poké Pelago',
      description:
        'Expanda Isle Abeens, Isle Aplenny, Isle Evelup, Isle Aphun e Isle Avue até o Nível 3 usando Poké Beans e Pokémon armazenados nas Boxes.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'sm-cap-12',
      tip: 'Isle Evelup permite treinar EVs e níveis automaticamente; Isle Aplenny multiplica qualquer berry rara em grande quantidade.',
    },
    {
      id: 'sm-obj-col-islandscan',
      title: 'Capturar todos os Pokémon de Island Scan',
      description:
        'Use o QR Scanner (100 pontos por scan) todos os dias da semana nas 4 ilhas para capturar todas as espécies especiais de outras gerações (incluindo iniciais de Johto e Unova!).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'sm-cap-12',
      tip: 'Cada dia da semana e cada ilha libera uma espécie exclusiva — você tem 1 hora para capturá-la após ativar o Island Scan.',
    },
  ];
}
