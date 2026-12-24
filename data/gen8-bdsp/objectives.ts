import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const BDSP_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Batalha',
  'Coleção e extras',
];

export function getBdspObjectives(gameId: string): GameObjective[] {
  const isSp = gameId === 'shiningpearl';
  const coverName = isSp ? 'Palkia' : 'Dialga';
  const coverVersion = isSp ? 'SP' : 'BD';
  const exclList = isSp
    ? 'Shieldon, Misdreavus, Glameow, Weedle, Sandshrew, Vulpix, Slowpoke, Bagon e Aves/Lugia no Ramanas Park'
    : 'Cranidos, Murkrow, Stunky, Caterpie, Ekans, Growlithe, Seel, Larvitar e Cães/Ho-Oh no Ramanas Park';

  return [
    // História (4)
    {
      id: 'bdsp-obj-hist-gyms',
      title: 'Conquistar os 8 Ginásios de Sinnoh',
      description:
        'Derrote Roark, Gardenia, Maylene, Crasher Wake, Fantina, Byron, Candice e Volkner seguindo a ordem clássica de Diamond & Pearl para liberar a Victory Road.',
      category: 'História',
      version: 'ambas',
      chapterId: 'bdsp-cap-08',
      tip: 'Em BDSP a ordem do 3º ao 5º ginásio é Maylene (Veilstone) → Crasher Wake (Pastoria) → Fantina (Hearthome), igual a Diamond & Pearl.',
    },
    {
      id: 'bdsp-obj-hist-galactic',
      title: `Derrotar a Team Galactic e enfrentar ${coverName} no Spear Pillar`,
      description: `Salve os lagos de Sinnoh, invada o QG da Team Galactic em Veilstone para obter a Master Ball e vença Cyrus no topo do Mt. Coronet diante de ${coverName}.`,
      category: 'História',
      version: coverVersion,
      chapterId: 'bdsp-cap-07',
      tip: `Lembrança de encontro perdível: você pode capturar ${coverName} logo após vencer Cyrus ou voltar depois de vencer a Liga Pokémon caso acidentalmente o derrote.`,
    },
    {
      id: 'bdsp-obj-hist-league',
      title: 'Vencer a Elite Four e a Campeã Cynthia',
      description:
        'Supere Aaron, Bertha, Flint, Lucian e a temida Campeã Cynthia na Pokémon League para entrar no Hall of Fame de Sinnoh.',
      category: 'História',
      version: 'ambas',
      chapterId: 'bdsp-cap-09',
      tip: 'Atenção redobrada em BDSP: toda a Elite Four e Cynthia usam Pokémon com IVs, EVs, Natures competitivas e Held Items (Garchomp com Yache Berry + Swords Dance!).',
    },
    {
      id: 'bdsp-obj-hist-rematch',
      title: 'Vencer a revanche reforçada da Elite Four e Cynthia',
      description:
        'Após liberar a Stark Mountain no pós-jogo (Heatran), retorne à Pokémon League para derrotar os times de revanche Nv. 70–88 da Elite Four e de Cynthia.',
      category: 'História',
      version: 'ambas',
      chapterId: 'bdsp-cap-12',
      tip: 'Há 2 revanches de dificuldade crescente: a primeira após entrar no Hall of Fame + Stark Mountain e a versão definitiva Nv. 88 (Garchomp Nv. 88) após finalizar o enredo da Stark Mountain!',
    },

    // Pokédex (3)
    {
      id: 'bdsp-obj-dex-sinnoh',
      title: 'Completar a Sinnoh Pokédex (151 registros)',
      description:
        'Veja ou capture todas as 151 espécies da Sinnoh Dex (#001 Turtwig a #151 Manaphy — os 150 primeiros bastam para a National Dex!) e mostre ao Prof. Rowan em Sandgem Town.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'bdsp-cap-10',
      tip: 'Se faltar apenas o lendário da outra capa para completar 150 vistos, converse com a avó da Cynthia em Celestic Town após a Liga para ganhar o registro "Seen" dele!',
    },
    {
      id: 'bdsp-obj-dex-national',
      title: 'Completar a National Pokédex (493 registros)',
      description: `Capture e registre todas as 493 espécies de Kanto a Sinnoh usando Grand Underground Hideaways, Swarms diários, Poké Radar, Trophy Garden e Ramanas Park. Exclusivos principais: ${exclList}.`,
      category: 'Pokédex',
      version: coverVersion,
      chapterId: 'bdsp-cap-11',
      tip: 'Você recebe Mew gratuito em Floaroma Town (com save de Let’s Go) e Jirachi (com save de Sword/Shield), além de trocar exclusivos no modo online/local.',
    },
    {
      id: 'bdsp-obj-dex-shiny',
      title: 'Obter o Shiny Charm em Valor Lakefront',
      description:
        'Com os 483 Pokémon não-míticos da National Dex capturados (míticos #151 Mew, #251 Celebi, #385 Jirachi, #386 Deoxys, #489 Phione, #490 Manaphy, #491 Darkrai, #492 Shaymin e #493 Arceus não são exigidos), fale com o diretor da Game Freak em Valor Lakefront.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'bdsp-cap-11',
      tip: 'Importante em BDSP: o Shiny Charm afeta apenas ovos (Masuda Method), não encontros selvagens nem estáticos de Ramanas Park.',
    },

    // Lendários (7)
    {
      id: 'bdsp-obj-leg-cover',
      title: `Capturar ${coverName} no Spear Pillar`,
      description: `Enfrente e capture ${coverName} (Nv. 47) no topo do Mt. Coronet após derrotar Cyrus na história principal (ou após a Liga caso tenha escapado).`,
      category: 'Lendários',
      version: coverVersion,
      chapterId: 'bdsp-cap-07',
      tip: `Não esqueça de pegar o ${isSp ? 'Lustrous Orb' : 'Adamant Orb'} atrás do altar onde ${coverName} estava!`,
    },
    {
      id: 'bdsp-obj-leg-trio',
      title: 'Capturar o Trio do Lago (Uxie, Mesprit e Azelf)',
      description:
        'Após o Spear Pillar, capture Uxie na Acuity Cavern, Azelf na Valor Cavern e persiga Mesprit errante por Sinnoh usando o aplicativo Marking Map do Pokétch.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'bdsp-cap-08',
      tip: 'Leve um Pokémon com Mean Look + False Swipe ou Fast/Quick Balls para Mesprit (não esqueça que o dano e status dele persistem entre fugas!).',
    },
    {
      id: 'bdsp-obj-leg-heatran',
      title: 'Capturar Heatran na Stark Mountain',
      description:
        'No pós-jogo da Battle Zone, ajude Buck a alcançar o centro da Stark Mountain na Rota 227, devolva a Magma Stone em Survival Area e retorne para capturar Heatran (Nv. 70).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'bdsp-cap-10',
      tip: 'Capturar/derrotar Heatran é o gatilho para liberar a revanche máxima Nv. 88 da Elite Four e Cynthia!',
    },
    {
      id: 'bdsp-obj-leg-cresselia',
      title: 'Capturar Cresselia na Fullmoon Island',
      description:
        'Fale com o garoto em pesadelo na casa do marinheiro Eldritch em Canalave City (National Dex necessária), navegue até a Fullmoon Island para obter a Lunar Wing e persiga Cresselia errante por Sinnoh.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'bdsp-cap-10',
      tip: 'Use a função Marking Map do Pokétch para rastrear Cresselia entre Canalave e Twinleaf trocando de rota rapidamente.',
    },
    {
      id: 'bdsp-obj-leg-giratina',
      title: 'Capturar Giratina na Turnback Cave',
      description:
        'Desbloqueie o Spring Path ao leste da Rota 214 após obter a National Dex, atravesse os 3 pilares aleatórios antes de 30 salas na Turnback Cave e capture Giratina (Nv. 70).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'bdsp-cap-10',
      tip: 'Depois de capturá-lo, vença o Shadow Giratina no Ramanas Park (usando a Mysterious Shard no Distortion Room) para ganhar o Griseous Orb!',
    },
    {
      id: 'bdsp-obj-leg-regigigas',
      title: 'Capturar Regigigas no Snowpoint Temple',
      description:
        'Após capturar Regirock, Regice e Registeel no Ramanas Park, leve os três no seu time até o subsolo de Snowpoint Temple (pós-National Dex) e desperte Regigigas (Nv. 70).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'bdsp-cap-11',
      tip: 'Lembre-se do puzzle de gelo no Snowpoint Temple para parar exatamente nos pilares certos até o B5F!',
    },
    {
      id: 'bdsp-obj-leg-ramanas',
      title: 'Capturar todos os Lendários do Ramanas Park',
      description: `Troque Mysterious Shards mineradas no Grand Underground por Slates no Ramanas Park (Rota 221) e capture Regirock, Regice, Registeel, Latios, Latias, Kyogre, Groudon, Rayquaza, Mewtwo e os exclusivos ${isSp ? 'Articuno, Zapdos, Moltres e Lugia' : 'Raikou, Entei, Suicune e Ho-Oh'}.`,
      category: 'Lendários',
      version: coverVersion,
      chapterId: 'bdsp-cap-11',
      tip: 'Você precisa capturar primeiro os 3 Regis (Discovery Slate) para liberar os Slates seguintes na loja do Ramanas Park!',
    },

    // Batalha (2)
    {
      id: 'bdsp-obj-bat-single',
      title: 'Vencer o Tower Tycoon Palmer na Battle Tower (Single)',
      description:
        'Alcance 21 vitórias consecutivas na Battle Tower (Battle Park) no modo Single e depois chegue à 49ª vitória para superar Palmer em sua equipe lendária e destravar o Master Class.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'bdsp-cap-12',
      tip: 'Palmer (49ª luta) usa Regigigas, Cresselia e Heatran. Times clássicos como Cloyster (Skill Link), Garchomp e Latios/Suicune funcionam muito bem!',
    },
    {
      id: 'bdsp-obj-bat-double',
      title: 'Vencer a Battle Tower em Double (Palmer / Master Class)',
      description:
        'Alcance uma sequência de vitórias vencendo os chefes da Battle Tower no formato Double Battle (inclusive Master Class Double no Rank 10).',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'bdsp-cap-12',
      tip: 'Estrelas duplas como Pelipper + Ludicolo/Kingdra (Rain) ou Cresselia + Heatran dão vitórias consistentes e Battle Points (BP) rápidos.',
    },

    // Coleção e extras (3)
    {
      id: 'bdsp-obj-ext-contests',
      title: 'Vencer os Super Contest Shows no rank Master',
      description:
        'Prepare Poffins de alto nível em Hearthome City, decore sua Capsule de Pokébola com Stickers e vença as 5 categorias (Coolness, Beauty, Cuteness, Cleverness, Toughness) + Brilliant/Shining Contest no rank Master.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'bdsp-cap-12',
      tip: 'O Brilliant/Shining Contest no rank Master exige 20 stickers brilhantes e rende uma estrela extra no seu Trainer Card!',
    },
    {
      id: 'bdsp-obj-ext-underground',
      title: 'Explorar o Grand Underground (Hideaways, Fósseis e Spiritomb)',
      description:
        'Monte sua Secret Base com estátuas para alterar spawns dos 18 Hideaways, desenterre o fóssil exclusivo da versão + Mysterious Shards e fale com 32 NPCs únicos no subterrâneo para invocar Spiritomb na Hallowed Tower (Rota 209).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'bdsp-cap-04',
      tip: 'Não conte outros jogadores — apenas os NPCs com nomes únicos espalhados pelos corredores do Grand Underground contam para os 32 necessários para Spiritomb!',
    },
    {
      id: 'bdsp-obj-ext-extras',
      title: 'Completar o pós-jogo da Battle Zone, Ribbon Syndicate e Trainer Card',
      description:
        'Explore Fight Area, Survival Area e Resort Area (Rota 225–230), obtenha o Pokeradar, conquiste fitas para entrar na casa VIP da Resort Area e adicione estrelas ao seu Trainer Card.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'bdsp-cap-12',
      tip: 'Com save de Legends: Arceus no Switch (e após capturar Arceus lá), o quarto em Twinleaf Town libera a Azure Flute para você capturar Arceus Nv. 80 no Hall of Origin de BDSP!',
    },
  ];
}
