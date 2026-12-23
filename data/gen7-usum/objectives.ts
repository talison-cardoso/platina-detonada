import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const USUM_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários e Ultra Beasts',
  'Batalha',
  'Coleção e extras',
];

export function getUsumObjectives(gameId: string): GameObjective[] {
  const isUm = gameId === 'ultramoon';
  const mascot = isUm ? 'Dawn Wings Necrozma' : 'Dusk Mane Necrozma';
  const boxLegendary = isUm ? 'Lunala' : 'Solgaleo';
  const altar = isUm ? 'Altar of the Moone' : 'Altar of the Sunne';
  const exclusiveUbs = isUm
    ? 'Celesteela, Guzzlord e Stakataka'
    : 'Buzzwole, Kartana e Blacephalon';
  const exclusiveWormhole = isUm
    ? 'Lugia, Latias, Kyogre, Palkia, Regigigas, Zekrom, Thundurus, Entei e Yveltal'
    : 'Ho-Oh, Latios, Groudon, Dialga, Heatran, Reshiram, Tornadus, Raikou e Xerneas';
  const versionLycanroc = isUm
    ? 'Lycanroc forma Midnight (noite)'
    : 'Lycanroc forma Midday (dia)';

  return [
    // História (5)
    {
      id: 'usum-obj-hist-trials',
      title: 'Concluir as Provas das 4 ilhas e os 4 Kahunas',
      description:
        'Complete o Island Challenge renovado de Alola (incluindo a nova prova Fada de Mina!) e derrote os Kahunas Hala, Olivia, Nanu e Hapu.',
      category: 'História',
      version: 'ambas',
      chapterId: 'usum-cap-07',
      tip: isUm
        ? 'Em Pokémon Ultra Moon o relógio do jogo é invertido em 12 horas em relação ao relógio do console!'
        : 'Em Pokémon Ultra Sun o horário do jogo acompanha normalmente o relógio do Nintendo 3DS.',
    },
    {
      id: 'usum-obj-hist-necrozma',
      title: 'Concluir a trama do Ultra Recon Squad e Ultra Necrozma',
      description: `Acompanhe Dulse/Phyco (ou Zossie/Soliera), enfrente ${mascot} no ${altar}, viaje por Ultra Megalopolis e derrote Ultra Necrozma (Nv. 60).`,
      category: 'História',
      version: isUm ? 'UM' : 'US',
      chapterId: 'usum-cap-08',
      tip: 'Ultra Necrozma é muito forte — Zoroark disfarçado de tipo Lutador/Venenoso ou um Pokémon com Focus Sash + Toxic facilitam muito a luta!',
    },
    {
      id: 'usum-obj-hist-league',
      title: 'Vencer a Liga de Alola e o Campeão Hau',
      description:
        'Derrote Molayne (Aço), Olivia (Pedra), Acerola (Fantasma) e Kahili (Voador) na Elite Four e supere Hau para conquistar o trono de Alola!',
      category: 'História',
      version: 'ambas',
      chapterId: 'usum-cap-09',
      tip: 'Diferente de Sun e Moon, em Ultra Sun e Ultra Moon Molayne substitui Hala na Elite Four e Hau é o desafio final!',
    },
    {
      id: 'usum-obj-hist-rainbowrocket',
      title: 'Concluir o episódio Team Rainbow Rocket completo',
      description:
        'Defenda o Aether Paradise invadido por Giovanni e todos os vilões clássicos (Archie, Maxie, Cyrus, Lysandre e Ghetsis) com seus lendários!',
      category: 'História',
      version: 'ambas',
      chapterId: 'usum-cap-10',
      tip: 'Ao vencer Giovanni (Mega Mewtwo), você garante uma enorme recompensa em dinheiro e libera o pós-game completo da Aether Foundation.',
    },
    {
      id: 'usum-obj-hist-defense',
      title: 'Realizar a defesa do título contra os desafiantes',
      description:
        'Volte à Liga Pokémon após o Hall of Fame para defender seu título contra desafiantes variados (Hau, Gladion, Kukui, Faba, Plumeria, Sophocles e outros).',
      category: 'História',
      version: 'ambas',
      chapterId: 'usum-cap-09',
      tip: 'Ótima fonte de dinheiro e experiência para evoluir sua equipe até o Nv. 100.',
    },

    // Pokédex (3)
    {
      id: 'usum-obj-dex-alola',
      title: 'Completar a Pokédex de Alola (403)',
      description:
        'Registre todas as 403 espécies da Pokédex expandida de Ultra Sun e Ultra Moon.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'usum-cap-11',
      tip: `Use trocas/GTS para obter exclusivos da versão oposta (esta versão tem ${exclusiveUbs}).`,
    },
    {
      id: 'usum-obj-dex-shinycharm',
      title: 'Obter o Shiny Charm em Heahea City',
      description:
        'Com os 403 registros de Alola concluídos (exceto míticos de evento), fale com o diretor da Game Freak em Heahea City (Akala) para pegar o Shiny Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'usum-cap-11',
      tip: 'Magearna, Marshadow e Zeraora não são obrigatórios para receber o Shiny Charm.',
    },
    {
      id: 'usum-obj-dex-forms',
      title: 'Registrar todas as formas de Alola e Ultra Beasts',
      description: `Garanta todas as formas regionais de Alola, as evoluções de Lycanroc (${versionLycanroc} nativo) e todas as Ultra Beasts (incluindo Blacephalon, Stakataka, Poipole e Naganadel).`,
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'usum-cap-11',
      tip: 'Capture dois Blacephalon (US) ou dois Stakataka (UM) no Poni Grove para poder trocar um pelo exclusivo oposto!',
    },

    // Lendários e Ultra Beasts (6)
    {
      id: 'usum-obj-leg-tapus',
      title: 'Capturar os 4 Guardiões das Ilhas (Tapus)',
      description:
        'Capture Tapu Koko (Ruins of Conflict), Tapu Lele (Ruins of Life), Tapu Bulu (Ruins of Abundance) e Tapu Fini (Ruins of Hope).',
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'usum-cap-11',
      tip: 'Todos aparecem no Nv. 60 — use False Swipe e Dusk/Timer Balls.',
    },
    {
      id: 'usum-obj-leg-necrozma-fusions',
      title: `Capturar Necrozma e registrar suas fusões (${mascot})`,
      description: `Capture Necrozma (Nv. 65) na Mount Lanakila após a história, capture ${boxLegendary} e use o N-Solarizer/N-Lunarizer para ativar ${mascot} e Ultra Necrozma (com Ultranecrozium Z).`,
      category: 'Lendários e Ultra Beasts',
      version: isUm ? 'UM' : 'US',
      chapterId: 'usum-cap-11',
      tip: 'O Ultranecrozium Z é entregue por Colress logo após a captura de Necrozma na Mount Lanakila!',
    },
    {
      id: 'usum-obj-leg-poipole',
      title: 'Receber Poipole e evoluir para Naganadel',
      description:
        'Aceite Poipole (Nv. 40) com o Ultra Recon Squad após vencer Ultra Necrozma (ou depois no Megalopolis) e evolua-o aprendendo Dragon Pulse via Move Reminder.',
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'usum-cap-11',
      tip: 'Você pode recusar Poipole na primeira oferta para voltar depois e fazer soft-reset por Nature ou Shiny!',
    },
    {
      id: 'usum-obj-leg-cosmog',
      title: 'Obter o segundo Cosmog (Lake of the Sunne/Moone)',
      description: `Com ${boxLegendary} na equipe durante o horário invertido no ${altar}, atravesse a fenda para o mundo oposto e pegue o segundo Cosmog (Nv. 5).`,
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'usum-cap-11',
      tip: isUm
        ? 'Em Ultra Moon a fenda abre de dia no jogo (noite na vida real!).'
        : 'Em Ultra Sun a fenda abre de noite no jogo.',
    },
    {
      id: 'usum-obj-leg-typenull',
      title: 'Receber Type: Null com Wicke (Ancient Poni Path)',
      description:
        'Após o Hall of Fame, encontre Wicke na Ancient Poni Path para receber Type: Null (Nv. 60) e todos os 17 Memories.',
      category: 'Lendários e Ultra Beasts',
      version: 'ambas',
      chapterId: 'usum-cap-11',
      tip: 'Evolui para Silvally subindo de nível com amizade alta.',
    },
    {
      id: 'usum-obj-leg-wormholes',
      title: 'Capturar todos os lendários dos Ultra Wormholes',
      description: `Use o Ultra Warp Ride no ${altar} para visitar os portais brancos/coloridos e capturar os lendários clássicos, incluindo os exclusivos da versão (${exclusiveWormhole}) e o trio opcional de cada dupla (Suicune, Rayquaza, Giratina, Kyurem, Landorus).`,
      category: 'Lendários e Ultra Beasts',
      version: isUm ? 'UM' : 'US',
      chapterId: 'usum-cap-11',
      tip: 'Para lendários como Rayquaza, Giratina, Kyurem, Suicune e Landorus, leve na equipe os dois lendários exclusivos correspondentes (seu + troca)!',
    },

    // Batalha (3)
    {
      id: 'usum-obj-bat-tree',
      title: 'Vencer os líderes da Battle Tree (Single, Double e Multi)',
      description:
        'Alcance e derrote Red e Blue nos modos Single, Double e Multi na Battle Tree em Poni Island (20ª vitória Normal / 50ª vitória Super).',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'No modo Super você desbloqueia selos de maestria e pode recrutar aliados poderosos como Red, Blue, Cynthia e Wally.',
    },
    {
      id: 'usum-obj-bat-agency',
      title: 'Atingir o rank máximo na Battle Agency (Grade 50)',
      description:
        'Participe das batalhas com Pokémon emprestados no castelo do Festival Plaza até alcançar o Grade 50 e enfrentar o chefe final (Giovanni!).',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'Chame amigos de alto Grade no Festival Plaza como aliados para facilitar muito a escalada até o Grade 50!',
    },
    {
      id: 'usum-obj-bat-royal',
      title: 'Atingir o rank máximo no Battle Royal Dome',
      description:
        'Conquiste o Master Rank na arena de batalha 4-way em Royal Avenue (Akala Island).',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'Use Protect e ataques prioritários para garantir os nocautes decisivos.',
    },

    // Coleção e extras (6)
    {
      id: 'usum-obj-col-zcrystals',
      title: 'Coletar todos os Z-Crystals disponíveis',
      description:
        'Reúna os 18 Z-Crystals de tipo e todos os Z-Crystals exclusivos de Pokémon (incluindo os novos Lycanium Z, Kommonium Z, Mimikium Z, Solganium/Lunalium Z e Ultranecrozium Z).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'Fique atento aos eventos em Seafolk Village, Heahea City e Mount Lanakila após a história.',
    },
    {
      id: 'usum-obj-col-stickers',
      title: 'Encontrar todos os 100 Totem Stickers',
      description:
        'Colete todos os 100 adesivos dourados espalhados por Melemele, Akala, Ula’ula e Poni e entregue a Samson Oak na Heahea Beach.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'Cada faixa de adesivos garante um Pokémon em tamanho Totem (com 100 stickers você recebe Totem Kommo-o!).',
    },
    {
      id: 'usum-obj-col-mantine',
      title: 'Bater os recordes do Mantine Surf nas 4 praias',
      description:
        'Supere a pontuação máxima em Melemele (Big Wave), Akala (Heahea), Ula’ula (Ula’ula Beach) e Poni (Poni Beach) e fale com o mestre em Heahea pelo Surfing Pikachu!',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'Combine giros aéreos em ondas grandes sem repetir manobras em sequência para multiplicar a pontuação e farmar BP!',
    },
    {
      id: 'usum-obj-col-plaza',
      title: 'Evoluir a Festival Plaza ao rank máximo',
      description:
        'Acumule Festival Coins (FC) e evolua a Festival Plaza para desbloquear facilities 5 estrelas e Hyper Training (rank 30+).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'As missões globais e a Battle Agency aceleram bastante o ganho de Festival Coins.',
    },
    {
      id: 'usum-obj-col-pelago',
      title: 'Maximizar todas as 5 ilhas do Poké Pelago',
      description:
        'Evolua Isle Abeens, Isle Aplenny, Isle Evelup, Isle Aphun e Isle Avue até o Nível 3 usando Poké Beans.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'Isle Evelup facilita o treino de EVs e Isle Aphun rende Bottle Caps raros para Hyper Training!',
    },
    {
      id: 'usum-obj-col-islandscan',
      title: 'Capturar todos os Pokémon de Island Scan',
      description:
        'Use o QR Scanner todos os dias da semana em cada ilha para capturar todas as espécies exclusivas de outras gerações (incluindo iniciais de Kanto, Johto, Hoenn, Sinnoh, Unova e Kalos!).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'usum-cap-12',
      tip: 'O Island Scan de Ultra Sun/Ultra Moon traz um elenco renovado diferente de Sun e Moon — consulte o dia da semana de cada ilha.',
    },
  ];
}
