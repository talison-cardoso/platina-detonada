import { WalkthroughChapter } from '@/lib/types';

export const HGSS_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'hgss-cap-01',
    number: '01',
    title: 'Escolha do Inicial',
    regionArea: 'New Bark Town → Cherrygrove City',
    recommendedLevelRange: 'Nv. 5 – 8',
    summary:
      'Comece em New Bark Town, receba seu primeiro Pokémon no laboratório do Prof. Elm, viaje até a casa do Mr. Pokémon na Rota 30 para buscar o Mystery Egg e a Pokédex do Prof. Oak, e enfrente o Rival pela primeira vez no caminho de volta.',
    beginnerNote:
      'Para iniciantes em Johto: Cyndaquil e Totodile tornam o início muito tranquilo. Se escolher Chikorita, capture um Geodude na Dark Cave ou Mareep na Rota 32 logo que possível para lidar com Falkner e Bugsy.',
    missableAlerts: [
      'Converse com sua mãe em New Bark Town após escolher o inicial para pegar a Pokégear e configurar se ela deve guardar parte do seu dinheiro.',
      'Na saída oeste de Cherrygrove City, fale com o senhor guia para receber os Running Shoes e o Town Map antes de seguir para a Rota 30.',
    ],
    steps: [
      {
        id: 'hgss-c1-s1a',
        title: 'Pegue sua bolsa com a mãe em New Bark Town',
        description:
          'Desça as escadas em casa e fale com sua mãe para receber a bolsa e liberar os menus.',
        achievementIds: ['hgss-ach-mom-package'],
      },
      {
        id: 'hgss-c1-s1',
        title: 'Escolha seu inicial no laboratório do Prof. Elm',
        description:
          'Vá ao laboratório ao lado e escolha entre Chikorita, Cyndaquil ou Totodile na máquina de Elm.',
      },
      {
        id: 'hgss-c1-s1-pokegear',
        title: 'Pegue a Pokégear com sua mãe em New Bark Town',
        description:
          'Antes de sair para a Rota 29, passe em casa para receber a Pokégear da sua mãe.',
      },
      {
        id: 'hgss-c1-s2',
        title: 'Chegue a Cherrygrove City e receba os Running Shoes',
        description:
          'Atravesse a Rota 29, cure sua equipe e fale com o Guia em Cherrygrove para ganhar os Running Shoes.',
      },
      {
        id: 'hgss-c1-s2-mapcard',
        title: 'Receba o Map Card para a Pokégear em Cherrygrove',
        description:
          'Ao concluir o tour com o Guia na saída da cidade, receba o Map Card.',
      },
      {
        id: 'hgss-c1-s3a',
        title: 'Pegue o Mystery Egg na casa do Mr. Pokémon (Rota 30)',
        description:
          'Siga ao norte pela Rota 30 (pegue a Potion no caminho) e converse com Mr. Pokémon para receber o Mystery Egg.',
      },
      {
        id: 'hgss-c1-s3',
        title: 'Receba a Pokédex do Prof. Oak na mesma casa',
        description:
          'Antes de sair da casa do Mr. Pokémon, fale com o Prof. Oak para receber a Pokédex de Johto.',
      },
      {
        id: 'hgss-c1-s4a',
        title: 'Vença o primeiro duelo contra o Rival em Cherrygrove City',
        description:
          'Na volta para New Bark Town, enfrente o garoto ruivo que roubou o inicial com vantagem de tipo sobre o seu.',
      },
      {
        id: 'hgss-c1-s4',
        title: 'Registre o nome do Rival com o Prof. Elm',
        description:
          'Relate o roubo no laboratório de New Bark Town para registrar o nome do seu Rival.',
      },
      {
        id: 'hgss-c1-s4-balls',
        title: 'Pegue 5 Pokéballs com o assistente do Prof. Elm',
        description:
          'Na saída do laboratório, fale com o assistente para receber suas primeiras 5 Pokéballs.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 16,
        name: 'Pidgey',
        types: ['Normal', 'Flying'],
        location: 'Rota 29 & Rota 30 (Dia)',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '40%',
        beginnerTip: 'Ótimo usuário inicial de Fly e excelente para enfrentar insetos em Azalea.',
        priority: 'recomendado',
      },
      {
        pokemonId: 161,
        name: 'Sentret',
        types: ['Normal'],
        location: 'Rota 29',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–3',
        rate: '40%',
        beginnerTip: 'Evolui para Furret no Nv. 15 — o melhor "HM Slave" de Johto (aprende Cut, Surf, Strength, Rock Smash).',
        priority: 'essencial',
      },
      {
        pokemonId: 163,
        name: 'Hoothoot',
        types: ['Normal', 'Flying'],
        location: 'Rota 29 & Rota 30 (Noite)',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '85%',
        beginnerTip: 'Aprende Hypnosis (ótimo para capturar Pokémon difíceis) e golpes Psíquicos contra Morty.',
        priority: 'recomendado',
      },
      {
        pokemonId: 167,
        name: 'Spinarak',
        types: ['Bug', 'Poison'],
        location: 'Rota 30 & Rota 31 (Noite)',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '30%',
        beginnerTip: 'Exclusivo de HeartGold à noite! Capture cedo para adiantar a Pokédex de Johto.',
        priority: 'recomendado',
      },
    ],
    relatedAchievementIds: ['hgss-ach-mom-package'],
  },
  {
    id: 'hgss-cap-02',
    number: '02',
    title: '1º Ginásio: Violet City',
    regionArea: 'Rota 31 → Sprout Tower → Violet City',
    recommendedLevelRange: 'Nv. 10 – 14',
    summary:
      'Capture Geodude na Dark Cave, treine na Sprout Tower para ganhar o HM05 Flash, faça a troca interna por Onix ("Rocky") em Violet City e derrote Falkner pela Zephyr Badge.',
    beginnerNote:
      'Dica de ouro para iniciantes: capture um Bellsprout na Rota 31 e troque-o por um Onix chamado "Rocky" na casa ao sudoeste do Poké Mart de Violet City. Como é um Pokémon trocado, ganha 50% mais XP e destrói os ginásios de Falkner e Bugsy!',
    missableAlerts: [
      'A captura de Geodude na Dark Cave ou a troca pelo Onix em Violet City evitam qualquer dificuldade contra Falkner e Bugsy.',
      'Após vencer Falkner, o assistente do Prof. Elm no Poké Mart de Violet entregará o Ovo de Togepi — mantenha 1 vaga livre na equipe!',
    ],
    steps: [
      {
        id: 'hgss-c2-s1a',
        title: 'Capture Bellsprout na Rota 31',
        description:
          'Garanta pelo menos um Bellsprout (ou dois, caso queira ficar com um na equipe além do que será trocado em Violet).',
      },
      {
        id: 'hgss-c2-s1',
        title: 'Capture um Geodude na entrada oeste da Dark Cave',
        description:
          'Antes de entrar em Violet City, visite a saída oeste da Dark Cave para capturar Geodude — excelente reforço contra Falkner.',
      },
      {
        id: 'hgss-c2-s2',
        title: 'Troque um Bellsprout pelo Onix "Rocky" em Violet City',
        description:
          'Na casa a sudoeste do Poké Mart de Violet City, troque um Bellsprout pelo Onix (ganha 50% mais XP e resolve os 3 primeiros ginásios).',
      },
      {
        id: 'hgss-c2-s3',
        title: 'Derrote o Ancião Li no topo da Sprout Tower',
        description:
          'Suba a torre em Violet City enfrentando os monges até vencer o Ancião Li.',
      },
      {
        id: 'hgss-c2-s3-flash',
        title: 'Receba o TM70 Flash na Sprout Tower',
        description:
          'Após vencer o Ancião Li, receba o TM70 Flash como recompensa.',
      },
      {
        id: 'hgss-c2-s4',
        title: 'Derrote Falkner no Ginásio de Violet pela Zephyr Badge',
        description:
          'Use Rock Throw (Geodude/Onix) ou ThunderShock (Mareep) para vencer Pidgey (Nv. 9) e Pidgeotto (Nv. 13).',
        achievementIds: ['hgss-ach-gym-1'],
      },
      {
        id: 'hgss-c2-s4-challenge',
        title: 'Desafio: Derrote Falkner no modo Set (Nv. ≤ 13)',
        description:
          'Ative Battle Style = SET antes da luta e vença Falkner sem nenhum Pokémon acima do nível 13.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Falkner fora das regras (modo Switch ou acima do Nv. 13), esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-gym-1-challenge'],
      },
      {
        id: 'hgss-c2-s4b',
        title: 'Pegue o Ovo de Togepi no Poké Mart de Violet City',
        description:
          'Deixe 1 vaga livre na equipe e converse com o assistente do Prof. Elm dentro do Poké Mart após vencer Falkner.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 69,
        name: 'Bellsprout',
        types: ['Grass', 'Poison'],
        location: 'Rota 31 & Rota 32',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–6',
        rate: '20%',
        beginnerTip: 'Capture 2: um para sua equipe e outro para trocar por Onix em Violet City!',
        priority: 'essencial',
      },
      {
        pokemonId: 74,
        name: 'Geodude',
        types: ['Rock', 'Ground'],
        location: 'Dark Cave (Entrada Oeste)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 2–4',
        rate: '60%',
        beginnerTip: 'Resistente e resolve facilmente Falkner, Bugsy e até a Miltank da Whitney.',
        priority: 'essencial',
      },
      {
        pokemonId: 95,
        name: 'Onix',
        types: ['Rock', 'Ground'],
        location: 'Violet City (Casa Sudoeste)',
        method: 'Troca no Jogo',
        levelRange: 'Igual ao Bellsprout',
        rate: 'Troca',
        beginnerTip: 'Apelido Rocky — ganha XP bônus e vence os 3 primeiros ginásios com golpes de Pedra.',
        priority: 'essencial',
      },
      {
        pokemonId: 179,
        name: 'Mareep',
        types: ['Electric'],
        location: 'Rota 32 (Sul de Violet)',
        method: 'Grama Alta',
        levelRange: 'Nv. 6',
        rate: '20%',
        beginnerTip: 'Um dos melhores Pokémon de Johto! Evolui para Flaaffy (Nv. 15) e Ampharos (Nv. 30).',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Falkner',
      city: 'Violet City',
      badgeName: 'Zephyr Badge',
      specialty: 'Voador (Flying)',
      recommendedLevel: 13,
      acePokemon: 'Pidgeotto (Nv. 13)',
      teamPokemon: [
        {
          pokemonId: 16,
          name: 'Pidgey',
          level: 9,
          types: ['Normal', 'Flying'],
          moves: 'Tackle · Sand-Attack',
          tip: 'Use para testar seu dano; cuidado apenas se ele baixar sua precisão com Sand-Attack.',
        },
        {
          pokemonId: 17,
          name: 'Pidgeotto',
          level: 13,
          types: ['Normal', 'Flying'],
          moves: 'Gust · Roost · Tackle',
          tip: 'Usa Roost para recuperar 50% do HP! Bata forte com Rock Throw (Geodude/Onix) ou ThunderShock (Mareep).',
        },
      ],
      beginnerCounters: ['Onix (Rocky)', 'Geodude (Rock Throw)', 'Mareep (ThunderShock)'],
      tactic:
        'Pidgeotto usa Roost para curar metade do HP. Use Rock Throw com Geodude/Onix ou ThunderShock com Mareep para derrubá-lo em 2 golpes antes que ele abuse de Sand-Attack.',
    },
    relatedAchievementIds: ['hgss-ach-gym-1', 'hgss-ach-gym-1-challenge'],
  },
  {
    id: 'hgss-cap-03',
    number: '03',
    title: '2º Ginásio: Azalea Town',
    regionArea: 'Rota 32 → Union Cave → Azalea Town',
    recommendedLevelRange: 'Nv. 15 – 18',
    summary:
      'Desça a Rota 32 (pegue o Miracle Seed e a Old Rod), passe pelas Ruins of Alph e pela Union Cave, expulse a Equipe Rocket do Slowpoke Well com Kurt e derrote Bugsy pela Hive Badge.',
    beginnerNote:
      'Cuidado com o Scyther Nv. 17 do Bugsy! Ele usa U-turn para fugir causando dano pesado e Technician Quick Attack. Deixe Onix, Geodude ou Quilava na frente.',
    missableAlerts: [
      'Visite as Ruins of Alph e resolva o primeiro quebra-cabeça de Kabuto para abrir o Unown Report antes de seguir pela Union Cave.',
      'Pegue a Old Rod gratuitamente dentro do Centro Pokémon da Rota 32 antes de entrar na Union Cave.',
    ],
    steps: [
      {
        id: 'hgss-c3-s1a',
        title: 'Capture Mareep e Wooper na Rota 32',
        description:
          'Desça pela grama alta da Rota 32 para capturar Mareep (ótimo contra Falkner) e Wooper.',
      },
      {
        id: 'hgss-c3-s1a-rod',
        title: 'Pegue a Old Rod no Centro Pokémon da Rota 32',
        description:
          'Fale com o pescador dentro do Centro Pokémon antes da Union Cave para receber a Old Rod.',
      },
      {
        id: 'hgss-c3-s1',
        title: 'Resolva o 1º quebra-cabeça nas Ruins of Alph (Unown Report)',
        description:
          'Monte o painel de Kabuto nas ruínas a oeste de Violet/Rota 32 para liberar os Unown e o Unown Report.',
        achievementIds: ['hgss-ach-unown-report'],
      },
      {
        id: 'hgss-c3-s1-puzzles',
        title: 'Complete os quebra-cabeças restantes das Ruins of Alph',
        description:
          'Conforme liberar Surf e itens, resolva os demais painéis e câmaras secretas das Ruins of Alph.',
        achievementIds: ['hgss-ach-unown-puzzles'],
      },
      {
        id: 'hgss-c3-s2',
        title: 'Atravesse a Union Cave até Azalea Town',
        description:
          'Explore a caverna capturando Sandshrew/Zubat para a Pokédex e saia na Rota 33 rumo a Azalea Town.',
      },
      {
        id: 'hgss-c3-s3',
        title: 'Salve os Slowpokes no Slowpoke Well com Kurt',
        description:
          'Fale com Kurt na casa ao norte de Azalea para abrir o poço e derrote os capangas e o Executivo Proton da Equipe Rocket.',
      },
      {
        id: 'hgss-c3-s4',
        title: 'Derrote Bugsy no Ginásio de Azalea pela Hive Badge',
        description:
          'Use Onix/Geodude ou Quilava para derrubar o perigoso Scyther (Nv. 17) de Bugsy logo no primeiro turno.',
        achievementIds: ['hgss-ach-gym-2'],
      },
      {
        id: 'hgss-c3-s4-challenge',
        title: 'Desafio: Derrote Bugsy no modo Set (Nv. ≤ 17)',
        description:
          'Ative Battle Style = SET antes da luta e vença Bugsy sem nenhum Pokémon acima do nível 17.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Bugsy fora das regras (modo Switch ou acima do Nv. 17), esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-gym-2-challenge'],
      },
      {
        id: 'hgss-c3-s4b',
        title: 'Vença seu Rival na saída oeste rumo à Ilex Forest',
        description:
          'Cure toda a equipe no Centro Pokémon antes de tentar entrar no portão da Ilex Forest, pois o Rival interceptará você lá!',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 194,
        name: 'Wooper',
        types: ['Water', 'Ground'],
        location: 'Rota 32 & Union Cave',
        method: 'Grama Alta',
        levelRange: 'Nv. 4–6',
        rate: '20%',
        beginnerTip: 'Evolui para Quagsire no Nv. 20 — imune a Elétrico e excelente contra times de Fogo e Pedra.',
        priority: 'recomendado',
      },
      {
        pokemonId: 201,
        name: 'Unown',
        types: ['Psychic'],
        location: 'Ruins of Alph (Interior)',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 5',
        rate: '100%',
        beginnerTip: 'Resolva os 4 quebra-cabeças das câmaras para liberar todas as 26 formas no Unown Report.',
        priority: 'raro',
      },
      {
        pokemonId: 79,
        name: 'Slowpoke',
        types: ['Water', 'Psychic'],
        location: 'Slowpoke Well',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 6–8',
        rate: '15%',
        beginnerTip: 'Excelente opção tanque de Água/Psíquico caso não tenha escolhido Totodile.',
        priority: 'recomendado',
      },
      {
        pokemonId: 214,
        name: 'Heracross',
        types: ['Bug', 'Fighting'],
        location: 'Azalea Town & Rota 33 (Árvores)',
        method: 'Headbutt / Árvore',
        levelRange: 'Nv. 5–7',
        rate: '30%',
        beginnerTip: 'Disponível assim que pegar Headbutt na Ilex Forest! Um dos melhores Pokémon de todo o jogo (destrói Whitney).',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Bugsy',
      city: 'Azalea Town',
      badgeName: 'Hive Badge',
      specialty: 'Inseto (Bug)',
      recommendedLevel: 17,
      acePokemon: 'Scyther (Nv. 17)',
      teamPokemon: [
        {
          pokemonId: 123,
          name: 'Scyther',
          level: 17,
          types: ['Bug', 'Flying'],
          moves: 'U-turn · Quick Attack · Focus Energy',
          tip: 'Bugsy abre direto com o ás! U-turn foge após bater — use Geodude/Onix com Rock Throw (4x super eficaz) ou Quilava.',
        },
        {
          pokemonId: 11,
          name: 'Metapod',
          level: 15,
          types: ['Bug'],
          moves: 'Tackle · Harden',
          tip: 'Fácil de vencer com ataques especiais de Fogo, Voador ou Rock Throw.',
        },
        {
          pokemonId: 14,
          name: 'Kakuna',
          level: 15,
          types: ['Bug', 'Poison'],
          moves: 'Poison Sting',
          tip: 'Cuidado leve com envenenamento; ataques de Fogo ou Pedra derrotam rápido.',
        },
      ],
      beginnerCounters: ['Geodude / Onix (Rock Throw)', 'Quilava (Flame Wheel)', 'Pidgeotto / Zubat'],
      tactic:
        'Scyther começa na frente com U-turn. Se usar Geodude/Onix, o U-turn não faz quase nenhum dano e seu Rock Throw (4x super eficaz) derruba o Scyther em 1 golpe.',
    },
    relatedAchievementIds: ['hgss-ach-gym-2', 'hgss-ach-gym-2-challenge', 'hgss-ach-unown-puzzles', 'hgss-ach-unown-report'],
  },
  {
    id: 'hgss-cap-04',
    number: '04',
    title: '3º Ginásio: Goldenrod City',
    regionArea: 'Ilex Forest → Rota 34 → Goldenrod City',
    recommendedLevelRange: 'Nv. 18 – 22',
    summary:
      'Encontre os Farfetch’d na Ilex Forest para ganhar o HM01 Cut, pegue o Move Tutor de Headbutt, receba a Bicicleta e o Radio Card em Goldenrod City e vença o famoso Miltank da Whitney.',
    beginnerNote:
      'Use Headbutt nas árvores de Azalea para capturar um Heracross (Nv. 19 Brick Break) ou troque um Drowzee por Machop no 5º andar do Goldenrod Dept. Store. Ambos derrubam o Miltank de Whitney sem sofrer com Attract se forem fêmeas ou com golpes Lutadores!',
    missableAlerts: [
      'Não deixe de falar com o tutor de Headbutt no centro da Ilex Forest para poder capturar Heracross e Pineco nas árvores.',
      'Após vencer Whitney, pegue a SquirtBottle na Flower Shop (ao lado do ginásio) — item obrigatório para remover o Sudowoodo da Rota 36.',
    ],
    steps: [
      {
        id: 'hgss-c4-s1a',
        title: 'Recupere os dois Farfetch’d na Ilex Forest',
        description:
          'Pise nos gravetos para virar os dois Farfetch’d na direção do aprendiz na Ilex Forest.',
      },
      {
        id: 'hgss-c4-s1a-cut',
        title: 'Receba o HM01 Cut com o mestre carvoeiro',
        description:
          'Após devolver os Farfetch’d, fale com o mestre carvoeiro em Ilex Forest para pegar HM01 Cut.',
      },
      {
        id: 'hgss-c4-s1',
        title: 'Aprenda Headbutt com o tutor na Ilex Forest',
        description:
          'Converse com o homem perto das árvores no centro da floresta para ensinar Headbutt e liberar Heracross nas árvores de Azalea.',
      },
      {
        id: 'hgss-c4-s2a',
        title: 'Retire a Bicicleta grátis na Bike Shop de Goldenrod City',
        description:
          'Vá ao lado leste de Goldenrod City e converse com o dono da loja para receber sua Bicicleta sem custo.',
      },
      {
        id: 'hgss-c4-s2',
        title: 'Responda o quiz da Radio Tower e ganhe o Radio Card',
        description:
          'No térreo da Radio Tower em Goldenrod, responda ao balcão da direita na ordem: Sim, Sim, Não, Sim, Não.',
      },
      {
        id: 'hgss-c4-s3',
        title: 'Capture Drowzee (Rota 34) e troque por Machop no Shopping',
        description:
          'Troque um Drowzee pelo Machop fêmea ("Muscle") no 5º andar do Goldenrod Dept. Store — ou use Heracross com Brick Break!',
      },
      {
        id: 'hgss-c4-s4',
        title: 'Derrote Whitney no Ginásio de Goldenrod pela Plain Badge',
        description:
          'Vença Clefairy e Miltank (Nv. 19) usando golpes Lutadores, depois fale com Whitney chorando para receber a insígnia.',
        achievementIds: ['hgss-ach-gym-3'],
      },
      {
        id: 'hgss-c4-s4-challenge',
        title: 'Desafio: Derrote Whitney no modo Set (Nv. ≤ 19)',
        description:
          'Ative Battle Style = SET antes da luta e vença Whitney sem nenhum Pokémon acima do nível 19.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Whitney fora das regras (modo Switch ou acima do Nv. 19), esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-gym-3-challenge'],
      },
      {
        id: 'hgss-c4-s4b',
        title: 'Pegue a SquirtBottle na Flower Shop de Goldenrod',
        description:
          'Após conquistar a Plain Badge, entre na loja de flores ao lado direito do ginásio para receber o regador obrigatório.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 96,
        name: 'Drowzee',
        types: ['Psychic'],
        location: 'Rota 34 & Rota 35',
        method: 'Grama Alta',
        levelRange: 'Nv. 10–12',
        rate: '30%',
        beginnerTip: 'Serve para trocar pelo Machop fêmea (Muscle) no shopping de Goldenrod — excelente contra Whitney!',
        priority: 'essencial',
      },
      {
        pokemonId: 66,
        name: 'Machop',
        types: ['Fighting'],
        location: 'Goldenrod Dept. Store (5º Andar)',
        method: 'Troca no Jogo',
        levelRange: 'Igual ao Drowzee',
        rate: 'Troca',
        beginnerTip: 'Vem fêmea (imune ao Attract da Miltank!) e com Low Kick/Karate Chop.',
        priority: 'essencial',
      },
      {
        pokemonId: 63,
        name: 'Abra',
        types: ['Psychic'],
        location: 'Rota 34 & Rota 35',
        method: 'Grama Alta',
        levelRange: 'Nv. 10–12',
        rate: '10%',
        beginnerTip: 'Use Quick Ball ou Great Ball logo no Turno 1 antes que use Teleport!',
        priority: 'recomendado',
      },
      {
        pokemonId: 133,
        name: 'Eevee',
        types: ['Normal'],
        location: 'Goldenrod City (Casa do Bill)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: 'Único',
        beginnerTip: 'Após encontrar Bill no Centro Pokémon de Ecruteak, volte à casa dele em Goldenrod para pegar Eevee (evolua para Espeon ou Umbreon).',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Whitney',
      city: 'Goldenrod City',
      badgeName: 'Plain Badge',
      specialty: 'Normal',
      recommendedLevel: 20,
      acePokemon: 'Miltank (Nv. 19)',
      teamPokemon: [
        {
          pokemonId: 35,
          name: 'Clefairy',
          level: 17,
          types: ['Normal'],
          moves: 'Metronome · Encore · DoubleSlap',
          tip: 'Evite repetir golpes de status por causa do Encore; derrube rápido antes de Miltank entrar.',
        },
        {
          pokemonId: 241,
          name: 'Miltank',
          level: 19,
          types: ['Normal'],
          moves: 'Stomp · Rollout · Attract · Milk Drink',
          tip: 'Tem Scrappy (acerta Fantasmas!) e Attract em machos. Use Machop fêmea (troca em Goldenrod) ou Heracross com Brick Break!',
        },
      ],
      beginnerCounters: ['Machop fêmea (Muscle)', 'Heracross (Brick Break Nv. 19)', 'Geodude / Onix'],
      tactic:
        'Miltank tem Scrappy (acerta Fantasmas!), Stomp e Rollout que dobra de dano a cada turno. Use Pokémon Lutador fêmea ou use Sand-Attack/Smokescreen com um tanque antes de bater com Brick Break/Low Kick.',
    },
    relatedAchievementIds: ['hgss-ach-gym-3', 'hgss-ach-gym-3-challenge', 'hgss-ach-goldenrod-herb', 'hgss-ach-haircut'],
  },
  {
    id: 'hgss-cap-05',
    number: '05',
    title: '4º Ginásio: Ecruteak City',
    regionArea: 'National Park → Rota 36–37 → Ecruteak City',
    recommendedLevelRange: 'Nv. 23 – 26',
    summary:
      'Participe do Bug-Catching Contest no National Park, capture o Sudowoodo na Rota 36 usando a SquirtBottle, desperte Entei, Raikou e Suicune na Burned Tower e derrote Morty pela Fog Badge.',
    beginnerNote:
      'Na Burned Tower você enfrentará seu Rival e liberará os três Cães Lendários pelo mapa de Johto. Antes de sair de Ecruteak, ajude a Kimono Girl no Dance Theater para receber o importantíssimo HM03 Surf!',
    missableAlerts: [
      'Sudowoodo na Rota 36 é encontro único! Salve o jogo antes de usar a SquirtBottle caso queira garantir a captura.',
      'Após vencer Morty, entre no Dance Theater de Ecruteak e derrote o capanga Rocket para ganhar o HM03 Surf.',
    ],
    steps: [
      {
        id: 'hgss-c5-s1a',
        title: 'Explore o National Park (e o Bug-Catching Contest)',
        description:
          'Suba pela Rota 35 até o parque (às terças, quintas e sábados acontece o concurso de insetos com chance de Scyther e Pinsir).',
        achievementIds: ['hgss-ach-bug-contest-win'],
      },
      {
        id: 'hgss-c5-s1',
        title: 'Capture Sudowoodo (Nv. 20) na Rota 36',
        description:
          'Salve antes de usar a SquirtBottle na árvore suspeita que bloqueia a bifurcação entre Goldenrod, Violet e Ecruteak.',
        isMissable: true,
        missableNote: 'Sudowoodo é encontro único — salve antes de usar a SquirtBottle.',
      },
      {
        id: 'hgss-c5-s2',
        title: 'Desperte as Feras Lendárias na Burned Tower',
        description:
          'Entre na torre em Ecruteak City, vença seu Rival e desça ao subsolo para liberar Raikou, Entei e Suicune pelo mapa.',
      },
      {
        id: 'hgss-c5-s2b',
        title: 'Encontre Bill no Centro Pokémon de Ecruteak City',
        description:
          'Converse com Bill para ativar o evento do Eevee na casa dele em Goldenrod City.',
      },
      {
        id: 'hgss-c5-s2b-eevee',
        title: 'Pegue o Eevee (Nv. 5) na casa de Bill em Goldenrod',
        description:
          'Volte até a casa de Bill em Goldenrod com 1 vaga livre na equipe para receber Eevee.',
      },
      {
        id: 'hgss-c5-s3',
        title: 'Derrote Morty no Ginásio de Ecruteak pela Fog Badge',
        description:
          'Atravesse o chão invisível seguindo os treinadores e derrote Gastly, Haunter e Gengar (Nv. 25) usando golpes Dark ou Pokémon Normal.',
        achievementIds: ['hgss-ach-gym-4'],
      },
      {
        id: 'hgss-c5-s3-challenge',
        title: 'Desafio: Derrote Morty no modo Set (Nv. ≤ 25)',
        description:
          'Ative Battle Style = SET antes da luta e vença Morty sem nenhum Pokémon acima do nível 25.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Morty fora das regras (modo Switch ou acima do Nv. 25), esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-gym-4-challenge'],
      },
      {
        id: 'hgss-c5-s4',
        title: 'Derrote o recruta Rocket no Kimono Dance Theater',
        description:
          'Entre no teatro no centro de Ecruteak e expulse o capanga que importuna a Kimono Girl.',
      },
      {
        id: 'hgss-c5-s4-surf',
        title: 'Pegue o HM03 Surf no Kimono Dance Theater',
        description:
          'Após derrotar o Rocket, fale com o senhor na plateia do teatro para receber o HM03 Surf.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 185,
        name: 'Sudowoodo',
        types: ['Rock'],
        location: 'Rota 36 (Bifurcação)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 20',
        rate: 'Único',
        beginnerTip: 'Salve antes! Embora pareça árvore, é tipo Pedra puro — enfraqueça com golpes normais ou de Planta/Água leves.',
        priority: 'essencial',
      },
      {
        pokemonId: 123,
        name: 'Scyther',
        types: ['Bug', 'Flying'],
        location: 'National Park (Ter / Qui / Sáb)',
        method: 'Concurso de Insetos',
        levelRange: 'Nv. 13–14',
        rate: '5%',
        beginnerTip: 'Capture no Bug-Catching Contest usando Sport Balls — além de vencer o prêmio (Sun Stone), é ótimo para o time!',
        priority: 'raro',
      },
      {
        pokemonId: 58,
        name: 'Growlithe',
        types: ['Fire'],
        location: 'Rota 36 & Rota 37',
        method: 'Grama Alta',
        levelRange: 'Nv. 13–15',
        rate: '25%',
        beginnerTip: 'Exclusivo de HeartGold! Excelente atacante de Fogo caso você não tenha escolhido Cyndaquil.',
        priority: 'recomendado',
      },
      {
        pokemonId: 245,
        name: 'Suicune',
        types: ['Water'],
        location: 'Burned Tower (Evento) → Kanto Rota 25',
        method: 'Estático / Lendário',
        levelRange: 'Evento',
        rate: 'Enredo',
        beginnerTip: 'Suicune não foge aleatoriamente na grama como Raikou/Entei; você o encontrará em pontos fixos até capturá-lo em Kanto.',
        priority: 'lendario',
      },
    ],
    gymStrategy: {
      leader: 'Morty',
      city: 'Ecruteak City',
      badgeName: 'Fog Badge',
      specialty: 'Fantasma (Ghost)',
      recommendedLevel: 25,
      acePokemon: 'Gengar (Nv. 25)',
      teamPokemon: [
        {
          pokemonId: 92,
          name: 'Gastly',
          level: 21,
          types: ['Ghost', 'Poison'],
          moves: 'Lick · Mean Look · Curse · Spite',
          tip: 'Frágil contra Bite/Crunch ou golpes Psíquicos; cuidado para não ficar preso com Curse.',
        },
        {
          pokemonId: 93,
          name: 'Haunter',
          level: 21,
          types: ['Ghost', 'Poison'],
          moves: 'Hypnosis · Nightmare · Curse',
          tip: 'Se dormir, ele usa Nightmare! Use Pokémon Normal/Noturno rápido ou Awakening.',
        },
        {
          pokemonId: 93,
          name: 'Haunter',
          level: 23,
          types: ['Ghost', 'Poison'],
          moves: 'Shadow Ball · Hypnosis · Mean Look',
          tip: 'Pokémon do tipo Normal (Furret, Noctowl, Raticate) são totalmente imunes a Shadow Ball!',
        },
        {
          pokemonId: 94,
          name: 'Gengar',
          level: 25,
          types: ['Ghost', 'Poison'],
          moves: 'Shadow Ball · Sucker Punch · Hypnosis',
          tip: 'Altíssima velocidade e Sucker Punch prioritário; se usar um Normal com Bite/Faint Attack (como Raticate/Noctowl), Gengar quase não consegue te ferir.',
        },
      ],
      beginnerCounters: ['Croconaw / Feraligatr (Bite/Crunch)', 'Raticate / Noctowl (Insomnia)', 'Espeon (Psybeam)'],
      tactic:
        'O Gengar de Morty é muito rápido e usa Shadow Ball + Hypnosis + Sucker Punch. Um Pokémon Normal como Furret ou Noctowl é imune a Shadow Ball, enquanto Bite/Crunch de tipo Dark vence todos os fantasmas rapidamente.',
    },
    relatedAchievementIds: ['hgss-ach-gym-4', 'hgss-ach-gym-4-challenge', 'hgss-ach-bug-contest-win'],
  },
  {
    id: 'hgss-cap-06',
    number: '06',
    title: '5º Ginásio: Cianwood City',
    regionArea: 'Rota 38–39 → Olivine → Rota 40–41 → Cianwood',
    recommendedLevelRange: 'Nv. 27 – 31',
    summary:
      'Atravesse as rotas a oeste de Ecruteak (ajude o Miltank da MooMoo Farm com Oran Berries), suba o farol de Olivine para falar com Jasmine, navegue até Cianwood City, pegue o SecretPotion e vença Chuck.',
    beginnerNote:
      'Na casa norte de Cianwood você ganha um Shuckle de empréstimo (opcional, devolva depois se quiser, mas conta para Pokédex) e enfrenta Suicune pela primeira vez na praia norte da cidade!',
    missableAlerts: [
      'Após derrotar Chuck, fale com a esposa dele na porta do ginásio para receber o HM02 Fly!',
      'Não esqueça de pegar o SecretPotion na farmácia ao sul de Cianwood antes de voar de volta para Olivine.',
    ],
    steps: [
      {
        id: 'hgss-c6-s1',
        title: 'Passe pelas Rotas 38–39 e cure o Miltank da MooMoo Farm',
        description:
          'Entregue 7 Oran Berries ao Miltank doente no celeiro da Rota 39 para liberar a compra de Moomoo Milk (100 HP por $500).',
        achievementIds: ['hgss-ach-moomoo-milk'],
      },
      {
        id: 'hgss-c6-s2a',
        title: 'Pegue a Good Rod em Olivine City',
        description:
          'Entre na casa logo à esquerda do Centro Pokémon de Olivine City e fale com o pescador para receber a Good Rod.',
      },
      {
        id: 'hgss-c6-s2',
        title: 'Suba o Glitter Lighthouse em Olivine e fale com Jasmine',
        description:
          'Chegue ao topo do farol para descobrir que o Ampharos "Amphy" está doente e precisa de remédio vindo de Cianwood.',
      },
      {
        id: 'hgss-c6-s3a',
        title: 'Navegue com Surf pelas Rotas 40–41 até Cianwood City',
        description:
          'Use Surf na praia de Olivine rumo a sudoeste até Cianwood (aproveite para encontrar Suicune na ponta norte da cidade).',
      },
      {
        id: 'hgss-c6-s3',
        title: 'Retire o SecretPotion na farmácia de Cianwood City',
        description:
          'Entre na farmácia ao extremo sul de Cianwood City e receba gratuitamente o SecretPotion para curar Amphy.',
      },
      {
        id: 'hgss-c6-s4',
        title: 'Derrote Chuck no Ginásio de Cianwood pela Storm Badge',
        description:
          'Feche a válvula da cachoeira no topo da escada para chamar a atenção de Chuck e vença Primeape e Poliwrath (Nv. 31).',
        achievementIds: ['hgss-ach-gym-5'],
      },
      {
        id: 'hgss-c6-s4-challenge',
        title: 'Desafio: Derrote Chuck no modo Set (Nv. ≤ 31)',
        description:
          'Ative Battle Style = SET antes da luta e vença Chuck sem nenhum Pokémon acima do nível 31.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Chuck fora das regras (modo Switch ou acima do Nv. 31), esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-gym-5-challenge'],
      },
      {
        id: 'hgss-c6-s4b',
        title: 'Fale com a esposa de Chuck fora do ginásio pelo HM02 Fly',
        description:
          'Logo ao sair vitorioso do ginásio de Cianwood, converse com a mulher na porta para ganhar o HM02 Fly.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 241,
        name: 'Miltank',
        types: ['Normal'],
        location: 'Rota 38 & Rota 39',
        method: 'Grama Alta',
        levelRange: 'Nv. 13–15',
        rate: '5%',
        beginnerTip: 'Excelente Pokémon veloz e resistente se quiser um tanque físico com Milk Drink.',
        priority: 'raro',
      },
      {
        pokemonId: 81,
        name: 'Magnemite',
        types: ['Electric', 'Steel'],
        location: 'Rota 38 & Rota 39',
        method: 'Grama Alta',
        levelRange: 'Nv. 16',
        rate: '10%',
        beginnerTip: 'Ótima opção Aço/Elétrico caso não esteja usando Ampharos.',
        priority: 'recomendado',
      },
      {
        pokemonId: 226,
        name: 'Mantine',
        types: ['Water', 'Flying'],
        location: 'Rota 41 (Surf)',
        method: 'Surf',
        levelRange: 'Nv. 20–24',
        rate: '10%',
        beginnerTip: 'Exclusivo de HeartGold nas águas da Rota 41! Muito resistente a golpes especiais.',
        priority: 'recomendado',
      },
      {
        pokemonId: 213,
        name: 'Shuckle',
        types: ['Bug', 'Rock'],
        location: 'Cianwood City (Casa Norte)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 20',
        rate: 'Único',
        beginnerTip: 'Receba o Shuckle emprestado ("Shuckie") para registrar na Pokédex; também aparece usando Rock Smash em Cianwood.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Chuck',
      city: 'Cianwood City',
      badgeName: 'Storm Badge',
      specialty: 'Lutador (Fighting)',
      recommendedLevel: 30,
      acePokemon: 'Poliwrath (Nv. 31)',
      teamPokemon: [
        {
          pokemonId: 57,
          name: 'Primeape',
          level: 29,
          types: ['Fighting'],
          moves: 'Rock Slide · Double Team · Focus Punch',
          tip: 'Não use golpes que não acertam no turno seguinte — bata direto com Voador ou Psíquico para cancelar Focus Punch.',
        },
        {
          pokemonId: 62,
          name: 'Poliwrath',
          level: 31,
          types: ['Water', 'Fighting'],
          moves: 'Hypnosis · Focus Punch · Surf · Body Slam',
          tip: 'Combo perigoso de Hypnosis + Focus Punch! Leve Chesto/Awakening e ataque com Ampharos, Espeon ou Crobat.',
        },
      ],
      beginnerCounters: ['Noctowl / Pidgeotto / Crobat (Voador)', 'Alakazam / Espeon / Slowpoke (Psíquico)', 'Ampharos (contra Poliwrath)'],
      tactic:
        'Primeape e Poliwrath usam Focus Punch após Hypnosis ou Double Team. Ataque com golpes Voadores ou Psíquicos no Turno 1 para cancelar o Focus Punch e vencer rápido.',
    },
    relatedAchievementIds: ['hgss-ach-gym-5', 'hgss-ach-gym-5-challenge', 'hgss-ach-moomoo-milk'],
  },
  {
    id: 'hgss-cap-07',
    number: '07',
    title: '6º Ginásio: Olivine City',
    regionArea: 'Olivine Lighthouse → Safari Zone → Olivine Gym',
    recommendedLevelRange: 'Nv. 32 – 35',
    summary:
      'Voe de volta para Olivine, entregue o SecretPotion para curar o Ampharos no topo do farol, libere a nova Safari Zone de Johto (Rotas 47–48) com Baoba e derrote Jasmine pela Mineral Badge.',
    beginnerNote:
      'A Safari Zone fica a oeste de Cianwood (acessível pela caverna Cliff Edge Gate). Aproveite para capturar larvas, Pokémon exclusivos de versão e treinar até o nível 35 antes de enfrentar o Steelix de Jasmine!',
    missableAlerts: [
      'Para obter o HM04 Strength, explore a Rota 42 ao sair de Ecruteak (um montanhista na entrada do Mt. Mortar entrega o HM04).',
      'Jasmine possui dois Magnemite e um Steelix (Nv. 35) com altíssima defesa física — use ataques especiais de Fogo, Água ou Terra!',
    ],
    steps: [
      {
        id: 'hgss-c7-s1',
        title: 'Voe para Olivine e entregue o SecretPotion a Jasmine no farol',
        description:
          'Use o elevador ou suba as escadas do Glitter Lighthouse para curar Amphy e fazer Jasmine retornar ao ginásio.',
      },
      {
        id: 'hgss-c7-s2a',
        title: 'Atravesse as Rotas 47–48 pela Cliff Cave até a Safari Zone',
        description:
          'Após a ligação de Baoba no Pokégear, entre na Cliff Edge Gate a oeste de Cianwood e siga pelas trilhas até o portão da Safari Zone.',
      },
      {
        id: 'hgss-c7-s2',
        title: 'Passe no teste inicial de Baoba capturando um Geodude na Safari Zone',
        description:
          'Complete a primeira prova da Safari Zone de Johto para desbloquear o parque e capturar raridades como Larvitar.',
      },
      {
        id: 'hgss-c7-s3',
        title: 'Derrote Jasmine no Ginásio de Olivine pela Mineral Badge',
        description:
          'Vença os dois Magnemite (Nv. 30) e o Steelix (Nv. 35) usando ataques Especiais de Água (Surf) ou Fogo.',
        achievementIds: ['hgss-ach-gym-6'],
      },
      {
        id: 'hgss-c7-s3-challenge',
        title: 'Desafio: Derrote Jasmine no modo Set (Nv. ≤ 35)',
        description:
          'Ative Battle Style = SET antes da luta e vença Jasmine sem nenhum Pokémon acima do nível 35.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Jasmine fora das regras (modo Switch ou acima do Nv. 35), esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-gym-6-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 246,
        name: 'Larvitar',
        types: ['Rock', 'Ground'],
        location: 'Safari Zone (Área Mountain)',
        method: 'Safari Zone',
        levelRange: 'Nv. 17',
        rate: '10%',
        beginnerTip: 'Já pode ser capturado na área Mountain da Safari Zone bem antes do Mt. Silver!',
        priority: 'raro',
      },
      {
        pokemonId: 120,
        name: 'Staryu',
        types: ['Water'],
        location: 'Rota 40 & Olivine (Good Rod à Noite)',
        method: 'Good Rod',
        levelRange: 'Nv. 20',
        rate: '30%',
        beginnerTip: 'Excelente opção de Água/Psíquico ao evoluir com Water Stone (Pokéathlon).',
        priority: 'recomendado',
      },
      {
        pokemonId: 208,
        name: 'Steelix',
        types: ['Steel', 'Ground'],
        location: 'Cliff Cave (Rota 47)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 22–24',
        rate: '2%',
        beginnerTip: 'Raro, mas aparece selvagem na Cliff Cave sem precisar de troca com Metal Coat!',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Jasmine',
      city: 'Olivine City',
      badgeName: 'Mineral Badge',
      specialty: 'Aço (Steel)',
      recommendedLevel: 35,
      acePokemon: 'Steelix (Nv. 35)',
      teamPokemon: [
        {
          pokemonId: 81,
          name: 'Magnemite',
          level: 30,
          types: ['Electric', 'Steel'],
          moves: 'Thunderbolt · Supersonic · Thunder Wave',
          tip: 'Fraco 4x contra Terra! Dig ou Magnitude derrota instantaneamente.',
        },
        {
          pokemonId: 81,
          name: 'Magnemite',
          level: 30,
          types: ['Electric', 'Steel'],
          moves: 'Thunderbolt · SonicBoom · Thunder Wave',
          tip: 'Segundo Magnemite: ataques especiais de Fogo ou Terra limpam fácil.',
        },
        {
          pokemonId: 208,
          name: 'Steelix',
          level: 35,
          types: ['Steel', 'Ground'],
          moves: 'Iron Tail · Sandstorm · Rock Throw · Screech',
          tip: 'Tem 200 de Defesa física! Use exclusivamente ataques ESPECIAIS de Água (Surf) ou Fogo (Flamethrower / Lava Plume).',
        },
      ],
      beginnerCounters: ['Typhlosion (Lava Plume/Flamethrower)', 'Feraligatr / Quagsire (Surf)', 'Growlithe / Arcanine'],
      tactic:
        'Evite golpes Físicos contra o Steelix pois ele tem 200 de Defesa base! Use Surf (Água) ou ataques especiais de Fogo/Terra para vencer em 1–2 golpes.',
    },
    relatedAchievementIds: ['hgss-ach-gym-6', 'hgss-ach-gym-6-challenge', 'hgss-ach-tentacool-gift'],
  },
  {
    id: 'hgss-cap-08',
    number: '08',
    title: '7º Ginásio: Lake of Rage & Mahogany',
    regionArea: 'Rota 42 → Lake of Rage → Rocket Hideout → Mahogany Gym',
    recommendedLevelRange: 'Nv. 32 – 36',
    summary:
      'Pegue o HM04 Strength no Mt. Mortar, capture o icônico Gyarados Vermelho (Shiny) no Lake of Rage, invada a base secreta da Team Rocket com Lance em Mahogany e vença Pryce pela Glacier Badge.',
    beginnerNote:
      'O Red Gyarados (Nv. 30) é Shiny garantido em todo save de HeartGold/SoulSilver! Use-o ou guarde na Box junto com a Red Scale (que pode ser trocada por uma Exp. Share com o Mr. Pokémon na Rota 30!).',
    missableAlerts: [
      'Não nocauteie o Red Gyarados! Após capturá-lo (ou vencê-lo), você recebe a Red Scale — leve ao Mr. Pokémon na Rota 30 para trocar pelo item Exp. Share!',
      'Dentro da base da Team Rocket em Mahogany, derrote os Electrode na sala dos geradores (capture 1 se precisar para a Pokédex antes de desligar os painéis).',
    ],
    steps: [
      {
        id: 'hgss-c8-s1',
        title: 'Pegue o HM04 Strength na entrada do Mt. Mortar',
        description:
          'Saindo a leste de Ecruteak pela Rota 42, fale com o montanhista logo na entrada do Mt. Mortar para ganhar Strength.',
      },
      {
        id: 'hgss-c8-s1-mahogany',
        title: 'Chegue a Mahogany Town pela Rota 42',
        description:
          'Siga a leste saindo do Mt. Mortar até alcançar Mahogany Town.',
      },
      {
        id: 'hgss-c8-s2',
        title: 'Salve e capture o Red Gyarados Shiny no Lake of Rage',
        description:
          'Suba pela Rota 43 até o lago, use Surf para chegar até o Gyarados Vermelho (Nv. 30) e capture-o para ganhar a Red Scale.',
        isMissable: true,
        missableNote: 'Salve antes de interagir com o Red Gyarados.',
      },
      {
        id: 'hgss-c8-s2b',
        title: 'Troque a Red Scale pela Exp. Share com o Mr. Pokémon',
        description:
          'Voe para Cherrygrove, suba até a casa do Mr. Pokémon na Rota 30 e entregue a Red Scale em troca da Exp. Share.',
      },
      {
        id: 'hgss-c8-s3a',
        title: 'Invada o Rocket Hideout em Mahogany e pegue as duas senhas',
        description:
          'Entre na loja suspeita ao norte de Mahogany com Lance e derrote os capangas/Executivos no subsolo para liberar a sala dos geradores.',
      },
      {
        id: 'hgss-c8-s3',
        title: 'Desative os Electrode na sala dos geradores do esconderijo',
        description:
          'Derrote ou capture os Electrode que alimentam o sinal de rádio para encerrar a operação da Equipe Rocket em Mahogany.',
      },
      {
        id: 'hgss-c8-s4',
        title: 'Complete o puzzle de gelo e derrote Pryce pela Glacier Badge',
        description:
          'Deslize pelas 3 salas do ginásio de Mahogany e vença Seel, Dewgong e Piloswine (Nv. 34).',
        achievementIds: ['hgss-ach-gym-7'],
      },
      {
        id: 'hgss-c8-s4-challenge',
        title: 'Desafio: Derrote Pryce no modo Set (Nv. ≤ 34)',
        description:
          'Ative Battle Style = SET antes da luta e vença Pryce sem nenhum Pokémon acima do nível 34.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Pryce fora das regras (modo Switch ou acima do Nv. 34), esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-gym-7-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 130,
        name: 'Gyarados (Shiny)',
        types: ['Water', 'Flying'],
        location: 'Lake of Rage',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 30',
        rate: 'Único',
        beginnerTip: 'Shiny garantido! Excelente usuário de Waterfall, Surf, Ice Fang e Dragon Dance para a Liga.',
        priority: 'lendario',
      },
      {
        pokemonId: 179,
        name: 'Flaaffy',
        types: ['Electric'],
        location: 'Rota 42 & Rota 43',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–17',
        rate: '30%',
        beginnerTip: 'Caso ainda não tenha capturado Mareep, pode pegar Flaaffy direto na Rota 42/43.',
        priority: 'recomendado',
      },
      {
        pokemonId: 203,
        name: 'Girafarig',
        types: ['Normal', 'Psychic'],
        location: 'Rota 43',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–16',
        rate: '30%',
        beginnerTip: 'Imune a Fantasmas e ótima opção Psíquica de velocidade intermediária.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Pryce',
      city: 'Mahogany Town',
      badgeName: 'Glacier Badge',
      specialty: 'Gelo (Ice)',
      recommendedLevel: 34,
      acePokemon: 'Piloswine (Nv. 34)',
      teamPokemon: [
        {
          pokemonId: 86,
          name: 'Seel',
          level: 30,
          types: ['Water'],
          moves: 'Icy Wind · Hail · Rest · Snore',
          tip: 'Água puro — Ampharos ou golpes Planta derrubam antes do Hail.',
        },
        {
          pokemonId: 87,
          name: 'Dewgong',
          level: 32,
          types: ['Water', 'Ice'],
          moves: 'Aurora Beam · Rest · Sleep Talk',
          tip: 'Muito resistente; golpes Elétricos (Ampharos) ou Lutadores (Heracross) vencem rápido.',
        },
        {
          pokemonId: 221,
          name: 'Piloswine',
          level: 34,
          types: ['Ice', 'Ground'],
          moves: 'Ice Fang · Mud Bomb · Blizzard · Hail',
          tip: 'Tipo Gelo/Terra é IMUNE a Elétrico! Troque Ampharos imediatamente por Surf, Fogo ou Brick Break.',
        },
      ],
      beginnerCounters: ['Ampharos / Magneton (para Seel/Dewgong)', 'Heracross / Machoke (Lutador)', 'Feraligatr / Typhlosion'],
      tactic:
        'Use ataques Elétricos ou de Planta contra Seel e Dewgong, mas troque imediatamente para Água, Fogo ou Lutador quando entrar o Piloswine (Gelo/Terra — imune a Elétrico!).',
    },
    relatedAchievementIds: ['hgss-ach-gym-7', 'hgss-ach-gym-7-challenge', 'hgss-ach-magikarp-guru'],
  },
  {
    id: 'hgss-cap-09',
    number: '09',
    title: 'Invasão da Radio Tower',
    regionArea: 'Goldenrod City → Radio Tower & Underground',
    recommendedLevelRange: 'Nv. 34 – 38',
    summary:
      'Retorne a Goldenrod City tomada pela Equipe Rocket, disfarce-se no túnel subterrâneo, derrote o Executivo Petrel pela Basement Key, enfrente o Rival no subsolo e expulse o Executivo Archer no topo da torre.',
    beginnerNote:
      'No Goldenrod Underground há dezenas de treinadores Rockets e seu Rival com equipe perto do Nv. 34 — leve Potions, Revives e Full Heals do Dept. Store antes de descer.',
    missableAlerts: [
      'A equipe do Rival no Goldenrod Underground evoluiu bastante; cure seus Pokémon antes de passar pelas portas.',
      'Ao derrotar Archer no 5º andar, o Diretor entregará a Rainbow Wing (HeartGold) ou a Silver Wing (SoulSilver)!',
    ],
    steps: [
      {
        id: 'hgss-c9-s1',
        title: 'Vista o uniforme Rocket no subterrâneo e entre na Radio Tower',
        description:
          'Desça ao túnel de Goldenrod, vista o disfarce com o fotógrafo e tente subir a torre até ser desmascarado perto das escadas.',
      },
      {
        id: 'hgss-c9-s2',
        title: 'Derrote Petrel no 5º andar para pegar a Basement Key',
        description:
          'Suba até o escritório do 5F, vença o impostor Petrel e pegue a chave da porta trancada do subterrâneo.',
      },
      {
        id: 'hgss-c9-s3a',
        title: 'Vença seu Rival no Goldenrod Underground',
        description:
          'Cure sua equipe antes de destrancar a porta no subterrâneo, pois o Rival desafiará você logo após entrar no depósito.',
      },
      {
        id: 'hgss-c9-s3',
        title: 'Acione os painéis (3 → 2 → 1) e pegue a Card Key com o Diretor',
        description:
          'Ative os interruptores azul, vermelho e verde na ordem (3 → 2 → 1) no Underground Warehouse e resgate o Diretor verdadeiro.',
      },
      {
        id: 'hgss-c9-s4',
        title: 'Derrote Ariana e Archer no topo da Radio Tower',
        description:
          'Abra a porta eletrônica no 3º andar com a Card Key e vença Ariana e Archer (Houndoom Nv. 38).',
      },
      {
        id: 'hgss-c9-s4-wing',
        title: 'Receba a Rainbow Wing (HG) ou Silver Wing (SS) do Diretor',
        description:
          'Após expulsar a Equipe Rocket da torre, receba a asa lendária da sua versão.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 82,
        name: 'Magneton',
        types: ['Electric', 'Steel'],
        location: 'Evolução de Magnemite (Nv. 30)',
        method: 'Grama Alta',
        levelRange: 'Nv. 30+',
        rate: 'Evolução',
        beginnerTip: 'Brilha contra os Zubat/Golbat/Koffing/Murkrow dos Executivos da Equipe Rocket.',
        priority: 'recomendado',
      },
    ],
    relatedAchievementIds: ['hgss-ach-bargain-shop', 'hgss-ach-lottery'],
  },
  {
    id: 'hgss-cap-10',
    number: '10',
    title: '8º Ginásio: Blackthorn City',
    regionArea: 'Rota 44 → Ice Path → Blackthorn City & Dragon’s Den',
    recommendedLevelRange: 'Nv. 38 – 42',
    summary:
      'Atravesse a Rota 44 e o labirinto gelado da Ice Path para pegar o HM07 Waterfall, vença Clair no Ginásio de Blackthorn e passe no teste do Dragon’s Den para conquistar a Rising Badge e ganhar um Dratini especial!',
    beginnerNote:
      'Para obter o Dratini com o golpe exclusivo ExtremeSpeed no Dragon’s Den: responda com respeito e compaixão às 5 perguntas do Ancião (respostas: "Amigo / Qualquer", "Estratégia", "Qualquer", "Amor / Confiança", "Ambos") e volte com 1 espaço livre na equipe!',
    missableAlerts: [
      'PERDÍVEL (Dratini com ExtremeSpeed): Se responder errado ao Ancião no Dragon’s Den, você recebe apenas um Dratini comum sem ExtremeSpeed! Salve antes de conversar com ele.',
      'Pegue o HM07 Waterfall no andar de gelo da Ice Path — sem ele você não consegue sair da caverna nem chegar à Liga Pokémon.',
    ],
    steps: [
      {
        id: 'hgss-c10-s1',
        title: 'Pegue o HM07 Waterfall na Ice Path',
        description:
          'No início da Ice Path, deslize pelos painéis de gelo para recolher o HM07 Waterfall.',
      },
      {
        id: 'hgss-c10-s1-avalanche',
        title: 'Pegue o TM72 Avalanche na Ice Path',
        description:
          'Antes de sair para Blackthorn City, desvie pelos blocos de gelo para coletar o TM72 Avalanche.',
      },
      {
        id: 'hgss-c10-s1-exit',
        title: 'Empurre as pedras e atravesse a Ice Path até Blackthorn City',
        description:
          'Use Strength para derrubar as pedras nos buracos e conclua o caminho até Blackthorn City.',
      },
      {
        id: 'hgss-c10-s2',
        title: 'Derrote Clair no Ginásio de Blackthorn City',
        description:
          'Use golpes Elétricos em Gyarados, Gelo nos Dragonair e ataques neutros fortes ou Dragão no Kingdra (Nv. 41).',
        achievementIds: ['hgss-ach-gym-8'],
      },
      {
        id: 'hgss-c10-s2-challenge',
        title: 'Desafio: Derrote Clair no modo Set (Nv. ≤ 41)',
        description:
          'Ative Battle Style = SET antes da luta e vença Clair sem nenhum Pokémon acima do nível 41.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Clair fora das regras (modo Switch ou acima do Nv. 41), esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-gym-8-challenge'],
      },
      {
        id: 'hgss-c10-s3a',
        title: 'Passe na prova do Ancião no Dragon’s Den pela Rising Badge',
        description:
          'Use Surf e Whirlpool atrás do ginásio, entre no templo e responda com respeito e compaixão às perguntas do Ancião.',
      },
      {
        id: 'hgss-c10-s3',
        title: 'Receba o Dratini com ExtremeSpeed no Dragon’s Den',
        description:
          'Deixe 1 vaga no time, salve antes das respostas e fale novamente com o Ancião após receber a insígnia para ganhar o Dratini especial.',
        isMissable: true,
        missableNote: 'Salve antes do questionário para garantir que o Dratini venha com ExtremeSpeed!',
        achievementIds: ['hgss-ach-dragons-den'],
      },
      {
        id: 'hgss-c10-s4a',
        title: 'Pegue o TM59 Dragon Pulse com Clair na saída do templo',
        description:
          'Ao deixar o Dragon’s Den, converse com Clair na beira da água para receber o TM59 Dragon Pulse.',
      },
      {
        id: 'hgss-c10-s4',
        title: 'Voe para New Bark Town e receba a Master Ball do Prof. Elm',
        description:
          'Depois da ligação do professor, visite o laboratório em New Bark Town para pegar sua Master Ball.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 220,
        name: 'Swinub',
        types: ['Ice', 'Ground'],
        location: 'Ice Path',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 21–24',
        rate: '35%',
        beginnerTip: 'Mamoswine (evolua Piloswine sabendo AncientPower!) é um monstro contra Lance e Dragões na Liga!',
        priority: 'essencial',
      },
      {
        pokemonId: 215,
        name: 'Sneasel',
        types: ['Dark', 'Ice'],
        location: 'Ice Path (À Noite)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 22–24',
        rate: '10%',
        beginnerTip: 'Rápido e mortal contra os Dragões e Psíquicos da Elite Four.',
        priority: 'recomendado',
      },
      {
        pokemonId: 227,
        name: 'Skarmory',
        types: ['Steel', 'Flying'],
        location: 'Rota 45 (SoulSilver) / Rota 45 (Gligar em HG)',
        method: 'Grama Alta',
        levelRange: 'Nv. 27',
        rate: '5%',
        beginnerTip: 'Em HeartGold aparece Gligar e Phanpy na Rota 45; em SoulSilver aparecem Skarmory e Teddiursa!',
        priority: 'raro',
      },
      {
        pokemonId: 147,
        name: 'Dratini',
        types: ['Dragon'],
        location: 'Dragon’s Den (Presente do Ancião)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 15',
        rate: 'Único',
        beginnerTip: 'Responda com compaixão ao Ancião e tenha 1 vaga no time para ganhar Dratini com ExtremeSpeed!',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Clair',
      city: 'Blackthorn City',
      badgeName: 'Rising Badge',
      specialty: 'Dragão (Dragon)',
      recommendedLevel: 41,
      acePokemon: 'Kingdra (Nv. 41)',
      teamPokemon: [
        {
          pokemonId: 130,
          name: 'Gyarados',
          level: 38,
          types: ['Water', 'Flying'],
          moves: 'Dragon Pulse · Bite · Twister · Rain Dance',
          tip: 'Fraco 4x contra Elétrico! Use Ampharos com Discharge/Thunderbolt assim que começar.',
        },
        {
          pokemonId: 148,
          name: 'Dragonair',
          level: 38,
          types: ['Dragon'],
          moves: 'Thunder Wave · Aqua Tail · Dragon Pulse',
          tip: 'Usa Thunder Wave e Dragon Pulse — golpes de Gelo (Ice Fang / Ice Beam) derrubam rápido.',
        },
        {
          pokemonId: 148,
          name: 'Dragonair',
          level: 38,
          types: ['Dragon'],
          moves: 'Thunder Wave · Slam · Fire Blast',
          tip: 'Segundo Dragonair traz Fire Blast! Cuidado se usar Pokémon de Gelo/Aço sem velocidade.',
        },
        {
          pokemonId: 230,
          name: 'Kingdra',
          level: 41,
          types: ['Water', 'Dragon'],
          moves: 'Hydro Pump · Dragon Pulse · Smokescreen',
          tip: 'Água/Dragão só tem fraqueza a DRAGÃO (não toma 2x de Gelo!). Bata com ataques neutros fortes ou Dragon Pulse e não deixe baixar sua precisão.',
        },
      ],
      beginnerCounters: ['Red Gyarados (Ice Fang / Dragon Dance)', 'Piloswine / Mamoswine (Ice Fang)', 'Ampharos (Discharge em Gyarados)'],
      tactic:
        'Clair abre com Gyarados (derrube com golpe Elétrico), usa dois Dragonair (golpes de Gelo) e fecha com Kingdra (Água/Dragão — NÃO toma 2x de Gelo!). Use golpes neutros fortes como Return, Thunderbolt ou Dragon Pulse.',
    },
    relatedAchievementIds: ['hgss-ach-gym-8', 'hgss-ach-gym-8-challenge', 'hgss-ach-dragons-den'],
  },
  {
    id: 'hgss-cap-11',
    number: '11',
    title: 'O Lendário Mascote: Ho-Oh / Lugia',
    regionArea: 'Ecruteak Dance Theater → Bell Tower / Whirl Islands',
    recommendedLevelRange: 'Nv. 43 – 46',
    summary:
      'Enfrente as cinco Kimono Girls em sequência no Dance Theater de Ecruteak para receber o Clear Bell (HeartGold) ou Tidal Bell (SoulSilver) e desafie o Lendário principal da sua versão.',
    beginnerNote:
      'Diferença de versão importante: em HeartGold você sobe a Bell Tower (Ecruteak) para enfrentar Ho-Oh (Nv. 45). Em SoulSilver você desce as Whirl Islands (Rota 41) para enfrentar Lugia (Nv. 45). Leve pelo menos 30 Ultra/Dusk Balls e deixe a Master Ball para Entei/Raikou/Latios!',
    missableAlerts: [
      'As 5 Kimono Girls lutam em sequência sem cura entre batalhas — leve Potions ou equipe com boa resistência!',
      'NÃO gaste a Master Ball em Ho-Oh/Lugia se quiser facilitar a captura dos errantes depois — use Dusk Balls à noite ou Heavy Balls de Kurt!',
    ],
    steps: [
      {
        id: 'hgss-c11-s1',
        title: 'Vença as 5 Kimono Girls em sequência em Ecruteak City',
        description:
          'Derrote Umbreon, Espeon, Flareon, Jolteon e Vaporeon sem cura entre batalhas para receber o Clear Bell (HG) ou Tidal Bell (SS).',
      },
      {
        id: 'hgss-c11-s2',
        title: 'Alcance o topo da Bell Tower (HG) ou o fundo das Whirl Islands (SS)',
        description:
          'Em HeartGold, suba a torre em Ecruteak pelos teleportes; em SoulSilver, entre na ilha nordeste da Rota 41 com Flash, Surf e Whirlpool.',
      },
      {
        id: 'hgss-c11-s3',
        title: '(HeartGold) Capture Ho-Oh (Nv. 45) sem Master Ball',
        description:
          'Salve diante de Ho-Oh na Bell Tower, aplique Sleep/Paralyze e capture com Dusk/Ultra Balls sem gastar a Master Ball.',
        isMissable: true,
        missableNote: 'Salve diante de Ho-Oh antes de iniciar o confronto.',
        achievementIds: ['hgss-ach-hooh'],
      },
      {
        id: 'hgss-c11-s3-ss',
        title: '(SoulSilver) Capture Lugia (Nv. 45) sem Master Ball',
        description:
          'Salve diante de Lugia nas Whirl Islands, aplique Sleep/Paralyze e capture com Dusk/Heavy/Ultra Balls sem gastar a Master Ball.',
        isMissable: true,
        missableNote: 'Salve diante de Lugia antes de iniciar o confronto.',
        achievementIds: ['hgss-ach-lugia'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 250,
        name: 'Ho-Oh',
        types: ['Fire', 'Flying'],
        location: 'Bell Tower (Topo — HeartGold Nv. 45)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 45',
        rate: 'Único',
        beginnerTip: 'Em HeartGold aparece na história no Nv. 45; em SoulSilver aparece apenas no pós-game (Nv. 70) após pegar a Rainbow Wing em Pewter.',
        priority: 'lendario',
      },
      {
        pokemonId: 249,
        name: 'Lugia',
        types: ['Psychic', 'Flying'],
        location: 'Whirl Islands (Subsolo — SoulSilver Nv. 45)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 45',
        rate: 'Único',
        beginnerTip: 'Em SoulSilver aparece na história no Nv. 45; em HeartGold aparece no pós-game (Nv. 70) com a Silver Wing de Pewter.',
        priority: 'lendario',
      },
    ],
    relatedAchievementIds: ['hgss-ach-hooh', 'hgss-ach-lugia'],
  },
  {
    id: 'hgss-cap-12',
    number: '12',
    title: 'Liga Pokémon de Johto',
    regionArea: 'Rota 27 → Tohjo Falls → Victory Road → Indigo Plateau',
    recommendedLevelRange: 'Nv. 45 – 50',
    summary:
      'Use Surf a leste de New Bark Town para cruzar para o território de Kanto, atravesse as Tohjo Falls e a Victory Road, derrote seu Rival pela penúltima vez e conquiste o título de Campeão da Liga contra Lance!',
    beginnerNote:
      'O Campeão Lance usa três Dragonite (até Nv. 50), Gyarados, Charizard e Aerodactyl. Golpes de Gelo (Ice Beam / Ice Fang / Avalanche) e Elétrico/Pedra tornam a batalha muito mais fácil — equipe seu Pokémon de Água ou Mamoswine antes de entrar!',
    missableAlerts: [
      'Após entrar no Hall of Fame pela primeira vez, fale com o Prof. Elm em New Bark Town para receber o S.S. Ticket e liberar Kanto!',
    ],
    steps: [
      {
        id: 'hgss-c12-s1',
        title: 'Cruze as Tohjo Falls (Surf + Waterfall) e a Rota 26',
        description:
          'Navegue a leste de New Bark Town até a divisa com Kanto e suba pela Rota 26 rumo ao portão da Liga.',
      },
      {
        id: 'hgss-c12-s2a',
        title: 'Atravesse a Victory Road até as escadas finais',
        description:
          'Avance pelos túneis e prepare/cure toda a sua equipe antes de sair pelo último lance de escadas.',
      },
      {
        id: 'hgss-c12-s2',
        title: 'Vença seu Rival na saída da Victory Road',
        description:
          'Derrote a equipe completa do Rival que aparece de surpresa logo antes de entrar no Indigo Plateau.',
      },
      {
        id: 'hgss-c12-s3',
        title: 'Derrote a Elite Four (Will, Koga, Bruno, Karen) e Lance',
        description:
          'Estoque Hyper Potions, Full Restores e Revives no Indigo Plateau e vença os 5 mestres em sequência para entrar no Hall of Fame.',
        achievementIds: ['hgss-ach-e4-round1'],
      },
      {
        id: 'hgss-c12-s3-challenge',
        title: 'Desafio: Liga Pokémon Round 1 no modo Set (Nv. ≤ 45)',
        description:
          'Ative Battle Style = SET e vença toda a Elite Four e Lance na 1ª rodada sem Pokémon acima do nível 45.',
        isMissable: true,
        missableNote: 'PERDÍVEL: só vale na 1ª rodada da Liga (Round 1) dentro das regras de nível e modo Set.',
        achievementIds: ['hgss-ach-e4-round1-challenge'],
      },
      {
        id: 'hgss-c12-s3b',
        title: 'Pegue o S.S. Ticket com Prof. Elm após os créditos',
        description:
          'Ao voltar para casa em New Bark Town depois do Hall of Fame, visite o laboratório para liberar a viagem de navio até Kanto.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 217,
        name: 'Ursaring',
        types: ['Normal'],
        location: 'Victory Road / Rota 28 (SoulSilver)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 32–36',
        rate: '10%',
        beginnerTip: 'Exclusivo de SoulSilver! Ataque físico gigantesco para completar o time.',
        priority: 'recomendado',
      },
      {
        pokemonId: 111,
        name: 'Rhyhorn',
        types: ['Ground', 'Rock'],
        location: 'Victory Road',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 33–35',
        rate: '15%',
        beginnerTip: 'Útil para a Pokédex e ótimo contra os voadores e Charizard do Lance se evoluir para Rhydon.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Campeão Lance',
      city: 'Indigo Plateau (Liga Pokémon)',
      badgeName: 'Hall of Fame (Johto)',
      specialty: 'Dragão & Voador',
      recommendedLevel: 48,
      acePokemon: 'Dragonite (Nv. 50)',
      teamPokemon: [
        {
          pokemonId: 130,
          name: 'Gyarados',
          level: 46,
          types: ['Water', 'Flying'],
          moves: 'Waterfall · Ice Fang · Dragon Dance',
          tip: 'Derrube no Turno 1 com Thunderbolt/Discharge para não deixá-lo usar Dragon Dance!',
        },
        {
          pokemonId: 149,
          name: 'Dragonite',
          level: 49,
          types: ['Dragon', 'Flying'],
          moves: 'Dragon Rush · Thunder · Hyper Beam',
          tip: 'Dois Dragonite Nv. 49 trazem Thunder/Blizzard — ambos caem em 1 ataque forte de Gelo (4x).',
        },
        {
          pokemonId: 142,
          name: 'Aerodactyl',
          level: 48,
          types: ['Rock', 'Flying'],
          moves: 'Rock Slide · Crunch · Aerial Ace',
          tip: 'Muito veloz e perigoso com Rock Slide contra times de Gelo; use Surf ou golpe Elétrico/Aço.',
        },
        {
          pokemonId: 6,
          name: 'Charizard',
          level: 48,
          types: ['Fire', 'Flying'],
          moves: 'Air Slash · Dragon Claw · Flamethrower',
          tip: 'Fraco 4x contra Pedra e 2x contra Água/Elétrico.',
        },
        {
          pokemonId: 149,
          name: 'Dragonite',
          level: 50,
          types: ['Dragon', 'Flying'],
          moves: 'Outrage · Fire Blast · Safeguard · Hyper Beam',
          tip: 'O ás do Campeão Lance! Use Mamoswine com Ice Shard/Avalanche ou Starmie/Lapras com Ice Beam.',
        },
      ],
      beginnerCounters: ['Mamoswine / Piloswine (Gelo)', 'Red Gyarados / Feraligatr (Ice Fang)', 'Ampharos / Tyranitar / Rock Slide'],
      tactic:
        'Will (Psíquico) cai para Dark/Shadow Ball; Koga (Veneno) para Psíquico/Terra; Bruno (Lutador) para Voador/Psíquico; Karen (Dark) para Lutador/Inseto. Contra Lance, use Elétrico em Gyarados e Charizard e Gelo 4x nos três Dragonite!',
    },
    relatedAchievementIds: ['hgss-ach-e4-round1', 'hgss-ach-e4-round1-challenge'],
  },
  {
    id: 'hgss-cap-13',
    number: '13',
    title: 'S.S. Aqua & Kanto Leste',
    regionArea: 'Olivine Port → Vermilion → Saffron → Cerulean',
    recommendedLevelRange: 'Nv. 50 – 56',
    summary:
      'Pegue o S.S. Ticket com o Prof. Elm, viaje de navio até Vermilion City, recupere a Machine Part da Power Plant e derrote Lt. Surge, Sabrina, Misty e Erika em Kanto.',
    beginnerNote:
      'Em Kanto os líderes são mais fortes (Nv. 50+), porém a ordem é livre! Comece por Vermilion (Lt. Surge), Saffron (Sabrina) e Celadon (Erika), depois conserte a Power Plant para liberar a rádio de Kanto (necessária para acordar o Snorlax).',
    missableAlerts: [
      'Converse com o Sr. da Casa do Fã-Clube Pokémon em Vermilion City após vencer os Rocket/Líderes — em Kanto também está Steven Stone após recuperar a Boneca da Copycat (libera Latias/Latios!).',
      'Antes de derrotar Misty na Rota 25, você precisará devolver a Machine Part escondida dentro da boia do Ginásio de Cerulean para reativar a Power Plant.',
    ],
    steps: [
      {
        id: 'hgss-c13-s1',
        title: 'Embarque no S.S. Aqua em Olivine e desembarque em Vermilion',
        description:
          'Use o S.S. Ticket no porto de Olivine e encontre a neta perdida do senhor na cabine do capitão para completar a travessia.',
      },
      {
        id: 'hgss-c13-s2a',
        title: 'Derrote Lt. Surge em Vermilion pela Thunder Badge',
        description:
          'Use golpes de Terra para vencer Raichu, Electrode, Magneton e Electabuzz no 1º ginásio de Kanto.',
        achievementIds: ['hgss-ach-kanto-surge'],
      },
      {
        id: 'hgss-c13-s2a-challenge',
        title: '(SoulSilver) Desafio: Derrote Lt. Surge no modo Set (Nv. ≤ 53)',
        description:
          'Ative Battle Style = SET antes da luta e vença Lt. Surge sem nenhum Pokémon acima do nível 53.',
        isMissable: true,
        missableNote: 'PERDÍVEL (SoulSilver): se vencer fora do modo Set ou acima do Nv. 53, esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-kanto-surge-challenge'],
      },
      {
        id: 'hgss-c13-s2',
        title: 'Derrote Sabrina em Saffron pela Marsh Badge',
        description:
          'Suba até Saffron City e vença Espeon, Mr. Mime e Alakazam (Nv. 55) usando golpes Físicos Dark, Bug ou Ghost.',
        achievementIds: ['hgss-ach-kanto-sabrina'],
      },
      {
        id: 'hgss-c13-s2-challenge',
        title: '(SoulSilver) Desafio: Derrote Sabrina no modo Set (Nv. ≤ 55)',
        description:
          'Ative Battle Style = SET antes da luta e vença Sabrina sem nenhum Pokémon acima do nível 55.',
        isMissable: true,
        missableNote: 'PERDÍVEL (SoulSilver): se vencer fora do modo Set ou acima do Nv. 55, esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-kanto-sabrina-challenge'],
      },
      {
        id: 'hgss-c13-s3a',
        title: 'Recupere a Machine Part no ginásio de Cerulean',
        description:
          'Vença o Rocket fugitivo em Cerulean/Rota 24 e pegue a peça escondida na boia do ginásio de Cerulean.',
      },
      {
        id: 'hgss-c13-s3a-plant',
        title: 'Devolva a Machine Part na Power Plant (Rota 10)',
        description:
          'Entregue a peça recuperada ao diretor na Power Plant para restaurar a energia de Kanto.',
      },
      {
        id: 'hgss-c13-s3b',
        title: 'Encontre Misty na Rota 25 e vença-a pela Cascade Badge',
        description:
          'Atravesse a ponte ao norte de Cerulean até o cabo para mandá-la de volta ao ginásio e derrotar Golduck, Quagsire, Lapras e Starmie.',
        achievementIds: ['hgss-ach-kanto-misty'],
      },
      {
        id: 'hgss-c13-s3b-challenge',
        title: '(SoulSilver) Desafio: Derrote Misty no modo Set (Nv. ≤ 54)',
        description:
          'Ative Battle Style = SET antes da luta e vença Misty sem nenhum Pokémon acima do nível 54.',
        isMissable: true,
        missableNote: 'PERDÍVEL (SoulSilver): se vencer fora do modo Set ou acima do Nv. 54, esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-kanto-misty-challenge'],
      },
      {
        id: 'hgss-c13-s3',
        title: 'Derrote Erika em Celadon pela Rainbow Badge',
        description:
          'Use ataques de Fogo, Voador ou Gelo para vencer Jumpluff, Tangela, Victreebel e Bellossom em Celadon City.',
        achievementIds: ['hgss-ach-kanto-erika'],
      },
      {
        id: 'hgss-c13-s3-challenge',
        title: '(SoulSilver) Desafio: Derrote Erika no modo Set (Nv. ≤ 56)',
        description:
          'Ative Battle Style = SET antes da luta e vença Erika sem nenhum Pokémon acima do nível 56.',
        isMissable: true,
        missableNote: 'PERDÍVEL (SoulSilver): se vencer fora do modo Set ou acima do Nv. 56, esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-kanto-erika-challenge'],
      },
      {
        id: 'hgss-c13-s4',
        title: 'Pegue o Expansion Card da Pokégear na Radio Tower de Lavender',
        description:
          'Com a energia da Power Plant restaurada, fale com o diretor na torre de Lavender Town para liberar a frequência Poké Flute.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 52,
        name: 'Meowth',
        types: ['Normal'],
        location: 'Rota 5, Rota 7 & Rota 8 (SoulSilver)',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–19',
        rate: '30%',
        beginnerTip: 'Exclusivo de SoulSilver! Em HeartGold você encontra Mankey nas Rotas 9 e 42.',
        priority: 'recomendado',
      },
      {
        pokemonId: 228,
        name: 'Houndour',
        types: ['Dark', 'Fire'],
        location: 'Rota 7 (À Noite)',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–17',
        rate: '25%',
        beginnerTip: 'Excelente Pokémon de Fogo/Dark que só aparece selvagem em Kanto (Rota 7 à noite)!',
        priority: 'essencial',
      },
      {
        pokemonId: 246,
        name: 'Larvitar',
        types: ['Rock', 'Ground'],
        location: 'Safari Zone / Mt. Silver',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–20',
        rate: '5%–15%',
        beginnerTip: 'Evolui para Tyranitar no Nv. 55 — lendário pseudo-lendário de Johto excelente contra Red!',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Sabrina / Misty',
      city: 'Saffron & Cerulean',
      badgeName: 'Marsh & Cascade Badges',
      specialty: 'Psíquico / Água',
      recommendedLevel: 54,
      acePokemon: 'Alakazam (Nv. 55) / Starmie (Nv. 54)',
      teamPokemon: [
        {
          pokemonId: 196,
          name: 'Espeon',
          level: 53,
          types: ['Psychic'],
          moves: 'Sabrina · Psychic · Shadow Ball · Calm Mind',
          tip: 'Muito rápida — ataques Físicos Dark (Crunch/Sucker Punch) vencem antes de Calm Mind.',
        },
        {
          pokemonId: 65,
          name: 'Alakazam',
          level: 55,
          types: ['Psychic'],
          moves: 'Sabrina · Psychic · Focus Blast · Reflect',
          tip: 'Ás da Sabrina: traz Focus Blast para punir times Dark lentos, mas tem defesa física mínima.',
        },
        {
          pokemonId: 131,
          name: 'Lapras',
          level: 52,
          types: ['Water', 'Ice'],
          moves: 'Misty · Ice Beam · Water Pulse · Body Slam',
          tip: 'No ginásio da Misty, leve golpe Elétrico ou Lutador contra Lapras.',
        },
        {
          pokemonId: 121,
          name: 'Starmie',
          level: 54,
          types: ['Water', 'Psychic'],
          moves: 'Misty · Surf · Ice Beam · Confuse Ray',
          tip: 'Ás da Misty: rápida e com cobertura Gelo/Água; Ampharos ou golpes Dark/Bug resolvem bem.',
        },
      ],
      beginnerCounters: ['Tyranitar / Houndoom / Heracross', 'Ampharos / Jolteon (contra Misty)'],
      tactic:
        'Contra Sabrina e o Alakazam Nv. 55, ataques Físicos Dark (Crunch/Sucker Punch) ou Bug (X-Scissor/Megahorn) derrubam tudo rapidamente. Em Cerulean, leve Elétrico ou Planta contra Starmie.',
    },
    relatedAchievementIds: ['hgss-ach-kanto-surge', 'hgss-ach-kanto-sabrina', 'hgss-ach-kanto-misty', 'hgss-ach-kanto-erika', 'hgss-ach-gb-sounds'],
  },
  {
    id: 'hgss-cap-14',
    number: '14',
    title: 'Kanto Oeste & 16 Insígnias',
    regionArea: 'Vermilion → Fuchsia → Pewter → Seafoam → Viridian',
    recommendedLevelRange: 'Nv. 54 – 60',
    summary:
      'Acorde e capture o Snorlax da Rota 11 tocando a Poké Flute no rádio, conquiste a Soul Badge contra Janine, vença Brock em Pewter, encontre Blaine nas Seafoam Islands e derrote Blue em Viridian para completar todas as 16 Insígnias!',
    beginnerNote:
      'Blue em Viridian City é o líder mais forte dos 16 ginásios (equipe variada entre Nv. 52 e 60, sem especialidade fixa). Use o mesmo cuidado de uma batalha contra Campeão!',
    missableAlerts: [
      'Salve o jogo antes de acordar o Snorlax (Nv. 50) na entrada da Diglett’s Cave com o canal Poké Flute do rádio!',
      'Em Pewter City, fale com o senhor de idade próximo ao Centro Pokémon para ganhar a Silver Wing (em HeartGold) ou Rainbow Wing (em SoulSilver) e liberar o outro mascote Nv. 70.',
    ],
    steps: [
      {
        id: 'hgss-c14-s1a',
        title: 'Acorde Snorlax na Rota 11 com a Poké Flute e capture-o',
        description:
          'Abra o rádio da Pokégear, sintonize a Poké Flute no topo do dial (ponto central superior), salve o jogo e capture Snorlax (Nv. 50).',
        isMissable: true,
        missableNote: 'Snorlax Nv. 50 só aparece uma vez antes de vencer a revanche da Liga — salve antes.',
      },
      {
        id: 'hgss-c14-s1',
        title: 'Atravesse a Diglett’s Cave até o lado oeste de Kanto',
        description:
          'Entre na caverna atrás de onde o Snorlax dormia para chegar à Rota 2, Pewter City e Viridian City.',
      },
      {
        id: 'hgss-c14-s2a',
        title: 'Derrote Janine em Fuchsia City pela Soul Badge',
        description:
          'Desvie das paredes invisíveis e sósias de ninjas para vencer Crobat, Weezing, Ariados e Venomoth.',
        achievementIds: ['hgss-ach-kanto-janine'],
      },
      {
        id: 'hgss-c14-s2a-challenge',
        title: '(SoulSilver) Desafio: Derrote Janine no modo Set (Nv. ≤ 50)',
        description:
          'Ative Battle Style = SET antes da luta e vença Janine sem nenhum Pokémon acima do nível 50.',
        isMissable: true,
        missableNote: 'PERDÍVEL (SoulSilver): se vencer fora do modo Set ou acima do Nv. 50, esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-kanto-janine-challenge'],
      },
      {
        id: 'hgss-c14-s2',
        title: 'Derrote Brock em Pewter City pela Boulder Badge',
        description:
          'Use golpes de Água e Planta (4x) contra Graveler, Rhyhorn, Onix, Omastar e Kabutops.',
        achievementIds: ['hgss-ach-kanto-brock'],
      },
      {
        id: 'hgss-c14-s2-challenge',
        title: '(SoulSilver) Desafio: Derrote Brock no modo Set (Nv. ≤ 54)',
        description:
          'Ative Battle Style = SET antes da luta e vença Brock sem nenhum Pokémon acima do nível 54.',
        isMissable: true,
        missableNote: 'PERDÍVEL (SoulSilver): se vencer fora do modo Set ou acima do Nv. 54, esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-kanto-brock-challenge'],
      },
      {
        id: 'hgss-c14-s2b',
        title: 'Receba a Asa do segundo mascote em Pewter City',
        description:
          'Converse com o senhor próximo ao Centro Pokémon de Pewter para ganhar a Silver Wing (em HeartGold) ou Rainbow Wing (em SoulSilver).',
      },
      {
        id: 'hgss-c14-s3a',
        title: 'Encontre Blaine nas Seafoam Islands pela Volcano Badge',
        description:
          'Navegue ao sul de Fuchsia até a caverna improvisada de Blaine nas Seafoam Islands e derrote Magcargo, Magmar e Rapidash.',
        achievementIds: ['hgss-ach-kanto-blaine'],
      },
      {
        id: 'hgss-c14-s3a-challenge',
        title: '(SoulSilver) Desafio: Derrote Blaine no modo Set (Nv. ≤ 59)',
        description:
          'Ative Battle Style = SET antes da luta e vença Blaine sem nenhum Pokémon acima do nível 59.',
        isMissable: true,
        missableNote: 'PERDÍVEL (SoulSilver): se vencer fora do modo Set ou acima do Nv. 59, esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-kanto-blaine-challenge'],
      },
      {
        id: 'hgss-c14-s3',
        title: 'Chame Blue em Cinnabar e vença-o em Viridian (16ª Insígnia)',
        description:
          'Fale com Blue nas ruínas de Cinnabar Island para levá-lo de volta ao Ginásio de Viridian e conquistar a Earth Badge.',
        achievementIds: ['hgss-ach-kanto-blue'],
      },
      {
        id: 'hgss-c14-s3-challenge',
        title: '(SoulSilver) Desafio: Derrote Blue no modo Set (Nv. ≤ 60)',
        description:
          'Ative Battle Style = SET antes da luta e vença Blue sem nenhum Pokémon acima do nível 60.',
        isMissable: true,
        missableNote: 'PERDÍVEL (SoulSilver): se vencer fora do modo Set ou acima do Nv. 60, esta conquista é perdida neste save.',
        achievementIds: ['hgss-ach-kanto-blue-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 143,
        name: 'Snorlax',
        types: ['Normal'],
        location: 'Rota 11 (Entrada da Diglett’s Cave)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: 'Único',
        beginnerTip: 'Excelente tanque físico e especial. Use Heavy Balls da Apricorn preta para capturá-lo facilmente!',
        priority: 'lendario',
      },
      {
        pokemonId: 138,
        name: 'Omanyte / Kabuto (Fósseis)',
        types: ['Rock', 'Water'],
        location: 'Ruins of Alph (Rock Smash) → Museu de Pewter',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 20',
        rate: 'Raro',
        beginnerTip: 'Quebre pedras nas Ruins of Alph (exterior) para achar Helix/Dome/Old Amber e reviva no Museu de Pewter!',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Blue',
      city: 'Viridian City',
      badgeName: 'Earth Badge (16ª Insígnia)',
      specialty: 'Equipe Mista (Sem tipo fixo)',
      recommendedLevel: 58,
      acePokemon: 'Pidgeot (Nv. 60) / Rhyperior (Nv. 58) / Arcanine (Nv. 58)',
      teamPokemon: [
        {
          pokemonId: 103,
          name: 'Exeggutor',
          level: 55,
          types: ['Grass', 'Psychic'],
          moves: 'Leaf Storm · Psychic · Trick Room',
          tip: 'Fraco 4x contra Inseto (Megahorn/X-Scissor) e 2x contra Fogo/Gelo/Voador.',
        },
        {
          pokemonId: 68,
          name: 'Machamp',
          level: 56,
          types: ['Fighting'],
          moves: 'DynamicPunch · Stone Edge · Earthquake',
          tip: 'No Guard garante 100% de acerto no DynamicPunch! Derrube rápido com Psíquico ou Voador.',
        },
        {
          pokemonId: 464,
          name: 'Rhyperior',
          level: 58,
          types: ['Ground', 'Rock'],
          moves: 'Earthquake · Stone Edge · Megahorn',
          tip: 'Fraco 4x contra Água e Planta (Solid Rock reduz um pouco, mas Surf especial vence fácil).',
        },
        {
          pokemonId: 59,
          name: 'Arcanine',
          level: 58,
          types: ['Fire'],
          moves: 'Flare Blitz · ExtremeSpeed · Dragon Pulse',
          tip: 'Ataque com Surf ou Earthquake; cuidado com ExtremeSpeed prioritário.',
        },
        {
          pokemonId: 130,
          name: 'Gyarados',
          level: 52,
          types: ['Water', 'Flying'],
          moves: 'Waterfall · Ice Fang · Dragon Dance',
          tip: 'Um Thunderbolt ou Discharge derruba instantaneamente (4x).',
        },
        {
          pokemonId: 18,
          name: 'Pidgeot',
          level: 60,
          types: ['Normal', 'Flying'],
          moves: 'Air Slash · Return · Mirror Move',
          tip: 'Ás do Blue em HGSS: fraco a Elétrico, Gelo e Pedra.',
        },
      ],
      beginnerCounters: ['Starmie / Lapras (Surf + Ice Beam + Thunderbolt)', 'Heracross / Tyranitar', 'Ampharos'],
      tactic:
        'Blue possui cobertura completa. Tenha um Pokémon Elétrico para Gyarados/Pidgeot, Água/Gelo para Rhyperior/Exeggutor e Lutador contra o restante da equipe. Cure após derrubar os principais atacantes.',
    },
    relatedAchievementIds: ['hgss-ach-kanto-janine', 'hgss-ach-kanto-brock', 'hgss-ach-kanto-blaine', 'hgss-ach-kanto-blue'],
  },
  {
    id: 'hgss-cap-15',
    number: '15',
    title: 'Lendários & Red (Mt. Silver)',
    regionArea: 'Cerulean Cave → Embedded Tower → Mt. Silver',
    recommendedLevelRange: 'Nv. 70 – 85',
    summary:
      'Após conquistar as 16 Insígnias, fale com o Prof. Oak em Pallet Town para liberar o acesso ao Mt. Silver e à Cerulean Cave. Capture as Aves Lendárias, Mewtwo, Latios/Latias, Groudon/Kyogre e enfrente o lendário Red no pico do Mt. Silver!',
    beginnerNote:
      'Red possui a equipe mais forte do jogo (Pikachu Nv. 88, Charizard/Venusaur/Blastoise Nv. 84, Lapras Nv. 80 e Snorlax Nv. 82) sob neve constante (Hail). Treine sua equipe acima do Nv. 72 (fazendo revanches com os líderes de ginásio em Saffron ou na Elite Four reforçada!) antes de subir ao topo.',
    missableAlerts: [
      'Em HeartGold você encontra Groudon (Nv. 50) na Embedded Tower (Rota 47) com a Red Orb do Mr. Pokémon; em SoulSilver você encontra Kyogre (Nv. 50) com a Blue Orb.',
      'Recupere a boneca da Copycat no Pokémon Fan Club de Vermilion e fale com Steven Stone ao sair para liberar Latios (HG) ou Latias (SS) em Kanto.',
    ],
    steps: [
      {
        id: 'hgss-c15-s1',
        title: 'Libere o Mt. Silver e a Cerulean Cave com o Prof. Oak',
        description:
          'Com todas as 16 Insígnias, visite o laboratório do Prof. Oak em Pallet Town para abrir a Rota 28/Mt. Silver e a Cerulean Cave.',
      },
      {
        id: 'hgss-c15-s2a',
        title: 'Capture Zapdos (Nv. 50) fora da Power Plant',
        description:
          'Zapdos aguarda na área externa ao lado da entrada da Power Plant (Rota 10).',
      },
      {
        id: 'hgss-c15-s2a-articuno',
        title: 'Capture Articuno (Nv. 50) nas Seafoam Islands',
        description:
          'Desça até o subsolo das Seafoam Islands para salvar e capturar Articuno.',
      },
      {
        id: 'hgss-c15-s2a-moltres',
        title: 'Capture Moltres (Nv. 50) dentro da Mt. Silver Cave',
        description:
          'Explore as cavernas internas do Mt. Silver levando Surf e Rock Climb para capturar Moltres.',
      },
      {
        id: 'hgss-c15-s2',
        title: 'Capture Mewtwo (Nv. 70) no fundo da Cerulean Cave',
        description:
          'Leve Surf, Rock Climb e Dusk Balls, salve o jogo diante de Mewtwo e capture o lendário mais forte de Kanto.',
        isMissable: true,
        missableNote: 'Salve diante de Mewtwo antes de iniciar a batalha.',
      },
      {
        id: 'hgss-c15-s3a',
        title: 'Pegue a Red Orb (HG) ou Blue Orb (SS) com Mr. Pokémon',
        description:
          'Visite a casa do Mr. Pokémon na Rota 30 para ganhar a esfera da sua versão.',
      },
      {
        id: 'hgss-c15-s3a-tower',
        title: 'Capture Groudon (HG) ou Kyogre (SS) na Embedded Tower',
        description:
          'Com a esfera na mochila, vá até a Embedded Tower (Rota 47) para enfrentar o lendário no Nv. 50.',
      },
      {
        id: 'hgss-c15-s3',
        title: 'Devolva a Poké Doll para a Copycat em Saffron City',
        description:
          'Pegue a boneca perdida no Pokémon Fan Club de Vermilion e entregue à Copycat em Saffron.',
      },
      {
        id: 'hgss-c15-s3-lati',
        title: 'Fale com Steven Stone em Vermilion para liberar Latios/Latias',
        description:
          'Após o evento da Copycat, encontre Steven fora do Fan Club em Vermilion para liberar Latios (HG) ou Latias (SS).',
      },
      {
        id: 'hgss-c15-s3b',
        title: 'Capture o segundo mascote Nv. 70 (Lugia em HG / Ho-Oh em SS)',
        description:
          'Use a Asa recebida em Pewter City para ir às Whirl Islands (HG) ou ao topo da Bell Tower (SS) enfrentar o outro mascote no Nv. 70.',
      },
      {
        id: 'hgss-c15-s4',
        title: 'Escale o pico do Mt. Silver e derrote o Treinador Red',
        description:
          'Leve Rock Climb, Flash, Surf e Waterfall para escalar o Mt. Silver e vença a equipe lendária do Red (Nv. 80–88) sob granizo.',
        achievementIds: ['hgss-ach-red-mt-silver'],
      },
      {
        id: 'hgss-c15-s4b',
        title: 'Receba seu inicial bônus de Kanto com o Prof. Oak',
        description:
          'Após vencer Red, volte ao laboratório do Prof. Oak em Pallet Town para escolher Bulbasaur, Charmander ou Squirtle.',
      },
      {
        id: 'hgss-c15-s4b-hoenn',
        title: 'Receba seu inicial bônus de Hoenn com Steven Stone',
        description:
          'Após vencer Red, fale com Steven Stone na Silph Co. (Saffron City) para escolher Treecko, Torchic ou Mudkip.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 150,
        name: 'Mewtwo',
        types: ['Psychic'],
        location: 'Cerulean Cave (Subsolo — Pós-16 Insígnias)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: 'Único',
        beginnerTip: 'Use Dusk Balls no escuro da caverna após deixá-lo dormindo ou paralisado.',
        priority: 'lendario',
      },
      {
        pokemonId: 145,
        name: 'Zapdos / Articuno / Moltres',
        types: ['Electric', 'Flying'],
        location: 'Power Plant / Seafoam / Mt. Silver',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: 'Únicos',
        beginnerTip: 'Todos os três pássaros de Kanto ficam no Nv. 50 e ficam disponíveis após as 16 insígnias.',
        priority: 'lendario',
      },
      {
        pokemonId: 383,
        name: 'Groudon',
        types: ['Ground'],
        location: 'Embedded Tower (Rota 47 — HeartGold)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: 'Único',
        beginnerTip: 'Exclusivo de HeartGold (Kyogre em SoulSilver). Traga o outro via troca para liberar Rayquaza (Nv. 50) no mesmo local!',
        priority: 'lendario',
      },
      {
        pokemonId: 381,
        name: 'Latios',
        types: ['Dragon', 'Psychic'],
        location: 'Kanto (Errante — HeartGold)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 35',
        rate: 'Único',
        beginnerTip: 'Exclusivo de HeartGold (Latias em SoulSilver). Use Mean Look ou a Master Ball para evitar fugas.',
        priority: 'lendario',
      },
    ],
    gymStrategy: {
      leader: 'Treinador Red',
      city: 'Mt. Silver (Pico)',
      badgeName: 'Campeão Supremo de Kanto & Johto',
      specialty: 'Equipe Lendária Nv. 80–88',
      recommendedLevel: 76,
      acePokemon: 'Pikachu (Nv. 88)',
      teamPokemon: [
        {
          pokemonId: 25,
          name: 'Pikachu',
          level: 88,
          types: ['Electric'],
          moves: 'Volt Tackle · Iron Tail · Quick Attack',
          tip: 'Red abre direto com o Pikachu Nv. 88 com Light Ball! Um Earthquake de Mamoswine ou tipo Terra derruba antes do Volt Tackle.',
        },
        {
          pokemonId: 131,
          name: 'Lapras',
          level: 80,
          types: ['Water', 'Ice'],
          moves: 'Blizzard · Brine · Psychic · Body Slam',
          tip: 'No granizo (Hail), Blizzard nunca erra! Troque o clima com Sand Stream (Tyranitar) e ataque com Lutador ou Elétrico.',
        },
        {
          pokemonId: 143,
          name: 'Snorlax',
          level: 82,
          types: ['Normal'],
          moves: 'Giga Impact · Crunch · Blizzard · Shadow Ball',
          tip: 'Tanque monstruoso de HP — use golpes Lutadores físicos fortes como Close Combat (Heracross/Staraptor).',
        },
        {
          pokemonId: 3,
          name: 'Venusaur',
          level: 84,
          types: ['Grass', 'Poison'],
          moves: 'Frenzy Plant · Sludge Bomb · Sleep Powder',
          tip: 'Leve Chesto/Lum Berry contra Sleep Powder e responda com Fogo, Voador ou Psíquico.',
        },
        {
          pokemonId: 6,
          name: 'Charizard',
          level: 84,
          types: ['Fire', 'Flying'],
          moves: 'Blast Burn · Air Slash · Dragon Pulse',
          tip: 'Pedra (4x) ou Surf derrubam muito rápido.',
        },
        {
          pokemonId: 9,
          name: 'Blastoise',
          level: 84,
          types: ['Water'],
          moves: 'Hydro Cannon · Blizzard · Focus Blast · Flash Cannon',
          tip: 'Cuidado com Focus Blast e Blizzard (100% no granizo)! Ataque com Elétrico forte ou Planta.',
        },
      ],
      beginnerCounters: ['Tyranitar (Sand Stream anula Hail!)', 'Mamoswine (Earthquake em Pikachu)', 'Ampharos / Feraligatr / Dragonite'],
      tactic:
        'A neve (Hail) dá 100% de precisão ao Blizzard de Lapras e Blastoise! Troque o clima (Sunny Day ou Sand Stream do Tyranitar), derrube Pikachu com Terremoto e controle Snorlax com golpes Lutadores.',
    },
    relatedAchievementIds: ['hgss-ach-red-mt-silver', 'hgss-ach-e4-round2', 'hgss-ach-battle-tower-100', 'hgss-ach-silver-license', 'hgss-ach-gold-license'],
  },
];
