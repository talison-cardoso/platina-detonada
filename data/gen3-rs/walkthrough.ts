import { WalkthroughChapter } from '@/lib/types';

export const RS_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'rs-cap-01',
    number: '01',
    title: 'Littleroot, Petalburg & 1ª Insígnia (Roxanne)',
    regionArea: 'Littleroot → Petalburg → Rustboro City',
    recommendedLevelRange: 'Nv. 5 – 15',
    summary:
      'Acerte o relógio em casa, salve o Prof. Birch com seu inicial, enfrente o Rival na Rota 103, conheça Wally em Petalburg, atravesse Petalburg Woods derrotando o primeiro recruta vilão e vença Roxanne em Rustboro.',
    beginnerNote:
      'Antes de sair de casa, pegue a Potion no PC do seu quarto. Na Rota 102, capture Ralts (4%) e o exclusivo da sua versão (Seedot em Ruby ou Lotad em Sapphire). Em Petalburg Woods, pegue Shroomish e Taillow!',
    missableAlerts: [
      'A vitória sobre Brendan/May na Rota 103 vale a primeira conquista do set.',
      'No Poké Mart ao norte de Petalburg Woods (Pretty Petal Flower Shop), pegue o Wailmer Pail e examine os canteiros vazios atrás da loja para itens ocultos.',
    ],
    steps: [
      {
        id: 'rs-01-clock',
        title: 'Ajuste o relógio no seu quarto em Littleroot',
        description:
          'Interaja com o relógio na parede do quarto para definir a hora do jogo.',
      },
      {
        id: 'rs-01-potion',
        title: 'Pegue a Potion no PC do seu quarto',
        description:
          'Abra o PC ao lado do relógio e retire a Potion gratuita antes de sair para a Rota 101.',
      },
      {
        id: 'rs-01-clock-b',
        title: 'Resgate o Prof. Birch na Rota 101 escolhendo seu inicial',
        description:
          'Visite a casa vizinha do Rival, suba à Rota 101 e escolha Mudkip, Torchic ou Treecko na bolsa para salvar Birch do Poochyena (Nv. 2).',
      },
      {
        id: 'rs-01-oldale',
        title: 'Pegue a Potion grátis com o vendedor em Oldale Town',
        description:
          'Converse com o funcionário do Poké Mart parado na entrada da cidade antes de seguir ao norte.',
      },
      {
        id: 'rs-01-rival1',
        title: 'Derrote o Rival na Rota 103',
        description:
          'Cure no Centro Pokémon de Oldale e vença Brendan/May no topo da Rota 103.', achievementIds: ['rb-ach-rival-1', 'sp-ach-rival-1'],
      },
      {
        id: 'rs-01-rival1-b',
        title: 'Receba a Pokédex e 5 Poké Balls no laboratório de Birch',
        description:
          'Retorne a Littleroot Town após vencer o Rival para liberar as capturas.',
      },
      {
        id: 'rs-01-wally',
        title: 'Capture Ralts (4%) na Rota 102',
        description:
          'Procure na grama alta da Rota 102 pelo raro Ralts (4% de chance).',
      },
      {
        id: 'rs-01-wally-ex',
        title: 'Capture Seedot (Ruby) ou Lotad (Sapphire) na Rota 102',
        description:
          'Garanta o exclusivo da sua versão na grama alta da Rota 102.',
      },
      {
        id: 'rs-01-wally-zigzagoon',
        title: 'Capture Zigzagoon na Rota 102',
        description:
          'Excelente para usar Pickup e HMs ao longo da jornada.',
      },
      {
        id: 'rs-01-wally-poochyena',
        title: 'Capture Poochyena na Rota 102',
        description:
          'Aproveite a grama alta para registrar Poochyena cedo na Pokédex.',
      },
      {
        id: 'rs-01-wally-wurmple',
        title: 'Capture Wurmple na Rota 102',
        description:
          'Ajuda a evoluir para Beautifly ou Dustox nas primeiras rotas.',
      },
      {
        id: 'rs-01-wally-b',
        title: 'Fale com Norman em Petalburg e acompanhe a captura de Wally',
        description:
          'Entre no ginásio de seu pai para assistir ao tutorial de captura do Ralts de Wally.',
      },
      {
        id: 'rs-01-woods',
        title: 'Salve o pesquisador da Devon em Petalburg Woods',
        description:
          'Derrote o recruta da Team Magma (Ruby) ou Team Aqua (Sapphire) com Poochyena Nv. 9 para ganhar uma Great Ball.',
      },
      {
        id: 'rs-01-woods-b',
        title: 'Pegue o Wailmer Pail na Pretty Petal Flower Shop',
        description:
          'Logo ao sair de Petalburg Woods, entre na floricultura ao norte para receber o regador.',
      },
      {
        id: 'rs-01-roxanne',
        title: 'Pegue o HM01 Cut na Cutter’s House em Rustboro',
        description:
          'Entre na casa ao lado do Centro Pokémon de Rustboro e fale com o lenhador.',
      },
      {
        id: 'rs-01-roxanne-b',
        title: 'Derrote Roxanne para conquistar a Stone Badge',
        description:
          'Treine até Nv. 14–15 e vença Geodude (14) e Nosepass (15) para receber a insígnia e TM39 Rock Tomb.', achievementIds: ['rb-ach-badge-1', 'sp-ach-badge-1'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 263,
        name: 'Zigzagoon',
        types: ['Normal'],
        location: 'Rotas 101–104',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–5',
        rate: '35%',
        beginnerTip: 'Excelente com Pickup para itens extras e aprende vários HMs.',
        priority: 'essencial',
      },
      {
        pokemonId: 280,
        name: 'Ralts',
        types: ['Psychic'],
        location: 'Rota 102',
        method: 'Grama Alta',
        levelRange: 'Nv. 4',
        rate: '4%',
        beginnerTip: 'Tenha paciência para encontrá-lo na Rota 102 — Gardevoir carrega a campanha.',
        priority: 'essencial',
      },
      {
        pokemonId: 273,
        name: 'Seedot',
        types: ['Grass'],
        location: 'Rota 102 (Exclusivo Ruby)',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–4',
        rate: '1%',
        beginnerTip: 'Exclusivo de Ruby (em Sapphire vem Lotad). Muito útil já contra Roxanne!',
        priority: 'raro',
      },
      {
        pokemonId: 283,
        name: 'Surskit',
        types: ['Bug', 'Water'],
        location: 'Rota 102',
        method: 'Grama Alta',
        levelRange: 'Nv. 3',
        rate: '1%',
        beginnerTip: 'Diferente de Emerald, Surskit aparece selvagem em Ruby & Sapphire!',
        priority: 'raro',
      },
      {
        pokemonId: 285,
        name: 'Shroomish',
        types: ['Grass'],
        location: 'Petalburg Woods',
        method: 'Grama Alta',
        levelRange: 'Nv. 5–6',
        rate: '15%',
        beginnerTip: 'Absorb/Mega Drain destrói Roxanne; como Breloom derrota Wattson e Norman.',
        priority: 'essencial',
      },
      {
        pokemonId: 276,
        name: 'Taillow',
        types: ['Normal', 'Flying'],
        location: 'Rota 104 & Petalburg Woods',
        method: 'Grama Alta',
        levelRange: 'Nv. 4–6',
        rate: '15%',
        beginnerTip: 'Aprende Wing Attack no Nv. 13 para atropelar o próximo ginásio.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Roxanne',
      city: 'Rustboro City',
      badgeName: 'Stone Badge',
      specialty: 'Pedra',
      recommendedLevel: 15,
      acePokemon: 'Nosepass (Nv. 15)',
      teamPokemon: [
        {
          pokemonId: 74,
          name: 'Geodude',
          level: 14,
          types: ['Rock', 'Ground'],
          moves: 'Tackle, Defense Curl, Rock Throw',
          tip: 'Em Ruby/Sapphire Roxanne usa apenas 1 Geodude e 1 Nosepass. Cai com 1 Water Gun ou Absorb.',
        },
        {
          pokemonId: 299,
          name: 'Nosepass',
          level: 15,
          types: ['Rock'],
          moves: 'Tackle, Harden, Rock Tomb',
          tip: 'Tem Rock Tomb (reduz Speed) e Potion. Use Planta, Água ou Lutador (Double Kick do Combusken!).',
        },
      ],
      beginnerCounters: ['Mudkip (Water Gun)', 'Treecko (Absorb)', 'Shroomish / Lotad', 'Combusken (Double Kick Nv. 16)'],
      tactic:
        'Em Ruby & Sapphire, Roxanne tem apenas Geodude Nv. 14 e Nosepass Nv. 15. Tipos Água ou Planta vencem direto; com Torchic, evolua para Combusken no Nv. 16 ou leve Shroomish/Lotad.',
    },
    relatedAchievementIds: [
      'rb-ach-rival-1',
      'rb-ach-badge-1',
      'sp-ach-rival-1',
      'sp-ach-badge-1',
    ],
  },
  {
    id: 'rs-cap-02',
    number: '02',
    title: 'Rusturf Tunnel, Ilha de Dewford & Brawly',
    regionArea: 'Rota 116 → Rusturf Tunnel → Dewford → Granite Cave',
    recommendedLevelRange: 'Nv. 15 – 19',
    summary:
      'Recupere os Devon Goods e o Peeko do Sr. Briney em Rusturf Tunnel, ganhe o PokéNav na Devon Corp., navegue até Dewford Town, entregue a carta a Steven na Granite Cave e conquiste a Knuckle Badge.',
    beginnerNote:
      'No Ginásio de Dewford a visão fica escura e aumenta a cada treinador derrotado. Em Sapphire, explore a Granite Cave para pegar Sableye — ele é imune aos ataques Lutadores de Brawly!',
    missableAlerts: [
      'Em Sapphire, não esqueça da conquista Heaven’s Door: examine o mural da entrada do Ginásio de Dewford para ver seu nome gravado após vencer Brawly!',
    ],
    steps: [
      {
        id: 'rs-02-rusturf',
        title: 'Salve o Peeko e recupere os Devon Goods no Rusturf Tunnel',
        description:
          'Siga pela Rota 116 a leste de Rustboro e derrote o ladrão (Poochyena Nv. 11) dentro do túnel.',
      },
      {
        id: 'rs-02-rusturf-b',
        title: 'Receba o PokéNav e as entregas na Devon Corp.',
        description:
          'Volte à sede da Devon em Rustboro para ganhar o PokéNav e a missão de entregar itens a Steven e Capt. Stern.',
      },
      {
        id: 'rs-02-sail',
        title: 'Fale com o Sr. Briney na Rota 104 e navegue até Dewford',
        description:
          'Desça por Petalburg Woods até a cabana do Sr. Briney e peça carona de barco até a ilha.',
      },
      {
        id: 'rs-02-sail-b',
        title: 'Pegue a Silk Scarf em Dewford Town',
        description:
          'Converse com o NPC na casa ao lado do ginásio da ilha para ganhar o item.',
      },
      {
        id: 'rs-02-sail-c',
        title: 'Pegue a Old Rod em Dewford Town',
        description:
          'Fale com o pescador parado ao leste do Ginásio de Dewford para receber a primeira vara de pesca.',
      },
      {
        id: 'rs-02-granite',
        title: 'Pegue o HM05 Flash na entrada da Granite Cave',
        description:
          'Entre na caverna a noroeste de Dewford e fale com o montanhista logo na entrada.',
      },
      {
        id: 'rs-02-granite-b',
        title: 'Entregue a Letter a Steven no fundo da Granite Cave',
        description:
          'Use Flash para descer até a sala de Steven Stone e receber o TM47 Steel Wing.',
      },
      {
        id: 'rs-02-granite-c',
        title: '(Opcional) Receba o Exp. Share com o Presidente da Devon',
        description:
          'Ao retornar a Rustboro depois, visite o Presidente da Devon Corp. para coletar o Exp. Share.',
      },
      {
        id: 'rs-02-brawly',
        title: 'Derrote Brawly no Ginásio de Dewford',
        description:
          'Enfrente os treinadores no escuro para ampliar a visão e derrote Machop (Nv. 17) e Makuhita (Nv. 18) pela Knuckle Badge.', achievementIds: ['rb-ach-badge-2', 'sp-ach-badge-2'],
      },
      {
        id: 'rs-02-brawly-b',
        title: '(Sapphire) Examine o mural do Ginásio de Dewford',
        description:
          'Após vencer Brawly, confira a placa na entrada do ginásio para registrar a conquista Heaven’s Door.', achievementIds: ['sp-ach-heavens-door'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 290,
        name: 'Nincada',
        types: ['Bug', 'Ground'],
        location: 'Rota 116',
        method: 'Grama Alta',
        levelRange: 'Nv. 6–8',
        rate: '20%',
        beginnerTip: 'Evolua no Nv. 20 com vaga livre + Poké Ball para gerar Ninjask e Shedinja.',
        priority: 'essencial',
      },
      {
        pokemonId: 296,
        name: 'Makuhita',
        types: ['Fighting'],
        location: 'Granite Cave',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 7–10',
        rate: '35%',
        beginnerTip: 'Ajuda no 5º ginásio e serve na troca por Slakoth em Rustboro.',
        priority: 'essencial',
      },
      {
        pokemonId: 304,
        name: 'Aron',
        types: ['Steel', 'Rock'],
        location: 'Granite Cave',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 10–12',
        rate: '40%',
        beginnerTip: 'Grande tanque físico para o meio do jogo.',
        priority: 'recomendado',
      },
      {
        pokemonId: 303,
        name: 'Mawile',
        types: ['Steel'],
        location: 'Granite Cave (B2F — Exclusivo Ruby)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 10–11',
        rate: '5–10%',
        beginnerTip: 'Exclusivo de Ruby! Em Sapphire aqui aparece Sableye.',
        priority: 'raro',
      },
      {
        pokemonId: 63,
        name: 'Abra',
        types: ['Psychic'],
        location: 'Granite Cave (1F)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 7–9',
        rate: '10%',
        beginnerTip: 'Use Great Ball no Turno 1 para garantir Alakazam/Kadabra.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Brawly',
      city: 'Dewford Town',
      badgeName: 'Knuckle Badge',
      specialty: 'Lutador',
      recommendedLevel: 18,
      acePokemon: 'Makuhita (Nv. 18)',
      teamPokemon: [
        {
          pokemonId: 66,
          name: 'Machop',
          level: 17,
          types: ['Fighting'],
          moves: 'Karate Chop, Low Kick, Leer, Seismic Toss',
          tip: 'Fraco contra Voador (Taillow/Wingull) e Psíquico (Ralts/Kirlia).',
        },
        {
          pokemonId: 296,
          name: 'Makuhita',
          level: 18,
          types: ['Fighting'],
          moves: 'Arm Thrust, Vital Throw, Knock Off, Bulk Up',
          tip: 'Cuidado com Bulk Up! Em Sapphire, Sableye é completamente imune aos ataques Lutadores dele.',
        },
      ],
      beginnerCounters: ['Taillow (Wing Attack)', 'Ralts/Kirlia (Confusion)', 'Beautifly/Dustox', 'Sableye (Sapphire)'],
      tactic:
        'Em Ruby & Sapphire Brawly tem apenas Machop (Nv. 17) e Makuhita (Nv. 18). Ataque rápido com golpes Voadores ou Psíquicos antes que Makuhita acumule Bulk Up.',
    },
    relatedAchievementIds: [
      'rb-ach-badge-2',
      'sp-ach-badge-2',
      'sp-ach-heavens-door',
    ],
  },
  {
    id: 'rs-cap-03',
    number: '03',
    title: 'Slateport, Rota 110 & Ginásio de Mauville (Wattson)',
    regionArea: 'Slateport City → Rota 110 → Mauville City',
    recommendedLevelRange: 'Nv. 19 – 24',
    summary:
      'Navegue até Slateport, entregue os Devon Goods ao Capt. Stern no Museu Oceânico após derrotar os capangas vilões, pegue o Pokéblock Case, vença o Rival na Rota 110, pegue sua Bike e conquiste a Dynamo Badge.',
    beginnerNote:
      'A 2ª luta contra o Rival na Rota 110 costuma pegar desprevenido pelo salto de nível (Nv. 18–20). Cure no Centro Pokémon de Slateport antes de subir pela grama abaixo da Cycling Road!',
    missableAlerts: [
      'Em Slateport, não saia da cidade sem entrar no Contest Hall para pegar o Pokéblock Case (obrigatório para a Safari Zone!).',
      'Volte ao Presidente da Devon em Rustboro (opcional agora ou com a Bike) para pegar o Exp. Share!',
    ],
    steps: [
      {
        id: 'rs-03-slateport',
        title: 'Navegue com o Sr. Briney até Slateport City',
        description:
          'Volte ao cais de Dewford e peça para seguir de barco até a praia de Slateport.',
      },
      {
        id: 'rs-03-slateport-b',
        title: 'Derrote os 3 nadadores na casa da praia (6 Soda Pops)',
        description:
          'Entre na casa da praia ao sul de Slateport para vencer os treinadores e ganhar 6 Soda Pops grátis.',
      },
      {
        id: 'rs-03-slateport-c',
        title: 'Visite o estaleiro de Capt. Stern em Slateport',
        description:
          'Fale com Dock no estaleiro para liberar o evento no Oceanic Museum.',
      },
      {
        id: 'rs-03-slateport-d',
        title: 'Salve o Oceanic Museum e entregue os Devon Goods',
        description:
          'Derrote os 2 recrutas da Team Magma/Aqua no 2º andar do museu e entregue os Devon Goods a Capt. Stern.',
      },
      {
        id: 'rs-03-slateport-e',
        title: 'Pegue o Pokéblock Case no Contest Hall de Slateport',
        description:
          'Obrigatório para poder entrar na Safari Zone mais adiante.',
      },
      {
        id: 'rs-03-rival2',
        title: 'Derrote o Rival na Rota 110',
        description:
          'Cure seu time em Slateport antes de enfrentar Brendan/May sob a ponte da Cycling Road.', achievementIds: ['rb-ach-rival-2', 'sp-ach-rival-2'],
      },
      {
        id: 'rs-03-rival2-b',
        title: 'Receba o Itemfinder na Rota 110',
        description:
          'O Rival entrega o Itemfinder logo após a batalha.',
      },
      {
        id: 'rs-03-bike',
        title: 'Escolha sua bicicleta na Rydel’s Cycles em Mauville',
        description:
          'Opte entre Mach Bike (velocidade/rampas) ou Acro Bike (saltos); você pode trocar gratuitamente quando quiser.',
      },
      {
        id: 'rs-03-bike-b',
        title: 'Pegue o HM06 Rock Smash em Mauville City',
        description:
          'Entre na casa ao sudeste de Mauville e fale com o cientista.',
      },
      {
        id: 'rs-03-bike-c',
        title: 'Pegue o Coin Case em Mauville City',
        description:
          'Troque uma Harbor Mail (comprada em Slateport) com a garota da casa próxima ao Poké Mart.',
      },
      {
        id: 'rs-03-bike-d',
        title: '(Sapphire) Bata o recorde da Cycling Road (≤9,5s)',
        description:
          'Desça pela ponte usando a Mach Bike sem bater em nenhum obstáculo para a conquista.', achievementIds: ['sp-ach-cycling-road'],
      },
      {
        id: 'rs-03-wattson',
        title: 'Derrote Wally na porta do Ginásio de Mauville',
        description:
          'Vença o Ralts Nv. 16 de Wally antes de entrar no ginásio.',
      },
      {
        id: 'rs-03-wattson-b',
        title: 'Derrote Wattson para conquistar a Dynamo Badge',
        description:
          'Acione os interruptores elétricos e vença Voltorb (20), Magnemite (22) e Magneton (23).', achievementIds: ['rb-ach-badge-3', 'sp-ach-badge-3'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 309,
        name: 'Electrike',
        types: ['Electric'],
        location: 'Rota 110',
        method: 'Grama Alta',
        levelRange: 'Nv. 12–13',
        rate: '30%',
        beginnerTip: 'Rápido e forte contra Winona e Wallace mais à frente.',
        priority: 'essencial',
      },
      {
        pokemonId: 183,
        name: 'Marill',
        types: ['Water'],
        location: 'Rotas 104, 117 & Breeder (Rota 117)',
        method: 'Grama Alta',
        levelRange: 'Nv. 13–14',
        rate: '10%',
        beginnerTip: 'Em Ruby, faça breeding com Sea Incense no Day Care da Rota 117 para tentar o Azurill que muda de gênero (Successful Transition)!',
        priority: 'recomendado',
      },
      {
        pokemonId: 315,
        name: 'Roselia',
        types: ['Grass', 'Poison'],
        location: 'Rota 117 (Entre Mauville e Verdanturf)',
        method: 'Grama Alta',
        levelRange: 'Nv. 13–14',
        rate: '30%',
        beginnerTip: 'Presente normalmente em Ruby & Sapphire na Rota 117 (removida no Emerald).',
        priority: 'recomendado',
      },
      {
        pokemonId: 311,
        name: 'Plusle',
        types: ['Electric'],
        location: 'Rota 110',
        method: 'Grama Alta',
        levelRange: 'Nv. 12–13',
        rate: '18% (Ruby) / 2% (Sapphire)',
        beginnerTip: 'Mais frequente em Ruby; ótimo para Pokédex.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Wattson',
      city: 'Mauville City',
      badgeName: 'Dynamo Badge',
      specialty: 'Elétrico',
      recommendedLevel: 23,
      acePokemon: 'Magneton (Nv. 23)',
      teamPokemon: [
        {
          pokemonId: 100,
          name: 'Voltorb',
          level: 20,
          types: ['Electric'],
          moves: 'Rollout, Spark, Selfdestruct, Screech',
          tip: 'Cuidado com Selfdestruct! Marshtomp ou Geodude resistem muito bem.',
        },
        {
          pokemonId: 81,
          name: 'Magnemite',
          level: 22,
          types: ['Electric', 'Steel'],
          moves: 'Supersonic, Thunder Wave, SonicBoom, Shock Wave',
          tip: '4x fraco contra Terra (Mud Shot / Magnitude).',
        },
        {
          pokemonId: 82,
          name: 'Magneton',
          level: 23,
          types: ['Electric', 'Steel'],
          moves: 'Supersonic, Thunder Wave, SonicBoom, Shock Wave',
          tip: 'Em R/S não há Manectric aqui — apenas Magneton Nv. 23, derrotado por Mud Shot ou golpes Lutadores/Fogo.',
        },
      ],
      beginnerCounters: ['Marshtomp (Mud Shot)', 'Combusken (Double Kick)', 'Breloom (Mach Punch)', 'Geodude (Magnitude)'],
      tactic:
        'Em Ruby & Sapphire o time de Wattson tem 3 Pokémon (Voltorb 20, Magnemite 22 e Magneton 23). Golpes Terra (Marshtomp/Geodude) ou Fogo/Lutador (Combusken/Breloom) vencem sem sustos.',
    },
    relatedAchievementIds: [
      'rb-ach-rival-2',
      'rb-ach-badge-3',
      'rb-ach-azurill-gender',
      'sp-ach-rival-2',
      'sp-ach-badge-3',
      'sp-ach-cycling-road',
    ],
  },
  {
    id: 'rs-cap-04',
    number: '04',
    title: 'Meteor Falls, Mt. Chimney & Flannery em Lavaridge',
    regionArea: 'Verdanturf → Fallarbor → Meteor Falls → Mt. Chimney → Lavaridge',
    recommendedLevelRange: 'Nv. 24 – 29',
    summary:
      'Siga ao norte pelo Fiery Path até Fallarbor Town, recupere o Meteorite em Meteor Falls, suba o teleférico até o topo do Mt. Chimney para derrotar Maxie (Ruby) ou Archie (Sapphire) e desça a Jagged Pass rumo a Lavaridge.',
    beginnerNote:
      'Antes de pegar o teleférico de volta, examine o cinzeiro/loja na Rota 113 para pegar o Soot Sack — coletar cinzas libera uma Blue/Red Flute muito útil para acordar Pokémon ou curar confusão!',
    missableAlerts: [
      'Em Lavaridge Town, fale com a idosa ao lado das fontes termais para ganhar um Pokémon Egg (Wynaut)!',
      'No laboratório de Fallarbor, entregue o Meteorite recuperado ao Prof. Cozmo para receber o TM27 Return.',
    ],
    steps: [
      {
        id: 'rs-04-fallarbor',
        title: '(Opcional) Quebre as pedras do Rusturf Tunnel pelo HM04 Strength',
        description:
          'Passe por Verdanturf e use Rock Smash no túnel para reunir o casal e receber o HM04 Strength.',
      },
      {
        id: 'rs-04-fallarbor-b',
        title: 'Pegue o Soot Sack na oficina da Rota 113',
        description:
          'Entre na loja de vidro ao longo da rota de cinzas para coletar o saco e forjar flautas úteis.',
      },
      {
        id: 'rs-04-fallarbor-c',
        title: 'Atravesse o Fiery Path e as Rotas 113–114 até Fallarbor',
        description:
          'Suba ao norte de Mauville pelo túnel vulcânico até chegar à cidade de Fallarbor.',
      },
      {
        id: 'rs-04-meteor',
        title: 'Impeça o roubo do Meteorite em Meteor Falls',
        description:
          'Entre na caverna a oeste de Fallarbor e espante os vilões que atacam o Prof. Cozmo.',
      },
      {
        id: 'rs-04-meteor-b',
        title: 'Capture Solrock (Ruby) ou Lunatone (Sapphire) em Meteor Falls',
        description:
          'Aproveite a passagem pela caverna para garantir o exclusivo de pedra/psíquico da sua versão.',
      },
      {
        id: 'rs-04-meteor-c',
        title: 'Capture Zangoose (Ruby) ou Seviper (Sapphire) na Rota 114',
        description:
          'Na grama alta próxima a Meteor Falls, garanta o exclusivo da Rota 114.',
      },
      {
        id: 'rs-04-chimney',
        title: 'Derrote Maxie (Ruby) ou Archie (Sapphire) no Mt. Chimney',
        description:
          'Use o teleférico na Rota 112 até a cratera e vença o líder vilão da sua versão.', achievementIds: ['rb-ach-maxie-chimney', 'sp-ach-archie-chimney'],
      },
      {
        id: 'rs-04-chimney-b',
        title: 'Retire o Meteorite da máquina no Mt. Chimney',
        description:
          'Pegue o Meteorite antes de descer pela trilha de Jagged Pass.',
      },
      {
        id: 'rs-04-chimney-c',
        title: 'Entregue o Meteorite ao Prof. Cozmo em Fallarbor (TM27 Return)',
        description:
          'Retorne ao laboratório de Cozmo quando puder para receber o TM27 Return.',
      },
      {
        id: 'rs-04-flannery',
        title: 'Pegue o ovo de Wynaut nas fontes termais de Lavaridge',
        description:
          'Converse com a idosa ao lado das termas (tenha 1 espaço livre na equipe).',
      },
      {
        id: 'rs-04-flannery-b',
        title: 'Derrote Flannery para conquistar a Heat Badge',
        description:
          'Use os gêiseres de areia do ginásio e vença os 2 Slugma (26) e Torkoal (28).', achievementIds: ['rb-ach-badge-4', 'sp-ach-badge-4'],
      },
      {
        id: 'rs-04-flannery-c',
        title: 'Receba o Go-Goggles do Rival ao sair do ginásio',
        description:
          'Item obrigatório para entrar na tempestade de areia do deserto da Rota 111.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 322,
        name: 'Numel',
        types: ['Fire', 'Ground'],
        location: 'Rota 112 & Fiery Path',
        method: 'Grama Alta',
        levelRange: 'Nv. 14–16',
        rate: '40%',
        beginnerTip: 'Evolui para Camerupt no Nv. 33 — ótima cobertura Fogo/Terra para a Liga.',
        priority: 'essencial',
      },
      {
        pokemonId: 324,
        name: 'Torkoal',
        types: ['Fire'],
        location: 'Fiery Path',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 15–16',
        rate: '18%',
        beginnerTip: 'Tanque de Fogo sólido caso não tenha escolhido Torchic.',
        priority: 'recomendado',
      },
      {
        pokemonId: 335,
        name: 'Zangoose',
        types: ['Normal'],
        location: 'Rota 114 (Exclusivo Ruby)',
        method: 'Grama Alta',
        levelRange: 'Nv. 16–18',
        rate: '19%',
        beginnerTip: 'Exclusivo de Ruby (em Sapphire vem Seviper).',
        priority: 'recomendado',
      },
      {
        pokemonId: 338,
        name: 'Solrock',
        types: ['Rock', 'Psychic'],
        location: 'Meteor Falls (Exclusivo Ruby)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 16–18',
        rate: '20%',
        beginnerTip: 'Exclusivo de Ruby (em Sapphire vem Lunatone).',
        priority: 'raro',
      },
      {
        pokemonId: 227,
        name: 'Skarmory',
        types: ['Steel', 'Flying'],
        location: 'Rota 113',
        method: 'Grama Alta',
        levelRange: 'Nv. 16',
        rate: '5%',
        beginnerTip: 'Excelente defesa física em Hoenn.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Flannery',
      city: 'Lavaridge Town',
      badgeName: 'Heat Badge',
      specialty: 'Fogo',
      recommendedLevel: 28,
      acePokemon: 'Torkoal (Nv. 28)',
      teamPokemon: [
        {
          pokemonId: 218,
          name: 'Slugma',
          level: 26,
          types: ['Fire'],
          moves: 'Overheat, Smog, Light Screen, Sunny Day',
          tip: 'O primeiro Slugma costuma usar Sunny Day ou Light Screen.',
        },
        {
          pokemonId: 218,
          name: 'Slugma',
          level: 26,
          types: ['Fire'],
          moves: 'Overheat, Smog, Flamethrower, Sunny Day',
          tip: 'Em Ruby/Sapphire Flannery usa 2 Slugma + Torkoal (sem Numel/Camerupt).',
        },
        {
          pokemonId: 324,
          name: 'Torkoal',
          level: 28,
          types: ['Fire'],
          moves: 'Overheat, Body Slam, Flail, Attract',
          tip: 'Tem White Herb para anular a primeira queda de Sp. Atk de Overheat! Use Pokémon Água ou Terra fêmea/neutro para evitar Attract.',
        },
      ],
      beginnerCounters: ['Marshtomp (Mud Shot / Water Gun)', 'Pelipper / Gyarados', 'Graveler (Magnitude)', 'Azumarill (Rollout / BubbleBeam)'],
      tactic:
        'Ataque rápido com golpes de Água ou Terra! Se ela usar Sunny Day, priorize Terra (Mud Shot / Magnitude / Earthquake) ou troque um resistente ao fogo até o Overheat de Torkoal perder força.',
    },
    relatedAchievementIds: [
      'rb-ach-maxie-chimney',
      'rb-ach-badge-4',
      'sp-ach-archie-chimney',
      'sp-ach-badge-4',
    ],
  },
  {
    id: 'rs-cap-05',
    number: '05',
    title: 'Deserto (Fóssil), Norman em Petalburg & New Mauville',
    regionArea: 'Rota 111 (Deserto) → Petalburg City → New Mauville',
    recommendedLevelRange: 'Nv. 28 – 33',
    summary:
      'Use o Go-Goggles no deserto da Rota 111 para escolher seu Fóssil Único (Root = Lileep ou Claw = Anorith), derrote seu pai Norman no 5º Ginásio, pegue o HM03 Surf e ajude Wattson a desligar o gerador de New Mauville.',
    beginnerNote:
      'ATENÇÃO: Diferente de Emerald, não existe Mirage Tower nem Desert Underpass em Ruby & Sapphire! Os fósseis ficam no topo nordeste do deserto da Rota 111 e você escolhe apenas UM (Root → Lileep/Cradily; Claw → Anorith/Armaldo).',
    missableAlerts: [
      'A escolha entre Root Fossil (Lileep) e Claw Fossil (Anorith) é definitiva em Ruby & Sapphire!',
      'Depois de vencer Norman, fale com a mãe do Wally ao lado do ginásio pelo HM03 Surf e com sua mãe em Littleroot pelo Amulet Coin.',
    ],
    steps: [
      {
        id: 'rs-05-desert',
        title: 'Capture Trapinch no deserto da Rota 111',
        description:
          'Com o Go-Goggles, entre na tempestade de areia da Rota 111 e capture Trapinch.',
      },
      {
        id: 'rs-05-desert-cacnea',
        title: 'Capture Cacnea no deserto da Rota 111',
        description:
          'Ainda na área desértica da Rota 111, capture Cacnea para a Pokédex.',
      },
      {
        id: 'rs-05-desert-tm37',
        title: 'Pegue o TM37 Sandstorm no deserto da Rota 111',
        description:
          'Explore o extremo sul da tempestade de areia para recolher o TM37 Sandstorm.',
      },
      {
        id: 'rs-05-desert-b',
        title: 'Escolha entre Root Fossil ou Claw Fossil no deserto',
        description:
          'No canto nordeste do deserto da Rota 111, escolha Lileep (Root) ou Anorith (Claw).',
        isMissable: true,
        missableNote: 'A escolha de fóssil é definitiva em Ruby & Sapphire!',
      },
      {
        id: 'rs-05-desert-c',
        title: 'Reviva seu Fóssil na Devon Corp. em Rustboro',
        description:
          'Entregue o fóssil ao cientista no 2º andar do prédio em Rustboro.',
      },
      {
        id: 'rs-05-norman',
        title: 'Derrote Norman em Petalburg (Balance Badge)',
        description:
          'Enfrente os dois Slaking (28 e 31) e Vigoroth (30) aproveitando o turno ocioso de Truant.', achievementIds: ['rb-ach-badge-5', 'sp-ach-badge-5'],
      },
      {
        id: 'rs-05-surf',
        title: 'Pegue o HM03 Surf em Petalburg City',
        description:
          'Converse com o pai de Wally na casa ao lado do ginásio após derrotar Norman.',
      },
      {
        id: 'rs-05-surf-b',
        title: 'Pegue o Amulet Coin com sua mãe em Littleroot',
        description:
          'Volte rapidamente para casa para dobrar o prêmio em dinheiro das batalhas.',
      },
      {
        id: 'rs-05-surf-c',
        title: 'Pegue a Good Rod na Rota 118',
        description:
          'Use Surf a leste de Mauville e fale com o pescador na margem oposta.',
      },
      {
        id: 'rs-05-newmauville',
        title: 'Pegue a Basement Key com Wattson em Mauville',
        description:
          'Converse com Wattson parado no centro de Mauville após conquistar a 5ª insígnia.',
      },
      {
        id: 'rs-05-newmauville-b',
        title: 'Desligue o gerador dentro de New Mauville',
        description:
          'Use Surf ao sul de Mauville, abra a porta com a chave e pise no botão vermelho do gerador.', achievementIds: ['rb-ach-new-mauville', 'sp-ach-new-mauville'],
      },
      {
        id: 'rs-05-newmauville-c',
        title: 'Retorne a Wattson para receber o TM24 Thunderbolt',
        description:
          'Volte ao centro de Mauville para resgatar a recompensa.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 328,
        name: 'Trapinch',
        types: ['Ground'],
        location: 'Rota 111 (Deserto)',
        method: 'Grama Alta',
        levelRange: 'Nv. 19–21',
        rate: '35%',
        beginnerTip: 'Evolui para Flygon (Terra/Dragão) no Nv. 45.',
        priority: 'essencial',
      },
      {
        pokemonId: 345,
        name: 'Lileep',
        types: ['Rock', 'Grass'],
        location: 'Rota 111 (Root Fossil)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 20',
        rate: 'Escolha Única',
        beginnerTip: 'Vira Cradily (Nv. 40) — excelente resistência em dupla com Wallace/Steven.',
        priority: 'raro',
      },
      {
        pokemonId: 347,
        name: 'Anorith',
        types: ['Rock', 'Bug'],
        location: 'Rota 111 (Claw Fossil)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 20',
        rate: 'Escolha Única',
        beginnerTip: 'Vira Armaldo (Nv. 40) com ótimo Ataque físico.',
        priority: 'raro',
      },
      {
        pokemonId: 81,
        name: 'Magnemite',
        types: ['Electric', 'Steel'],
        location: 'New Mauville',
        method: 'Grama Alta',
        levelRange: 'Nv. 22–26',
        rate: '50%',
        beginnerTip: 'Ótimo tipo Elétrico/Aço para o restante de Hoenn.',
        priority: 'recomendado',
      },
      {
        pokemonId: 100,
        name: 'Voltorb',
        types: ['Electric'],
        location: 'New Mauville',
        method: 'Grama Alta',
        levelRange: 'Nv. 22–26',
        rate: '50%',
        beginnerTip: 'Interaja com as 3 Pokébolas falsas no chão se estiver buscando Pest Control (Ruby).',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Norman',
      city: 'Petalburg City',
      badgeName: 'Balance Badge',
      specialty: 'Normal',
      recommendedLevel: 31,
      acePokemon: 'Slaking (Nv. 31)',
      teamPokemon: [
        {
          pokemonId: 289,
          name: 'Slaking',
          level: 28,
          types: ['Normal'],
          moves: 'Facade, Yawn, Encore, Faint Attack',
          tip: 'Só ataca a cada 2 turnos por causa de Truant! Use Dig (cava no turno ativo dele) ou Protect.',
        },
        {
          pokemonId: 288,
          name: 'Vigoroth',
          level: 30,
          types: ['Normal'],
          moves: 'Slash, Facade, Encore, Faint Attack',
          tip: 'Não possui Truant! Derrube rápido com golpes Lutadores.',
        },
        {
          pokemonId: 289,
          name: 'Slaking',
          level: 31,
          types: ['Normal'],
          moves: 'Facade, Focus Punch, Counter, Slack Off',
          tip: 'Não cause status nele sem precisar (Facade dobra para 140!). Em Sapphire, Sableye é imune a todos os golpes Normal/Lutador!',
        },
      ],
      beginnerCounters: ['Breloom / Hariyama / Combusken', 'Pelipper (Protect)', 'Pokémon com Dig', 'Sableye (Sapphire — imune!)'],
      tactic:
        'Em Ruby & Sapphire Norman abre com Slaking Nv. 28, depois Vigoroth Nv. 30 e fecha com Slaking Nv. 31. Use Dig/Fly/Protect nos turnos em que os Slakings atacam e golpeie nos turnos em que descansam!',
    },
    relatedAchievementIds: [
      'rb-ach-badge-5',
      'rb-ach-new-mauville',
      'rb-ach-silver-powder',
      'sp-ach-badge-5',
      'sp-ach-new-mauville',
    ],
  },
  {
    id: 'rs-cap-06',
    number: '06',
    title: 'Weather Institute, Feebas & Winona em Fortree',
    regionArea: 'Rota 118 → Rota 119 → Fortree City → Rota 120',
    recommendedLevelRange: 'Nv. 30 – 35',
    summary:
      'Navegue pela Rota 118, suba a longa Rota 119 até o Weather Institute para expulsar os vilões e ganhar Castform, vença seu Rival para pegar o HM02 Fly, receba o Devon Scope com Steven na Rota 120 e derrote Winona em Fortree.',
    beginnerNote:
      'A Rota 119 também é o único lugar de todo o jogo onde você pode pescar Feebas (6 quadrados aleatórios do rio). Em Fortree também há troca de Pikachu por Skitty!',
    missableAlerts: [
      'Tenha no máximo 5 Pokémon no time no 2º andar do Weather Institute para receber Castform imediatamente após derrotar Courtney/Shelly!',
    ],
    steps: [
      {
        id: 'rs-06-weather',
        title: 'Derrote Courtney (Ruby) ou Shelly (Sapphire) no Weather Institute',
        description:
          'Suba a Rota 119, cure na cama do 1º andar e expulse os vilões no 2º andar.', achievementIds: ['rb-ach-weather-institute', 'sp-ach-weather-institute'],
      },
      {
        id: 'rs-06-weather-b',
        title: 'Receba Castform (Nv. 25) no Weather Institute',
        description:
          'Tenha ao menos 1 vaga livre na equipe para ganhar Castform logo após a batalha.',
      },
      {
        id: 'rs-06-rival3',
        title: 'Derrote o Rival na ponte da Rota 119 pelo HM02 Fly',
        description:
          'Logo acima do Weather Institute, vença Brendan/May para receber o HM02 Fly.', achievementIds: ['rb-ach-rival-3', 'sp-ach-rival-3'],
      },
      {
        id: 'rs-06-devonscope',
        title: '(Opcional) Pesque Feebas no rio da Rota 119',
        description:
          'Ele aparece em apenas 6 tiles aleatórios do rio — pesque 2–3 vezes por quadrado (vale conquista em Ruby!).', achievementIds: ['rb-ach-feebas'],
      },
      {
        id: 'rs-06-devonscope-b',
        title: 'Fale com Steven na Rota 120 e pegue o Devon Scope',
        description:
          'Avance até a ponte da Rota 120, revele/derrote o Kecleon Nv. 30 e receba o item.',
      },
      {
        id: 'rs-06-winona',
        title: 'Libere a entrada do Ginásio de Fortree com o Devon Scope',
        description:
          'Use o item no obstáculo invisível em frente à porta para espantar o Kecleon.',
      },
      {
        id: 'rs-06-winona-b',
        title: 'Derrote Winona para conquistar a Feather Badge',
        description:
          'Resolva as catracas giratórias e vença Swellow, Pelipper, Skarmory e Altaria (Nv. 33).', achievementIds: ['rb-ach-badge-6', 'sp-ach-badge-6'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 351,
        name: 'Castform',
        types: ['Normal'],
        location: 'Weather Institute (Rota 119)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: 'Presente Único',
        beginnerTip: 'Muda de forma e tipo conforme Sol, Chuva e Granizo.',
        priority: 'essencial',
      },
      {
        pokemonId: 349,
        name: 'Feebas',
        types: ['Water'],
        location: 'Rota 119 (Rio)',
        method: 'Old Rod',
        levelRange: 'Nv. 20–25',
        rate: '50% nos 6 tiles corretos',
        beginnerTip: 'Pesque 2–3× em cada quadrado até achar o ponto de Feebas (vale conquista em Ruby!).',
        priority: 'raro',
      },
      {
        pokemonId: 357,
        name: 'Tropius',
        types: ['Grass', 'Flying'],
        location: 'Rota 119',
        method: 'Grama Alta',
        levelRange: 'Nv. 25–27',
        rate: '9%',
        beginnerTip: 'Aprende Fly, Cut, Strength, Rock Smash e Flash — excelente HM Slave.',
        priority: 'essencial',
      },
      {
        pokemonId: 359,
        name: 'Absol',
        types: ['Dark'],
        location: 'Rota 120',
        method: 'Grama Alta',
        levelRange: 'Nv. 25–27',
        rate: '8%',
        beginnerTip: 'Ótimo atacante Dark com Swords Dance + Shadow Ball.',
        priority: 'recomendado',
      },
      {
        pokemonId: 352,
        name: 'Kecleon',
        types: ['Normal'],
        location: 'Fortree / Rota 120',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 30',
        rate: 'Estático (Devon Scope)',
        beginnerTip: 'Há vários invisíveis na Rota 119 e 120 (conte-os em Ruby para Pest Control).',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Winona',
      city: 'Fortree City',
      badgeName: 'Feather Badge',
      specialty: 'Voador',
      recommendedLevel: 34,
      acePokemon: 'Altaria (Nv. 33)',
      teamPokemon: [
        {
          pokemonId: 277,
          name: 'Swellow',
          level: 31,
          types: ['Normal', 'Flying'],
          moves: 'Aerial Ace, Agility, Quick Attack, Endeavor',
          tip: 'Rápido, mas cai rápido para golpes Elétricos.',
        },
        {
          pokemonId: 279,
          name: 'Pelipper',
          level: 30,
          types: ['Water', 'Flying'],
          moves: 'Water Gun, Supersonic, Protect, Wing Attack',
          tip: '4x fraco contra Elétrico (Thunderbolt / Shock Wave).',
        },
        {
          pokemonId: 227,
          name: 'Skarmory',
          level: 32,
          types: ['Steel', 'Flying'],
          moves: 'Sand-Attack, Fury Attack, Steel Wing, Aerial Ace',
          tip: 'Use Fogo (Flamethrower) ou Elétrico (Thunderbolt) pela fraqueza especial.',
        },
        {
          pokemonId: 334,
          name: 'Altaria',
          level: 33,
          types: ['Dragon', 'Flying'],
          moves: 'Earthquake, Dragon Dance, DragonBreath, Aerial Ace',
          tip: 'PERIGO: Altaria tem Earthquake para punir Elétricos e Pedra! Use Ice Beam (Game Corner/Abandoned Ship) para 4x de dano!',
        },
      ],
      beginnerCounters: ['Manectric / Magneton (Thunderbolt)', 'Pokémon com Ice Beam (4x em Altaria)', 'Lairon / Graveler (exceto Earthquake de Altaria)'],
      tactic:
        'Em Ruby & Sapphire Winona tem 4 Pokémon (sem Tropius). Use Elétrico em Swellow/Pelipper, Fogo/Elétrico em Skarmory e Ice Beam imediato na Altaria antes que ela acumule Dragon Dance!',
    },
    relatedAchievementIds: [
      'rb-ach-weather-institute',
      'rb-ach-rival-3',
      'rb-ach-badge-6',
      'rb-ach-feebas',
      'sp-ach-weather-institute',
      'sp-ach-rival-3',
      'sp-ach-badge-6',
    ],
  },
  {
    id: 'rs-cap-07',
    number: '07',
    title: 'Safari Zone, Mt. Pyre & Esconderijo Vilão em Lilycove',
    regionArea: 'Rota 121 (Safari Zone) → Mt. Pyre → Lilycove City',
    recommendedLevelRange: 'Nv. 33 – 39',
    summary:
      'Explore a Safari Zone na Rota 121, chegue a Lilycove para a última batalha contra o Rival, suba o Mt. Pyre para receber a Orb guardada pelos idosos, passe por Slateport para ver o roubo do submarino e invada o esconderijo vilão em Lilycove.',
    beginnerNote:
      'PERDÍVEL CRÍTICO! Dentro do Magma Hideout (Ruby) ou Aqua Hideout (Sapphire) em Lilycove fica a única Master Ball do jogo, escondida na sala com 4 Pokébolas (2 são Electrodes Nv. 30). Depois que o submarino foge, a caverna fecha para sempre!',
    missableAlerts: [
      'PEGUE A MASTER BALL na sala dos 4 itens do Magma/Aqua Hideout ANTES de enfrentar Tabitha/Matt! Após a derrota do comandante e fuga do submarino, a entrada fica selada permanentemente.',
      'Em Ruby, capture/derrote os 2 Electrodes disfarçados na mesma sala se for buscar Pest Control!',
    ],
    steps: [
      {
        id: 'rs-07-safari',
        title: 'Capture Pikachu na Safari Zone (Rota 121)',
        description:
          'Com o Pokéblock Case na mochila, capture Pikachu (necessário para a troca por Skitty em Fortree).',
      },
      {
        id: 'rs-07-safari-girafarig',
        title: 'Capture Girafarig na Safari Zone (Rota 121)',
        description:
          'Procure Girafarig na área inicial da Safari Zone.',
      },
      {
        id: 'rs-07-safari-phanpy',
        title: 'Capture Phanpy na Safari Zone (Rota 121)',
        description:
          'Use a Mach Bike para acessar a área de Phanpy na Safari Zone.',
      },
      {
        id: 'rs-07-safari-rhyhorn',
        title: 'Capture Rhyhorn na Safari Zone (Rota 121)',
        description:
          'Na área acessível pela Mach Bike, capture Rhyhorn.',
      },
      {
        id: 'rs-07-safari-pinsir',
        title: 'Capture Pinsir na Safari Zone (Rota 121)',
        description:
          'Na área da Mach Bike na Safari Zone, garanta Pinsir.',
      },
      {
        id: 'rs-07-safari-heracross',
        title: 'Capture Heracross na Safari Zone (Rota 121)',
        description:
          'Use a Acro Bike para alcançar o setor de Heracross na Safari Zone.',
      },
      {
        id: 'rs-07-rival4',
        title: 'Vença a 4ª e última luta do Rival em Lilycove City',
        description:
          'Enfrente Brendan/May na porta da Loja de Departamentos de Lilycove.', achievementIds: ['rb-ach-rival-4', 'sp-ach-rival-4'],
      },
      {
        id: 'rs-07-mtpyre',
        title: 'Capture Meditite no Mt. Pyre',
        description:
          'Use Surf ao sul das Rotas 121/122 e capture Meditite na área externa do Mt. Pyre.',
      },
      {
        id: 'rs-07-mtpyre-duskull',
        title: 'Capture Duskull no Mt. Pyre',
        description:
          'Explore os andares internos ou externos do Mt. Pyre para registrar Duskull.',
      },
      {
        id: 'rs-07-mtpyre-chimecho',
        title: 'Capture Chimecho (2%) no topo do Mt. Pyre',
        description:
          'Procure na grama do cume externo pelo raro Chimecho (apenas 2% de chance).',
      },
      {
        id: 'rs-07-mtpyre-b',
        title: 'Receba a Red Orb (Ruby) ou Blue Orb (Sapphire) no topo do Mt. Pyre',
        description:
          'Fale com o casal idoso no santuário depois que o líder vilão roubar a outra orbe.',
      },
      {
        id: 'rs-07-hideout',
        title: 'Assista ao roubo do submarino em Slateport Harbor',
        description:
          'Voe até Slateport e fale com Capt. Stern em frente ao porto para avançar a história.',
      },
      {
        id: 'rs-07-hideout-b',
        title: 'Pegue a MASTER BALL no Magma/Aqua Hideout em Lilycove',
        description:
          'Na sala das 4 Pokébolas (2 são Electrodes Nv. 30), garanta a Master Ball ANTES de derrotar o comandante!',
        isMissable: true,
        missableNote: 'A caverna fecha permanentemente após a fuga do submarino!', achievementIds: ['rb-ach-master-ball', 'sp-ach-master-ball'],
      },
      {
        id: 'rs-07-hideout-c',
        title: 'Derrote Tabitha (Ruby) ou Matt (Sapphire) no esconderijo',
        description:
          'Enfrente o comandante ao lado do submarino para liberar a ida a Mossdeep City.', achievementIds: ['rb-ach-magma-hideout', 'sp-ach-aqua-hideout'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 25,
        name: 'Pikachu',
        types: ['Electric'],
        location: 'Safari Zone',
        method: 'Safari Zone',
        levelRange: 'Nv. 25–27',
        rate: '5%',
        beginnerTip: 'Leve um Pikachu extra para trocar por Skitty em Fortree.',
        priority: 'recomendado',
      },
      {
        pokemonId: 214,
        name: 'Heracross',
        types: ['Bug', 'Fighting'],
        location: 'Safari Zone (Acro Bike)',
        method: 'Safari Zone',
        levelRange: 'Nv. 27–29',
        rate: '5%',
        beginnerTip: 'Excelente opção Lutador/Inseto contra Sidney, Glacia e Steven.',
        priority: 'raro',
      },
      {
        pokemonId: 307,
        name: 'Meditite',
        types: ['Fighting', 'Psychic'],
        location: 'Mt. Pyre (Área Externa)',
        method: 'Grama Alta',
        levelRange: 'Nv. 27–29',
        rate: '30%',
        beginnerTip: 'Disponível normalmente em Ruby & Sapphire (ausente em Emerald).',
        priority: 'recomendado',
      },
      {
        pokemonId: 358,
        name: 'Chimecho',
        types: ['Psychic'],
        location: 'Mt. Pyre (Topo)',
        method: 'Grama Alta',
        levelRange: 'Nv. 28',
        rate: '2%',
        beginnerTip: 'Capture antes de descer para evitar voltar só por ele na Pokédex.',
        priority: 'raro',
      },
      {
        pokemonId: 355,
        name: 'Duskull',
        types: ['Ghost'],
        location: 'Mt. Pyre (Interior)',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 22–30',
        rate: '80% (Ruby) / 10% (Sapphire)',
        beginnerTip: 'Muito comum em Ruby dentro de Mt. Pyre.',
        priority: 'recomendado',
      },
    ],
    relatedAchievementIds: [
      'rb-ach-rival-4',
      'rb-ach-master-ball',
      'rb-ach-magma-hideout',
      'rb-ach-black-belt',
      'sp-ach-rival-4',
      'sp-ach-master-ball',
      'sp-ach-aqua-hideout',
      'sp-ach-lottery',
    ],
  },
  {
    id: 'rs-cap-08',
    number: '08',
    title: 'Mossdeep (Tate & Liza), Shoal Cave & Seafloor Cavern',
    regionArea: 'Rotas 124–128 → Mossdeep → Shoal Cave → Seafloor Cavern',
    recommendedLevelRange: 'Nv. 39 – 44',
    summary:
      'Navegue até Mossdeep City, vença os gêmeos Tate & Liza pela Mind Badge, pegue o HM08 Dive com Steven, explore o Abandoned Ship (Scanner), forje o Shell Bell na Shoal Cave e invada a Seafloor Cavern.',
    beginnerNote:
      'Em Ruby & Sapphire, Tate & Liza usam apenas Lunatone e Solrock (Nv. 42) — bem mais simples que os 4 Pokémon de Emerald! Ataques em área como Surf e Dark/Ghost derrubam ambos rápido.',
    missableAlerts: [
      'Após pegar o HM08 Dive, mergulhe no interior do Abandoned Ship (Rota 108) para pegar o Scanner e troque com Capt. Stern por DeepSeaTooth ou DeepSeaScale!',
    ],
    steps: [
      {
        id: 'rs-08-tateliza',
        title: 'Derrote Tate & Liza para conquistar a Mind Badge',
        description:
          'Batalha em dupla contra Lunatone e Solrock (ambos Nv. 42) no Ginásio de Mossdeep.', achievementIds: ['rb-ach-badge-7', 'sp-ach-badge-7'],
      },
      {
        id: 'rs-08-tateliza-b',
        title: 'Receba o HM08 Dive na casa de Steven em Mossdeep',
        description:
          'Visite a casa a noroeste da ilha logo após vencer o 7º ginásio.',
      },
      {
        id: 'rs-08-tateliza-c',
        title: 'Pegue a Super Rod em Mossdeep City',
        description:
          'Converse com o pescador na casa localizada no canto nordeste de Mossdeep.',
      },
      {
        id: 'rs-08-shoal',
        title: 'Colete 4 Shoal Shells na Shoal Cave (maré alta)',
        description:
          'Visite a Shoal Cave na maré alta (09h–15h / 21h–03h) para recolher 4 Shoal Shells.',
      },
      {
        id: 'rs-08-shoal-salt',
        title: 'Colete 4 Shoal Salts na Shoal Cave (maré baixa)',
        description:
          'Visite a Shoal Cave na maré baixa (03h–09h / 15h–21h) para recolher 4 Shoal Salts (e encontrar Spheal/Snorunt).',
      },
      {
        id: 'rs-08-shoal-b',
        title: 'Forje o Shell Bell na entrada da Shoal Cave',
        description:
          'Entregue os 4 Shells e 4 Salts ao ancião perto da entrada da caverna.', achievementIds: ['rb-ach-shell-bell', 'sp-ach-shell-bell'],
      },
      {
        id: 'rs-08-scanner',
        title: 'Pegue o Scanner submerso no Abandoned Ship (Rota 108)',
        description:
          'Mergulhe na sala alagada do navio abandonado e examine o brilho na cabine final.',
      },
      {
        id: 'rs-08-scanner-b',
        title: 'Troque o Scanner com Capt. Stern em Slateport',
        description:
          'Escolha entre DeepSeaTooth (Huntail) ou DeepSeaScale (Gorebyss) para evoluir Clamperl.', achievementIds: ['rb-ach-scanner', 'sp-ach-scanner'],
      },
      {
        id: 'rs-08-seafloor',
        title: 'Mergulhe na Rota 128 e atravesse a Seafloor Cavern',
        description:
          'Leve Surf, Dive, Strength e Rock Smash para resolver os blocos de pedra no fundo da caverna.',
      },
      {
        id: 'rs-08-seafloor-b',
        title: 'Derrote Maxie (Ruby) ou Archie (Sapphire) na Seafloor Cavern',
        description:
          'Vença o líder vilão diante de Groudon ou Kyogre antes de seguir para Sootopolis.', achievementIds: ['rb-ach-seafloor', 'sp-ach-seafloor'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 369,
        name: 'Relicanth',
        types: ['Water', 'Rock'],
        location: 'Fundo do Mar (Rotas 124 & 126)',
        method: 'Mergulho (Dive)',
        levelRange: 'Nv. 30–35',
        rate: '5%',
        beginnerTip: 'Já capture agora para abrir a câmara dos Regis logo depois!',
        priority: 'essencial',
      },
      {
        pokemonId: 366,
        name: 'Clamperl',
        types: ['Water'],
        location: 'Fundo do Mar (Rotas 124 & 126)',
        method: 'Mergulho (Dive)',
        levelRange: 'Nv. 20–35',
        rate: '65%',
        beginnerTip: 'Evolui com DeepSeaTooth ou DeepSeaScale via troca.',
        priority: 'essencial',
      },
      {
        pokemonId: 363,
        name: 'Spheal',
        types: ['Ice', 'Water'],
        location: 'Shoal Cave',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 26–32',
        rate: '50%',
        beginnerTip: 'Walrein é uma das melhores escolhas contra a Elite Four.',
        priority: 'essencial',
      },
      {
        pokemonId: 361,
        name: 'Snorunt',
        types: ['Ice'],
        location: 'Shoal Cave (Sala de Gelo — maré baixa)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 26–30',
        rate: '10%',
        beginnerTip: 'Encontrado apenas na sala congelada de baixo durante a maré baixa.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Tate & Liza',
      city: 'Mossdeep City',
      badgeName: 'Mind Badge',
      specialty: 'Psíquico (Dupla)',
      recommendedLevel: 42,
      acePokemon: 'Solrock & Lunatone (Nv. 42)',
      teamPokemon: [
        {
          pokemonId: 337,
          name: 'Lunatone',
          level: 42,
          types: ['Rock', 'Psychic'],
          moves: 'Psychic, Hypnosis, Light Screen, Calm Mind',
          tip: 'Cuidado com Hypnosis e Light Screen; ataques Noturnos (Crunch) e Surf atingem fraqueza.',
        },
        {
          pokemonId: 338,
          name: 'Solrock',
          level: 42,
          types: ['Rock', 'Psychic'],
          moves: 'Psychic, Flamethrower, SolarBeam, Sunny Day',
          tip: 'Usa Sunny Day para ativar SolarBeam em 1 turno. Ataque primeiro com Surf ou Shadow Ball/Crunch!',
        },
      ],
      beginnerCounters: ['Sharpedo / Absol (Crunch / Shadow Ball)', 'Swampert / Milotic / Starmie (Surf em dupla)', 'Sableye (Sapphire — imune a Psychic!)'],
      tactic:
        'Em Ruby & Sapphire Tate & Liza têm apenas Lunatone e Solrock (ambos Nv. 42 e imunes a Terra por Levitate). Um usuário de Surf rápido + um atacante Noturno/Fantasma vencem em poucos turnos!',
    },
    relatedAchievementIds: [
      'rb-ach-badge-7',
      'rb-ach-scanner',
      'rb-ach-shell-bell',
      'rb-ach-seafloor',
      'sp-ach-badge-7',
      'sp-ach-scanner',
      'sp-ach-shell-bell',
      'sp-ach-seafloor',
    ],
  },
  {
    id: 'rs-cap-09',
    number: '09',
    title: 'Cave of Origin, Orbe ao Mt. Pyre & Wallace (8º Líder)',
    regionArea: 'Rota 126 → Sootopolis City → Cave of Origin → Mt. Pyre',
    recommendedLevelRange: 'Nv. 42 – 46',
    summary:
      'Mergulhe na Rota 126 para entrar na cratera de Sootopolis City em meio ao clima extremo de Drought (Ruby) ou Drizzle (Sapphire). Entre na Cave of Origin, capture Groudon ou Kyogre (Nv. 45), devolva sua Orb ao Mt. Pyre e derrote Wallace no 8º Ginásio.',
    beginnerNote:
      'Em Ruby & Sapphire, WALLACE é o 8º Líder de Ginásio em Sootopolis (não existe Juan, que só apareceu no Emerald)! Salve antes de enfrentar Groudon ou Kyogre porque você precisa capturá-lo aqui — se derrotá-lo, ele não volta!',
    missableAlerts: [
      'SALVE (START → SAVE) antes de entrar na sala final da Cave of Origin! Se você derrotar Groudon/Kyogre, ele desaparece definitivamente (em Sapphire há conquista para capturar Kyogre SEM Master Ball!).',
      'Após resolver a Cave of Origin, voe ao topo do Mt. Pyre e fale com o casal para devolver a Orb e ganhar a conquista Farewell / The Calm Beyond!',
    ],
    steps: [
      {
        id: 'rs-09-origin',
        title: 'Chegue a Sootopolis City mergulhando na Rota 126',
        description:
          'Emerja na cratera da cidade e fale com Steven e Wallace em frente à Cave of Origin.',
      },
      {
        id: 'rs-09-origin-b',
        title: 'Salve e capture Groudon (Ruby) ou Kyogre (Sapphire)',
        description:
          'Desça a Cave of Origin com Flash até o encontro Nv. 45. Use Ultra/Net/Timer Balls e guarde a Master Ball!',
        isMissable: true,
        missableNote: 'Se derrotar Groudon/Kyogre, ele desaparece para sempre em Ruby & Sapphire!', achievementIds: ['rb-ach-groudon', 'sp-ach-kyogre'],
      },
      {
        id: 'rs-09-returnorb',
        title: 'Devolva a Red Orb / Blue Orb no topo do Mt. Pyre',
        description:
          'Com o clima normalizado, retorne ao santuário do cume e entregue a orbe aos guardiões.', achievementIds: ['rb-ach-farewell', 'sp-ach-blue-orb'],
      },
      {
        id: 'rs-09-wallace',
        title: 'Resolva o piso de gelo do Ginásio de Sootopolis',
        description:
          'Pise em todos os quadrados de gelo sem repetir nenhum para erguer cada escada.',
      },
      {
        id: 'rs-09-wallace-b',
        title: 'Derrote Wallace pela Rain Badge e HM07 Waterfall',
        description:
          'Vença os 5 Pokémon de Água de Wallace (até Milotic Nv. 43) para receber a insígnia e o HM07.', achievementIds: ['rb-ach-badge-8', 'sp-ach-badge-8'],
      },
      {
        id: 'rs-09-pacifidlog',
        title: 'Navegue até Pacifidlog Town (TM27 Return ou TM21 Frustration)',
        description:
          'Siga pelas Rotas 129–131 e visite a casa ao sudoeste da cidade.',
      },
      {
        id: 'rs-09-pacifidlog-b',
        title: '(Ruby) Mostre Seedot e Barboach gigantes aos irmãos de Pacifidlog',
        description:
          'Requisito para a conquista Size Matters exclusiva de Pokémon Ruby.', achievementIds: ['rb-ach-size-matters'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 383,
        name: 'Groudon',
        types: ['Ground'],
        location: 'Cave of Origin (Exclusivo Ruby)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 45',
        rate: 'Único (Ruby)',
        beginnerTip: 'Em Sapphire é Kyogre (Água, Nv. 45). Salve antes e reduza o HP sem derrotar!',
        priority: 'lendario',
      },
      {
        pokemonId: 320,
        name: 'Wailmer',
        types: ['Water'],
        location: 'Rotas 124–134',
        method: 'Super Rod',
        levelRange: 'Nv. 25–40',
        rate: '60%',
        beginnerTip: 'Evolua no Nv. 40 para Wailord — obrigatório para o puzzle dos Regis.',
        priority: 'essencial',
      },
      {
        pokemonId: 120,
        name: 'Staryu',
        types: ['Water'],
        location: 'Lilycove City',
        method: 'Super Rod',
        levelRange: 'Nv. 30–35',
        rate: '15%',
        beginnerTip: 'Starmie aprende Surf, Ice Beam, Thunderbolt e Psychic.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Wallace',
      city: 'Sootopolis City',
      badgeName: 'Rain Badge',
      specialty: 'Água',
      recommendedLevel: 44,
      acePokemon: 'Milotic (Nv. 43)',
      teamPokemon: [
        {
          pokemonId: 370,
          name: 'Luvdisc',
          level: 40,
          types: ['Water'],
          moves: 'Water Pulse, Attract, Sweet Kiss, Flail',
          tip: 'Frágil, cuidado só com confusão/Attract.',
        },
        {
          pokemonId: 340,
          name: 'Whiscash',
          level: 42,
          types: ['Water', 'Ground'],
          moves: 'Rain Dance, Water Pulse, Amnesia, Earthquake',
          tip: 'Imune a Elétrico! Use golpes Planta (4x de dano).',
        },
        {
          pokemonId: 364,
          name: 'Sealeo',
          level: 40,
          types: ['Ice', 'Water'],
          moves: 'Encore, Body Slam, Aurora Beam, Water Pulse',
          tip: 'Fraco a Elétrico e Lutador.',
        },
        {
          pokemonId: 119,
          name: 'Seaking',
          level: 42,
          types: ['Water'],
          moves: 'Rain Dance, Water Pulse, Horn Drill, Fury Attack',
          tip: 'Derrube rápido para não tomar Horn Drill por sorte!',
        },
        {
          pokemonId: 350,
          name: 'Milotic',
          level: 43,
          types: ['Water'],
          moves: 'Water Pulse, Twister, Recover, Toxic',
          tip: 'Tem defesa especial enorme e Recover — ataque com Thunderbolt/Giga Drain contínuo ou golpes físicos fortes.',
        },
      ],
      beginnerCounters: ['Manectric / Magneton / Gardevoir (Thunderbolt)', 'Sceptile / Breloom / Ludicolo (Giga Drain / Leaf Blade)', 'Lanturn'],
      tactic:
        'Wallace lidera o 8º ginásio em Ruby & Sapphire (enquanto no Emerald ele é o Campeão). Leve um Elétrico para Luvdisc/Sealeo/Seaking/Milotic e um golpe Planta só para Whiscash (4x!).',
    },
    relatedAchievementIds: [
      'rb-ach-groudon',
      'rb-ach-farewell',
      'rb-ach-badge-8',
      'rb-ach-size-matters',
      'sp-ach-kyogre',
      'sp-ach-blue-orb',
      'sp-ach-badge-8',
    ],
  },
  {
    id: 'rs-cap-10',
    number: '10',
    title: 'Victory Road, Elite Four & Campeão Steven Stone',
    regionArea: 'Rota 128 → Ever Grande City → Victory Road → Liga Hoenn',
    recommendedLevelRange: 'Nv. 50 – 58',
    summary:
      'Suba a cachoeira da Rota 128 até Ever Grande City, atravesse a Victory Road derrotando Wally pela última vez na saída, vença Sidney, Phoebe, Glacia e Drake e enfrente o verdadeiro Campeão de Ruby & Sapphire: Steven Stone!',
    beginnerNote:
      'Tanto em Ruby (Epic Sweep) quanto em Sapphire (Exclusive Excellence) existe uma conquista para vencer a Liga em uma única sessão usando 6 Pokémon exclusivos da versão (sem lendários). Você pode fazer isso na revanche após treinar!',
    missableAlerts: [
      'Para atravessar a Victory Road você precisa levar Surf, Waterfall, Strength, Rock Smash e Flash.',
      'Após a Liga, você já pode voltar a Meteor Falls com Waterfall para pegar Bagon (Dragon Fang) e enfrentar Wally em revanches na Victory Road (Owning Wally na 4ª revanche em diante!).',
    ],
    steps: [
      {
        id: 'rs-10-vr',
        title: 'Atravesse a Victory Road em Ever Grande City',
        description:
          'Suba a grande cachoeira da Rota 128 e leve Surf, Waterfall, Strength, Rock Smash e Flash.',
      },
      {
        id: 'rs-10-vr-b',
        title: 'Derrote Wally na saída da Victory Road',
        description:
          'Vença o time completo dele (Altaria, Delcatty, Magneton, Roselia e Gardevoir Nv. 45).', achievementIds: ['rb-ach-wally', 'sp-ach-wally'],
      },
      {
        id: 'rs-10-e4',
        title: 'Vença Sidney, Phoebe, Glacia e Drake na Elite Four',
        description:
          'Prepare Revives, Full Restores e cobertura de Lutador, Noturno/Fantasma e Gelo.',
      },
      {
        id: 'rs-10-steven',
        title: 'Derrote o Campeão Steven Stone e entre no Hall of Fame',
        description:
          'Enfrente Steven até Metagross Nv. 58 usando Earthquake, Flamethrower/Fire Blast e Surf.', achievementIds: ['rb-ach-champion', 'sp-ach-champion'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 371,
        name: 'Bagon',
        types: ['Dragon'],
        location: 'Meteor Falls (Sala de Waterfall)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 25–35',
        rate: '25%',
        beginnerTip: 'Pode segurar Dragon Fang (5%) para Hoard Lord em Ruby e evolui para Salamence no Nv. 50.',
        priority: 'raro',
      },
      {
        pokemonId: 297,
        name: 'Hariyama',
        types: ['Fighting'],
        location: 'Victory Road',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 38–42',
        rate: '35%',
        beginnerTip: 'Reforço imediato de nível alto contra Sidney e Glacia.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Campeão Steven Stone',
      city: 'Ever Grande City (Liga Pokémon)',
      badgeName: 'Hall of Fame de Hoenn',
      specialty: 'Aço & Pedra',
      recommendedLevel: 56,
      acePokemon: 'Metagross (Nv. 58)',
      teamPokemon: [
        {
          pokemonId: 227,
          name: 'Skarmory',
          level: 57,
          types: ['Steel', 'Flying'],
          moves: 'Toxic, Aerial Ace, Spikes, Steel Wing',
          tip: 'Cuidado com Spikes/Toxic. Derrube rápido com Thunderbolt ou Flamethrower.',
        },
        {
          pokemonId: 344,
          name: 'Claydol',
          level: 55,
          types: ['Ground', 'Psychic'],
          moves: 'Light Screen, Reflect, AncientPower, Earthquake',
          tip: 'Usa telas defensivas! Derrube com Surf ou Giga Drain/Shadow Ball.',
        },
        {
          pokemonId: 306,
          name: 'Aggron',
          level: 56,
          types: ['Steel', 'Rock'],
          moves: 'Thunder, Earthquake, SolarBeam, Dragon Claw',
          tip: '4x fraco contra Terra e Lutador (Earthquake / Brick Break).',
        },
        {
          pokemonId: 346,
          name: 'Cradily',
          level: 56,
          types: ['Rock', 'Grass'],
          moves: 'Giga Drain, AncientPower, Confuse Ray, Sludge Bomb',
          tip: 'Fraco contra Lutador, Gelo e Inseto (Brick Break / Ice Beam).',
        },
        {
          pokemonId: 348,
          name: 'Armaldo',
          level: 56,
          types: ['Rock', 'Bug'],
          moves: 'Water Pulse, AncientPower, Aerial Ace, Slash',
          tip: 'Fraco contra Água e Pedra (Surf / Rock Slide).',
        },
        {
          pokemonId: 376,
          name: 'Metagross',
          level: 58,
          types: ['Steel', 'Psychic'],
          moves: 'Meteor Mash, Psychic, Earthquake, Hyper Beam',
          tip: 'Ás de Steven! Use Earthquake (Swampert/Flygon/Groudon) ou Flamethrower/Fire Blast para vencê-lo antes que Meteor Mash suba o Ataque.',
        },
      ],
      beginnerCounters: ['Swampert / Flygon (Earthquake + Surf)', 'Blaziken / Camerupt (Flamethrower + Brick Break)', 'Walrein / Starmie (Surf + Ice Beam)'],
      tactic:
        'Em Ruby & Sapphire Steven Stone é o Campeão (em Emerald ele vira chefe opcional em Meteor Falls). Fogo, Terra, Água e Lutador cobrem toda a equipe dele com eficiência máxima!',
    },
    relatedAchievementIds: [
      'rb-ach-wally',
      'rb-ach-champion',
      'rb-ach-epic-sweep',
      'rb-ach-dragon-fang',
      'rb-ach-owning-wally',
      'sp-ach-wally',
      'sp-ach-champion',
      'sp-ach-exclusive-excellence',
    ],
  },
  {
    id: 'rs-cap-11',
    number: '11',
    title: 'Pós-Liga: Beldum, Latios/Latias, Sky Pillar & Trio Regi',
    regionArea: 'Mossdeep → Hoenn (Errante) → Sky Pillar → Sealed Chamber',
    recommendedLevelRange: 'Nv. 40 – 75',
    summary:
      'Receba o S.S. Ticket com Norman em casa e veja a reportagem na TV para liberar Latios (Ruby) ou Latias (Sapphire). Pegue Beldum na casa de Steven, suba o Sky Pillar pós-Liga atrás de Rayquaza (Nv. 70) e resolva os enigmas originais de Regirock, Regice e Registeel.',
    beginnerNote:
      'Atenção redobrada nos enigmas dos Regis de Ruby & Sapphire: Relicanth vai em 1º e Wailord por ÚLTIMO na Sealed Chamber! Regice exige ficar 2 minutos parado; Registeel usa Fly no centro; Regirock usa Strength após 2 direita + 2 baixo.',
    missableAlerts: [
      'Em Ruby há conquista para capturar Latios SEM usar a Master Ball (Professional Catcher) e para interagir com todos os estáticos (Pest Control)!',
      'Salve manualmente diante de Rayquaza, Regirock, Regice e Registeel — se derrotar qualquer um deles, não há revanche em Ruby & Sapphire.',
    ],
    steps: [
      {
        id: 'rs-11-ssticket',
        title: 'Pegue o S.S. Ticket com Norman em Littleroot',
        description:
          'Desça as escadas de casa após os créditos para receber o S.S. Ticket do seu pai.',
      },
      {
        id: 'rs-11-beldum-lati',
        title: 'Libere e capture Latios (Ruby) ou Latias (Sapphire)',
        description:
          'Assista à reportagem na TV em Littleroot para ativar o lendário errante (Nv. 40) por Hoenn e capturá-lo.', achievementIds: ['rb-ach-latios', 'sp-ach-latias'],
      },
      {
        id: 'rs-11-beldum-lati-b',
        title: 'Pegue o Beldum (Nv. 5) na casa de Steven em Mossdeep',
        description:
          'Recolha a Poké Ball em cima da mesa com a carta deixada por Steven.',
      },
      {
        id: 'rs-11-rayquaza',
        title: 'Suba o Sky Pillar usando a Mach Bike',
        description:
          'Localizado ao norte da Rota 131 (só abre pós-Liga em R/S). Atravesse as rachaduras do 2º e 4º andar.',
      },
      {
        id: 'rs-11-rayquaza-b',
        title: 'Salve e capture Rayquaza (Nv. 70) no topo do Sky Pillar',
        description:
          'Leve Status (Sleep/Paralyze) e Timer/Ultra Balls para garantir a captura.',
        isMissable: true,
        missableNote: 'Se derrotar Rayquaza, ele não reaparece em Ruby & Sapphire!', achievementIds: ['rb-ach-rayquaza', 'sp-ach-rayquaza'],
      },
      {
        id: 'rs-11-sealed',
        title: 'Abra a Sealed Chamber na Rota 134',
        description:
          'Leve Dig, Dive, Relicanth em 1º e Wailord em 6º. Mergulhe ao sul da Rota 134, leia o Braille, emerja, use Dig na parede e leia a placa final.',
      },
      {
        id: 'rs-11-regis',
        title: 'Salve e capture Regirock na Desert Ruins (Rota 111)',
        description:
          'Leia o Braille da parede, dê 2 passos à direita, 2 para baixo e use Strength.',
        isMissable: true,
        missableNote: 'Salve antes — encontro único!', achievementIds: ['rb-ach-regirock', 'sp-ach-regirock'],
      },
      {
        id: 'rs-11-regis-b',
        title: 'Salve e capture Regice na Island Cave (Rota 105)',
        description:
          'Leia o Braille da parede e permaneça completamente parado por 2 minutos.',
        isMissable: true,
        missableNote: 'Salve antes — encontro único!', achievementIds: ['rb-ach-regice', 'sp-ach-regice'],
      },
      {
        id: 'rs-11-regis-c',
        title: 'Salve e capture Registeel na Ancient Tomb (Rota 120)',
        description:
          'Leia o Braille, vá até o centro exato da sala e use HM02 Fly.',
        isMissable: true,
        missableNote: 'Salve antes — encontro único!', achievementIds: ['rb-ach-registeel', 'sp-ach-registeel'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 374,
        name: 'Beldum',
        types: ['Steel', 'Psychic'],
        location: 'Mossdeep City (Casa de Steven)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: 'Presente Único',
        beginnerTip: 'Evolui para Metang (20) e Metagross (45) — pilar na Battle Tower.',
        priority: 'essencial',
      },
      {
        pokemonId: 381,
        name: 'Latios',
        types: ['Dragon', 'Psychic'],
        location: 'Hoenn (Errante — Exclusivo Ruby)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Único (Ruby)',
        beginnerTip: 'Em Sapphire aparece Latias! Use Master Ball ou Wobbuffet (Shadow Tag) / Crobat (Mean Look).',
        priority: 'lendario',
      },
      {
        pokemonId: 384,
        name: 'Rayquaza',
        types: ['Dragon', 'Flying'],
        location: 'Sky Pillar (Rota 131)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: 'Único (Pós-Liga)',
        beginnerTip: 'Leve Pokémon com Sleep/Paralysis + Timer/Ultra Balls e Mach Bike.',
        priority: 'lendario',
      },
      {
        pokemonId: 377,
        name: 'Regirock',
        types: ['Rock'],
        location: 'Desert Ruins (Rota 111)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Único (Strength)',
        beginnerTip: '2 passos à direita, 2 para baixo + Strength.',
        priority: 'lendario',
      },
      {
        pokemonId: 378,
        name: 'Regice',
        types: ['Ice'],
        location: 'Island Cave (Rota 105)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Único (2 min parado)',
        beginnerTip: 'Leia o Braille e fique 2 minutos completamente imóvel.',
        priority: 'lendario',
      },
      {
        pokemonId: 379,
        name: 'Registeel',
        types: ['Steel'],
        location: 'Ancient Tomb (Rota 120)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Único (Fly no centro)',
        beginnerTip: 'Vá até o centro exato da sala e use HM02 Fly.',
        priority: 'lendario',
      },
    ],
    relatedAchievementIds: [
      'rb-ach-latios',
      'rb-ach-latios-pro',
      'rb-ach-rayquaza',
      'rb-ach-regirock',
      'rb-ach-regice',
      'rb-ach-registeel',
      'rb-ach-pest-control',
      'sp-ach-latias',
      'sp-ach-rayquaza',
      'sp-ach-regirock',
      'sp-ach-regice',
      'sp-ach-registeel',
    ],
  },
  {
    id: 'rs-cap-12',
    number: '12',
    title: 'Battle Tower, Contests, Secret Base & 100% Hoenn',
    regionArea: 'S.S. Tidal → Battle Tower → Trick House → Lilycove Contest Hall',
    recommendedLevelRange: 'Nv. 50 – 100',
    summary:
      'Embarque no S.S. Tidal entre Slateport e Lilycove para chegar à Battle Tower (onde você busca 50 e 100 vitórias seguidas), conclua os 8 desafios da Trick House, vença os Contests Master Rank, decore sua Secret Base e feche a Pokédex de Hoenn.',
    beginnerNote:
      'Em Ruby, o pós-game do RetroAchievements foca em 100 vitórias na Battle Tower, todos os 50 TMs, Trainer’s Eyes completo, Absol com Baton Pass e 177 Pokémon nativos. Já em Sapphire, o foco é vencer todos os 5 Contests Master Rank, Ribbon Master (25 faixas), coletar Berries e mobiliar toda a Secret Base!',
    missableAlerts: [
      'Mantenha todos os TMs compráveis simultaneamente na mochila em Ruby para liberar Machine Collector!',
    ],
    steps: [
      {
        id: 'rs-12-trick',
        title: 'Conclua os 8 enigmas da Trick House (Rota 110)',
        description:
          'Após a Liga, complete o 8º desafio final para ganhar a Red Tent (Ruby) ou Blue Tent (Sapphire).', achievementIds: ['rb-ach-trick-house', 'sp-ach-trick-house'],
      },
      {
        id: 'rs-12-battletower',
        title: 'Pegue os Leftovers no lixo do S.S. Tidal',
        description:
          'Embarque entre Slateport e Lilycove e examine a lixeira no porão do navio.',
      },
      {
        id: 'rs-12-battletower-b',
        title: 'Vença 50 batalhas seguidas na Battle Tower (Nv. 50)',
        description:
          'Monte um trio forte (Latios/Latias, Metagross, Swampert/Milotic) e alcance 50 vitórias consecutivas no modo Level 50.', achievementIds: ['rb-ach-bt-50-lv50'],
      },
      {
        id: 'rs-12-bt-lv100',
        title: 'Vença 50 batalhas seguidas na Battle Tower (Nv. 100)',
        description:
          'Alcance uma sequência de 50 vitórias seguidas na Battle Tower no modo Level 100.', achievementIds: ['rb-ach-bt-50-lv100'],
      },
      {
        id: 'rs-12-bt-100',
        title: 'Alcance 100 vitórias seguidas na Battle Tower',
        description:
          'Chegue a 100 vitórias consecutivas na Battle Tower em qualquer modo.', achievementIds: ['rb-ach-bt-100'],
      },
      {
        id: 'rs-12-contests-base',
        title: 'Vença seu 1º Contest Master Rank em Lilycove',
        description:
          'Use Pokéblocks de alto nível e Scarfs para vencer sua primeira categoria Master Rank.', achievementIds: ['sp-ach-contest-win'],
      },
      {
        id: 'rs-12-contest-cool',
        title: 'Vença o Master Rank Cool Contest (retrato no Museu)',
        description:
          'Vença o Cool Contest Master Rank com pontuação alta para garantir o retrato no Museu de Lilycove.', achievementIds: ['sp-ach-contest-cool'],
      },
      {
        id: 'rs-12-contest-cute',
        title: 'Vença o Master Rank Cute Contest (retrato no Museu)',
        description:
          'Vença o Cute Contest Master Rank com pontuação alta para garantir o retrato no Museu de Lilycove.', achievementIds: ['sp-ach-contest-cute'],
      },
      {
        id: 'rs-12-contest-beauty',
        title: 'Vença o Master Rank Beauty Contest (retrato no Museu)',
        description:
          'Vença o Beauty Contest Master Rank com pontuação alta para garantir o retrato no Museu de Lilycove.', achievementIds: ['sp-ach-contest-beauty'],
      },
      {
        id: 'rs-12-contest-smart',
        title: 'Vença o Master Rank Smart Contest (retrato no Museu)',
        description:
          'Vença o Smart Contest Master Rank com pontuação alta para garantir o retrato no Museu de Lilycove.', achievementIds: ['sp-ach-contest-smart'],
      },
      {
        id: 'rs-12-contest-tough',
        title: 'Vença o Master Rank Tough Contest (retrato no Museu)',
        description:
          'Vença o Tough Contest Master Rank com pontuação alta para garantir o retrato no Museu de Lilycove.', achievementIds: ['sp-ach-contest-tough'],
      },
      {
        id: 'rs-12-contests-base-b',
        title: '(Sapphire) Colete as Berries de Hoenn',
        description:
          'Colete todas as variedades de Berries de Hoenn (exceto Wiki, Mago, Aguav, Durin e Liechi).', achievementIds: ['sp-ach-berries'],
      },
      {
        id: 'rs-12-ribbons',
        title: '(Sapphire) Conquiste 25 Ribbons em um único Pokémon',
        description:
          'Reúna 25 faixas no mesmo Pokémon e abra a tela de Ribbons no PokéNav.', achievementIds: ['sp-ach-ribbon-master'],
      },
      {
        id: 'rs-12-contests-base-c',
        title: 'Preencha os 16 espaços de decoração da Secret Base',
        description:
          'Decore todos os 16 slots disponíveis na sua Secret Base.', achievementIds: ['sp-ach-base-comfy'],
      },
      {
        id: 'rs-12-base-orchestra',
        title: 'Toque o tema de Pallet nos Note Mats da Secret Base',
        description:
          'Posicione e toque as primeiras 15 notas do tema de Pallet Town nos Note Mats.', achievementIds: ['sp-ach-base-orchestra'],
      },
      {
        id: 'rs-12-base-chairs',
        title: 'Obtenha todas as cadeiras, mesas e almofadas da Secret Base',
        description:
          'Compre ou colete toda a mobília de mesas, cadeiras e almofadas para a Secret Base.', achievementIds: ['sp-ach-base-chairs'],
      },
      {
        id: 'rs-12-base-mats',
        title: 'Obtenha todos os tapetes, plantas e pôsteres da Secret Base',
        description:
          'Reúna todos os tapetes, plantas decorativas e pôsteres disponíveis.', achievementIds: ['sp-ach-base-mats'],
      },
      {
        id: 'rs-12-base-dolls',
        title: 'Obtenha 16 bonecos pequenos e a Wailmer Doll',
        description:
          'Complete a coleção de 16 bonecos pequenos mais a grande Wailmer Doll.', achievementIds: ['sp-ach-base-dolls'],
      },
      {
        id: 'rs-12-base-ornaments',
        title: 'Obtenha os ornamentos da Secret Base',
        description:
          'Colete Solid Board, Glass Ornament, Tent, Escudos e demais ornamentos da Secret Base.', achievementIds: ['sp-ach-base-ornaments'],
      },
      {
        id: 'rs-12-dex100',
        title: 'Faça a troca interna em Rustboro (Makuhita → Slakoth)',
        description:
          'Troque um Makuhita por Slakoth com o NPC em Rustboro City.',
      },
      {
        id: 'rs-12-trade-fortree',
        title: 'Faça a troca interna em Fortree (Pikachu → Skitty)',
        description:
          'Troque um Pikachu por Skitty com a NPC em Fortree City.',
      },
      {
        id: 'rs-12-trade-pacifidlog',
        title: 'Faça a troca interna em Pacifidlog (Bellossom → Corsola)',
        description:
          'Troque um Bellossom por Corsola com o NPC em Pacifidlog Town.', achievementIds: ['rb-ach-gifts-trades'],
      },
      {
        id: 'rs-12-dex100-b',
        title: 'Colete todos os 50 TMs de Hoenn',
        description:
          'Em Ruby, mantenha todos os TMs compráveis simultaneamente na mochila para Machine Collector.', achievementIds: ['rb-ach-machine-collector'],
      },
      {
        id: 'rs-12-dex100-c',
        title: 'Registre todos os treinadores no Trainer’s Eyes',
        description:
          'Complete a lista de treinadores possíveis no Trainer’s Eyes do PokéNav.', achievementIds: ['rb-ach-trainers-eyes'],
      },
      {
        id: 'rs-12-dex-177',
        title: 'Capture todos os 177 Pokémon nativos da versão',
        description:
          'Revise evoluções, exclusivos e estáticos (ou 202 da Hoenn Dex via troca entre Ruby e Sapphire).', achievementIds: ['rb-ach-dex-177'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 287,
        name: 'Slakoth',
        types: ['Normal'],
        location: 'Rustboro City (Troca por Makuhita)',
        method: 'Troca no Jogo',
        levelRange: 'Igual ao seu',
        rate: 'Troca Única',
        beginnerTip: 'Conta para Not Totally Scammed (Ruby) e ajuda na Loteria pelo ID diferente.',
        priority: 'recomendado',
      },
      {
        pokemonId: 300,
        name: 'Skitty',
        types: ['Normal'],
        location: 'Fortree City (Troca por Pikachu)',
        method: 'Troca no Jogo',
        levelRange: 'Igual ao seu',
        rate: 'Troca Única',
        beginnerTip: 'Entregue um Pikachu da Safari Zone em troca da Skitty em Fortree.',
        priority: 'recomendado',
      },
      {
        pokemonId: 222,
        name: 'Corsola',
        types: ['Water', 'Rock'],
        location: 'Pacifidlog Town (Troca por Bellossom)',
        method: 'Troca no Jogo',
        levelRange: 'Igual ao seu',
        rate: 'Troca Única',
        beginnerTip: 'Use uma Sun Stone (Mossdeep Space Center) em Gloom para obter Bellossom e trocar.',
        priority: 'recomendado',
      },
      {
        pokemonId: 350,
        name: 'Milotic',
        types: ['Water'],
        location: 'Evolução de Feebas (Beleza máx.)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 21+',
        rate: 'Evolução especial',
        beginnerTip: 'Estrela do Beauty Contest Master Rank e tanque incrível na Battle Tower!',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: [
      'rb-ach-trick-house',
      'rb-ach-gifts-trades',
      'rb-ach-machine-collector',
      'rb-ach-mystery-event',
      'rb-ach-trainers-eyes',
      'rb-ach-absol-chain',
      'rb-ach-bt-50-lv50',
      'rb-ach-bt-50-lv100',
      'rb-ach-bt-100',
      'rb-ach-dex-177',
      'sp-ach-trick-house',
      'sp-ach-berries',
      'sp-ach-pokeblock',
      'sp-ach-contest-win',
      'sp-ach-contest-cool',
      'sp-ach-contest-cute',
      'sp-ach-contest-beauty',
      'sp-ach-contest-smart',
      'sp-ach-contest-tough',
      'sp-ach-ribbon-master',
      'sp-ach-base-comfy',
      'sp-ach-base-orchestra',
      'sp-ach-base-chairs',
      'sp-ach-base-mats',
      'sp-ach-base-dolls',
      'sp-ach-base-ornaments',
    ],
  },
];
