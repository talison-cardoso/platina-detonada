import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const SV_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Batalha',
  'Conteúdo extra',
];

export function getSvObjectives(gameId: string): GameObjective[] {
  const isViolet = gameId === 'violet';
  const coverName = isViolet ? 'Miraidon' : 'Koraidon';
  const coverVersion = isViolet ? 'Violet' : 'Scarlet';
  const exclList = isViolet
    ? 'Ceruledge, Eiscue, Bagon, Misdreavus, Dreepy, Passimian e Paradox do Futuro'
    : 'Armarouge, Stonjourner, Larvitar, Drifloon, Deino, Oranguru e Paradox do Passado';

  return [
    // História (5)
    {
      id: 'sv-obj-hist-gyms',
      title: 'Conquistar os 8 Ginásios e vencer La Primera (Victory Road)',
      description:
        'Derrote Katy, Brassius, Iono, Kofu, Larry, Ryme, Tulip e Grusha, passe no teste da Elite Four (Rika, Poppy, Larry e Hassel) e vença Geeta para se tornar Campeão de Paldea e derrotar Nemona.',
      category: 'História',
      version: 'ambas',
      chapterId: 'sv-cap-19',
      tip: 'Como o mundo é aberto sem ajuste de nível, siga a ordem crescente de nível: Katy (15) → Brassius (17) → Iono (24) → Kofu (30) → Larry (36) → Ryme (42) → Tulip (45) → Grusha (48).',
    },
    {
      id: 'sv-obj-hist-teamstar',
      title: 'Concluir a rota Starfall Street (5 Bases + Cassiopeia)',
      description:
        'Infiltre-se e derrote Giacomo, Mela, Atticus, Ortega e Eri nos cinco esquadrões da Team Star, depois enfrente o Diretor Clavell e Penny (Cassiopeia) no pátio da Academia.',
      category: 'História',
      version: 'ambas',
      chapterId: 'sv-cap-18',
      tip: 'Cada base tem um Starmobile gigante (Revavroom modificado) de tipo diferente — atenção redobrada em Atticus (Veneno), Ortega (Fada) e Eri (Lutador Nv. 56)!',
    },
    {
      id: 'sv-obj-hist-titans',
      title: 'Derrotar os 5 Pokémon Titãs (Path of Legends + Arven)',
      description:
        'Junte-se a Arven para superar Klawf, Bombirdier, Orthworm, Great Tusk/Iron Treads e Dondozo & Tatsugiri, recuperando todas as Herba Mystica para Mabosstiff e vencendo Arven no Poco Path Lighthouse.',
      category: 'História',
      version: 'ambas',
      chapterId: 'sv-cap-17',
      tip: `Cada Titã vencido desbloqueia uma habilidade de locomoção em ${coverName}: Dash (Klawf), Surf (Bombirdier), High Jump (Orthworm), Glide (Quaking Earth) e Climb (False Dragon)!`,
    },
    {
      id: 'sv-obj-hist-areazero',
      title: `Completar a Área Zero e vencer o Professor (${isViolet ? 'Turo' : 'Sada'})`,
      description: `Desça até a Great Crater of Paldea com Nemona, Arven e Penny, desligue as 4 estações de pesquisa, enfrente os Paradox ${isViolet ? 'do Futuro' : 'do Passado'} e vença a batalha final com ${coverName} na forma de batalha.`,
      category: 'História',
      version: coverVersion,
      chapterId: 'sv-cap-20',
      tip: 'Durante os créditos você destrava a Forma de Batalha do seu Koraidon/Miraidon para usá-lo no time, além de liberar a captura de um segundo exemplar na caverna inferior!',
    },
    {
      id: 'sv-obj-hist-rematches',
      title: 'Vencer a revanche dos Líderes de Ginásio e o Academy Ace Tournament',
      description:
        'Após os créditos, visite os 8 ginásios para inspecioná-los em nome da Geeta (times Nv. 65+) e vença o torneio Academy Ace Tournament na recepção da Academia.',
      category: 'História',
      version: 'ambas',
      chapterId: 'sv-cap-21',
      tip: 'Vencer o primeiro Academy Ace Tournament libera Tera Raids de 5 e 6 estrelas no mapa — porta de entrada para Farm de Herba Mystica e Ability Patches!',
    },

    // Pokédex (4)
    {
      id: 'sv-obj-dex-paldea',
      title: 'Completar a Pokédex de Paldea (400 registros)',
      description: `Registre todas as 400 espécies da região de Paldea (#001 Sprigatito a #400 Miraidon). Exclusivos principais: ${exclList}.`,
      category: 'Pokédex',
      version: coverVersion,
      chapterId: 'sv-cap-21',
      tip: 'Use Union Circle para evoluir Finizen em Palafin (Nv. 38 em co-op) e também para caçar os Paradox da outra versão diretamente na Área Zero do amigo!',
    },
    {
      id: 'sv-obj-dex-shiny',
      title: 'Obter o Shiny Charm com o Prof. Jacq',
      description:
        'Com os 400 Pokémon da Paldea Dex registrados, entre na Sala de Biologia (Biology Lab) da Naranja/Uva Academy e fale com Jacq para receber o Shiny Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'sv-cap-21',
      tip: 'O Shiny Charm somado a um Sanduíche Sparkling Power Nv. 3 (Herba Mystica) e Mass Outbreak derruba a chance de Shiny para ~1 em 512!',
    },
    {
      id: 'sv-obj-dex-kitakami',
      title: 'Completar a Pokédex de Kitakami (200 registros)',
      description:
        'Registre todas as 200 espécies catalogadas em Land of Kitakami (The Teal Mask), incluindo Ursaluna Bloodmoon, Dipplin, Poltchageist e os Loyal Three.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'sv-cap-22',
      tip: 'Ao bater 150 capturas na Kitakami Dex, Perrin libera a missão fotográfica na Timeless Woods para capturar Ursaluna Bloodmoon (Nv. 70)!',
    },
    {
      id: 'sv-obj-dex-blueberry',
      title: 'Completar a Pokédex do Blueberry Academy (240 registros)',
      description:
        'Registre os Pokémon do Terarium (4 biomas com todos os iniciais de todas as gerações), além dos novos Paradox da missão da Perrin (Gouging Fire/Raging Bolt ou Iron Boulder/Iron Crown) e Terapagos.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'sv-cap-23',
      tip: 'Perrin entrega a busca dos Paradox lendários de Unova/Johto na Área Zero assim que você atingir 200 registros na Blueberry Dex!',
    },

    // Lendários (5)
    {
      id: 'sv-obj-leg-cover',
      title: `Capturar o segundo ${coverName} nas profundezas da Área Zero`,
      description: `Após concluir The Way Home, desça novamente até a Zero Lab (subindo a rampa atrás do laboratório no fundo da cratera) para capturar um segundo ${coverName} Nv. 72 negociável.`,
      category: 'Lendários',
      version: coverVersion,
      chapterId: 'sv-cap-20',
      tip: `Esse segundo ${coverName} fica em sua forma de batalha fixa, tem Nature fixa (${isViolet ? 'Modest' : 'Adamant'}) e serve para trocar pelo outro lendário de capa.`,
    },
    {
      id: 'sv-obj-leg-ruin',
      title: 'Libertar e capturar os 4 Tesouros da Ruína',
      description:
        'Arranque todas as 32 estacas coloridas escondidas pelos penhascos e ruínas de Paldea (8 roxas, 8 amarelas, 8 verdes, 8 azuis) para abrir os 4 santuários e capturar Wo-Chien, Chien-Pao, Ting-Lu e Chi-Yu.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'sv-cap-21',
      tip: 'Leve um Pokémon com False Swipe e Spore/Thunder Wave; você precisa das habilidades Climb e Glide de Koraidon/Miraidon para alcançar várias estacas!',
    },
    {
      id: 'sv-obj-leg-ogerpon',
      title: 'Capturar Ogerpon e os Loyal Three em Kitakami',
      description:
        'Conclua The Teal Mask vencendo Ogerpon na batalha final com captura 100% garantida (e suas 4 máscaras Tera: Teal, Hearthflame, Wellspring e Cornerstone) e depois retorne aos santuários para capturar Okidogi, Munkidori e Fezandipiti.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'sv-cap-22',
      tip: 'Os Loyal Three reaparecem após os créditos do DLC no Kitakami Hall, Crystal Pool e Paradise Barrens no Nv. 70!',
    },
    {
      id: 'sv-obj-leg-terapagos',
      title: 'Capturar Terapagos no núcleo da Área Zero (The Indigo Disk)',
      description:
        'Desça com Briar, Carmine e Kieran aos Underdepths de Paldea na parte II do DLC, enfrente Stellar Terapagos e realize a captura garantida com a Pokébola escolhida.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'sv-cap-23',
      tip: 'A captura de Terapagos destrava automaticamente os encontros de Snacksworth para 25 lendários de regiões anteriores (via BBQs)!',
    },
    {
      id: 'sv-obj-leg-pecharunt',
      title: 'Capturar Pecharunt no epílogo Mochi Mayhem',
      description:
        'Receba a Mythical Pecha Berry pelo Mystery Gift (Online), examine o brinquedo rosa na Peachy’s em Mossui Town após completar ambos os DLCs e Área Zero e capture Pecharunt no final do epílogo.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'sv-cap-23',
      tip: 'Após capturar Pecharunt e terminar Mochi Mayhem, converse com Kieran e Carmine na escola e libere o Coach especial no League Club Room!',
    },

    // Batalha (2)
    {
      id: 'sv-obj-bat-bb',
      title: 'Vencer a Blueberry League (BB Elite Four) e o Campeão Kieran',
      description:
        'Conclua os desafios dos biomas e derrote Crispin, Amarys, Lacey, Drayton e o Campeão da escola Kieran em batalhas Double no Blueberry Academy.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'sv-cap-23',
      tip: 'Todas as lutas do Blueberry Academy são Double Battles bem competitivas (itens, Protect, Trick Room, Tailwind) em níveis 75–87!',
    },
    {
      id: 'sv-obj-bat-bbq',
      title: 'Desbloquear todos os biomas e upgrades via BBQs (Blueberry Quests)',
      description:
        'Use o League Club Computer para gastar Blueberry Points (BP): expanda a biodiversidade dos 4 biomas (12.000 BP ao todo para desbloquear todos os iniciais) e desbloqueie os Snacks de Snacksworth.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'sv-cap-23',
      tip: 'Fazer BBQs em Grupo (Union Circle) libera Gold Quests de 400–600 BP e destrava os lendários de versão oposta com Snacksworth!',
    },

    // Conteúdo extra (3)
    {
      id: 'sv-obj-ext-teal',
      title: 'Completar a campanha The Teal Mask (DLC Parte I)',
      description:
        'Participe da excursão escolar em Mossui Town (Kitakami), explore as 3 placas com Carmine e Kieran, enfrente os Loyal Three e desvende a história real de Ogerpon.',
      category: 'Conteúdo extra',
      version: 'ambas',
      chapterId: 'sv-cap-22',
      tip: 'Você pode iniciar The Teal Mask a qualquer momento após o Treasure Hunt começar (nível ajustado: ~15–30 antes da Liga ou ~55–75 após os créditos).',
    },
    {
      id: 'sv-obj-ext-indigo',
      title: 'Completar a campanha The Indigo Disk (DLC Parte II)',
      description:
        'Ingresse na Blueberry Academy em Unova, derrote a BB League, explore o Terarium, conquiste os segredos do Stellar Tera Type e conclua a expedição final à Área Zero.',
      category: 'Conteúdo extra',
      version: 'ambas',
      chapterId: 'sv-cap-23',
      tip: 'Além de Terapagos, no clube você pode convidar Líderes de Paldea e Campeões como Special Coaches para trocas exclusivas (incluindo Shiny Blitzle com Cyrano)!',
    },
    {
      id: 'sv-obj-ext-mochi',
      title: 'Completar o epílogo Mochi Mayhem e as aulas da Academia',
      description:
        'Conclua o epílogo de Pecharunt em Kitakami, finalize as aulas e histórias de professores da Academia de Paldea e desafie todos os Snacksworth Legendaries.',
      category: 'Conteúdo extra',
      version: 'ambas',
      chapterId: 'sv-cap-23',
      tip: 'As aulas da professora Raifort (História) revelam os 4 santuários dos Tesouros da Ruína diretamente no seu mapa!',
    },
  ];
}
