import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const LGPE_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Batalha',
  'Coleção e extras',
];

export function getLgpeObjectives(gameId: string): GameObjective[] {
  const isEevee = gameId === 'letsgoeevee';
  const partnerName = isEevee ? 'Eevee' : 'Pikachu';
  const exclList = isEevee
    ? 'Bellsprout, Vulpix, Meowth, Ekans, Koffing e Pinsir'
    : 'Oddish, Sandshrew, Growlithe, Grimer, Mankey e Scyther';

  return [
    // História (4)
    {
      id: 'lgpe-obj-hist-gyms',
      title: 'Conquistar os 8 Ginásios de Kanto',
      description:
        'Derrote Brock, Misty, Lt. Surge, Erika, Koga, Sabrina, Blaine e Giovanni para reunir as 8 insígnias da Liga de Kanto.',
      category: 'História',
      version: 'ambas',
      chapterId: 'lgpe-cap-09',
      tip: 'Em Let’s Go você pode desafiar Koga e Sabrina na ordem que preferir; lembre-se dos requisitos de entrada de alguns ginásios (ex.: mostrar um Pokémon de Planta/Água ou 50 capturas para Koga).',
    },
    {
      id: 'lgpe-obj-hist-rocket',
      title: 'Derrotar a Team Rocket em Celadon, Lavender e Silph Co.',
      description:
        'Impeça Jessie, James, Archer e Giovanni no Rocket Game Corner (Celadon), resgate Mr. Fuji na Pokémon Tower (Lavender) e liberte a Silph Co. em Saffron City.',
      category: 'História',
      version: 'ambas',
      chapterId: 'lgpe-cap-07',
      tip: 'O presidente da Silph Co. entrega a Master Ball após derrotar Giovanni no último andar — guarde-a para Mewtwo ou deixe-a de reserva!',
    },
    {
      id: 'lgpe-obj-hist-league',
      title: 'Vencer a Elite Four e o Campeão rival Trace',
      description:
        'Supere Lorelei, Bruno, Agatha, Lance e seu rival Campeão Trace no Indigo Plateau para entrar no Hall of Fame de Kanto.',
      category: 'História',
      version: 'ambas',
      chapterId: 'lgpe-cap-10',
      tip: 'Elétrico e Pedra ajudam contra Lorelei; Gelo (Ice Beam) e Fada derrubam os Dragões de Lance; Trace usa Mega Pidgeot além da evolução oposta de Pikachu/Eevee.',
    },
    {
      id: 'lgpe-obj-hist-rematches',
      title: 'Vencer a revanche dos Líderes de Ginásio',
      description:
        'Após entrar no Hall of Fame, desafie diariamente Brock, Misty, Lt. Surge, Erika, Koga, Sabrina, Blaine e Blue em seus ginásios com times reforçados.',
      category: 'História',
      version: 'ambas',
      chapterId: 'lgpe-cap-11',
      tip: 'Blue assume o Ginásio de Viridian no pós-game e vários líderes usam Mega Evoluções na revanche (Nv. 56–68)!',
    },

    // Pokédex (3)
    {
      id: 'lgpe-obj-dex-kanto',
      title: 'Completar a Pokédex de Kanto (153 registros)',
      description: `Registre todas as 153 espécies da Pokédex de Let’s Go (#001 Bulbasaur a #151 Mew, além de #808 Meltan e #809 Melmetal). Exclusivos principais desta versão: ${exclList}.`,
      category: 'Pokédex',
      version: isEevee ? 'Eevee' : 'Pikachu',
      chapterId: 'lgpe-cap-12',
      tip: 'Mew, Meltan e Melmetal contam na meta de 153 da Pokédex, mas os 150 originais (#001–#150) já bastam para o diploma e o Shiny Charm!',
    },
    {
      id: 'lgpe-obj-dex-shiny',
      title: 'Obter o Shiny Charm nos Celadon Condominiums',
      description:
        'Com os 150 Pokémon não-míticos de Kanto registrados (#001–#150), converse com o diretor da Game Freak no 3º andar dos Celadon Condominiums para ganhar o Shiny Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'lgpe-cap-12',
      tip: 'O Shiny Charm combinado com Catch Combo 31+ e Lure reduz drasticamente a chance de encontro Shiny para 1 em 273!',
    },
    {
      id: 'lgpe-obj-dex-alolan',
      title: 'Registrar todas as formas de Alola em Kanto',
      description:
        'Realize todas as trocas internas com NPCs nos Centros Pokémon de Kanto para obter Rattata, Raichu, Sandshrew/Vulpix (conforme a versão), Diglett, Meowth/Grimer (conforme a versão), Geodude, Marowak e Exeggutor de Alola.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'lgpe-cap-12',
      tip: 'As trocas são ilimitadas! Você pode repetir várias vezes para evoluir Rattata, Diglett, Geodude e Sandshrew/Vulpix/Meowth/Grimer de Alola.',
    },

    // Lendários (5)
    {
      id: 'lgpe-obj-leg-articuno',
      title: 'Capturar Articuno nas Seafoam Islands',
      description:
        'Empurre as pedras com Secret Technique Strong Push para conter as correntes da Rota 20, derrote Articuno (Nv. 50) dentro dos 5 minutos e capture-o.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'lgpe-cap-08',
      tip: 'Em Let’s Go você precisa derrotar o lendário em batalha antes de iniciar a tela de captura! Use Pedra, Fogo ou Elétrico para vencer rápido.',
    },
    {
      id: 'lgpe-obj-leg-zapdos',
      title: 'Capturar Zapdos na Power Plant',
      description:
        'Use Secret Technique Sea Skim na Rota 10 ao norte de Rock Tunnel, atravesse a Power Plant e vença/capture Zapdos (Nv. 50).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'lgpe-cap-08',
      tip: 'Aves lendárias derrotadas (ou que fugiram) reaparecem como encontros raríssimos no céu com Catch Combo alto, mas salve antes para garantir no encontro estático!',
    },
    {
      id: 'lgpe-obj-leg-moltres',
      title: 'Capturar Moltres na Victory Road',
      description:
        'Resolva os interruptores com pedras dentro da Victory Road (Rota 23), vença a batalha contra Moltres (Nv. 50) e capture-o.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'lgpe-cap-10',
      tip: 'Golpes de Pedra causam dano 4x contra Moltres (Fogo/Voador).',
    },
    {
      id: 'lgpe-obj-leg-mewtwo',
      title: 'Capturar Mewtwo na Cerulean Cave',
      description:
        'Após vencer a Liga Pokémon, acesse a Cerulean Cave ao norte de Cerulean City, vença Mewtwo (Nv. 70) e capture-o para liberar a sequência com Green.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'lgpe-cap-11',
      tip: 'Mewtwo abre a luta com Amnesia/Barrier e Recover — leve Noturno, Fantasma ou Inseto bem treinado (ou Toxic) e aproveite itens no chão brilhante da caverna!',
    },
    {
      id: 'lgpe-obj-leg-meltan',
      title: 'Obter Meltan e Melmetal (Pokémon GO / GO Park)',
      description:
        'Envie um Pokémon do Pokémon GO para o GO Park Complex em Fuchsia City para receber a Mystery Box, capturar Meltan e transferir Meltan e Melmetal para o jogo.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'lgpe-cap-12',
      tip: 'Meltan só evolui para Melmetal dentro do Pokémon GO (400 Meltan Candies), sendo depois transferido pronto para o GO Park de Let’s Go!',
    },

    // Batalha (2)
    {
      id: 'lgpe-obj-bat-masters',
      title: 'Vencer todos os Master Trainers de Kanto',
      description:
        'Após entrar no Hall of Fame, desafie os Master Trainers (1 por espécie da Pokédex) em duelos 1x1 sem itens em bolsa para conquistar seus títulos.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'lgpe-cap-11',
      tip: 'Use Candies (especialmente Mighty/Quick/Species Candies obtidos com Catch Combos) para fortalecer rapidamente os stats do Pokémon exigido.',
    },
    {
      id: 'lgpe-obj-bat-legends',
      title: 'Derrotar os treinadores especiais Green, Blue e Red',
      description:
        'Enfrente Green na Cerulean Cave (após capturar Mewtwo), Blue no Ginásio de Viridian no pós-game e Red fora do Indigo Plateau (após vencer 6 Master Trainers).',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'lgpe-cap-11',
      tip: 'Red está com time Nv. 85 (Pikachu, Venusaur, Charizard, Blastoise, Lapras e Snorlax) e lhe dá o título de Battle Master ao ser vencido!',
    },

    // Coleção e extras (3)
    {
      id: 'lgpe-obj-col-megastones',
      title: 'Coletar todas as Mega Stones disponíveis',
      description:
        'Pegue a Key Stone e Venusaurite, Charizardite X/Y e Blastoisinite com Blue após a Silph Co., além das demais Mega Stones à venda no Indigo Plateau após a Liga e com Green (Mewtwonite X/Y).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'lgpe-cap-10',
      tip: 'As duas Mewtwonites (X e Y) são entregues por Green na Cerulean Cave imediatamente após você derrotá-la pela primeira vez!',
    },
    {
      id: 'lgpe-obj-col-combo',
      title: 'Alcançar Catch Combo máximo (31+ seguidos)',
      description:
        'Capture 31 ou mais Pokémon da mesma espécie em sequência (sem deixar escapar nem capturar outra espécie) para garantir 4+ IVs perfeitos e maior taxa Shiny.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'lgpe-cap-12',
      tip: 'Se o Pokémon fizer a animação de ameaça sem o círculo fechar ou ameaçar fugir (segundo grito diferente), fuja você primeiro antes que ele escape para não quebrar o combo!',
    },
    {
      id: 'lgpe-obj-col-partnermoves',
      title: `Aprender todos os movimentos exclusivos do Parceiro ${partnerName}`,
      description: isEevee
        ? 'Fale com o Move Tutor (Tamer) nos Centros Pokémon de Cerulean, Celadon e Fuchsia para ensinar os golpes exclusivos do Eevee: Bouncy Bubble, Buzzy Buzz, Sizzly Slide, Glitzy Glow, Baddy Bad, Sappy Seed, Freezy Frost e Sparkly Swirl!'
        : 'Fale com o Move Tutor (Tamer) nos Centros Pokémon de Cerulean, Celadon e Fuchsia para ensinar os golpes exclusivos do Pikachu: Zippy Zap, Splishy Splash e Floaty Fall!',
      category: 'Coleção e extras',
      version: isEevee ? 'Eevee' : 'Pikachu',
      chapterId: 'lgpe-cap-04',
      tip: isEevee
        ? 'Os 8 golpes exclusivos do Eevee dão cobertura de quase todos os tipos e ainda curam HP, colocam Light Screen/Reflect ou curam status!'
        : 'Zippy Zap tem prioridade e acerto crítico garantido — excelente para fechar batalhas em Kanto!',
    },
  ];
}
