import { WalkthroughChapter } from '@/lib/types';

export const EMERALD_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'em-cap-01',
    number: '01',
    title: 'Início em Littleroot & Petalburg Woods',
    regionArea: 'Littleroot Town → Oldale → Rota 104 → Petalburg Woods',
    recommendedLevelRange: 'Nv. 5 – 10',
    summary:
      'Desembarque do caminhão de mudança em Littleroot Town, salve o Prof. Birch escolhendo seu inicial na Rota 101, vença seu Rival na Rota 103 para ganhar a Pokédex, ajude Wally em Petalburg, pegue o regador Wailmer Pail na Rota 104 e proteja o funcionário da Devon Corp. em Petalburg Woods.',
    beginnerNote:
      'Para iniciantes em Hoenn: Mudkip é o melhor inicial geral (destrói Roxanne, Wattson, Flannery, Winona com Ice Beam e a Liga). Torchic e Treecko também funcionam muito bem — se escolher Torchic, capture um Lotad ou Shroomish antes de Rustboro.',
    missableAlerts: [
      'Converse com o funcionário fora do Poké Mart de Oldale Town para ganhar uma Potion grátis na primeira passagem.',
      'Entre na loja de flores Pretty Petal (Rota 104 Norte) e fale com a atendente para pegar o Wailmer Pail — você precisará dele no pós-game para capturar Sudowoodo!',
    ],
    steps: [
      {
        id: 'em-c1-s1',
        title: 'Ajuste o relógio de parede no seu quarto em Littleroot',
        description:
          'Desça do caminhão de mudança, suba ao quarto e acerte a hora no relógio.',
      },
      {
        id: 'em-c1-s1b',
        title: 'Visite a casa vizinha do Rival em Littleroot',
        description:
          'Fale com a mãe e o Rival no andar de cima para liberar a saída ao norte.',
      },
      {
        id: 'em-c1-s2',
        title: 'Salve o Prof. Birch escolhendo Treecko, Torchic ou Mudkip',
        description:
          'Suba à Rota 101, abra a mochila no chão e derrote o Zigzagoon Nv. 2 salvando o professor.', achievementIds: ['em-ach-birch'],
      },
      {
        id: 'em-c1-s3',
        title: 'Pegue a Potion grátis em Oldale Town',
        description:
          'Converse com o funcionário do Poké Mart parado fora da loja na primeira passagem.', achievementIds: ['em-ach-oldale-potion'],
      },
      {
        id: 'em-c1-s3b',
        title: 'Derrote o Rival na Rota 103',
        description:
          'Cure sua equipe no Centro Pokémon de Oldale e vença seu Rival (Nv. 5) ao norte.', achievementIds: ['em-ach-rival-r103'],
      },
      {
        id: 'em-c1-s4',
        title: 'Receba a Pokédex e 5 Pokéballs no laboratório do Prof. Birch',
        description:
          'Retorne a Littleroot Town após vencer o Rival para liberar as capturas.',
      },
      {
        id: 'em-c1-s4b',
        title: 'Receba os Running Shoes com sua mãe',
        description:
          'Ao sair de Littleroot em direção à Rota 102, sua mãe entrega os tênis de corrida.',
      },
      {
        id: 'em-c1-s5',
        title: 'Acompanhe Wally capturando Ralts em Petalburg City',
        description:
          'Visite seu pai Norman no Ginásio de Petalburg e assista ao tutorial de captura de Wally.', achievementIds: ['em-ach-wally'],
      },
      {
        id: 'em-c1-s6',
        title: 'Salve o funcionário da Devon em Petalburg Woods',
        description:
          'Derrote o recruta da Equipe Aqua dentro do bosque para ganhar uma Great Ball.', achievementIds: ['em-ach-petalburg-woods'],
      },
      {
        id: 'em-c1-s6b',
        title: 'Pegue o Wailmer Pail na Pretty Petal Flower Shop',
        description:
          'Logo ao sair de Petalburg Woods pela Rota 104 Norte, fale com a atendente da floricultura.', achievementIds: ['em-ach-wailmer-pail'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 263,
        name: 'Zigzagoon',
        types: ['Normal'],
        location: 'Rotas 101, 102 e 103',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '30%',
        beginnerTip: 'Excelente parceiro inicial com a habilidade Pickup (encontra Super Potions, Rare Candies e Nuggets) além de aprender Cut, Surf, Strength e Rock Smash.',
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
        beginnerTip: 'Raro, mas evolui para Gardevoir (um dos melhores Pokémon Psíquicos de Hoenn). Capture 1 extra se quiser fazer a troca por Seedot em Rustboro.',
        priority: 'essencial',
      },
      {
        pokemonId: 270,
        name: 'Lotad',
        types: ['Water', 'Grass'],
        location: 'Rota 102',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–4',
        rate: '20%',
        beginnerTip: 'Ótimo suporte de Água/Planta para quem começou com Torchic; evolui para Lombre (Nv. 14) e Ludicolo com Water Stone.',
        priority: 'recomendado',
      },
      {
        pokemonId: 276,
        name: 'Taillow',
        types: ['Normal', 'Flying'],
        location: 'Rota 104 & Petalburg Woods (borda)',
        method: 'Grama Alta',
        levelRange: 'Nv. 4–6',
        rate: '10%',
        beginnerTip: 'Swellow com Guts + Facade/Wing Attack resolve Brawly facilmente e carrega HM02 Fly até a Liga.',
        priority: 'essencial',
      },
      {
        pokemonId: 285,
        name: 'Shroomish',
        types: ['Grass'],
        location: 'Petalburg Woods',
        method: 'Grama Alta',
        levelRange: 'Nv. 5–6',
        rate: '15%',
        beginnerTip: 'Evolui para Breloom (Grass/Fighting) no Nv. 23 — Mach Punch e Leech Seed destroem Norman e Sidney!',
        priority: 'essencial',
      },
      {
        pokemonId: 287,
        name: 'Slakoth',
        types: ['Normal'],
        location: 'Petalburg Woods',
        method: 'Grama Alta',
        levelRange: 'Nv. 5–6',
        rate: '5%',
        beginnerTip: 'Raro no bosque; sua forma intermediária Vigoroth não sofre da habilidade Truant e é ótima para campanhas.',
        priority: 'raro',
      },
    ],
    relatedAchievementIds: [
      'em-ach-birch',
      'em-ach-oldale-potion',
      'em-ach-rival-r103',
      'em-ach-wally',
      'em-ach-petalburg-woods',
      'em-ach-wailmer-pail',
    ],
  },
  {
    id: 'em-cap-02',
    number: '02',
    title: '1º Ginásio: Rustboro City & Rusturf Tunnel',
    regionArea: 'Rustboro City → Rota 116 → Rusturf Tunnel',
    recommendedLevelRange: 'Nv. 10 – 15',
    summary:
      'Explore Rustboro City para pegar a Quick Claw e o HM01 Cut, faça a troca Ralts → Seedot, derrote todos os treinadores do Ginásio antes de enfrentar Roxanne pela Stone Badge, recupere os Devon Goods no Rusturf Tunnel e vença o duelo opcional contra seu Rival antes de navegar para Dewford.',
    beginnerNote:
      'Atenção: não corra para o barco do Mr. Briney assim que pegar o PokéNav! Antes disso, fale com seu Rival na saída sul de Rustboro (ou perto da cabana na Rota 104) para não perder a conquista opcional dele.',
    missableAlerts: [
      'PERDÍVEL: Derrote todos os jovens treinadores dentro do Ginásio de Rustboro ANTES de falar com Roxanne ("Battle Addict - Rustboro").',
      'PERDÍVEL: Enfrente seu Rival em Rustboro City (ou ao lado da cabana do Mr. Briney na Rota 104) logo após receber o PokéNav — depois de ir para Dewford essa luta desaparece.',
    ],
    steps: [
      {
        id: 'em-c2-s1',
        title: 'Pegue a Quick Claw na Trainer School',
        description:
          'Em Rustboro City, converse com o professor dentro da escola ao lado do Centro Pokémon.', achievementIds: ['em-ach-quick-claw'],
      },
      {
        id: 'em-c2-s1b',
        title: 'Pegue o HM01 Cut na Cutter’s House',
        description:
          'Entre na casa imediatamente à esquerda do Ginásio de Rustboro.',
      },
      {
        id: 'em-c2-s2',
        title: 'Troque um Ralts por Seedot na casa ao lado do Ginásio',
        description:
          'Como Seedot tem apenas 1% de aparição selvagem em Emerald, use a troca interna na casa à direita do Ginásio para garantir seu Seedot cedo.', achievementIds: ['em-ach-trade-seedot'],
      },
      {
        id: 'em-c2-s3',
        title: 'Derrote todos os treinadores do Ginásio de Rustboro',
        description:
          'Enfrente cada discípulo da sala ANTES de falar com Roxanne ("Battle Addict - Rustboro").',
        isMissable: true,
        missableNote: 'Batalhe com todos os treinadores da sala antes de desafiar Roxanne.', achievementIds: ['em-ach-gym1-trainers'],
      },
      {
        id: 'em-c2-s3b',
        title: 'Derrote Roxanne para conquistar a Stone Badge',
        description:
          'Vença os 2 Geodude (Nv. 12) e o Nosepass (Nv. 15) de Roxanne para receber a 1ª insígnia.', achievementIds: ['em-ach-gym1'],
      },
      {
        id: 'em-c2-s4',
        title: 'Recupere o Peeko e os Devon Goods no Rusturf Tunnel',
        description:
          'Siga pela Rota 116 e derrote o recruta da Equipe Aqua dentro do túnel para devolver os documentos.',
      },
      {
        id: 'em-c2-s5',
        title: 'Receba o PokéNav na Devon Corp.',
        description:
          'Entregue os Devon Goods ao Sr. Stone (3º andar) para ganhar o PokéNav e a Carta para Steven.', achievementIds: ['em-ach-pokenav'],
      },
      {
        id: 'em-c2-s5b',
        title: 'Derrote seu Rival em Rustboro City ou Rota 104',
        description:
          'Fale com seu Rival na saída sul da cidade (ou perto da cabana de Mr. Briney) antes de embarcar para Dewford!',
        isMissable: true,
        missableNote: 'Duelo opcional do Rival desaparece após avançar para Dewford/Slateport.', achievementIds: ['em-ach-rival-rustboro'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 273,
        name: 'Seedot',
        types: ['Grass'],
        location: 'Rustboro City (Troca por Ralts) / Rota 102',
        method: 'Troca no Jogo',
        levelRange: 'Igual ao Ralts',
        rate: 'Troca (1% selvagem)',
        beginnerTip: 'Muito mais fácil conseguir por troca em Rustboro do que procurar com 1% na Rota 102.',
        priority: 'essencial',
      },
      {
        pokemonId: 290,
        name: 'Nincada',
        types: ['Bug', 'Ground'],
        location: 'Rota 116',
        method: 'Grama Alta',
        levelRange: 'Nv. 6–8',
        rate: '20%',
        beginnerTip: 'Se evoluir no Nv. 20 tendo 1 vaga livre na equipe e 1 Pokéball extra na mochila, gera Ninjask + Shedinja juntos!',
        priority: 'essencial',
      },
      {
        pokemonId: 300,
        name: 'Skitty',
        types: ['Normal'],
        location: 'Rota 116',
        method: 'Grama Alta',
        levelRange: 'Nv. 7–8',
        rate: '2%',
        beginnerTip: 'Raríssimo na Rota 116; guarde um extra para trocar por Meowth no Battle Frontier!',
        priority: 'raro',
      },
      {
        pokemonId: 293,
        name: 'Whismur',
        types: ['Normal'],
        location: 'Rota 116 & Rusturf Tunnel',
        method: 'Grama Alta',
        levelRange: 'Nv. 5–8',
        rate: '100% (Túnel)',
        beginnerTip: 'Ponto excelente para treinar EVs de HP cedo na campanha.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Roxanne',
      city: 'Rustboro City',
      badgeName: 'Stone Badge',
      specialty: 'Pedra (Rock)',
      recommendedLevel: 14,
      acePokemon: 'Nosepass (Nv. 15)',
      teamPokemon: [
        {
          pokemonId: 74,
          name: 'Geodude',
          level: 12,
          types: ['Rock', 'Ground'],
          moves: 'Tackle · Defense Curl · Rock Throw',
          tip: 'Dupla fraqueza (4×) contra Água e Planta! Cai rápido para Water Gun ou Absorb.',
        },
        {
          pokemonId: 74,
          name: 'Geodude',
          level: 12,
          types: ['Rock', 'Ground'],
          moves: 'Tackle · Defense Curl · Rock Throw',
          tip: 'Se você estiver com Torchic, evolua para Combusken (Nv. 16) para ganhar Double Kick.',
        },
        {
          pokemonId: 299,
          name: 'Nosepass',
          level: 15,
          types: ['Rock'],
          moves: 'Tackle · Harden · Rock Tomb · Block',
          tip: 'Alta defesa e 2 Potions de Roxanne! Evite depender de ataques físicos normais se ele usar Harden; use golpes especiais de Água/Planta.',
        },
      ],
      beginnerCounters: ['Mudkip / Marshtomp', 'Treecko', 'Lotad / Shroomish', 'Combusken (Double Kick)'],
      tactic:
        'Ataques especiais de Água e Planta passam direto pela alta defesa física dos Pokémon de Roxanne. Cuidado com Rock Tomb diminuindo sua Velocidade.',
    },
    relatedAchievementIds: [
      'em-ach-quick-claw',
      'em-ach-trade-seedot',
      'em-ach-gym1-trainers',
      'em-ach-gym1',
      'em-ach-pokenav',
      'em-ach-rival-rustboro',
    ],
  },
  {
    id: 'em-cap-03',
    number: '03',
    title: '2º Ginásio: Dewford, Granite Cave & Slateport',
    regionArea: 'Dewford Town → Granite Cave → Slateport City',
    recommendedLevelRange: 'Nv. 15 – 20',
    summary:
      'Zarpe no barco do Mr. Briney até a ilha de Dewford, pegue a Old Rod, derrote todos no Ginásio de Brawly, explore a Granite Cave para pegar o HM05 Flash e entregar a carta a Steven, volte a Rustboro pelo Exp. Share e conclua todos os eventos de Slateport City.',
    beginnerNote:
      'Dica para novatos: em Granite Cave você encontra Sableye (Dark/Ghost), que é 100% IMUNE a golpes Lutadores e Normais! Ele transforma o ginásio de Brawly — e mais tarde o de Norman — em lutas bem mais tranquilas.',
    missableAlerts: [
      'PERDÍVEL: Limpe todos os treinadores dentro do Ginásio de Dewford antes de vencer Brawly ("Battle Addict - Dewford").',
      'Antes de ir para Mauville pela Rota 110, passe no Poké Mart de Slateport e compre uma Harbor Mail — ela é usada para trocar pelo Coin Case em Mauville.',
    ],
    steps: [
      {
        id: 'em-c3-s1',
        title: 'Defina uma frase da moda em Dewford Town',
        description:
          'Converse com o garoto do lado de fora do Hall de Dewford para criar uma trendy phrase.', achievementIds: ['em-ach-trendy'],
      },
      {
        id: 'em-c3-s1b',
        title: 'Pegue a Old Rod em Dewford Town',
        description:
          'Fale com o pescador parado a leste do Ginásio de Dewford para receber a primeira vara de pesca.', achievementIds: ['em-ach-old-rod'],
      },
      {
        id: 'em-c3-s2',
        title: 'Derrote todos os treinadores do Ginásio de Dewford',
        description:
          'Ilumine a academia enfrentando todos os discípulos ANTES de lutar contra Brawly ("Battle Addict - Dewford").',
        isMissable: true,
        missableNote: 'Vença todos os treinadores da academia antes de enfrentar Brawly.', achievementIds: ['em-ach-gym2-trainers'],
      },
      {
        id: 'em-c3-s2b',
        title: 'Derrote Brawly para conquistar a Knuckle Badge',
        description:
          'Vença Machop (16), Meditite (16) e Makuhita (19) usando golpes Voadores ou Sableye.', achievementIds: ['em-ach-gym2'],
      },
      {
        id: 'em-c3-s3',
        title: 'Pegue o HM05 Flash na entrada da Granite Cave',
        description:
          'Converse com o montanhista logo após entrar na caverna a noroeste de Dewford.',
      },
      {
        id: 'em-c3-s3b',
        title: 'Entregue a carta a Steven na Granite Cave (TM47 Steel Wing)',
        description:
          'Use Flash para chegar à sala noroeste no fundo da caverna e falar com Steven Stone.', achievementIds: ['em-ach-steven-letter'],
      },
      {
        id: 'em-c3-s4',
        title: 'Volte à Devon Corp. (Rustboro) para pegar o Exp. Share',
        description:
          'Peça a Mr. Briney para retornar a Petalburg, suba até Rustboro e fale com o Sr. Stone.', achievementIds: ['em-ach-exp-share'],
      },
      {
        id: 'em-c3-s5',
        title: 'Vença os treinadores da Seashore House (6 Soda Pops)',
        description:
          'Na praia da Rota 109 ao sul de Slateport, derrote todos os treinadores da casa de praia.', achievementIds: ['em-ach-seashore'],
      },
      {
        id: 'em-c3-s5b',
        title: 'Pegue o Powder Jar no mercado de Slateport',
        description:
          'Converse com o atendente nas barracas ao ar livre para receber o pote de pó de Berry.',
      },
      {
        id: 'em-c3-s5c',
        title: 'Pegue o Soothe Bell no Pokémon Fan Club de Slateport',
        description:
          'Mostre um Pokémon feliz na frente do grupo para receber o sino de amizade.', achievementIds: ['em-ach-soothe-bell'],
      },
      {
        id: 'em-c3-s5d',
        title: 'Compre 1 Harbor Mail no Poké Mart de Slateport',
        description:
          'Ela será trocada pelo Coin Case em Mauville City.',
      },
      {
        id: 'em-c3-s6',
        title: 'Expulse a Equipe Aqua do Oceanic Museum',
        description:
          'Fale com Dock no estaleiro, pague 50 Pokédólares no museu e derrote os dois recrutas no 2º andar.', achievementIds: ['em-ach-museum'],
      },
      {
        id: 'em-c3-s6b',
        title: 'Vença uma série de 3 duelos na Slateport Battle Tent',
        description:
          'Conclua o desafio da barraca de batalha com Pokémon alugados.', achievementIds: ['em-ach-tent-slateport'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 296,
        name: 'Makuhita',
        types: ['Fighting'],
        location: 'Granite Cave',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 6–10',
        rate: '50%',
        beginnerTip: 'Tanque físico excelente em Hoenn; evolui para Hariyama no Nv. 24 e destrói Sidney, Glacia e Norman.',
        priority: 'essencial',
      },
      {
        pokemonId: 304,
        name: 'Aron',
        types: ['Steel', 'Rock'],
        location: 'Granite Cave (Subsolo)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 9–12',
        rate: '40%',
        beginnerTip: 'Evolui para Lairon e Aggron com defesa física absurda; ótimo contra Winona e Flannery (cuidado apenas com golpes Terra/Água).',
        priority: 'essencial',
      },
      {
        pokemonId: 302,
        name: 'Sableye',
        types: ['Dark', 'Ghost'],
        location: 'Granite Cave (Subsolo)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 9–11',
        rate: '10%',
        beginnerTip: 'Não possui fraquezas na Gen 3 e é imune a Normal, Lutador e Psíquico — útil em vários ginásios!',
        priority: 'essencial',
      },
      {
        pokemonId: 63,
        name: 'Abra',
        types: ['Psychic'],
        location: 'Granite Cave (Subsolo)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 7–9',
        rate: '10%',
        beginnerTip: 'Usa Teleport no turno 1! Jogue uma Great Ball logo de cara ou use Taunt/Mean Look.',
        priority: 'recomendado',
      },
      {
        pokemonId: 129,
        name: 'Magikarp',
        types: ['Water'],
        location: 'Dewford Town & Costa (Rota 106/109)',
        method: 'Old Rod',
        levelRange: 'Nv. 5–10',
        rate: '70%',
        beginnerTip: 'Com Exp. Share chega fácil ao Nv. 20 e vira Gyarados com Intimidate.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Brawly',
      city: 'Dewford Town',
      badgeName: 'Knuckle Badge',
      specialty: 'Lutador (Fighting)',
      recommendedLevel: 18,
      acePokemon: 'Makuhita (Nv. 19)',
      teamPokemon: [
        {
          pokemonId: 66,
          name: 'Machop',
          level: 16,
          types: ['Fighting'],
          moves: 'Karate Chop · Low Kick · Leer · Seismic Toss',
          tip: 'Cuidado com Seismic Toss se estiver usando Sableye! Ataques Voadores e Psíquicos derrubam rápido.',
        },
        {
          pokemonId: 307,
          name: 'Meditite',
          level: 16,
          types: ['Fighting', 'Psychic'],
          moves: 'Focus Punch · Light Screen · Reflect',
          tip: 'Novidade de Emerald no time de Brawly! Não é fraco a Psíquico — use Wing Attack (Taillow) ou Gust (Beautifly).',
        },
        {
          pokemonId: 296,
          name: 'Makuhita',
          level: 19,
          types: ['Fighting'],
          moves: 'Arm Thrust · Vital Throw · Sand-Attack · Bulk Up',
          tip: 'Se deixar usar Bulk Up várias vezes fica perigoso! Ataque especial ou Wing Attack contínuo resolvem.',
        },
      ],
      beginnerCounters: ['Taillow / Swellow', 'Beautifly / Dustox', 'Ralts / Kirlia', 'Sableye'],
      tactic:
        'Em Emerald Brawly traz 3 Pokémon (Machop, Meditite e Makuhita). Pokémon Voadores resistem a todos os golpes Lutadores e finalizam antes que ele acumule Bulk Up.',
    },
    relatedAchievementIds: [
      'em-ach-trendy',
      'em-ach-old-rod',
      'em-ach-gym2-trainers',
      'em-ach-gym2',
      'em-ach-steven-letter',
      'em-ach-exp-share',
      'em-ach-seashore',
      'em-ach-soothe-bell',
      'em-ach-museum',
      'em-ach-tent-slateport',
    ],
  },
  {
    id: 'em-cap-04',
    number: '04',
    title: '3º Ginásio: Rota 110, Trick House & Mauville City',
    regionArea: 'Rota 110 → Mauville City',
    recommendedLevelRange: 'Nv. 20 – 25',
    summary:
      'Enfrente o primeiro quebra-cabeça da Trick House na Rota 110, derrote seu Rival no duelo difícil sob a Ciclovia, chegue a Mauville City para pegar gratuitamente sua bicicleta e o Coin Case, vença Wally na porta do Ginásio e conquiste a Dynamo Badge contra Wattson.',
    beginnerNote:
      'O duelo contra o Rival na Rota 110 costuma surpreender novatos porque o inicial dele já está evoluído no Nv. 20. Treine sua equipe perto do Nv. 21–22 e lembre de capturar Electrike ou Oddish na Rota 110.',
    missableAlerts: [
      'PERDÍVEL: Na 1ª sala da Trick House (e em todas as próximas exceto a 5ª), derrote TODOS os treinadores e pegue TODOS os itens antes de cruzar a porta de saída!',
      'PERDÍVEL: Vença todos os treinadores do Ginásio de Mauville antes de enfrentar Wattson ("Battle Addict - Mauville").',
    ],
    steps: [
      {
        id: 'em-c4-s1',
        title: 'Conclua o 1º desafio da Trick House na Rota 110',
        description:
          'Procure o Trick Master brilhando sob a mesa, derrote todos os treinadores e colete todos os itens da sala com Cut antes de pegar a Rare Candy.',
        isMissable: true,
        missableNote: 'Derrote todos os treinadores e pegue todos os itens antes de terminar o puzzle.',
      },
      {
        id: 'em-c4-s2',
        title: 'Derrote seu Rival na Rota 110',
        description:
          'Sob a Cycling Road, enfrente May/Brendan (com o inicial evoluído no Nv. 20).', achievementIds: ['em-ach-rival-r110'],
      },
      {
        id: 'em-c4-s2-itemfinder',
        title: 'Receba o Itemfinder do Rival na Rota 110',
        description:
          'Logo após a batalha sob a Cycling Road, receba o Itemfinder de May/Brendan para achar itens ocultos.',
      },
      {
        id: 'em-c4-s3',
        title: 'Escolha sua bicicleta na Rydel’s Cycles em Mauville',
        description:
          'Opte entre Mach Bike (velocidade/rampas) ou Acro Bike (saltos/trilhas).', achievementIds: ['em-ach-bike'],
      },
      {
        id: 'em-c4-s3b',
        title: 'Troque a Harbor Mail pelo Coin Case em Mauville',
        description:
          'Entre na casa ao lado do Game Corner e entregue a carta comprada em Slateport.', achievementIds: ['em-ach-coincase'],
      },
      {
        id: 'em-c4-s3c',
        title: 'Pegue o HM06 Rock Smash em Mauville City',
        description:
          'Visite a casa ao sudeste de Mauville e fale com o cientista.',
      },
      {
        id: 'em-c4-s4',
        title: 'Derrote Wally na porta do Ginásio de Mauville',
        description:
          'Vença o Ralts Nv. 16 de Wally para liberar a entrada do ginásio.', achievementIds: ['em-ach-wally-mauville'],
      },
      {
        id: 'em-c4-s4b',
        title: 'Derrote todos os treinadores do Ginásio de Mauville',
        description:
          'Limpe cada treinador interno ANTES de desafiar Wattson ("Battle Addict - Mauville").',
        isMissable: true,
        missableNote: 'Não derrote Wattson antes de enfrentar todos os treinadores internos.', achievementIds: ['em-ach-gym3-trainers'],
      },
      {
        id: 'em-c4-s5',
        title: 'Derrote Wattson e conquiste a Dynamo Badge',
        description:
          'Resolva o quebra-cabeça dos interruptores elétricos e vença os 4 Pokémon de Wattson.', achievementIds: ['em-ach-gym3'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 309,
        name: 'Electrike',
        types: ['Electric'],
        location: 'Rota 110 & Rota 118',
        method: 'Grama Alta',
        levelRange: 'Nv. 12–13',
        rate: '30%',
        beginnerTip: 'Evolui para Manectric no Nv. 26 — o melhor Pokémon Elétrico rápido da campanha para Winona e Wallace.',
        priority: 'essencial',
      },
      {
        pokemonId: 316,
        name: 'Gulpin',
        types: ['Poison'],
        location: 'Rota 110',
        method: 'Grama Alta',
        levelRange: 'Nv. 12–13',
        rate: '15%',
        beginnerTip: 'Resistente e aprende Sludge/Yawn; exclusivo de Hoenn útil para completar a Pokédex.',
        priority: 'recomendado',
      },
      {
        pokemonId: 311,
        name: 'Plusle',
        types: ['Electric'],
        location: 'Rota 110',
        method: 'Grama Alta',
        levelRange: 'Nv. 12–13',
        rate: '2%',
        beginnerTip: 'Bem raro em Emerald! Minun aparece com 18%, enquanto Plusle aparece com apenas 2% (ou via troca em Fortree).',
        priority: 'raro',
      },
      {
        pokemonId: 312,
        name: 'Minun',
        types: ['Electric'],
        location: 'Rota 110',
        method: 'Grama Alta',
        levelRange: 'Nv. 12–13',
        rate: '18%',
        beginnerTip: 'Fácil de encontrar na Rota 110 para registrar na Pokédex.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Wattson',
      city: 'Mauville City',
      badgeName: 'Dynamo Badge',
      specialty: 'Elétrico (Electric)',
      recommendedLevel: 24,
      acePokemon: 'Manectric (Nv. 24)',
      teamPokemon: [
        {
          pokemonId: 100,
          name: 'Voltorb',
          level: 20,
          types: ['Electric'],
          moves: 'Rollout · Spark · Selfdestruct · Screech',
          tip: 'Cuidado com Selfdestruct! Se tiver Geodude/Marshtomp em campo, ele sofre pouco dano.',
        },
        {
          pokemonId: 309,
          name: 'Electrike',
          level: 20,
          types: ['Electric'],
          moves: 'Shock Wave · Leer · Quick Attack · Howl',
          tip: 'Shock Wave nunca erra; Pokémon de Terra anulam totalmente os ataques dele.',
        },
        {
          pokemonId: 82,
          name: 'Magneton',
          level: 22,
          types: ['Electric', 'Steel'],
          moves: 'Sonicboom · Shock Wave · Thunder Wave · Supersonic',
          tip: 'Fraco 4× contra Terra (Mud Shot do Marshtomp ou Magnitude do Geodude) e fraco 2× contra Fogo/Lutador (Combusken/Breloom)!',
        },
        {
          pokemonId: 310,
          name: 'Manectric',
          level: 24,
          types: ['Electric'],
          moves: 'Quick Attack · Thunder Wave · Shock Wave · Howl',
          tip: 'Ás inédito do Wattson em Emerald! Use Mud Shot, Magnitude ou golpes fortes que não sejam Água/Voador.',
        },
      ],
      beginnerCounters: ['Marshtomp (Mud Shot)', 'Geodude / Graveler', 'Combusken', 'Breloom (Nv. 23)'],
      tactic:
        'Em Emerald Wattson foi fortalecido para 4 Pokémon. Marshtomp (aprendendo Mud Shot no Nv. 16) sola o ginásio inteiro sozinho com imunidade a golpes Elétricos!',
    },
    relatedAchievementIds: [
      'em-ach-rival-r110',
      'em-ach-bike',
      'em-ach-coincase',
      'em-ach-wally-mauville',
      'em-ach-gym3-trainers',
      'em-ach-gym3',
    ],
  },
  {
    id: 'em-cap-05',
    number: '05',
    title: '4º Ginásio: Mt. Chimney, Meteor Falls & Lavaridge',
    regionArea: 'Rotas 111–115 → Meteor Falls → Mt. Chimney → Lavaridge Town',
    recommendedLevelRange: 'Nv. 25 – 30',
    summary:
      'Vença a família Winstrate ao norte de Mauville pelo Macho Brace, pegue o HM04 Strength no Rusturf Tunnel (por Verdanturf), cruze Fiery Path e as cinzas da Rota 113 até Fallarbor e Meteor Falls, expulse Maxie do topo do Mt. Chimney e desça a Jagged Pass até o Ginásio de Lavaridge.',
    beginnerNote:
      'Antes de pegar o teleférico no Mt. Chimney, volte ao norte de Fallarbor para devolver o Meteorito ao Prof. Cozmo depois da batalha contra Maxie — ele te dá o TM27 Return de recompensa!',
    missableAlerts: [
      'PERDÍVEL: Na descida da Jagged Pass (Rota 112/Lavaridge), encoste à esquerda nas árvores para enfrentar o recruta suspeito da Equipe Magma antes de encerrar os eventos da base ("Amoonguss Would Debut 6 Years Later").',
      'PERDÍVEL: Caia nos buracos corretos dentro do Ginásio de Lavaridge para derrotar TODOS os treinadores escondidos na névoa ANTES de vencer Flannery!',
    ],
    steps: [
      {
        id: 'em-c5-s1',
        title: 'Derrote a família Winstrate (Rota 111) pelo Macho Brace',
        description:
          'Vença os 4 treinadores na casa ao norte de Mauville e entre para receber o item.', achievementIds: ['em-ach-winstrate'],
      },
      {
        id: 'em-c5-s1b',
        title: 'Quebre as pedras do Rusturf Tunnel pelo HM04 Strength',
        description:
          'Entre por Verdanturf Town, use Rock Smash para reunir o casal e ganhar o HM04.',
      },
      {
        id: 'em-c5-s1c',
        title: 'Vença a Verdanturf Battle Tent',
        description:
          'Conclua uma sequência de 3 batalhas na tenda de Verdanturf Town.', achievementIds: ['em-ach-tent-verdanturf'],
      },
      {
        id: 'em-c5-s2',
        title: 'Atravesse o Fiery Path na Rota 112',
        description:
          'Suba pela Rota 112 e atravesse o túnel vulcânico em direção à Rota 113.',
      },
      {
        id: 'em-c5-s2-sack',
        title: 'Pegue o Soot Sack na oficina de vidro (Rota 113)',
        description:
          'Entre na casa do artesão na Rota 113 para retirar o saco de cinzas vulcânicas.',
      },
      {
        id: 'em-c5-s2b',
        title: 'Visite a casa de Lanette na Rota 114 (Lotad Doll)',
        description:
          'Receba a boneca e melhore a interface do PC de Hoenn.',
      },
      {
        id: 'em-c5-s2c',
        title: 'Vença a Fallarbor Battle Tent',
        description:
          'Conclua uma sequência de 3 batalhas na tenda de Fallarbor Town.', achievementIds: ['em-ach-tent-fallarbor'],
      },
      {
        id: 'em-c5-s3',
        title: 'Assista ao embate das equipes em Meteor Falls',
        description:
          'Entre na caverna a oeste de Fallarbor para acompanhar o roubo do Meteorito do Prof. Cozmo.', achievementIds: ['em-ach-cozmo'],
      },
      {
        id: 'em-c5-s3b',
        title: 'Derrote Maxie no topo do Mt. Chimney',
        description:
          'Use o teleférico na Rota 112 até a cratera e vença o líder Maxie da Equipe Magma.', achievementIds: ['em-ach-chimney-maxie'],
      },
      {
        id: 'em-c5-s3b-m',
        title: 'Recupere o Meteorito na máquina do Mt. Chimney',
        description:
          'Após derrotar Maxie, interaja com a máquina no cume para retirar o Meteorito.',
      },
      {
        id: 'em-c5-s3c',
        title: 'Compre uma Lava Cookie na barraca do Mt. Chimney',
        description:
          'Item útil que cura qualquer condição de status (funciona como Full Heal).',
      },
      {
        id: 'em-c5-s4',
        title: 'Devolva o Meteorito ao Prof. Cozmo (TM27 Return)',
        description:
          'Volte ao laboratório em Fallarbor Town para receber a recompensa.',
      },
      {
        id: 'em-c5-s4b',
        title: 'Derrote o recruta suspeito da Equipe Magma na Jagged Pass',
        description:
          'Descendo para Lavaridge, encoste à esquerda nas árvores/pedras para encontrar o grunt escondido.',
        isMissable: true,
        missableNote: 'Pode ser perdido se avançar demais na história Magma ("Amoonguss Would Debut 6 Years Later").', achievementIds: ['em-ach-jagged-grunt'],
      },
      {
        id: 'em-c5-s5',
        title: 'Pegue o Ovo de Wynaut nas termas de Lavaridge',
        description:
          'Tenha 1 vaga livre na equipe e converse com a idosa ao lado das fontes termais.', achievementIds: ['em-ach-wynaut-egg'],
      },
      {
        id: 'em-c5-s5b',
        title: 'Derrote todos os treinadores do Ginásio de Lavaridge',
        description:
          'Caia nos buracos corretos na névoa para vencer cada treinador ANTES de enfrentar Flannery.',
        isMissable: true,
        missableNote: 'Enfrente todos os treinadores escondidos antes de desafiar Flannery.', achievementIds: ['em-ach-gym4-trainers'],
      },
      {
        id: 'em-c5-s5c',
        title: 'Derrote Flannery para conquistar a Heat Badge',
        description:
          'Vença Numel (24), Slugma (24), Camerupt (26) e Torkoal (29).', achievementIds: ['em-ach-gym4'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 322,
        name: 'Numel',
        types: ['Fire', 'Ground'],
        location: 'Fiery Path & Rota 112',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 14–16',
        rate: '30%',
        beginnerTip: 'Excelente opção de Fogo/Terra para quem não escolheu Torchic nem Mudkip.',
        priority: 'recomendado',
      },
      {
        pokemonId: 324,
        name: 'Torkoal',
        types: ['Fire'],
        location: 'Fiery Path',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 14–16',
        rate: '18%',
        beginnerTip: 'Defesa física gigantesca e ótimos golpes de Fogo se precisar de um tanque.',
        priority: 'recomendado',
      },
      {
        pokemonId: 227,
        name: 'Skarmory',
        types: ['Steel', 'Flying'],
        location: 'Rota 113',
        method: 'Grama Alta',
        levelRange: 'Nv. 16',
        rate: '5%',
        beginnerTip: 'Difícil de aparecer e capturar na Rota 113 — Steel/Flying resiste a quase tudo em Hoenn!',
        priority: 'raro',
      },
      {
        pokemonId: 336,
        name: 'Seviper',
        types: ['Poison'],
        location: 'Rota 114',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–17',
        rate: '9%',
        beginnerTip: 'Exclusivo mantido em Emerald (Zangoose exige troca de Ruby).',
        priority: 'recomendado',
      },
      {
        pokemonId: 333,
        name: 'Swablu',
        types: ['Normal', 'Flying'],
        location: 'Rota 114 & Rota 115',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–18',
        rate: '40%',
        beginnerTip: 'Evolui para Altaria (Dragon/Flying) no Nv. 35 — ótimo usuário de Dragonbreath/Ice Beam/Earthquake.',
        priority: 'essencial',
      },
      {
        pokemonId: 338,
        name: 'Solrock',
        types: ['Rock', 'Psychic'],
        location: 'Meteor Falls',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 16–18',
        rate: '30%',
        beginnerTip: 'Imune a golpes de Terra (Levitate) e aparece só no Emerald (Lunatone exige troca).',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Flannery',
      city: 'Lavaridge Town',
      badgeName: 'Heat Badge',
      specialty: 'Fogo (Fire)',
      recommendedLevel: 29,
      acePokemon: 'Torkoal (Nv. 29)',
      teamPokemon: [
        {
          pokemonId: 322,
          name: 'Numel',
          level: 24,
          types: ['Fire', 'Ground'],
          moves: 'Overheat · Take Down · Magnitude · Sunny Day',
          tip: 'Fraqueza quádrupla (4×) a Água! Qualquer Water Gun ou Bubblebeam derruba na hora.',
        },
        {
          pokemonId: 218,
          name: 'Slugma',
          level: 24,
          types: ['Fire'],
          moves: 'Overheat · Smog · Light Screen · Sunny Day',
          tip: 'Cuidado para ele não ativar Sunny Day e enfraquecer golpes de Água antes do Torkoal entrar.',
        },
        {
          pokemonId: 323,
          name: 'Camerupt',
          level: 26,
          types: ['Fire', 'Ground'],
          moves: 'Overheat · Tackle · Sunny Day · Attract',
          tip: 'Novidade de Emerald! Também cai em um golpe de Água por ser Fire/Ground.',
        },
        {
          pokemonId: 324,
          name: 'Torkoal',
          level: 29,
          types: ['Fire'],
          moves: 'Overheat · Body Slam · Attract · Flail',
          tip: 'Segura White Herb para anular a queda de Sp. Atk no primeiro Overheat! Use golpes Especiais de Água ou Terra (Marshtomp, Azumarill, Pelipper, Graveler).',
        },
      ],
      beginnerCounters: ['Marshtomp', 'Azumarill / Pelipper', 'Graveler (Magnitude)', 'Gyarados / Tentacool'],
      tactic:
        'Ataques de Água e Terra dominam os 4 Pokémon de Flannery. Leve Pokémon fêmeas ou Antidotes/Potions para aguentar o primeiro Overheat do Torkoal.',
    },
    relatedAchievementIds: [
      'em-ach-winstrate',
      'em-ach-tent-verdanturf',
      'em-ach-tent-fallarbor',
      'em-ach-cozmo',
      'em-ach-chimney-maxie',
      'em-ach-jagged-grunt',
      'em-ach-wynaut-egg',
      'em-ach-gym4-trainers',
      'em-ach-gym4',
    ],
  },
  {
    id: 'em-cap-06',
    number: '06',
    title: '5º Ginásio: Deserto (Mirage Tower), Petalburg & Surf',
    regionArea: 'Deserto (Rota 111) → Petalburg City → New Mauville → Rota 108',
    recommendedLevelRange: 'Nv. 29 – 34',
    summary:
      'Receba os Go-Goggles de seu Rival, suba a Mirage Tower no deserto da Rota 111 com a Mach Bike para escolher seu primeiro Fóssil, volte a Petalburg para derrotar Norman pela Balance Badge, receba o HM03 Surf + Amulet Coin e limpe New Mauville para pegar o TM24 Thunderbolt.',
    beginnerNote:
      'Contra o Slaking Nv. 31 do Norman, explore a habilidade Truant: ele só age em 1 turno e descansa no seguinte! Se tiver Pelipper/Dustox com Protect (ou Dig/Fly), você ataca nos turnos em que ele descansa e nunca leva dano.',
    missableAlerts: [
      'PERDÍVEL CRÍTICO: No Ginásio de Petalburg, entre em TODAS as 7 salas laterais e derrote TODOS os 7 treinadores ANTES de vencer Norman ("Battle Addict - Petalburg").',
    ],
    steps: [
      {
        id: 'em-c6-s1',
        title: 'Receba os Go-Goggles do Rival fora do Ginásio de Lavaridge',
        description:
          'Item obrigatório para entrar na tempestade de areia do deserto da Rota 111.',
      },
      {
        id: 'em-c6-s1b',
        title: 'Suba a Mirage Tower e escolha seu 1º Fóssil (Root ou Claw)',
        description:
          'Com a Mach Bike, entre no deserto da Rota 111, suba a torre e escolha Lileep ou Anorith (reviva na Devon Corp.).', achievementIds: ['em-ach-fossil-1'],
      },
      {
        id: 'em-c6-s2',
        title: 'Vença TODOS os 7 treinadores do Ginásio de Petalburg',
        description:
          'Visite cada ramificação de porta (Accuracy, Speed, Defense, Recovery, etc.) ANTES de lutar com Norman.',
        isMissable: true,
        missableNote: 'Garanta que todos os 7 treinadores de sala foram derrotados antes de lutar com Norman!', achievementIds: ['em-ach-gym5-trainers'],
      },
      {
        id: 'em-c6-s3',
        title: 'Derrote Norman para conquistar a Balance Badge',
        description:
          'Vença Spinda (27), Vigoroth (27), Linoone (29) e Slaking (31) explorando o turno ocioso de Truant.', achievementIds: ['em-ach-gym5'],
      },
      {
        id: 'em-c6-s3b',
        title: 'Pegue o HM03 Surf na casa ao lado do Ginásio de Petalburg',
        description:
          'Converse com o pai de Wally logo após derrotar Norman.',
      },
      {
        id: 'em-c6-s3c',
        title: 'Pegue o Amulet Coin com sua mãe em Littleroot',
        description:
          'Volte rapidamente para casa para dobrar o prêmio em dinheiro das batalhas.', achievementIds: ['em-ach-amulet-coin'],
      },
      {
        id: 'em-c6-s4',
        title: 'Pegue a Basement Key com Wattson em Mauville',
        description:
          'Fale com Wattson no centro da cidade após conquistar a 5ª insígnia.',
      },
      {
        id: 'em-c6-s4b',
        title: 'Desative o gerador de New Mauville pelo TM24 Thunderbolt',
        description:
          'Use Surf ao sul de Mauville, desligue o gerador e retorne a Wattson para a recompensa.', achievementIds: ['em-ach-new-mauville'],
      },
      {
        id: 'em-c6-s4c',
        title: 'Pegue a Storage Key no Abandoned Ship (Rota 108)',
        description:
          'Use Surf até o navio abandonado entre Dewford e Slateport e encontre a Storage Key.',
      },
      {
        id: 'em-c6-s4c-tm13',
        title: 'Pegue o TM13 Ice Beam no Abandoned Ship',
        description:
          'Use a Storage Key para abrir a sala trancada do navio e coletar o TM13 Ice Beam antes de Winona.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 328,
        name: 'Trapinch',
        types: ['Ground'],
        location: 'Deserto da Rota 111',
        method: 'Grama Alta',
        levelRange: 'Nv. 19–22',
        rate: '35%',
        beginnerTip: 'Evolui para Vibrava (Nv. 35) e Flygon (Nv. 45 — Ground/Dragon com Levitate), excelente para a reta final.',
        priority: 'essencial',
      },
      {
        pokemonId: 345,
        name: 'Lileep',
        types: ['Rock', 'Grass'],
        location: 'Mirage Tower (Root Fossil) → Devon Corp.',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 20',
        rate: 'Escolha',
        beginnerTip: 'Reviva na Devon Corp. (2º andar). Em Emerald você pegará o outro fóssil no pós-game.',
        priority: 'essencial',
      },
      {
        pokemonId: 347,
        name: 'Anorith',
        types: ['Rock', 'Bug'],
        location: 'Mirage Tower (Claw Fossil) → Devon Corp.',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 20',
        rate: 'Escolha',
        beginnerTip: 'Armaldo tem Attack altíssimo e ótimos golpes Rock/Bug para Sidney e Drake.',
        priority: 'essencial',
      },
      {
        pokemonId: 81,
        name: 'Magnemite',
        types: ['Electric', 'Steel'],
        location: 'New Mauville',
        method: 'Grama Alta',
        levelRange: 'Nv. 22–26',
        rate: '50%',
        beginnerTip: 'Evolui no Nv. 30 para Magneton — resiste a 12 tipos e aprende Thunderbolt por TM.',
        priority: 'essencial',
      },
      {
        pokemonId: 100,
        name: 'Voltorb',
        types: ['Electric'],
        location: 'New Mauville',
        method: 'Grama Alta',
        levelRange: 'Nv. 22–26',
        rate: '47%',
        beginnerTip: 'Fácil de encontrar em New Mauville junto com os 3 itens falsos de Pokébola (alguns são Voltorb!).',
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
          pokemonId: 327,
          name: 'Spinda',
          level: 27,
          types: ['Normal'],
          moves: 'Teeter Dance · Psybeam · Facade · Encore',
          tip: 'Usa Teeter Dance para confundir e Encore; derrote em 1–2 golpes para não perder turnos.',
        },
        {
          pokemonId: 288,
          name: 'Vigoroth',
          level: 27,
          types: ['Normal'],
          moves: 'Slash · Facade · Encore · Faint Attack',
          tip: 'Não possui Truant e bate rápido com Slash!',
        },
        {
          pokemonId: 264,
          name: 'Linoone',
          level: 29,
          types: ['Normal'],
          moves: 'Slash · Belly Drum · Headbutt · Odor Sleuth',
          tip: 'Se usar Belly Drum e sobreviver, limpa seu time! Derrube com golpe Lutador imediato.',
        },
        {
          pokemonId: 289,
          name: 'Slaking',
          level: 31,
          types: ['Normal'],
          moves: 'Facade · Faint Attack · Yawn · Counter',
          tip: 'O chefe da metade do jogo: tem Truant (age só 1 turno sim, 1 não). Use Protect (Pelipper/Dustox), Dig ou golpes Especiais (não ative Counter!) nos turnos livres.',
        },
      ],
      beginnerCounters: ['Breloom (Mach Punch)', 'Hariyama (Vital Throw)', 'Pelipper (Protect)', 'Sableye (imune a Normal)'],
      tactic:
        'Ataques Lutadores derrubam Spinda, Vigoroth e Linoone. Contra o Slaking Nv. 31, aproveite Protect ou Dig para anular todos os ataques dele sem sofrer Counter.',
    },
    relatedAchievementIds: [
      'em-ach-fossil-1',
      'em-ach-gym5-trainers',
      'em-ach-gym5',
      'em-ach-amulet-coin',
      'em-ach-new-mauville',
    ],
  },
  {
    id: 'em-cap-07',
    number: '07',
    title: '6º Ginásio: Rota 119, Weather Institute & Fortree City',
    regionArea: 'Rota 118 → Rota 119 → Fortree City → Rota 120',
    recommendedLevelRange: 'Nv. 33 – 38',
    summary:
      'Use Surf a leste de Mauville para pegar a Good Rod na Rota 118, suba a longa Rota 119 (onde vive o raro Feebas), limpe o Weather Institute ganhando Castform, derrote seu Rival para pegar o HM02 Fly, receba o Devon Scope de Steven na Rota 120 e conquiste a Feather Badge contra Winona.',
    beginnerNote:
      'Winona tem um Altaria Nv. 33 perigosíssimo com Dragon Dance + Earthquake + Aerial Ace! Antes de enfrentá-la, use o TM13 Ice Beam (pego no Abandoned Ship) ou leve Manectric / Magneton para derreter Pelipper e Skarmory.',
    missableAlerts: [
      'PERDÍVEL: No Weather Institute (Rota 119), derrote TODOS os recrutas da Equipe Aqua do 1º e 2º andar ANTES de falar com a Comandante Shelly ("Panic! At the Institute").',
      'PERDÍVEL: No Ginásio de Fortree City, vença TODOS os treinadores do puzzle de portas giratórias antes de desafiar Winona.',
    ],
    steps: [
      {
        id: 'em-c7-s1',
        title: 'Pegue a Good Rod na Rota 118',
        description:
          'Use Surf a leste de Mauville e converse com o pescador na margem oposta.', achievementIds: ['em-ach-good-rod'],
      },
      {
        id: 'em-c7-s1b',
        title: '(Opcional) Pesque Feebas no rio da Rota 119',
        description:
          'Ele aparece em apenas 6 ladrilhos aleatórios da água — pesque 2 vezes por quadrado (25 pts no RA).', achievementIds: ['em-ach-feebas'],
      },
      {
        id: 'em-c7-s2',
        title: 'Derrote TODOS os recrutas da Equipe Aqua no Weather Institute',
        description:
          'Limpe o 1º e o 2º andar ANTES de falar com a Comandante Shelly ("Panic! At the Institute").',
        isMissable: true,
        missableNote: 'Derrote todos os grunts dos 2 andares antes de falar com Shelly.', achievementIds: ['em-ach-weather-grunts'],
      },
      {
        id: 'em-c7-s2b',
        title: 'Derrote Shelly e receba Castform (Nv. 25)',
        description:
          'Após vencer a comandante no 2º andar, fale com o cientista para receber Castform com Mystic Water.', achievementIds: ['em-ach-weather-aqua'],
      },
      {
        id: 'em-c7-s3',
        title: 'Derrote seu Rival na ponte da Rota 119 (HM02 Fly)',
        description:
          'Logo após o Weather Institute, vença May/Brendan para receber o HM02 Fly.', achievementIds: ['em-ach-rival-r119'],
      },
      {
        id: 'em-c7-s3b',
        title: 'Pegue o TM10 Hidden Power em Fortree City',
        description:
          'Participe do jogo de adivinhação na casa suspensa ao oeste da cidade.',
      },
      {
        id: 'em-c7-s3c',
        title: '(Opcional) Faça a troca Volbeat → Plusle em Fortree City',
        description:
          'Alternativa mais fácil do que procurar Plusle selvagem (2%) na Rota 110.',
      },
      {
        id: 'em-c7-s4',
        title: 'Pegue o Devon Scope com Steven na ponte da Rota 120',
        description:
          'Avance ao sul de Fortree, revele o Kecleon invisível na ponte e receba o item.',
      },
      {
        id: 'em-c7-s4b',
        title: 'Revele e espante o Kecleon na porta do Ginásio de Fortree',
        description:
          'Use o Devon Scope no obstáculo invisível em frente à entrada do ginásio.', achievementIds: ['em-ach-devon-scope'],
      },
      {
        id: 'em-c7-s5',
        title: 'Derrote todos os treinadores do Ginásio de Fortree',
        description:
          'Resolva os portões giratórios vencendo cada treinador ANTES de desafiar Winona.',
        isMissable: true,
        missableNote: 'Limpe os treinadores das salas giratórias antes de Winona.', achievementIds: ['em-ach-gym6-trainers'],
      },
      {
        id: 'em-c7-s5b',
        title: 'Derrote Winona para conquistar a Feather Badge',
        description:
          'Vença Swablu, Tropius, Pelipper, Skarmory e Altaria (Nv. 33 — use Ice Beam!).', achievementIds: ['em-ach-gym6'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 349,
        name: 'Feebas',
        types: ['Water'],
        location: 'Rota 119 (6 ladrilhos aleatórios)',
        method: 'Good Rod',
        levelRange: 'Nv. 20–25',
        rate: '50% (nos 6 ladrilhos)',
        beginnerTip: 'Pesque 2 vezes por quadrado de água descendo da cachoeira. Evolui para Milotic aumentando Beauty com Pokéblocks Azuis/Índigos!',
        priority: 'raro',
      },
      {
        pokemonId: 351,
        name: 'Castform',
        types: ['Normal'],
        location: 'Weather Institute (Rota 119)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: 'Presente',
        beginnerTip: 'Recebido com Mystic Water após derrotar a Equipe Aqua (tenha vaga livre ou espaço no PC).',
        priority: 'essencial',
      },
      {
        pokemonId: 357,
        name: 'Tropius',
        types: ['Grass', 'Flying'],
        location: 'Rota 119',
        method: 'Grama Alta',
        levelRange: 'Nv. 25–27',
        rate: '9%',
        beginnerTip: 'Melhor "HM Slave" aéreo de Hoenn: aprende Fly, Cut, Flash, Strength e Rock Smash!',
        priority: 'essencial',
      },
      {
        pokemonId: 352,
        name: 'Kecleon',
        types: ['Normal'],
        location: 'Fortree City / Rota 119 & 120',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 30',
        rate: 'Estático',
        beginnerTip: 'Descoberto com Devon Scope (faz parte da conquista "Eagle Eye" achar todos os camuflados!).',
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
        beginnerTip: 'Attack físico imenso (130), ótimo usuário de Swords Dance + Shadow Ball / Return.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Winona',
      city: 'Fortree City',
      badgeName: 'Feather Badge',
      specialty: 'Voador (Flying)',
      recommendedLevel: 35,
      acePokemon: 'Altaria (Nv. 33)',
      teamPokemon: [
        {
          pokemonId: 333,
          name: 'Swablu',
          level: 29,
          types: ['Normal', 'Flying'],
          moves: 'Perish Song · Mirror Move · Safeguard · Aerial Ace',
          tip: 'Não se assuste com Perish Song — troque de Pokémon se a contagem chegar a 1.',
        },
        {
          pokemonId: 357,
          name: 'Tropius',
          level: 29,
          types: ['Grass', 'Flying'],
          moves: 'Sunny Day · Aerial Ace · SolarBeam · Synthesis',
          tip: 'Fraqueza 4× contra Gelo! Ice Beam derruba em 1 ataque.',
        },
        {
          pokemonId: 279,
          name: 'Pelipper',
          level: 30,
          types: ['Water', 'Flying'],
          moves: 'Water Gun · Supersonic · Protect · Aerial Ace',
          tip: 'Fraqueza 4× contra Elétrico (Thunderbolt / Shock Wave).',
        },
        {
          pokemonId: 227,
          name: 'Skarmory',
          level: 32,
          types: ['Steel', 'Flying'],
          moves: 'Sand-Attack · Fury Attack · Steel Wing · Aerial Ace',
          tip: 'Altíssima defesa física! Use golpes Especiais de Fogo ou Elétrico (Flamethrower / Thunderbolt).',
        },
        {
          pokemonId: 334,
          name: 'Altaria',
          level: 33,
          types: ['Dragon', 'Flying'],
          moves: 'Earthquake · DragonBreath · Dragon Dance · Aerial Ace',
          tip: 'Fraqueza 4× a Gelo! Se ela usar Dragon Dance complica para Elétricos por causa de Earthquake — Ice Beam do Swampert/Gyarados/Pelipper/Walrein resolve na hora.',
        },
      ],
      beginnerCounters: ['Manectric / Magneton', 'Ice Beam (Swampert / Tentacruel / Castform)', 'Aggron / Graveler'],
      tactic:
        'Combine um atacante Elétrico (para Swablu, Pelipper e Skarmory) com TM13 Ice Beam (para Tropius e Altaria 4× fracos a Gelo).',
    },
    relatedAchievementIds: [
      'em-ach-good-rod',
      'em-ach-feebas',
      'em-ach-weather-grunts',
      'em-ach-weather-aqua',
      'em-ach-rival-r119',
      'em-ach-devon-scope',
      'em-ach-gym6-trainers',
      'em-ach-gym6',
    ],
  },
  {
    id: 'em-cap-08',
    number: '08',
    title: 'Lilycove, Mt. Pyre & Esconderijos Magma e Aqua',
    regionArea: 'Rota 121 → Safari Zone → Mt. Pyre → Jagged Pass → Lilycove',
    recommendedLevelRange: 'Nv. 37 – 42',
    summary:
      'Vença a última luta do Rival em Lilycove City, visite o Contest Hall pelo Pokéblock Case para acessar a Safari Zone, suba ao cume do Mt. Pyre atrás do Magma Emblem, invada o novo Magma Hideout na Jagged Pass (despertando Groudon) e entre no Aqua Hideout em Lilycove para pegar a Master Ball antes que ele feche.',
    beginnerNote:
      'Este é o capítulo com mais itens e batalhas perdíveis do jogo! Antes de derrotar Maxie no Magma Hideout e o Admin Matt no Aqua Hideout, cheque cada teleporte e colete Master Ball, Nugget e os 2 Electrode disfarçados.',
    missableAlerts: [
      'PERDÍVEL: Enfrente seu Rival em frente ao Lilycove Department Store ANTES de concluir as bases e a Liga ("I\'ll Battle with You").',
      'PERDÍVEL CRÍTICO (Magma Hideout): Derrote TODOS os recrutas e pegue TODOS os itens antes de enfrentar Maxie na câmara de Groudon — a base se fecha depois!',
      'PERDÍVEL CRÍTICO (Aqua Hideout): Pegue a Master Ball, o Nugget, o Max Elixir, a Nest Ball, batalhe os 2 Electrode E derrote TODOS os recrutas antes de vencer Matt no porto (a entrada fecha para sempre depois)!',
    ],
    steps: [
      {
        id: 'em-c8-s1',
        title: 'Pegue o Pokéblock Case no Contest Hall de Lilycove',
        description:
          'Item obrigatório para liberar a entrada na Safari Zone na Rota 121.',
      },
      {
        id: 'em-c8-s1b',
        title: 'Capture Pikachu na Safari Zone (Rota 121)',
        description:
          'Procure Pikachu na Safari Zone (ótimo se vier segurando Light Ball para gerar Pichu com Volt Tackle).',
      },
      {
        id: 'em-c8-s1b-heracross',
        title: 'Capture Heracross na Safari Zone (Rota 121)',
        description:
          'Use a Acro Bike para alcançar a área exclusiva de Heracross na Safari Zone.',
      },
      {
        id: 'em-c8-s1b-pinsir',
        title: 'Capture Pinsir na Safari Zone (Rota 121)',
        description:
          'Use a Mach Bike para subir até a área de Pinsir na Safari Zone.',
      },
      {
        id: 'em-c8-s1b-rhyhorn',
        title: 'Capture Rhyhorn na Safari Zone (Rota 121)',
        description:
          'Ainda na área acessível pela Mach Bike, capture Rhyhorn.',
      },
      {
        id: 'em-c8-s1c',
        title: 'Vença seu Rival na entrada do Lilycove Department Store',
        description:
          'Enfrente May/Brendan antes de concluir as bases e a Liga ("I\'ll Battle with You").',
        isMissable: true,
        missableNote: 'Derrote o Rival em Lilycove antes de avançar ao final da campanha.', achievementIds: ['em-ach-rival-lilycove'],
      },
      {
        id: 'em-c8-s2',
        title: 'Suba ao cume do Mt. Pyre e receba o Magma Emblem',
        description:
          'Atravesse a Rota 122 até o topo externo, expulse a Equipe Aqua e fale com a anciã.', achievementIds: ['em-ach-mt-pyre'],
      },
      {
        id: 'em-c8-s3',
        title: 'Limpe todos os recrutas e itens do Magma Hideout (Jagged Pass)',
        description:
          'Entre na caverna secreta com o Magma Emblem e colete TM, PP Max, Max Revive e Full Restore.',
        isMissable: true,
        missableNote: 'Não derrote Maxie sem limpar todos os recrutas e itens da caverna!', achievementIds: ['em-ach-magma-clear'],
      },
      {
        id: 'em-c8-s3b',
        title: 'Derrote Maxie na câmara de Groudon no Magma Hideout',
        description:
          'Somente após limpar a base inteira, enfrente Maxie diante do lendário.', achievementIds: ['em-ach-magma-maxie'],
      },
      {
        id: 'em-c8-s4',
        title: 'Limpe o Aqua Hideout: Master Ball, itens, 2 Electrode e recrutas',
        description:
          'Na enseada a nordeste de Lilycove, siga os teleportes para coletar Master Ball, Nugget, Max Elixir, Nest Ball e derrotar os 2 Electrode e todos os grunts.',
        isMissable: true,
        missableNote: 'O Aqua Hideout tranca permanentemente depois — pegue tudo antes de falar com Matt!', achievementIds: ['em-ach-aqua-clear'],
      },
      {
        id: 'em-c8-s4b',
        title: 'Derrote o Admin Matt no cais do Aqua Hideout',
        description:
          'Última batalha na base antes da fuga do submarino para Mossdeep.',
        isMissable: true,
        missableNote: 'A caverna fecha permanentemente após esta batalha!', achievementIds: ['em-ach-aqua-matt'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 25,
        name: 'Pikachu',
        types: ['Electric'],
        location: 'Safari Zone (Área Inicial)',
        method: 'Safari Zone',
        levelRange: 'Nv. 25–27',
        rate: '5%',
        beginnerTip: 'Pode vir segurando Light Ball (5%) — essencial para cruzar um Pichu com Volt Tackle no pós-game!',
        priority: 'essencial',
      },
      {
        pokemonId: 214,
        name: 'Heracross',
        types: ['Bug', 'Fighting'],
        location: 'Safari Zone (Área Norte — Acro Bike)',
        method: 'Safari Zone',
        levelRange: 'Nv. 27–29',
        rate: '5%',
        beginnerTip: 'Com Acro Bike sobre os trilhos brancos ao norte você alcança Heracross — ótimo atacante físico contra Sidney!',
        priority: 'raro',
      },
      {
        pokemonId: 127,
        name: 'Pinsir',
        types: ['Bug'],
        location: 'Safari Zone (Área Noroeste — Mach Bike)',
        method: 'Safari Zone',
        levelRange: 'Nv. 27–29',
        rate: '5%',
        beginnerTip: 'Use a Mach Bike na rampa de barro da Safari Zone para chegar na área do Pinsir e Rhyhorn.',
        priority: 'raro',
      },
      {
        pokemonId: 353,
        name: 'Shuppet',
        types: ['Ghost'],
        location: 'Mt. Pyre (Interior)',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 22–28',
        rate: '70%',
        beginnerTip: 'Alto Attack físico para usar Shadow Ball em Hoenn (Ghost é Físico na Gen 3!).',
        priority: 'recomendado',
      },
      {
        pokemonId: 355,
        name: 'Duskull',
        types: ['Ghost'],
        location: 'Mt. Pyre (Interior / Topo)',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 24–29',
        rate: '15%–30%',
        beginnerTip: 'Ótimo tanque defensivo com Will-O-Wisp e Ice Beam.',
        priority: 'recomendado',
      },
      {
        pokemonId: 358,
        name: 'Chimecho',
        types: ['Psychic'],
        location: 'Mt. Pyre (Cume Externo)',
        method: 'Grama Alta',
        levelRange: 'Nv. 28',
        rate: '2%',
        beginnerTip: 'Raríssimo (2%) apenas na grama do topo externo de Mt. Pyre — não saia sem registrá-lo!',
        priority: 'raro',
      },
    ],
    relatedAchievementIds: [
      'em-ach-rival-lilycove',
      'em-ach-mt-pyre',
      'em-ach-magma-clear',
      'em-ach-magma-maxie',
      'em-ach-aqua-clear',
      'em-ach-aqua-matt',
    ],
  },
  {
    id: 'em-cap-09',
    number: '09',
    title: '7º Ginásio: Mossdeep City, Shoal Cave & Centro Espacial',
    regionArea: 'Rotas 124–125 → Shoal Cave → Mossdeep City',
    recommendedLevelRange: 'Nv. 41 – 46',
    summary:
      'Navegue pela Rota 124 até a ilha de Mossdeep, pegue a Super Rod, visite a Shoal Cave para montar o Shell Bell (e pegar Snorunt na maré baixa), enfrente todos os treinadores do Ginásio antes da Batalha em Dupla contra Tate & Liza, e lute ao lado de Steven no Centro Espacial para ganhar o HM08 Dive.',
    beginnerNote:
      'Diferente de Ruby/Sapphire, Tate & Liza trazem 4 Pokémon em Emerald (Claydol, Xatu, Lunatone e Solrock)! Surf acerta os dois Pokémon inimigos ao mesmo tempo (cuidado que Claydol usa Earthquake!).',
    missableAlerts: [
      'PERDÍVEL: Derrote todas as duplas/treinadores nos painéis do Ginásio de Mossdeep ANTES de falar com Tate & Liza ("Battle Addict - Mossdeep").',
      'PERDÍVEL: Dentro do Mossdeep Space Center, enfrente TODOS os recrutas da Equipe Magma no 1º e 2º andar ANTES de aceitar a batalha em dupla ao lado de Steven ("Not the Space, Not the Time").',
    ],
    steps: [
      {
        id: 'em-c9-s1',
        title: 'Pegue a Super Rod em Mossdeep City',
        description:
          'Converse com o pescador na casa a leste do Ginásio.', achievementIds: ['em-ach-super-rod'],
      },
      {
        id: 'em-c9-s1b',
        title: 'Pegue o Mental Herb em Mossdeep City',
        description:
          'Visite a casa do garoto que recebeu a carta do Wingull em Fortree.',
      },
      {
        id: 'em-c9-s2',
        title: 'Colete 4 Shoal Salts na Shoal Cave (maré baixa)',
        description:
          'Maré baixa (03h–09h / 15h–21h) libera os 4 Salts (e o Snorunt na sala de gelo).',
      },
      {
        id: 'em-c9-s2-shells',
        title: 'Colete 4 Shoal Shells na Shoal Cave (maré alta)',
        description:
          'Maré alta (09h–15h / 21h–03h) libera as 4 Shoal Shells.',
      },
      {
        id: 'em-c9-s2b',
        title: 'Troque os materiais pelo Shell Bell na entrada da Shoal Cave',
        description:
          'Entregue os 4 Salts e 4 Shells ao ancião da caverna.', achievementIds: ['em-ach-shell-bell'],
      },
      {
        id: 'em-c9-s3',
        title: 'Derrote todos os treinadores do Ginásio de Mossdeep',
        description:
          'Limpe cada dupla/treinador nos painéis ANTES de falar com Tate & Liza ("Battle Addict - Mossdeep").',
        isMissable: true,
        missableNote: 'Derrote todos os treinadores do ginásio antes dos gêmeos.', achievementIds: ['em-ach-gym7-trainers'],
      },
      {
        id: 'em-c9-s3b',
        title: 'Derrote Tate & Liza para conquistar a Mind Badge',
        description:
          'Batalha em dupla contra Claydol, Xatu, Lunatone e Solrock.', achievementIds: ['em-ach-gym7'],
      },
      {
        id: 'em-c9-s4',
        title: 'Derrote TODOS os recrutas da Equipe Magma no Space Center',
        description:
          'Limpe o 1º e 2º andar ANTES de aceitar a batalha em dupla com Steven ("Not the Space, Not the Time").',
        isMissable: true,
        missableNote: 'Enfrente cada recruta da Equipe Magma antes de falar com Steven no 2º andar.', achievementIds: ['em-ach-space-grunts'],
      },
      {
        id: 'em-c9-s4b',
        title: 'Vença Maxie e Tabitha em dupla ao lado de Steven Stone',
        description:
          'Converse com Steven no 2º andar do Space Center e aproveite o apoio de Metang, Skarmory e Aggron.', achievementIds: ['em-ach-space-steven'],
      },
      {
        id: 'em-c9-s4c',
        title: 'Pegue a Sun Stone gratuita no Mossdeep Space Center',
        description:
          'Converse com o marinheiro no canto do prédio após liberar o local.',
      },
      {
        id: 'em-c9-s5',
        title: 'Pegue o HM08 Dive na casa de Steven em Mossdeep',
        description:
          'Visite a casa a noroeste da cidade para receber o último HM necessário antes da Seafloor Cavern.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 363,
        name: 'Spheal',
        types: ['Ice', 'Water'],
        location: 'Shoal Cave',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 26–32',
        rate: '50%',
        beginnerTip: 'Evolui para Sealeo (Nv. 32) e Walrein (Nv. 44) — o melhor destruidor de Dragões para derrotar Drake na Liga!',
        priority: 'essencial',
      },
      {
        pokemonId: 361,
        name: 'Snorunt',
        types: ['Ice'],
        location: 'Shoal Cave (Sala de Gelo — Maré Baixa)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 26–30',
        rate: '10%',
        beginnerTip: 'Só aparece na câmara congelada mais funda da Shoal Cave quando a maré está baixa (03h–09h ou 15h–21h).',
        priority: 'raro',
      },
      {
        pokemonId: 318,
        name: 'Carvanha',
        types: ['Water', 'Dark'],
        location: 'Rota 118 & Rota 119',
        method: 'Good Rod',
        levelRange: 'Nv. 20–25',
        rate: '20%',
        beginnerTip: 'Sharpedo (Nv. 30) aprende Crunch + Surf + Ice Beam e detona Tate & Liza e Phoebe!',
        priority: 'essencial',
      },
      {
        pokemonId: 120,
        name: 'Staryu',
        types: ['Water'],
        location: 'Lilycove City',
        method: 'Super Rod',
        levelRange: 'Nv. 35–40',
        rate: '15%',
        beginnerTip: 'Com Water Stone vira Starmie — um dos melhores Pokémon para vencer a Elite Four e a Battle Frontier.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Tate & Liza',
      city: 'Mossdeep City',
      badgeName: 'Mind Badge',
      specialty: 'Psíquico (Psychic — Batalha em Dupla)',
      recommendedLevel: 43,
      acePokemon: 'Lunatone & Solrock (Nv. 42)',
      teamPokemon: [
        {
          pokemonId: 344,
          name: 'Claydol',
          level: 41,
          types: ['Ground', 'Psychic'],
          moves: 'Earthquake · AncientPower · Psychic · Light Screen',
          tip: 'Usa Earthquake junto com Xatu (que é imune)! Derrube rápido com Surf em dupla ou Planta/Sombrio.',
        },
        {
          pokemonId: 178,
          name: 'Xatu',
          level: 41,
          types: ['Psychic', 'Flying'],
          moves: 'Psychic · Sunny Day · Confuse Ray · Calm Mind',
          tip: 'Se usar Sunny Day, enfraquece seu Surf! Derrube com Thunderbolt, Ice Beam ou Shadow Ball.',
        },
        {
          pokemonId: 337,
          name: 'Lunatone',
          level: 42,
          types: ['Rock', 'Psychic'],
          moves: 'Psychic · Hypnosis · Calm Mind · Light Screen',
          tip: 'Cuidado com Hypnosis + Calm Mind; ataques Água/Planta/Sombrio/Aço resolvem.',
        },
        {
          pokemonId: 338,
          name: 'Solrock',
          level: 42,
          types: ['Rock', 'Psychic'],
          moves: 'SolarBeam · Sunny Day · Flamethrower · Psychic',
          tip: 'Com Sunny Day dispara SolarBeam instantâneo! Derrube antes com Surf ou Crunch.',
        },
      ],
      beginnerCounters: ['Sharpedo (Crunch + Surf)', 'Swampert + Pelipper/Gyarados (Surf + Imune a EQ)', 'Absol / Mightyena / Sableye', 'Gardevoir (Shadow Ball/Thunderbolt)'],
      tactic:
        'Ataques Sombrios/Fantasmas e Surf combinado com um parceiro Voador ou com Levitate vencem sem sustos. Mire primeiro em Xatu e Claydol antes que Sunny Day ou Light Screen subam.',
    },
    relatedAchievementIds: [
      'em-ach-super-rod',
      'em-ach-shell-bell',
      'em-ach-gym7-trainers',
      'em-ach-gym7',
      'em-ach-space-grunts',
      'em-ach-space-steven',
    ],
  },
  {
    id: 'em-cap-10',
    number: '10',
    title: 'Seafloor Cavern, Sky Pillar & 8º Ginásio: Sootopolis',
    regionArea: 'Rota 128 → Seafloor Cavern → Sky Pillar → Sootopolis City',
    recommendedLevelRange: 'Nv. 45 – 50',
    summary:
      'Use Dive na Rota 128 para invadir a Seafloor Cavern e enfrentar Archie, testemunhe o confronto climático de Groudon e Kyogre em Sootopolis, acorde Rayquaza no Sky Pillar (onde você já pode capturá-lo no Nv. 70 antes da Liga!), recupere o Scanner no Abandoned Ship e derrote o 8º Líder Juan pela Rain Badge.',
    beginnerNote:
      'No Emerald você pode capturar Rayquaza Nv. 70 no Sky Pillar IMEDIATAMENTE após a cena em Sootopolis, antes mesmo de vencer Juan ou a Liga! Use a Mach Bike nos pisos rachados (com velocidade máxima, sem bater em paredes) e leve muitas Ultra/Timer Balls.',
    missableAlerts: [
      'PERDÍVEL: Na Seafloor Cavern, derrote TODOS os recrutas e pegue todos os itens (incluindo TM26 Earthquake) antes de enfrentar Archie ("Ocean Obstructor").',
      'PERDÍVEL CRÍTICO: No Ginásio de Sootopolis, pise propositalmente no gelo rachado para cair ao andar de baixo e derrotar TODAS as treinadoras antes de vencer Juan ("Battle Addict - Sootopolis")!',
    ],
    steps: [
      {
        id: 'em-c10-s1',
        title: 'Limpe todos os recrutas e itens da Seafloor Cavern (TM26 Earthquake)',
        description:
          'Mergulhe com Dive na Rota 128, resolva os puzzles de correntezas e pedras e pegue o TM26 Earthquake.',
        isMissable: true,
        missableNote: 'Limpe todos os recrutas e itens antes de vencer Archie.', achievementIds: ['em-ach-seafloor-clear'],
      },
      {
        id: 'em-c10-s1b',
        title: 'Derrote Archie na Seafloor Cavern',
        description:
          'Enfrente o líder da Equipe Aqua diante de Kyogre após limpar a caverna.', achievementIds: ['em-ach-seafloor-archie'],
      },
      {
        id: 'em-c10-s2',
        title: 'Desperte Rayquaza no Sky Pillar (Rota 131)',
        description:
          'Entre em Sootopolis com Dive, fale com Wallace fora da Cave of Origin e suba o Sky Pillar para iniciar a pacificação climática.', achievementIds: ['em-ach-rayquaza-cutscene'],
      },
      {
        id: 'em-c10-s2b',
        title: 'Receba o HM07 Waterfall de Wallace em Sootopolis',
        description:
          'Assista à cena entre Groudon, Kyogre e Rayquaza em Sootopolis e fale com Wallace.', achievementIds: ['em-ach-all-hms'],
      },
      {
        id: 'em-c10-s3',
        title: 'Capture Rayquaza Nv. 70 no topo do Sky Pillar (pré-Liga!)',
        description:
          'Retorne ao Sky Pillar montado na Mach Bike para cruzar as rachaduras até o topo e salve antes de capturar.', achievementIds: ['em-ach-rayquaza-catch'],
      },
      {
        id: 'em-c10-s4',
        title: 'Pegue o Scanner submerso no Abandoned Ship (Rota 108)',
        description:
          'Mergulhe com Dive dentro do navio abandonado para recolher o Scanner.',
      },
      {
        id: 'em-c10-s4b',
        title: 'Troque o Scanner com Capt. Stern em Slateport',
        description:
          'Escolha entre DeepSeaTooth (Huntail) ou DeepSeaScale (Gorebyss).', achievementIds: ['em-ach-scanner'],
      },
      {
        id: 'em-c10-s4c',
        title: 'Mostre um Barboach gigante na casa sudeste de Sootopolis',
        description:
          'Visite a casa do recorde de tamanho de Barboach em Sootopolis.',
      },
      {
        id: 'em-c10-s4c-shroomish',
        title: 'Mostre um Shroomish gigante na casa sudeste de Sootopolis',
        description:
          'Visite a casa vizinha do recorde de tamanho de Shroomish em Sootopolis.',
      },
      {
        id: 'em-c10-s5',
        title: 'Derrote TODAS as treinadoras do subsolo do Ginásio de Sootopolis',
        description:
          'Caia propositalmente no gelo rachado para enfrentar todas as treinadoras ANTES de vencer Juan ("Battle Addict - Sootopolis").',
        isMissable: true,
        missableNote: 'Vença TODAS as treinadoras do andar inferior antes de desafiar Juan!', achievementIds: ['em-ach-gym8-trainers'],
      },
      {
        id: 'em-c10-s5b',
        title: 'Derrote Juan para conquistar a Rain Badge',
        description:
          'Suba pelo caminho sem repetir pisos de gelo e vença os 5 Pokémon de Água (até Kingdra Nv. 46).', achievementIds: ['em-ach-gym8'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 384,
        name: 'Rayquaza',
        types: ['Dragon', 'Flying'],
        location: 'Sky Pillar (Topo — após cena em Sootopolis)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: 'Único',
        beginnerTip: 'Já capturável antes da Elite Four no Emerald! Cuidado com Outrage e Rest; Timer Balls após 10 turnos funcionam muito bem.',
        priority: 'lendario',
      },
      {
        pokemonId: 369,
        name: 'Relicanth',
        types: ['Water', 'Rock'],
        location: 'Rotas 124 e 126 (Erva Marinha Submersa)',
        method: 'Mergulho (Dive)',
        levelRange: 'Nv. 30–35',
        rate: '5%',
        beginnerTip: 'Obrigatório (junto com Wailord) para abrir a Sealed Chamber dos Regis!',
        priority: 'essencial',
      },
      {
        pokemonId: 366,
        name: 'Clamperl',
        types: ['Water'],
        location: 'Rotas 124 e 126 (Erva Marinha Submersa)',
        method: 'Mergulho (Dive)',
        levelRange: 'Nv. 20–35',
        rate: '65%',
        beginnerTip: 'Com o Scanner entregue a Stern, você recebe DeepSeaTooth (Huntail) ou DeepSeaScale (Gorebyss).',
        priority: 'essencial',
      },
      {
        pokemonId: 320,
        name: 'Wailmer',
        types: ['Water'],
        location: 'Rotas 124–129 (Super Rod)',
        method: 'Super Rod',
        levelRange: 'Nv. 35–40',
        rate: '40%',
        beginnerTip: 'Evolui para Wailord no Nv. 40 — peça obrigatória no 1º slot da equipe para o puzzle da Sealed Chamber.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Juan',
      city: 'Sootopolis City',
      badgeName: 'Rain Badge',
      specialty: 'Água (Water)',
      recommendedLevel: 47,
      acePokemon: 'Kingdra (Nv. 46)',
      teamPokemon: [
        {
          pokemonId: 370,
          name: 'Luvdisc',
          level: 41,
          types: ['Water'],
          moves: 'Water Pulse · Attract · Sweet Kiss · Flail',
          tip: 'Frágil, mas irrita com confusão e Attract; derrube em 1 ataque Elétrico ou Planta.',
        },
        {
          pokemonId: 340,
          name: 'Whiscash',
          level: 41,
          types: ['Water', 'Ground'],
          moves: 'Rain Dance · Water Pulse · Amnesia · Earthquake',
          tip: 'Imune a Elétrico! Use um ataque de Planta (4× de dano!).',
        },
        {
          pokemonId: 364,
          name: 'Sealeo',
          level: 43,
          types: ['Ice', 'Water'],
          moves: 'Encore · Body Slam · Aurora Beam · Water Pulse',
          tip: 'Fraco contra Elétrico e Lutador; não se prenda no Encore.',
        },
        {
          pokemonId: 342,
          name: 'Crawdaunt',
          level: 43,
          types: ['Water', 'Dark'],
          moves: 'Water Pulse · Crabhammer · Taunt · Leer',
          tip: 'Bate forte com Crabhammer; Thunderbolt ou Brick Break resolvem rápido.',
        },
        {
          pokemonId: 230,
          name: 'Kingdra',
          level: 46,
          types: ['Water', 'Dragon'],
          moves: 'Water Pulse · Double Team · Ice Beam · Rest',
          tip: 'O grande perigo do ginásio! Só tem fraqueza a Dragão (Dragon Claw/Outrage) e adora acumular Double Team + Rest. Tenha golpes que nunca erram (Shock Wave / Aerial Ace) ou derrube rápido!',
        },
      ],
      beginnerCounters: ['Manectric / Magneton (Shock Wave nunca erra)', 'Sceptile / Breloom (para Whiscash)', 'Rayquaza / Flygon / Altaria (para Kingdra)'],
      tactic:
        'Leve golpes Elétricos para o time quase todo, um ataque Planta para Whiscash (4×) e um golpe Dragão ou ataques sem erro (Aerial Ace / Shock Wave) para impedir o combo Double Team + Rest do Kingdra.',
    },
    relatedAchievementIds: [
      'em-ach-seafloor-clear',
      'em-ach-seafloor-archie',
      'em-ach-rayquaza-cutscene',
      'em-ach-all-hms',
      'em-ach-rayquaza-catch',
      'em-ach-scanner',
      'em-ach-gym8-trainers',
      'em-ach-gym8',
    ],
  },
  {
    id: 'em-cap-11',
    number: '11',
    title: 'Pacifidlog, Victory Road & Liga de Hoenn',
    regionArea: 'Pacifidlog Town → Ever Grande City → Victory Road → Pokémon League',
    recommendedLevelRange: 'Nv. 50 – 58',
    summary:
      'Explore as correntezas até Pacifidlog Town (troca Bagon → Horsea e TM21 Frustration), confirme todos os encontros com Scott antes da Liga, suba a cachoeira de Ever Grande City para atravessar a Victory Road, derrote Wally no duelo final da campanha e desafie a Elite Four + Campeão Wallace pelo Hall of Fame.',
    beginnerNote:
      'Wallace assume como Campeão em Emerald no lugar de Steven Stone! Seu time inteiro gira em torno de Água (incluindo Ludicolo, Whiscash, Gyarados e Milotic Nv. 58). Tenha cobertura sólida de Elétrico, Planta e Fogo/Lutador.',
    missableAlerts: [
      'PERDÍVEL: Converse com Scott em TODOS os seus encontros da campanha (o último ponto antes da Frontier fica na saída da Liga/Ever Grande se não o visitou antes — confira antes de entrar no Hall of Fame para garantir "Teacher\'s Pet").',
    ],
    steps: [
      {
        id: 'em-c11-s1',
        title: 'Troque um Bagon por Horsea em Pacifidlog Town',
        description:
          'Capture Bagon na sala superior de Meteor Falls (via Waterfall) para trocar na casa de Pacifidlog ("Dragon Charity").', achievementIds: ['em-ach-trade-horsea'],
      },
      {
        id: 'em-c11-s1b',
        title: 'Pegue o TM21 Frustration em Pacifidlog Town',
        description:
          'Mostre um Pokémon recém-capturado (baixa felicidade) ao morador sudoeste da cidade.',
      },
      {
        id: 'em-c11-s1c',
        title: 'Confira todos os encontros com Scott antes do Hall of Fame',
        description:
          'Garanta ter conversado com Scott ao longo da campanha para não perder "Teacher\'s Pet".',
        isMissable: true,
        missableNote: 'Última chance de checar antes de encerrar a história da Liga!', achievementIds: ['em-ach-scott-story'],
      },
      {
        id: 'em-c11-s2',
        title: 'Atravesse a Victory Road em Ever Grande City',
        description:
          'Suba a cachoeira levando Surf, Strength, Rock Smash e Flash até a saída da caverna.',
      },
      {
        id: 'em-c11-s2-tm29',
        title: 'Pegue o TM29 Psychic na Victory Road',
        description:
          'Explore o andar intermediário da Victory Road usando Strength/Rock Smash para recolher o TM29 Psychic.',
      },
      {
        id: 'em-c11-s2b',
        title: 'Derrote Wally na saída da Victory Road',
        description:
          'Vença Altaria, Delcatty, Roselia, Magneton e Gardevoir (Nv. 45).', achievementIds: ['em-ach-wally-victory'],
      },
      {
        id: 'em-c11-s3',
        title: 'Derrote Sidney, Phoebe, Glacia e Drake na Elite Four',
        description:
          'Prepare Revives, Full Restores e cobertura de Lutador, Noturno/Fantasma e Gelo.',
      },
      {
        id: 'em-c11-s3b',
        title: 'Derrote o Campeão Wallace e entre no Hall of Fame',
        description:
          'Vença o time aquático de Wallace até Milotic (Nv. 58) para zerar a campanha principal.', achievementIds: ['em-ach-champion'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 371,
        name: 'Bagon',
        types: ['Dragon'],
        location: 'Meteor Falls (Sala Superior via Waterfall)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 25–35',
        rate: '25%',
        beginnerTip: 'Evolui para Shelgon (Nv. 30) e Salamence (Nv. 50) — monstro ofensivo para a Battle Frontier! Pegue 2 se quiser trocar um por Horsea em Pacifidlog.',
        priority: 'essencial',
      },
      {
        pokemonId: 116,
        name: 'Horsea',
        types: ['Water'],
        location: 'Pacifidlog Town (Troca por Bagon) / Rotas 132–134',
        method: 'Troca no Jogo',
        levelRange: 'Igual ao Bagon',
        rate: 'Troca / 5% Super Rod',
        beginnerTip: 'Raro na pesca; a troca garante a conquista "Dragon Charity".',
        priority: 'recomendado',
      },
      {
        pokemonId: 297,
        name: 'Hariyama',
        types: ['Fighting'],
        location: 'Victory Road',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 38–42',
        rate: '35%',
        beginnerTip: 'Ótimo reforço imediato de nível alto contra Sidney e Glacia caso falte Lutador no seu time.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Campeão Wallace (+ Elite Four)',
      city: 'Ever Grande City',
      badgeName: 'Hoenn Hall of Fame',
      specialty: 'Água (Wallace) / Dark · Ghost · Ice · Dragon (E4)',
      recommendedLevel: 55,
      acePokemon: 'Milotic (Nv. 58)',
      teamPokemon: [
        {
          pokemonId: 321,
          name: 'Wailord',
          level: 57,
          types: ['Water'],
          moves: 'Water Spout · Rain Dance · Blizzard · Double-Edge',
          tip: 'Derrube rápido antes do Rain Dance e reduza o HP dele para enfraquecer Water Spout!',
        },
        {
          pokemonId: 73,
          name: 'Tentacruel',
          level: 55,
          types: ['Water', 'Poison'],
          moves: 'Toxic · Hydro Pump · Sludge Bomb · Ice Beam',
          tip: 'Alta defesa especial; ataques Psíquicos, Terra ou Elétricos fortes resolvem.',
        },
        {
          pokemonId: 272,
          name: 'Ludicolo',
          level: 56,
          types: ['Water', 'Grass'],
          moves: 'Giga Drain · Surf · Leech Seed · Double Team',
          tip: 'Não é fraco a Água nem Planta nem Elétrico! Use golpes Voadores, Venenosos ou Insetos antes do Double Team.',
        },
        {
          pokemonId: 340,
          name: 'Whiscash',
          level: 56,
          types: ['Water', 'Ground'],
          moves: 'Earthquake · Surf · Amnesia · Hyper Beam',
          tip: 'Golpe Planta (4×) limpa instantaneamente!',
        },
        {
          pokemonId: 130,
          name: 'Gyarados',
          level: 56,
          types: ['Water', 'Flying'],
          moves: 'Dragon Dance · Earthquake · Hyper Beam · Surf',
          tip: 'Fraqueza 4× a Elétrico! Qualquer Thunderbolt ou Thunder derruba em 1 golpe.',
        },
        {
          pokemonId: 350,
          name: 'Milotic',
          level: 58,
          types: ['Water'],
          moves: 'Recover · Surf · Ice Beam · Toxic',
          tip: 'Altíssima defesa especial e Recover constante! Use ataques Elétricos ou Planta bem fortes ou golpes físicos pesados (Return/Earthquake/Brick Break).',
        },
      ],
      beginnerCounters: ['Manectric / Magneton (Thunderbolt)', 'Sceptile / Breloom (Giga Drain / Brick Break)', 'Walrein / Starmie (Ice Beam contra Drake)', 'Gardevoir / Hariyama'],
      tactic:
        'Para a Elite Four leve Brick Break/Fighting (Sidney e Glacia), Shadow Ball/Crunch (Phoebe) e Ice Beam (Drake). Contra Wallace, tenha Elétrico forte para Gyarados/Wailord, Planta para Whiscash e Voador/Venenoso para Ludicolo.',
    },
    relatedAchievementIds: [
      'em-ach-trade-horsea',
      'em-ach-scott-story',
      'em-ach-wally-victory',
      'em-ach-champion',
    ],
  },
  {
    id: 'em-cap-12',
    number: '12',
    title: 'Pós-Game: Lendários, 2º Fóssil, Regis & Steven Stone',
    regionArea: 'Hoenn Pós-Liga → Safari Johto → Cavernas Regi → Meteor Falls',
    recommendedLevelRange: 'Nv. 55 – 80',
    summary:
      'Receba o S.S. Ticket, escolha entre Latias (Red) ou Latios (Blue) na TV de casa, pegue o Beldum Nv. 5 na casa de Steven, entre no Desert Underpass (Fallarbor) para pegar o 2º fóssil e capturar Ditto, cace Groudon e Kyogre via Weather Institute, resolva os enigmas exclusivos do Emerald para os 3 Regis, explore a nova ala de Johto na Safari Zone e derrote o superchefe Steven Stone em Meteor Falls.',
    beginnerNote:
      'Atenção aos puzzles dos Regis: todos os 3 puzzles internos (além da ordem na Sealed Chamber) são DIFERENTES de Ruby/Sapphire! Siga exatamente os passos abaixo para não perder tempo.',
    missableAlerts: [
      'Se ainda não usou a Master Ball pega no Aqua Hideout, ela torna a captura errante de Latias/Latios instantânea e livre de frustração.',
    ],
    steps: [
      {
        id: 'em-c12-s1-ticket',
        title: 'Receba o S.S. Ticket com Norman em Littleroot',
        description:
          'Desça as escadas de casa após os créditos para receber o S.S. Ticket.',
      },
      {
        id: 'em-c12-s1',
        title: 'Escolha Latias ou Latios na TV em Littleroot',
        description:
          'Assista à reportagem e escolha RED (Latias) ou BLUE (Latios) para ativar o lendário errante.', achievementIds: ['em-ach-eon'],
      },
      {
        id: 'em-c12-s1b',
        title: 'Pegue o Beldum (Nv. 5) na casa de Steven em Mossdeep',
        description:
          'Recolha a Pokébola deixada sobre a mesa na residência noroeste.', achievementIds: ['em-ach-beldum'],
      },
      {
        id: 'em-c12-s2',
        title: 'Pegue o 2º Fóssil no Desert Underpass (Rota 114)',
        description:
          'Entre no novo túnel atrás da casa do Fossil Maniac em Fallarbor para coletar o fóssil restante.', achievementIds: ['em-ach-fossil-2'],
      },
      {
        id: 'em-c12-s2b',
        title: 'Capture Ditto selvagem no Desert Underpass',
        description:
          'Crucial para cruzamentos de ovos e gerar um Pichu com Volt Tackle.',
      },
      {
        id: 'em-c12-s3',
        title: 'Capture Groudon (Nv. 70) na Terra Cave',
        description:
          'Consulte o cientista do 2º andar do Weather Institute: quando citar sol forte, vá à Terra Cave indicada.', achievementIds: ['em-ach-groudon'],
      },
      {
        id: 'em-c12-s3b',
        title: 'Capture Kyogre (Nv. 70) na Marine Cave',
        description:
          'Quando o Weather Institute citar chuva pesada, mergulhe com Dive na rota indicada até a Marine Cave.', achievementIds: ['em-ach-kyogre'],
      },
      {
        id: 'em-c12-s4',
        title: 'Abra a Sealed Chamber na Rota 134 (Wailord 1º + Relicanth 6º)',
        description:
          'Mergulhe ao sul da Rota 134 e use Dig na parede do fundo da câmara para libertar os 3 Regis.', achievementIds: ['em-ach-sealed-chamber'],
      },
      {
        id: 'em-c12-s4b',
        title: 'Capture Regirock na Desert Ruins (Rota 111)',
        description:
          'Puzzle Emerald: na parede do fundo, dê 2 passos à esquerda, 2 para baixo e use Rock Smash.', achievementIds: ['em-ach-regirock'],
      },
      {
        id: 'em-c12-s4c',
        title: 'Capture Regice na Island Cave (Rota 105)',
        description:
          'Puzzle Emerald: dê 1 volta completa colado às paredes da sala sem parar.', achievementIds: ['em-ach-regice'],
      },
      {
        id: 'em-c12-s4d',
        title: 'Capture Registeel na Ancient Tomb (Rota 120)',
        description:
          'Puzzle Emerald: posicione-se no centro exato da sala e use HM05 Flash.', achievementIds: ['em-ach-registeel'],
      },
      {
        id: 'em-c12-s5',
        title: 'Capture Houndour na expansão da Safari Zone',
        description:
          'Explore as duas novas áreas à direita (pós-Liga) na Safari Zone para capturar Houndour.',
      },
      {
        id: 'em-c12-s5-mareep',
        title: 'Capture Mareep na expansão da Safari Zone',
        description:
          'Procure Mareep nas áreas de Johto da Safari Zone.',
      },
      {
        id: 'em-c12-s5-teddiursa',
        title: 'Capture Teddiursa na expansão da Safari Zone',
        description:
          'Capture Teddiursa nas áreas pós-Liga da Safari Zone.',
      },
      {
        id: 'em-c12-s5-gligar',
        title: 'Capture Gligar na expansão da Safari Zone',
        description:
          'Capture Gligar nas áreas pós-Liga da Safari Zone.',
      },
      {
        id: 'em-c12-s5-pineco',
        title: 'Capture Pineco na expansão da Safari Zone',
        description:
          'Capture Pineco nas áreas pós-Liga da Safari Zone.',
      },
      {
        id: 'em-c12-s5-shuckle',
        title: 'Capture Shuckle na expansão da Safari Zone',
        description:
          'Quebre pedras com Rock Smash na área expandida para encontrar Shuckle.',
      },
      {
        id: 'em-c12-s5-aipom',
        title: 'Capture Aipom na expansão da Safari Zone',
        description:
          'Capture Aipom nas áreas pós-Liga da Safari Zone.',
      },
      {
        id: 'em-c12-s5-miltank',
        title: 'Capture Miltank na expansão da Safari Zone',
        description:
          'Capture Miltank nas áreas pós-Liga da Safari Zone.',
      },
      {
        id: 'em-c12-s5b',
        title: 'Enfrente as revanches dos 8 Líderes no Match Call',
        description:
          'Use o PokéNav para desafiar novamente cada um dos 8 líderes de ginásio em nível avançado.',
      },
      {
        id: 'em-c12-s5b-wally',
        title: 'Enfrente a revanche de Wally na Victory Road',
        description:
          'Use o Match Call do PokéNav para desafiar Wally novamente com seu time evoluído.',
      },
      {
        id: 'em-c12-s6',
        title: 'Derrote o superchefe Steven Stone nas profundezas da Meteor Falls',
        description:
          'Suba a cachoeira e entre na câmara secreta para enfrentar Skarmory (77), Claydol (75), Aggron (76), Cradily (76), Armaldo (76) e Metagross (78).', achievementIds: ['em-ach-steven-stone'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 374,
        name: 'Beldum',
        types: ['Steel', 'Psychic'],
        location: 'Casa do Steven (Mossdeep City — Pós-Liga)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: 'Presente',
        beginnerTip: 'Evolui para Metagross (Nv. 45), peça central de qualquer time campeão da Battle Frontier!',
        priority: 'essencial',
      },
      {
        pokemonId: 132,
        name: 'Ditto',
        types: ['Normal'],
        location: 'Desert Underpass (Casa do Fossil Maniac — Pós-Liga)',
        method: 'Grama Alta',
        levelRange: 'Nv. 38–45',
        rate: '24%',
        beginnerTip: 'Crucial para gerar ovos dos outros estágios, fósseis e Pichu com Volt Tackle.',
        priority: 'essencial',
      },
      {
        pokemonId: 380,
        name: 'Latias',
        types: ['Dragon', 'Psychic'],
        location: 'Rotas de Hoenn (escolhendo RED na TV)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Errante',
        beginnerTip: 'Latios (BLUE) costuma ser ainda mais forte ofensivamente para a Battle Frontier, mas ambos rendem a conquista.',
        priority: 'lendario',
      },
      {
        pokemonId: 383,
        name: 'Groudon',
        types: ['Ground'],
        location: 'Terra Cave (Weather Institute indica)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: 'Único',
        beginnerTip: 'Drought ativa sol forte o tempo todo; cuidado com Fire Blast e Rest.',
        priority: 'lendario',
      },
      {
        pokemonId: 382,
        name: 'Kyogre',
        types: ['Water'],
        location: 'Marine Cave (Dive onde o Weather Institute indicar)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: 'Único',
        beginnerTip: 'Cuidado com Sheer Cold (OHKO em Pokémon de nível menor)! Use Pokémon Nv. 70+ ou Shedinja.',
        priority: 'lendario',
      },
      {
        pokemonId: 377,
        name: 'Regirock',
        types: ['Rock'],
        location: 'Desert Ruins (Sul do Deserto — Rota 111)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Único',
        beginnerTip: 'Puzzle Emerald: na parede do fundo dê 2 passos à esquerda, 2 para baixo e use Rock Smash.',
        priority: 'lendario',
      },
      {
        pokemonId: 378,
        name: 'Regice',
        types: ['Ice'],
        location: 'Island Cave (Rota 105)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Único',
        beginnerTip: 'Puzzle Emerald: dê 1 volta completa colado às paredes da sala sem parar de correr.',
        priority: 'lendario',
      },
      {
        pokemonId: 379,
        name: 'Registeel',
        types: ['Steel'],
        location: 'Ancient Tomb (Rota 120)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Único',
        beginnerTip: 'Puzzle Emerald: posicione-se no centro exato da sala e use HM05 Flash.',
        priority: 'lendario',
      },
      {
        pokemonId: 228,
        name: 'Houndour',
        types: ['Dark', 'Fire'],
        location: 'Safari Zone — Área 5 & 6 (Expansão Johto)',
        method: 'Safari Zone',
        levelRange: 'Nv. 33–36',
        rate: '15%',
        beginnerTip: 'Junto de Mareep, Teddiursa, Gligar, Pineco, Shuckle, Miltank e Ledyba/Spinarak, aparece somente após vencer a Liga!',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: [
      'em-ach-eon',
      'em-ach-beldum',
      'em-ach-fossil-2',
      'em-ach-groudon',
      'em-ach-kyogre',
      'em-ach-sealed-chamber',
      'em-ach-regirock',
      'em-ach-regice',
      'em-ach-registeel',
      'em-ach-steven-stone',
    ],
  },
  {
    id: 'em-cap-13',
    number: '13',
    title: 'Battle Frontier, Trick House, Contests & 100%',
    regionArea: 'S.S. Tidal → Battle Frontier → Trick House → Hoenn 100%',
    recommendedLevelRange: 'Nv. 50 / Open Level',
    summary:
      'Embarque no S.S. Tidal para pegar os Leftovers e desembarcar na Battle Frontier, capture o Sudowoodo escondido com o Wailmer Pail, faça a troca Skitty → Meowth, conquiste os 14 Símbolos (Prata e Ouro) das 7 arenas dos Frontier Brains, feche todos os 8 enigmas da Trick House, vença os Contests Master Rank e conclua a Pokédex de 212 Pokémon.',
    beginnerNote:
      'Para dominar os Símbolos de Ouro da Battle Frontier com tranquilidade, o trio clássico imbatível de Emerald é: Latios (Modest/Timid — Psychic, Thunderbolt, Ice Beam, Calm Mind/Dragon Claw), Metagross (Adamant — Meteor Mash, Earthquake, Shadow Ball/Rock Slide, Explosion) e Swampert ou Milotic.',
    missableAlerts: [
      'PERDÍVEL CRÍTICO: Salve ANTES de usar o Wailmer Pail na árvore estranha a leste da Battle Palace — se derrotar Sudowoodo Nv. 40 ou fugir, ele não volta ("It Moved!")!',
      'PERDÍVEL (Trick House): Nos desafios 1, 2, 3, 4, 6, 7 e 8, derrote TODOS os treinadores e pegue TODOS os itens antes de concluir a sala, e pegue o Nugget escondido atrás do Trick Master ao fim do 8º desafio ("Nugget of Wisdom")!',
    ],
    steps: [
      {
        id: 'em-c13-s1',
        title: 'Pegue os Leftovers no porão do S.S. Tidal',
        description:
          'Examine a lixeira no porão do navio durante a viagem entre Slateport/Lilycove e a Frontier.',
      },
      {
        id: 'em-c13-s1b',
        title: 'Faça a troca Skitty → Meowth na Battle Frontier',
        description:
          'Única forma de registrar Meowth e Persian sem trocar com FireRed/LeafGreen.', achievementIds: ['em-ach-trade-meowth'],
      },
      {
        id: 'em-c13-s2',
        title: 'Salve e capture Sudowoodo usando o Wailmer Pail',
        description:
          'Regue a árvore estranha a leste da Battle Palace para enfrentar Sudowoodo Nv. 40.',
        isMissable: true,
        missableNote: 'Só há 1 Sudowoodo no jogo inteiro; salve antes de regá-lo!', achievementIds: ['em-ach-sudowoodo'],
      },
      {
        id: 'em-c13-s2b',
        title: 'Capture Smeargle na Artisan Cave',
        description:
          'Desça pela cachoeira revelada após capturar Sudowoodo para encontrar a caverna exclusiva de Smeargle.',
      },
      {
        id: 'em-c13-s3',
        title: 'Conclua os 8 puzzles da Trick House (+ Nugget escondido)',
        description:
          'Limpe todos os treinadores e itens das salas 1–4 e 6–8, receba a Tent e inspecione atrás do Trick Master na sala 8.',
        isMissable: true,
        missableNote: 'Limpe cada sala antes de falar com o Trick Master e pegue o Nugget oculto na sala 8.', achievementIds: ['em-ach-trick-master-clear'],
      },
      {
        id: 'em-c13-s4',
        title: 'Símbolo Prata — Battle Tower (Anabel)',
        description:
          'Vença 35 lutas seguidas na Battle Tower e derrote Anabel pelo Silver Ability Symbol.', achievementIds: ['em-ach-silver-tower'],
      },
      {
        id: 'em-c13-s4-sdome',
        title: 'Símbolo Prata — Battle Dome (Tucker)',
        description:
          'Vença 5 torneios do Battle Dome e derrote Tucker pelo Silver Tactics Symbol.', achievementIds: ['em-ach-silver-dome'],
      },
      {
        id: 'em-c13-s4-spalace',
        title: 'Símbolo Prata — Battle Palace (Spenser)',
        description:
          'Vença 21 lutas na Battle Palace e derrote Spenser pelo Silver Spirits Symbol.', achievementIds: ['em-ach-silver-palace'],
      },
      {
        id: 'em-c13-s4-sarena',
        title: 'Símbolo Prata — Battle Arena (Greta)',
        description:
          'Vença 28 lutas na Battle Arena e derrote Greta pelo Silver Guts Symbol.', achievementIds: ['em-ach-silver-arena'],
      },
      {
        id: 'em-c13-s4-sfactory',
        title: 'Símbolo Prata — Battle Factory (Noland)',
        description:
          'Vença 21 lutas na Battle Factory e derrote Noland pelo Silver Knowledge Symbol.', achievementIds: ['em-ach-silver-factory'],
      },
      {
        id: 'em-c13-s4-spike',
        title: 'Símbolo Prata — Battle Pike (Lucy)',
        description:
          'Conclua 2 passagens (28 salas) da Battle Pike e derrote Lucy pelo Silver Luck Symbol.', achievementIds: ['em-ach-silver-pike'],
      },
      {
        id: 'em-c13-s4-spyramid',
        title: 'Símbolo Prata — Battle Pyramid (Brandon)',
        description:
          'Conclua 3 subidas (21 andares) na Battle Pyramid e derrote Brandon pelo Silver Brave Symbol.', achievementIds: ['em-ach-silver-pyramid'],
      },
      {
        id: 'em-c13-s4b',
        title: 'Símbolo Ouro — Battle Tower (Anabel)',
        description:
          'Alcance 70 vitórias seguidas na Battle Tower e derrote Anabel pelo Gold Ability Symbol.', achievementIds: ['em-ach-gold-tower'],
      },
      {
        id: 'em-c13-s4b-gdome',
        title: 'Símbolo Ouro — Battle Dome (Tucker)',
        description:
          'Vença 10 torneios do Battle Dome e derrote Tucker pelo Gold Tactics Symbol.', achievementIds: ['em-ach-gold-dome'],
      },
      {
        id: 'em-c13-s4b-gpalace',
        title: 'Símbolo Ouro — Battle Palace (Spenser)',
        description:
          'Alcance 42 lutas na Battle Palace e derrote Spenser pelo Gold Spirits Symbol.', achievementIds: ['em-ach-gold-palace'],
      },
      {
        id: 'em-c13-s4b-garena',
        title: 'Símbolo Ouro — Battle Arena (Greta)',
        description:
          'Vença 56 lutas na Battle Arena e derrote Greta pelo Gold Guts Symbol.', achievementIds: ['em-ach-gold-arena'],
      },
      {
        id: 'em-c13-s4b-gfactory',
        title: 'Símbolo Ouro — Battle Factory (Noland)',
        description:
          'Vença 42 lutas seguidas na Battle Factory e derrote Noland pelo Gold Knowledge Symbol.', achievementIds: ['em-ach-gold-factory'],
      },
      {
        id: 'em-c13-s4b-gpike',
        title: 'Símbolo Ouro — Battle Pike (Lucy)',
        description:
          'Conclua 10 passagens (140 salas) da Battle Pike e derrote Lucy pelo Gold Luck Symbol.', achievementIds: ['em-ach-gold-pike'],
      },
      {
        id: 'em-c13-s4b-gpyramid',
        title: 'Símbolo Ouro — Battle Pyramid (Brandon)',
        description:
          'Conclua 10 subidas (70 andares) na Battle Pyramid e derrote Brandon pelo Gold Brave Symbol.', achievementIds: ['em-ach-gold-pyramid'],
      },
      {
        id: 'em-c13-s4b-scott',
        title: 'Retire os prêmios do Scott (BP, Lansat e Starf Berries)',
        description:
          'Fale com Scott na Battle Frontier após os Símbolos de Prata e de Ouro para coletar as recompensas raras.', achievementIds: ['em-ach-scott-all'],
      },
      {
        id: 'em-c13-s5',
        title: 'Vença o Master Rank Cool Contest em Lilycove',
        description:
          'Conquiste o retrato de Cool no Museu de Lilycove.',
      },
      {
        id: 'em-c13-s5-cute',
        title: 'Vença o Master Rank Cute Contest em Lilycove',
        description:
          'Conquiste o retrato de Cute no Museu de Lilycove.',
      },
      {
        id: 'em-c13-s5-beauty',
        title: 'Vença o Master Rank Beauty Contest em Lilycove',
        description:
          'Conquiste o retrato de Beauty no Museu de Lilycove.',
      },
      {
        id: 'em-c13-s5-smart',
        title: 'Vença o Master Rank Smart Contest em Lilycove',
        description:
          'Conquiste o retrato de Smart no Museu de Lilycove.',
      },
      {
        id: 'em-c13-s5-tough',
        title: 'Vença o Master Rank Tough Contest em Lilycove',
        description:
          'Conquiste o retrato de Tough no Museu de Lilycove.',
      },
      {
        id: 'em-c13-s5b',
        title: 'Vença os 4 modos da Trainer Hill',
        description:
          'Complete os desafios cronometrados ao norte de Mauville City.',
      },
      {
        id: 'em-c13-s5c',
        title: 'Gere um Pichu com Volt Tackle (Light Ball)',
        description:
          'Cruze um Pikachu/Raichu segurando Light Ball no Day Care da Rota 117.',
      },
      {
        id: 'em-c13-s5d',
        title: 'Complete os 212 Pokémon capturáveis de Emerald',
        description:
          'Revise evoluções e Move Tutors para fechar todos os Pokémon obteníveis em Emerald.', achievementIds: ['em-ach-gotta-catch-em-all'],
      },
      {
        id: 'em-c13-s5d-johto',
        title: 'Escolha seu inicial de Johto com o Prof. Birch',
        description:
          'Após fechar os 200 Pokémon nativos da Hoenn Dex, visite o laboratório em Littleroot para escolher Chikorita, Cyndaquil ou Totodile.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 185,
        name: 'Sudowoodo',
        types: ['Rock'],
        location: 'Battle Frontier (Leste da Battle Palace)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 40',
        rate: 'Único',
        beginnerTip: 'Regue com o Wailmer Pail (pego no Cap. 01). Desbloqueia o acesso para a Artisan Cave!',
        priority: 'lendario',
      },
      {
        pokemonId: 235,
        name: 'Smeargle',
        types: ['Normal'],
        location: 'Artisan Cave (Battle Frontier)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 40–50',
        rate: '100%',
        beginnerTip: 'Único habitante da Artisan Cave; ótimo para passar golpes de cruzamento (Egg Moves) com Sketch.',
        priority: 'essencial',
      },
      {
        pokemonId: 52,
        name: 'Meowth',
        types: ['Normal'],
        location: 'Battle Frontier (Troca por Skitty)',
        method: 'Troca no Jogo',
        levelRange: 'Igual ao Skitty',
        rate: 'Troca',
        beginnerTip: 'Única maneira de obter Meowth e Persian sem trocar com FireRed/LeafGreen.',
        priority: 'essencial',
      },
      {
        pokemonId: 152,
        name: 'Chikorita',
        types: ['Grass'],
        location: 'Laboratório do Prof. Birch (Hoenn Dex Completa)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: 'Escolha',
        beginnerTip: 'Ao capturar os 200 Pokémon nativos da Hoenn Dex (não precisa de Jirachi/Deoxys), Prof. Birch oferece Chikorita, Cyndaquil ou Totodile!',
        priority: 'essencial',
      },
      {
        pokemonId: 155,
        name: 'Cyndaquil',
        types: ['Fire'],
        location: 'Laboratório do Prof. Birch (Hoenn Dex Completa)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: 'Escolha',
        beginnerTip: 'Escolha um dos 3 iniciais de Johto após completar os 200 Pokémon capturáveis da Hoenn Dex.',
        priority: 'essencial',
      },
      {
        pokemonId: 158,
        name: 'Totodile',
        types: ['Water'],
        location: 'Laboratório do Prof. Birch (Hoenn Dex Completa)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: 'Escolha',
        beginnerTip: 'Se quiser os outros dois sem troca, será necessário apenas para trocas externas — o set RA exige apenas o que é obtível no próprio jogo!',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: [
      'em-ach-sudowoodo',
      'em-ach-trade-meowth',
      'em-ach-silver-tower',
      'em-ach-gold-tower',
      'em-ach-silver-dome',
      'em-ach-gold-dome',
      'em-ach-silver-palace',
      'em-ach-gold-palace',
      'em-ach-silver-arena',
      'em-ach-gold-arena',
      'em-ach-silver-factory',
      'em-ach-gold-factory',
      'em-ach-silver-pike',
      'em-ach-gold-pike',
      'em-ach-silver-pyramid',
      'em-ach-gold-pyramid',
      'em-ach-scott-all',
      'em-ach-trick-master-clear',
      'em-ach-gotta-catch-em-all',
    ],
  },
];
