import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const ZA_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Batalha',
  'Coleção e extras',
];

export function getZaObjectives(): GameObjective[] {
  return [
    // História (2)
    {
      id: 'za-obj-hist-main',
      title: 'Concluir as missões principais até o desfecho em Lumiose',
      description:
        'Una-se à Team MZ no Hotel Z com Chikorita, Tepig ou Totodile, acalme as Rogue Mega Evolutions pela cidade, vença Urbain/Taunie em Centrico Plaza e resolva a crise da Prism Tower (Ange).',
      category: 'História',
      version: 'ambas',
      chapterId: 'za-cap-07',
      tip: 'No combate climático em Centrico Plaza, Urbain/Taunie usam os dois iniciais que você não escolheu e Mega Evoluem no final — prepare cobertura contra os três tipos!',
    },
    {
      id: 'za-obj-hist-postgame',
      title: 'Completar o pós-jogo de Lumiose City',
      description:
        'Receba o Lucario especial de Korrina/AZ no Hotel Z (junto da Judge Function), libere a Wild Zone 20 em Centrico Plaza e conclua toda a linha pós-créditos do Infinite Z-A Royale com L.',
      category: 'História',
      version: 'ambas',
      chapterId: 'za-cap-08',
      tip: 'Após assistir aos créditos, pegue a Pokébola sobre a mesa do quarto no Hotel Z antes de seguir para Centrico Plaza.',
    },

    // Pokédex (2)
    {
      id: 'za-obj-dex-lumiose',
      title: 'Completar a Pokédex de Lumiose (232 registros)',
      description:
        'Capture e evolua todas as 232 espécies catalogadas na Pokédex de Lumiose (#001 Chikorita a #232 Mewtwo), incluindo as formas de evolução por troca/item e todas as Wild Zones.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'za-cap-09',
      tip: 'A Wild Zone 20 e as missões pós-jogo liberam os encontros raros finais, enquanto Diancie (#231) e Mewtwo (#232) fecham os 232 registros totais.',
    },
    {
      id: 'za-obj-dex-shinycharm',
      title: 'Conquistar o Shiny Charm com a Mable',
      description:
        'Registre todas as 230 espécies base exigidas da Pokédex de Lumiose (Diancie e Mewtwo são extras) e conclua os níveis de pesquisa da Mable para receber o Shiny Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'za-cap-09',
      tip: 'Use os Canari Plushes verdes da Racine Construction para elevar muito sua taxa de captura em Wild Zones avançadas e Alpha Pokémon.',
    },

    // Lendários (5)
    {
      id: 'za-obj-leg-xerneas',
      title: 'Capturar Xerneas (Missão Principal 40)',
      description:
        'Converse com Mable no pós-jogo, derrote ou capture os 3 Alphas anômalos (Steelix na WZ 3, Gallade na WZ 5 e Pangoro na WZ 9) e capture Xerneas na Wild Zone 11.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'za-cap-08',
      tip: 'Xerneas aparece no Nv. 75 com tipo Fada puro — leve ataques de Aço ou Veneno e Timer/Ultra Balls.',
    },
    {
      id: 'za-obj-leg-yveltal',
      title: 'Capturar Yveltal (Missão Principal 41)',
      description:
        'Fale com Grisham e Griselle no Nouveau Café, investigue na Quasartico Inc., contenha as anomalias energéticas e capture Yveltal no pós-jogo.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'za-cap-08',
      tip: 'Yveltal (Noturno/Voador) bate forte com Oblivion Wing — leve Pokémon Elétrico, Pedra, Gelo ou Fada resistentes.',
    },
    {
      id: 'za-obj-leg-zygarde',
      title: 'Capturar Zygarde e registrar suas formas (10%, 50%, Completa e Mega)',
      description:
        'Após capturar Xerneas e Yveltal e derrotar L no Hotel Z, enfrente Zygarde em sua batalha multifásica de pós-jogo (Nv. 80+) e obtenha sua forma Completa e Mega Evolução.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'za-cap-09',
      tip: 'Zygarde sofre dano 4x para Gelo! Leve golpes especiais de Gelo e poções máximas para aguentar as trocas de fase.',
    },
    {
      id: 'za-obj-leg-diancie-mewtwo',
      title: 'Capturar Diancie e Mewtwo no pós-jogo',
      description:
        'Conclua as linhas secundárias de lendários/míticos extras do pós-jogo em Lumiose para capturar Diancie (#231) e Mewtwo (#232) com suas respectivas Mega Stones.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'za-cap-09',
      tip: 'Mewtwo possui acesso às duas Mega Evoluções (Mega Mewtwo X e Mega Mewtwo Y) para ampliar sua Mega Dex.',
    },
    {
      id: 'za-obj-leg-floette',
      title: 'Desbloquear Eternal Flower Floette e a Floettite',
      description:
        'Avance pelas lutas do Infinite Z-A Royale até atingir a marca de 15 vitórias no pós-jogo para liberar o encontro/missão de Eternal Flower Floette e sua Mega Stone exclusiva.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'za-cap-09',
      tip: 'Aproveite o Gold Canari Plush enquanto acumula as 15 vitórias no Infinite Z-A Royale para encher o cofre de Pokédólares.',
    },

    // Batalha (2)
    {
      id: 'za-obj-bat-ranka',
      title: 'Alcançar o Rank A no Z-A Royale',
      description:
        'Suba do Rank Z até o Rank A vencendo as partidas noturnas de promoção pelas zonas de batalha de Lumiose City e superando todos os treinadores de elite.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'za-cap-07',
      tip: 'Atingir o Rank E desbloqueia o Roto-Glide com Urbain — essencial tanto para exploração quanto para alcançar novos oponentes nos telhados.',
    },
    {
      id: 'za-obj-bat-rematches',
      title: 'Vencer as revanches do pós-jogo no Infinite Z-A Royale',
      description:
        'Conclua as partidas de alto nível do Infinite Z-A Royale e derrote L (equipe Nv. 80+) e os desafiantes recorrentes de Lumiose.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'za-cap-09',
      tip: 'Use a Judge Function liberada no quarto de hotel para selecionar e treinar seu time ideal com IVs altos e Mega Evoluções estratégicas.',
    },

    // Coleção e extras (4)
    {
      id: 'za-obj-ext-sidemissions',
      title: 'Concluir todas as missões secundárias de Lumiose',
      description:
        'Atenda a todos os pedidos e Side Missions dos moradores nos 5 setores de Lumiose (Vert, Bleu, Magenta, Rouge e Jaune), liberando Pokémon presentes, TMs e Mega Stones extras.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'za-cap-08',
      tip: 'Várias missões secundárias só aparecem após avançar no Rank do Z-A Royale ou desbloquear o Roto-Glide e os Holo-vators.',
    },
    {
      id: 'za-obj-ext-megastones',
      title: 'Reunir todas as Mega Stones e registrar Mega Evoluções',
      description:
        'Troque Mega Shards na Quasartico Inc., compre pedras no Stone Emporium e derrote Rogue Megas para completar o registro de Mega Evoluções disponíveis.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'za-cap-06',
      tip: 'O Pink Canari Plush aumenta a quantidade de Mega Shards dropados ao quebrar cristais pela cidade, acelerando muito a compra das pedras.',
    },
    {
      id: 'za-obj-ext-collectibles',
      title: 'Coletar os 100 Colorful Screws e maximizar os Canari Plushes',
      description:
        'Explore telhados, andaimes e percursos com Holo-vators e Roto-Glide para encontrar todos os 100 Colorful Screws e evoluir os Canari Plushes na Racine Construction.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'za-cap-04',
      tip: 'Deixe os parafusos mais altos para depois de liberar o Roto-Glide no Rank E; priorize primeiro o Red Plush (EXP) e o Green Plush (Captura).',
    },
    {
      id: 'za-obj-ext-megadimension',
      title: 'Concluir a DLC Mega Dimension (Hyperspace Lumiose)',
      description:
        'Prepare donuts com Ansha e Hoopa no Hotel Z para explorar as Hyperspace Wild Zones (1 a 5 estrelas), vencer os chefes dimensionais e obter as Mega Stones e Orbs Primal da expansão.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'za-cap-10',
      tip: 'Os desafios Hyperspace chegam até Nv. 105–200 e trazem Mega Stones exclusivas (Absolite Z, Staraptite, Raichunite X/Y, Lucarionite Z) além dos Red/Blue Orbs de Groudon e Kyogre.',
    },
  ];
}
