import { WalkthroughChapter } from '@/lib/types';

export const RB_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'rb-cap-01',
    number: '01',
    title: 'Escolha do Inicial & Oak’s Parcel',
    regionArea: 'Pallet Town → Viridian City',
    recommendedLevelRange: 'Nv. 5 – 8',
    summary:
      'Saque a Potion gratuita no PC do quarto, escolha seu inicial no laboratório do Prof. Oak, vença a primeira luta contra o Rival, pegue a amostra grátis na Rota 1, entregue o Oak’s Parcel em Pallet Town e fale com o Prof. Oak de novo para receber 5 Poké Balls grátis antes de comprar qualquer uma!',
    beginnerNote:
      'Bulbasaur domina Brock e Misty sem sufoco; Squirtle é sólido e vence Brock com Bubble; se escolher Charmander, suba até Nv. 13+ ou use Butterfree (Confusion Nv. 12) na Viridian Forest contra Brock — lembre-se que em Red/Blue NÃO há Mankey na Rota 22!',
    missableAlerts: [
      'PERDÍVEL ("Parting Gift" / "Free Ballin\'"): Logo após entregar o Oak’s Parcel e receber a Pokédex, converse novamente com o Prof. Oak (ou fale com ele antes de comprar Poké Balls no Mart) para ganhar 5 Poké Balls grátis!',
      'Passe pela casa do Rival em Pallet Town (fale com Daisy) para pegar o Town Map.',
    ],
    steps: [
      {
        id: 'rb1-s1',
        title: 'Saque a Potion gratuita no PC do seu quarto',
        description:
          'Antes de descer as escadas em Pallet Town, interaja com o computador para retirar 1 Potion grátis.',
      },
      {
        id: 'rb1-s1b',
        title: 'Escolha seu Pokémon inicial no laboratório do Prof. Oak',
        description:
          'Ao tentar sair para o norte de Pallet Town, o Prof. Oak leva você ao laboratório para escolher Bulbasaur, Charmander ou Squirtle.',
      },
      {
        id: 'rb1-s2',
        title: 'Enfrente o Rival no Laboratório',
        description:
          'Diferente de FireRed/LeafGreen, perder essa batalha em Red/Blue não trava conquista perdível, mas vencer já garante XP para Nv. 6.',
      },
      {
        id: 'rb1-s3',
        title: 'Converse com o atendente na Rota 1 (Potion grátis)',
        description:
          'Fale com o funcionário do Poké Mart parado na Rota 1 para ganhar 1 Potion gratuita (libera "Free Points" / "100% Discount").',
        achievementIds: ['red-ach-viridian-sample', 'blue-ach-viridian-sample'],
      },
      {
        id: 'rb1-s4',
        title: 'Pegue o Oak’s Parcel no Poké Mart de Viridian City',
        description:
          'Entre na loja de Viridian para receber a encomenda destinada ao Prof. Oak.',
      },
      {
        id: 'rb1-s5',
        title: 'Entregue o Oak’s Parcel ao Prof. Oak e receba a Pokédex',
        description:
          'Retorne ao laboratório em Pallet Town para entregar a encomenda e desbloquear a Pokédex.',
        achievementIds: ['red-ach-pokedex', 'blue-ach-pokedex'],
      },
      {
        id: 'rb1-s5b',
        title: 'Receba as 5 Poké Balls grátis do Prof. Oak',
        description:
          'Fale novamente com o Prof. Oak (ou no laboratório) antes de comprar qualquer Poké Ball no Mart para liberar "Parting Gift" / "Free Ballin\'".',
        isMissable: true,
        missableNote: 'Comprar Poké Balls antes de receber as 5 gratuitas faz a conquista sumir!',
        achievementIds: ['red-ach-parting-gift', 'blue-ach-free-balls'],
      },
      {
        id: 'rb1-s5c',
        title: 'Pegue o Town Map com Daisy em Pallet Town',
        description:
          'Entre na casa do Rival (ao lado da sua) e converse com a irmã dele, Daisy, para ganhar o Town Map.',
        achievementIds: ['red-ach-town-map', 'blue-ach-town-map'],
      },
      {
        id: 'rb1-s6',
        title: 'Capture Pidgey na Rota 1',
        description:
          'Com as Poké Balls em mãos, garanta Pidgey na grama alta da Rota 1 para iniciar sua Pokédex.',
      },
      {
        id: 'rb1-s6-b',
        title: 'Capture Rattata na Rota 1',
        description:
          'Aproveite a grama alta da Rota 1 para registrar Rattata na Pokédex.',
      },
      {
        id: 'rb1-s6b',
        title: 'Capture Nidoran♂ na Rota 22',
        description:
          'Na Gen 1 original, Nidoran♂ fica na Rota 22 (oeste de Viridian) e não na Rota 3.',
      },
      {
        id: 'rb1-s6b-b',
        title: 'Capture Nidoran♀ na Rota 22',
        description:
          'Aproveite a grama alta da Rota 22 (oeste de Viridian) para capturar Nidoran♀.',
      },
      {
        id: 'rb1-s6c',
        title: 'Capture 2 Spearow na Rota 22',
        description:
          'Guarde um dos Spearow para trocar posteriormente por Farfetch’d em Vermilion City.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 16,
        name: 'Pidgey',
        types: ['Normal', 'Flying'],
        location: 'Rota 1 & Rota 2',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–5',
        rate: '45%',
        beginnerTip: 'Bom voador inicial para aprender Fly mais tarde.',
        priority: 'recomendado',
      },
      {
        pokemonId: 19,
        name: 'Rattata',
        types: ['Normal'],
        location: 'Rota 1 & Rota 22',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '55%',
        beginnerTip: 'Garante entrada rápida na Pokédex.',
        priority: 'essencial',
      },
      {
        pokemonId: 32,
        name: 'Nidoran♂',
        types: ['Poison'],
        location: 'Rota 22 (Oeste de Viridian)',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '40% Red / 5% Blue',
        beginnerTip: 'Comum em Red; na Gen 1 aprende Horn Attack cedo e vira Nidoking com a Moon Stone do Mt. Moon!',
        priority: 'essencial',
      },
      {
        pokemonId: 21,
        name: 'Spearow',
        types: ['Normal', 'Flying'],
        location: 'Rota 22',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–5',
        rate: '10%',
        beginnerTip: 'Guarde um Spearow para a troca interna de Farfetch’d em Vermilion.',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: [
      'red-ach-viridian-sample',
      'red-ach-town-map',
      'red-ach-pokedex',
      'red-ach-parting-gift',
      'blue-ach-pokedex',
      'blue-ach-town-map',
      'blue-ach-free-balls',
      'blue-ach-viridian-sample',
    ],
  },
  {
    id: 'rb-cap-02',
    number: '02',
    title: 'Viridian Forest & 1º Ginásio: Pewter (Brock)',
    regionArea: 'Rota 2 → Viridian Forest → Pewter City',
    recommendedLevelRange: 'Nv. 9 – 14',
    summary:
      'Atravesse a Viridian Forest capturando Caterpie, Weedle e Pikachu, confira os desafios de floresta (atravessar sem encontros em Red ou evoluir Butterfree/Beedrill sem sair em Blue) e conquiste a Boulder Badge contra Brock.',
    beginnerNote:
      'Dica para o desafio de Brock: em Red você precisa vencer no modo SET, sem itens em batalha e com todos no Nv. ≤14; em Blue precisa usar APENAS Pokémon do tipo Normal (Pidgey/Rattata/Spearow com Sand Attack + Quick Attack/Hyper Fang) e vencer o treinador do ginásio na mesma entrada!',
    missableAlerts: [
      'PERDÍVEL (Red — "Rock Smash"): Mude Battle Style para SET em Options, não use itens em batalha e mantenha o time no Nv. ≤14 ao iniciar contra Brock.',
      'PERDÍVEL (Blue — "I\'ve Trained For This" / "Just Normal Enough"): Enfrente o treinador do ginásio sem sair e use apenas tipo Normal contra Brock!',
    ],
    steps: [
      {
        id: 'rb2-s1',
        title: '(Red) Atravesse a Viridian Forest sem encontros selvagens',
        description:
          'Na primeira passagem em Red, tente chegar ao outro lado sem usar Repel e sem entrar em batalhas selvagens ("Anybody Home?").',
        achievementIds: ['red-ach-viridian-forest-pacifist'],
      },
      {
        id: 'rb2-s1b',
        title: 'Capture Caterpie na Viridian Forest',
        description:
          'Caterpie evolui para Butterfree (Nv. 10) e aprende Confusion (Nv. 12), ótimo contra Brock.',
      },
      {
        id: 'rb2-s1b-b',
        title: 'Capture Weedle na Viridian Forest',
        description:
          'Garanta Weedle na floresta (mais comum em Red; em Blue rende conquista ao evoluir lá dentro).',
      },
      {
        id: 'rb2-s1b-c',
        title: 'Capture Pikachu na Viridian Forest',
        description:
          'Pikachu aparece com 5% de chance e ajuda muito contra Misty logo adiante.',
      },
      {
        id: 'rb2-s1c',
        title: '(Red) Colete todos os itens e vença todos os treinadores da Viridian Forest',
        description:
          'Em Red, volte na floresta após a travessia pacífica para pegar todos os itens e derrotar todos os treinadores ("Setting the Forest Ablaze").',
        achievementIds: ['red-ach-viridian-forest-all'],
      },
      {
        id: 'rb2-s1c-b',
        title: '(Blue) Evolua Caterpie e Weedle até Butterfree/Beedrill na floresta',
        description:
          'Em Blue, evolua Caterpie/Weedle até Butterfree/Beedrill sem sair da Viridian Forest ("Professor Oak Challenge; Junior Edition").',
        achievementIds: ['blue-ach-oak-junior'],
      },
      {
        id: 'rb2-s2',
        title: 'Monte uma equipe completa de 6 Pokémon',
        description:
          'Ter 6 Pokémon na party já libera a conquista inicial de equipe completa em Red e Blue.',
        achievementIds: ['red-ach-full-team', 'blue-ach-team-full'],
      },
      {
        id: 'rb2-s3',
        title: '(Blue) Vença o treinador interno do Ginásio de Pewter sem sair',
        description:
          'Em Blue, enfrente o treinador do ginásio na mesma entrada da luta contra Brock ("I\'ve Trained For This").',
        achievementIds: ['blue-ach-brock-sweep'],
      },
      {
        id: 'rb2-s3b',
        title: 'Derrote Brock para conquistar a Boulder Badge',
        description:
          'Em Red/Blue, Geodude (Nv. 12) e Onix (Nv. 14) não têm golpes de Pedra (só Tackle/Defense Curl/Bind/Bide)! Atenção ao Bide do Onix: use golpes especiais ou debuffs enquanto ele armazena energia.',
        achievementIds: ['red-ach-brock', 'blue-ach-brock'],
      },
      {
        id: 'rb2-s3b-challenge',
        title: 'Desafio de Brock (Red: SET ≤14 · Blue: Mono-Normal)',
        description:
          'Em Red, mude Battle Style para SET, não use itens em batalha e mantenha o time no Nv. ≤14. Em Blue, vença Brock usando APENAS Pokémon do tipo Normal (Pidgey/Rattata/Spearow).',
        isMissable: true,
        missableNote: 'Desafios do Ginásio de Pewter (SET ≤14 em Red ou Mono-Normal em Blue) são perdíveis!',
        achievementIds: ['red-ach-brock-challenge', 'blue-ach-brock-mono'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 10,
        name: 'Caterpie',
        types: ['Bug'],
        location: 'Viridian Forest',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–5',
        rate: '40% Blue / 10% Red',
        beginnerTip: 'Evolui para Butterfree (Nv. 10) e aprende Confusion (Nv. 12) — salva quem começou com Charmander.',
        priority: 'essencial',
      },
      {
        pokemonId: 13,
        name: 'Weedle',
        types: ['Bug', 'Poison'],
        location: 'Viridian Forest',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–5',
        rate: '40% Red / 10% Blue',
        beginnerTip: 'Beedrill Nv. 10; em Blue rende conquista ao evoluir dentro da floresta.',
        priority: 'recomendado',
      },
      {
        pokemonId: 25,
        name: 'Pikachu',
        types: ['Electric'],
        location: 'Viridian Forest',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–5',
        rate: '5%',
        beginnerTip: 'Muito útil contra Misty logo em seguida.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Brock',
      city: 'Pewter City',
      badgeName: 'Boulder Badge',
      specialty: 'Pedra (Rock)',
      recommendedLevel: 13,
      acePokemon: 'Onix (Nv. 14)',
      teamPokemon: [
        {
          pokemonId: 74,
          name: 'Geodude',
          level: 12,
          types: ['Rock', 'Ground'],
          moves: 'Tackle · Defense Curl',
          tip: 'Baixíssima Special! Qualquer Vine Whip, Bubble ou Confusion derruba rápido.',
        },
        {
          pokemonId: 95,
          name: 'Onix',
          level: 14,
          types: ['Rock', 'Ground'],
          moves: 'Tackle · Screech · Bind · Bide',
          tip: 'Não tem golpe de Pedra! Quando usar Bide, aproveite para usar Tail Whip/Growl/Sand Attack ou finalize antes do 2º turno.',
        },
      ],
      beginnerCounters: ['Bulbasaur (Vine Whip)', 'Squirtle (Bubble)', 'Butterfree (Confusion Nv. 12)', 'Rattata/Pidgey (apenas desafio Normal em Blue)'],
      tactic:
        'Em Red faça SET + zero itens + Nv. ≤14; em Blue enfrente o treinador interno sem sair do ginásio e use apenas Pokémon Normais caso queira o desafio mono-tipo.',
    },
    relatedAchievementIds: [
      'red-ach-viridian-forest-all',
      'red-ach-viridian-forest-pacifist',
      'red-ach-brock',
      'red-ach-brock-challenge',
      'red-ach-full-team',
      'red-ach-anti-darwinism',
      'blue-ach-oak-junior',
      'blue-ach-brock',
      'blue-ach-brock-sweep',
      'blue-ach-brock-mono',
      'blue-ach-team-full',
    ],
  },
  {
    id: 'rb-cap-03',
    number: '03',
    title: 'Mt. Moon, Cerulean & 2º Ginásio (Misty)',
    regionArea: 'Rotas 3–4 → Mt. Moon → Cerulean → Rotas 24–25',
    recommendedLevelRange: 'Nv. 14 – 21',
    summary:
      'Capture Jigglypuff na Rota 3 e Ekans/Sandshrew na Rota 4, compre o Magikarp ($500), limpe todo o Mt. Moon escolhendo 1 Fóssil, ajude Bill nas Rotas 24–25 e derrote Misty para a Cascade Badge.',
    beginnerNote:
      'Capture Oddish (Red) ou Bellsprout (Blue) nas Rotas 24–25 ao norte de Cerulean antes de encarar Misty! E capture Abra (15% nas Rotas 24–25) jogando Poké Ball no Turno 1.',
    missableAlerts: [
      'PERDÍVEL (Red — "Pool\'s Closed"): Vença Misty em SET Mode, sem itens em batalha e no Nv. ≤21.',
      'PERDÍVEL (Blue — "Clearing the Waters" / "Bugged Out"): Derrote os 2 treinadores do ginásio na mesma entrada e vença Misty usando só tipo Inseto (Butterfree/Beedrill/Paras)!',
      'PERDÍVEL (Red — "Sleeping Giant"): Converse com o NPC que menciona um Pokémon gigante dormindo antes de resolver Snorlax.',
    ],
    steps: [
      {
        id: 'rb3-s1',
        title: 'Capture Jigglypuff na Rota 3',
        description:
          'Procure na grama alta antes da entrada do Centro Pokémon do Mt. Moon.',
      },
      {
        id: 'rb3-s1b',
        title: 'Compre o Magikarp ($500) no Centro Pokémon da Rota 4',
        description:
          'Fale com o vendedor dentro do Centro Pokémon antes de entrar no Mt. Moon.',
      },
      {
        id: 'rb3-s1c',
        title: 'Capture Ekans (Red) ou Sandshrew (Blue) na Rota 4',
        description:
          'Espécie exclusiva de cada versão encontrada na grama alta ao redor do Centro Pokémon.',
      },
      {
        id: 'rb3-s2',
        title: 'Colete todos os itens e derrote treinadores do Mt. Moon',
        description:
          'Explore os andares da caverna enfrentando todos os treinadores e pegando os itens do chão.',
        achievementIds: ['red-ach-mtmoon-all'],
      },
      {
        id: 'rb3-s2-m1',
        title: 'Pegue a 1ª Moon Stone do Mt. Moon',
        description:
          'Encontrada visível em uma sala superior do Mt. Moon antes de descer para o subsolo.',
      },
      {
        id: 'rb3-s2-m2',
        title: 'Pegue a 2ª Moon Stone (oculta) no Mt. Moon',
        description:
          'No subsolo B2F, examine o pilar de pedra ao norte do caminho do fóssil para achar a segunda Moon Stone.',
      },
      {
        id: 'rb3-s2b',
        title: 'Capture Paras no Mt. Moon',
        description:
          'Paras ajuda bastante no desafio Mono-Bug contra Misty em Blue.',
      },
      {
        id: 'rb3-s2b-b',
        title: 'Capture Clefairy no Mt. Moon',
        description:
          'Encontro mais raro (1–6%) dentro do Mt. Moon; com Moon Stone vira Clefable.',
      },
      {
        id: 'rb3-s2b-c',
        title: 'Capture Geodude no Mt. Moon',
        description:
          'Ótima opção Pedra/Terra nos andares da caverna para a Pokédex.',
      },
      {
        id: 'rb3-s2b-d',
        title: 'Capture Zubat no Mt. Moon',
        description:
          'Encontro comum no Mt. Moon para já registrar na Pokédex.',
      },
      {
        id: 'rb3-s2c',
        title: 'Derrote o Super Nerd e escolha Helix ou Dome Fossil',
        description:
          'Ao final do Mt. Moon, vença a batalha pelo direito de levar um dos dois fósseis.',
        achievementIds: ['red-ach-mtmoon-fossil', 'blue-ach-fossil'],
      },
      {
        id: 'rb3-s3',
        title: 'Vença o Rival na entrada da Nugget Bridge',
        description:
          'Cure seu time em Cerulean City antes de seguir ao norte pela ponte.',
      },
      {
        id: 'rb3-s3b',
        title: 'Capture Oddish (Red) ou Bellsprout (Blue) nas Rotas 24–25',
        description:
          'Excelente reforço de Planta para facilitar a batalha contra Misty.',
      },
      {
        id: 'rb3-s3c',
        title: 'Capture 2 Abra nas Rotas 24–25',
        description:
          'Arremesse Poké Ball no Turno 1 antes que use Teleport — guarde um Abra extra para trocar por Mr. Mime.',
      },
      {
        id: 'rb3-s3d',
        title: 'Ajude Bill no Sea Cottage para ganhar o S.S. Ticket',
        description:
          'Use o computador da casa ao final da Rota 25 para restaurar Bill e receber a passagem do navio.',
      },
      {
        id: 'rb3-s4',
        title: '(Blue) Derrote os 2 treinadores do Ginásio de Cerulean sem sair',
        description:
          'Em Blue, vença ambos os treinadores internos na mesma visita ("Clearing the Waters").',
        achievementIds: ['blue-ach-misty-sweep'],
      },
      {
        id: 'rb3-s4b',
        title: 'Derrote Misty para conquistar a Cascade Badge',
        description:
          'Misty tem Staryu (Nv. 18) e Starmie (Nv. 21). Atenção à velocidade alta e BubbleBeam de Starmie!',
        achievementIds: ['red-ach-misty', 'blue-ach-misty'],
      },
      {
        id: 'rb3-s4b-challenge',
        title: 'Desafio de Misty (Red: SET ≤21 · Blue: Mono-Inseto)',
        description:
          'Em Red, vença Misty em SET Mode, sem itens em batalha e no Nv. ≤21. Em Blue, use APENAS Pokémon do tipo Inseto (Butterfree/Beedrill/Paras).',
        isMissable: true,
        missableNote: 'Respeite os requisitos de desafio da sua versão (Red SET ≤21 ou Blue Mono-Bug)!',
        achievementIds: ['red-ach-misty-challenge', 'blue-ach-misty-mono'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 35,
        name: 'Clefairy',
        types: ['Normal'],
        location: 'Mt. Moon',
        method: 'Grama Alta',
        levelRange: 'Nv. 8–12',
        rate: '1–6%',
        beginnerTip: 'Com Moon Stone vira Clefable; ótima em desafios de Blue.',
        priority: 'essencial',
      },
      {
        pokemonId: 46,
        name: 'Paras',
        types: ['Bug', 'Grass'],
        location: 'Mt. Moon',
        method: 'Grama Alta',
        levelRange: 'Nv. 8–12',
        rate: '5–15%',
        beginnerTip: 'Em Blue ajuda muito contra Misty no desafio Mono-Bug (resiste a Água!).',
        priority: 'essencial',
      },
      {
        pokemonId: 63,
        name: 'Abra',
        types: ['Psychic'],
        location: 'Rotas 24 & 25',
        method: 'Grama Alta',
        levelRange: 'Nv. 8–12',
        rate: '15%',
        beginnerTip: 'Capture 2: um para Alakazam/Kadabra e outro para trocar por Mr. Mime!',
        priority: 'essencial',
      },
      {
        pokemonId: 43,
        name: 'Oddish',
        types: ['Grass', 'Poison'],
        location: 'Rotas 24 & 25 (Exclusivo Red)',
        method: 'Grama Alta',
        levelRange: 'Nv. 12–14',
        rate: '25%',
        beginnerTip: 'Exclusivo de Red (em Blue vem Bellsprout).',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Misty',
      city: 'Cerulean City',
      badgeName: 'Cascade Badge',
      specialty: 'Água (Water)',
      recommendedLevel: 20,
      acePokemon: 'Starmie (Nv. 21)',
      teamPokemon: [
        {
          pokemonId: 120,
          name: 'Staryu',
          level: 18,
          types: ['Water'],
          moves: 'Tackle · Water Gun',
          tip: 'Use como setup para derrubar facilmente antes do Starmie.',
        },
        {
          pokemonId: 121,
          name: 'Starmie',
          level: 21,
          types: ['Water', 'Psychic'],
          moves: 'Tackle · Water Gun · Harden · BubbleBeam',
          tip: 'Muito rápido! Oddish/Bellsprout, Ivysaur, Pikachu ou Butterfree (Sleep Powder) funcionam muito bem.',
        },
      ],
      beginnerCounters: ['Ivysaur (Vine Whip)', 'Oddish / Bellsprout (Absorb/Vine Whip)', 'Pikachu (ThunderShock/Thunder Wave)', 'Butterfree / Paras (desafio Bug em Blue)'],
      tactic:
        'Em Red: SET Mode, sem itens em batalha e Nv. ≤21. Em Blue: derrote os 2 treinadores internos sem sair e vença Misty com Pokémon exclusivamente Inseto (Butterfree + Paras é a melhor dupla!).',
    },
    relatedAchievementIds: [
      'red-ach-mtmoon-fossil',
      'red-ach-mtmoon-all',
      'red-ach-misty',
      'red-ach-misty-challenge',
      'red-ach-sleeping-giant',
      'blue-ach-fossil',
      'blue-ach-bicycle',
      'blue-ach-misty',
      'blue-ach-misty-sweep',
      'blue-ach-misty-mono',
      'blue-ach-trainers-1',
    ],
  },
  {
    id: 'rb-cap-04',
    number: '04',
    title: 'Vermilion, S.S. Anne & 3º Ginásio (Lt. Surge)',
    regionArea: 'Rotas 5–6 → Vermilion → S.S. Anne → Diglett’s Cave',
    recommendedLevelRange: 'Nv. 21 – 25',
    summary:
      'Faça as primeiras trocas internas (Nidoran♀ na Rota 5, Farfetch’d em Vermilion, Mr. Mime na Rota 2 e Nidorina na Rota 11), limpe 100% do S.S. Anne ANTES de pegar o HM01 Cut, pegue a Old Rod, Bike Voucher, HM05 Flash e Itemfinder, e vença Lt. Surge.',
    beginnerNote:
      'Entre na Diglett’s Cave ao lado leste de Vermilion para capturar Diglett (Nv. 15–22) — ele anula completamente os ataques Elétricos de Lt. Surge! Depois atravesse a caverna até a Rota 2 para pegar HM05 Flash (10 espécies na Dex) e trocar Abra → Mr. Mime.',
    missableAlerts: [
      'PERDÍVEL ("My Heart Will Go On" / "Yeah Buoy"): Vasculhe TODAS as cabines, derrote TODOS os treinadores e cheque as lixeiras da cozinha do S.S. Anne ANTES de pegar HM01 Cut e sair do navio!',
      'PERDÍVEL (Red — "One Man Army"): Derrote Lt. Surge em SET Mode, sem itens e no Nv. ≤24.',
      'PERDÍVEL (Blue — "Brighten Up" / "Electrical Fire"): Derrote os 3 treinadores do ginásio sem sair e vença Lt. Surge usando apenas tipo Fogo (Charmeleon com Dig ou Vulpix da Rota 8 se adiar Surge!).',
    ],
    steps: [
      {
        id: 'rb4-s1',
        title: 'Capture Mankey (Red) ou Meowth (Blue) nas Rotas 5–6',
        description:
          'Aproveite a descida de Cerulean até Vermilion para garantir o exclusivo da rota.',
      },
      {
        id: 'rb4-s1b',
        title: 'Faça a troca Nidoran♂ → Nidoran♀ no túnel da Rota 5',
        description:
          'Converse com o NPC dentro da passagem subterrânea que liga as Rotas 5 e 6.',
        achievementIds: ['blue-ach-trade-nidoranf'],
      },
      {
        id: 'rb4-s1c',
        title: 'Pegue a Old Rod em Vermilion City',
        description:
          'Visite a casa do Fishing Guru ao lado do Centro Pokémon de Vermilion.',
      },
      {
        id: 'rb4-s1d',
        title: 'Pegue o Bike Voucher no Pokémon Fan Club de Vermilion',
        description:
          'Converse com o Presidente do Fan Club e escute a história dele para receber o vale-bicicleta.',
      },
      {
        id: 'rb4-s1e',
        title: 'Faça a troca Spearow → Farfetch’d em Vermilion City',
        description:
          'Na casa ao lado do Poké Mart, troque o Spearow extra por Farfetch’d (excelente usuário de Cut e Fly).',
        achievementIds: ['blue-ach-trade-farfetchd'],
      },
      {
        id: 'rb4-s2',
        title: 'Derrote o Rival no corredor do S.S. Anne',
        description:
          'Suba para o corredor que leva à cabine do Capitão e vença o Rival.',
      },
      {
        id: 'rb4-s2b',
        title: 'Vasculhe todas as cabines, treinadores e lixeiras do S.S. Anne',
        description:
          'Derrote todos os marinheiros/gentlemen e cheque os itens escondidos da cozinha antes de pegar o HM01 Cut.',
        isMissable: true,
        missableNote: 'O navio parte assim que você sai com o HM01 Cut!',
        achievementIds: ['red-ach-ssanne-all', 'blue-ach-ssanne-all'],
      },
      {
        id: 'rb4-s2c',
        title: 'Ajude o Capitão do S.S. Anne para ganhar o HM01 Cut',
        description:
          'Só entre na cabine do Capitão depois de concluir a limpeza completa do navio.',
        isMissable: true,
        missableNote: 'Última ação antes do navio partir definitivamente!',
        achievementIds: ['red-ach-hm01-cut', 'blue-ach-hm01-cut'],
      },
      {
        id: 'rb4-s3',
        title: 'Capture Diglett na Diglett’s Cave',
        description:
          'Diglett aprende Dig cedo e anula os ataques Elétricos de Lt. Surge.',
      },
      {
        id: 'rb4-s3b',
        title: 'Pegue o HM05 Flash na guarita da Rota 2',
        description:
          'Atravesse a Diglett’s Cave até a Rota 2 e fale com o assistente do Prof. Oak (exige 10 Pokémon na Pokédex).',
        achievementIds: ['red-ach-hm05-flash', 'blue-ach-hm05-flash'],
      },
      {
        id: 'rb4-s3c',
        title: 'Faça a troca Abra → Mr. Mime na casinha da Rota 2',
        description:
          'Use o Abra extra capturado nas Rotas 24–25 (use Cut para alcançar a casa se vier pelo norte).',
        achievementIds: ['blue-ach-trade-mrmime'],
      },
      {
        id: 'rb4-s3d',
        title: 'Pegue o Itemfinder na guarita da Rota 11',
        description:
          'Suba ao 2º andar da guarita a leste de Vermilion (exige 30 Pokémon registrados na Pokédex).',
        achievementIds: ['red-ach-itemfinder', 'blue-ach-itemfinder'],
      },
      {
        id: 'rb4-s3e',
        title: 'Faça a troca Nidorino → Nidorina na guarita da Rota 11',
        description:
          'Converse com o NPC no 2º andar da guarita da Rota 11.',
        achievementIds: ['blue-ach-trade-nidorina'],
      },
      {
        id: 'rb4-s4',
        title: 'Resolva o enigma das lixeiras no Ginásio de Vermilion',
        description:
          'A segunda trava fica sempre imediatamente adjacente (cima/baixo/esquerda/direita) à primeira chave encontrada.',
        achievementIds: ['blue-ach-surge-sweep'],
      },
      {
        id: 'rb4-s4b',
        title: 'Derrote Lt. Surge para conquistar a Thunder Badge',
        description:
          'Use Diglett/Dugtrio com Dig para vencer com facilidade (ou siga a estratégia da sua versão).',
        achievementIds: ['red-ach-surge', 'blue-ach-surge'],
      },
      {
        id: 'rb4-s4b-challenge',
        title: 'Desafio de Lt. Surge (Red: SET ≤24 · Blue: Mono-Fogo)',
        description:
          'Em Red, vença Lt. Surge em SET Mode, sem itens e no Nv. ≤24. Em Blue, use APENAS tipo Fogo (Charmeleon com TM28 Dig ou Vulpix da Rota 8).',
        isMissable: true,
        missableNote: 'Fique atento ao desafio SET Mode (Red) ou Mono-Fogo (Blue)!',
        achievementIds: ['red-ach-surge-challenge', 'blue-ach-surge-mono'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 50,
        name: 'Diglett',
        types: ['Ground'],
        location: 'Diglett’s Cave',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–22',
        rate: '95%',
        beginnerTip: 'Aprende Dig no Nv. 19 e derrota Lt. Surge sozinho.',
        priority: 'essencial',
      },
      {
        pokemonId: 83,
        name: 'Farfetch’d',
        types: ['Normal', 'Flying'],
        location: 'Vermilion (Troca: Spearow → Farfetch’d)',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível',
        rate: 'Troca única',
        beginnerTip: 'Melhor escravo de HM (Cut + Fly)!',
        priority: 'essencial',
      },
      {
        pokemonId: 122,
        name: 'Mr. Mime',
        types: ['Psychic'],
        location: 'Rota 2 (Troca: Abra → Mr. Mime)',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível',
        rate: 'Troca única',
        beginnerTip: 'Ganha XP acelerada por ser trocado.',
        priority: 'essencial',
      },
      {
        pokemonId: 96,
        name: 'Drowzee',
        types: ['Psychic'],
        location: 'Rota 11',
        method: 'Grama Alta',
        levelRange: 'Nv. 9–15',
        rate: '25%',
        beginnerTip: 'Hypnosis ajuda muito a capturar Pokémon raros.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Lt. Surge',
      city: 'Vermilion City',
      badgeName: 'Thunder Badge',
      specialty: 'Elétrico (Electric)',
      recommendedLevel: 24,
      acePokemon: 'Raichu (Nv. 24)',
      teamPokemon: [
        {
          pokemonId: 100,
          name: 'Voltorb',
          level: 21,
          types: ['Electric'],
          moves: 'Tackle · Screech · SonicBoom',
          tip: 'Cuidado com SonicBoom (20 de dano fixo).',
        },
        {
          pokemonId: 25,
          name: 'Pikachu',
          level: 18,
          types: ['Electric'],
          moves: 'Growl · Thunder Wave · Quick Attack',
          tip: 'Rápido de derrubar com Dig ou golpes físicos.',
        },
        {
          pokemonId: 26,
          name: 'Raichu',
          level: 24,
          types: ['Electric'],
          moves: 'ThunderShock · Growl · Thunderbolt',
          tip: 'Não tem golpe não-elétrico para acertar Diglett/Dugtrio além de Mega Punch/Quick Attack se tivesse, na Gen 1 ele só ataca com Elétrico — Diglett é imune a tudo!',
        },
      ],
      beginnerCounters: ['Diglett / Dugtrio (Dig / Magnitude não existe, use Dig!)', 'Geodude / Graveler', 'Charmeleon com TM28 Dig (Blue Mono-Fire!)'],
      tactic:
        'Em Red use Diglett/Dugtrio em SET Mode no Nv. ≤24 sem itens. Em Blue (desafio Fogo) ensine TM28 Dig (pega em Cerulean!) para Charmeleon ou adie Lt. Surge até capturar Vulpix na Rota 8!',
    },
    relatedAchievementIds: [
      'red-ach-hm01-cut',
      'red-ach-ssanne-all',
      'red-ach-hm05-flash',
      'red-ach-itemfinder',
      'red-ach-surge',
      'red-ach-surge-challenge',
      'red-ach-bicycle',
      'red-ach-stalemate',
      'red-ach-lawn-mower',
      'blue-ach-hm01-cut',
      'blue-ach-ssanne-all',
      'blue-ach-hm05-flash',
      'blue-ach-itemfinder',
      'blue-ach-surge',
      'blue-ach-surge-sweep',
      'blue-ach-surge-mono',
      'blue-ach-trade-mrmime',
      'blue-ach-trade-nidoranf',
      'blue-ach-trade-nidorina',
      'blue-ach-trade-farfetchd',
      'blue-ach-trainers-2',
    ],
  },
  {
    id: 'rb-cap-05',
    number: '05',
    title: 'Rock Tunnel, Celadon & 4º Ginásio (Erika)',
    regionArea: 'Rotas 9–10 → Rock Tunnel → Lavender → Rota 8 → Celadon',
    recommendedLevelRange: 'Nv. 25 – 30',
    summary:
      'Troque o Bike Voucher em Cerulean, atravesse o Rock Tunnel até Lavender e siga pelo Túnel Subterrâneo Leste-Oeste até Celadon City. Pegue o Eevee gratuito, a Coin Case, a casa do HM02 Fly e vença Erika para a Rainbow Badge.',
    beginnerNote:
      'Na Loja de Departamentos de Celadon compre Fresh Water/Soda Pop/Lemonade no terraço para entregar ao guarda da portaria de Saffron (e liberar a cidade!) além das pedras evolutivas.',
    missableAlerts: [
      'PERDÍVEL (Red — "Kicking Some Grass"): Vença Erika em SET Mode, sem itens e no Nv. ≤29.',
      'PERDÍVEL (Blue — "Lady Killer" / "Power Plant"): Derrote todas as 7 treinadoras sem sair e vença Erika usando apenas tipo Elétrico (Jolteon/Raichu/Zapdos — você pode deixá-la para depois se quiser Zapdos!).',
    ],
    steps: [
      {
        id: 'rb5-s1',
        title: 'Troque o Bike Voucher pela Bicycle em Cerulean City',
        description:
          'Volte rapidamente à loja de bicicletas em Cerulean para acelerar sua travessia.',
        achievementIds: ['red-ach-bicycle', 'blue-ach-bicycle'],
      },
      {
        id: 'rb5-s1b',
        title: 'Capture Voltorb na Rota 10',
        description:
          'Procure na grama alta antes da entrada do Rock Tunnel.',
      },
      {
        id: 'rb5-s1c',
        title: 'Atravesse o Rock Tunnel usando Flash',
        description:
          'Use HM05 Flash para iluminar a caverna e siga até Lavender Town.',
      },
      {
        id: 'rb5-s1c-b',
        title: 'Capture Machop no Rock Tunnel',
        description:
          'Aproveite os corredores do Rock Tunnel para garantir Machop para a Pokédex.',
      },
      {
        id: 'rb5-s1c-c',
        title: 'Capture Onix no Rock Tunnel',
        description:
          'Encontro mais raro dentro do Rock Tunnel para completar o registro da caverna.',
      },
      {
        id: 'rb5-s1d',
        title: 'Siga de Lavender para Celadon pelo túnel subterrâneo da Rota 8',
        description:
          'Atravesse a passagem Leste-Oeste até chegar em Celadon City.',
      },
      {
        id: 'rb5-s2',
        title: 'Pegue o Eevee gratuito (Nv. 25) na Celadon Mansion',
        description:
          'Entre pela porta dos fundos do prédio e suba até a cobertura para coletar a Poké Ball.',
      },
      {
        id: 'rb5-s2b',
        title: 'Pegue a Coin Case no restaurante de Celadon City',
        description:
          'Converse com o homem sentado no canto do restaurante ao sul da cidade.',
      },
      {
        id: 'rb5-s2c',
        title: 'Compre uma bebida no terraço da Loja de Departamentos',
        description:
          'Pegue Fresh Water, Soda Pop ou Lemonade na máquina para liberar as guaritas de Saffron depois.',
      },
      {
        id: 'rb5-s2d',
        title: 'Corte a árvore da Rota 16 e pegue o HM02 Fly',
        description:
          'Entre na casa secreta ao oeste de Celadon após usar Cut no arbusto da Rota 16.',
        achievementIds: ['red-ach-hm02-fly', 'blue-ach-hm02-fly'],
      },
      {
        id: 'rb5-s3',
        title: 'Colete todas as fichas escondidas no chão do Game Corner',
        description:
          'Examine cada quadrinho próximo aos balcões e máquinas do cassino para recolher as moedas ocultas.',
        achievementIds: ['red-ach-free-coins', 'blue-ach-free-coins'],
      },
      {
        id: 'rb5-s3b',
        title: '(Blue) Derrote todas as 7 treinadoras do Ginásio de Celadon sem sair',
        description:
          'Em Blue, enfrente todas as treinadoras na mesma visita ("Lady Killer").',
        achievementIds: ['blue-ach-erika-sweep'],
      },
      {
        id: 'rb5-s3c',
        title: 'Derrote Erika para conquistar a Rainbow Badge',
        description:
          'Use golpes de Fogo, Voador ou Psíquico contra Victreebel, Tangela e Vileplume.',
        achievementIds: ['red-ach-erika', 'blue-ach-erika'],
      },
      {
        id: 'rb5-s3c-challenge',
        title: 'Desafio de Erika (Red: SET ≤29 · Blue: Mono-Elétrico)',
        description:
          'Em Red, vença Erika em SET Mode, sem itens e no Nv. ≤29. Em Blue, use APENAS Pokémon Elétricos (Jolteon/Raichu/Zapdos).',
        isMissable: true,
        missableNote: 'Atenção ao limite Nv. 29 em Red ou desafio Elétrico em Blue!',
        achievementIds: ['red-ach-erika-challenge', 'blue-ach-erika-mono'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 133,
        name: 'Eevee',
        types: ['Normal'],
        location: 'Celadon Mansion (Cobertura)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: '100% (Único)',
        beginnerTip: 'Vaporeon (Water Stone), Jolteon (Thunder Stone) ou Flareon (Fire Stone).',
        priority: 'essencial',
      },
      {
        pokemonId: 58,
        name: 'Growlithe',
        types: ['Fire'],
        location: 'Rotas 7 & 8 (Exclusivo Red)',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–20',
        rate: '15–20%',
        beginnerTip: 'Em Blue vem Vulpix aqui!',
        priority: 'essencial',
      },
      {
        pokemonId: 66,
        name: 'Machop',
        types: ['Fighting'],
        location: 'Rock Tunnel',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–17',
        rate: '15%',
        beginnerTip: 'Capture para evoluir até Machoke.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Erika',
      city: 'Celadon City',
      badgeName: 'Rainbow Badge',
      specialty: 'Planta (Grass)',
      recommendedLevel: 29,
      acePokemon: 'Vileplume (Nv. 29)',
      teamPokemon: [
        {
          pokemonId: 71,
          name: 'Victreebel',
          level: 29,
          types: ['Grass', 'Poison'],
          moves: 'Razor Leaf · Wrap · PoisonPowder · Sleep Powder',
          tip: 'Cuidado com Wrap (impede ação na Gen 1!) e Sleep Powder.',
        },
        {
          pokemonId: 114,
          name: 'Tangela',
          level: 24,
          types: ['Grass'],
          moves: 'Constrict · Bind',
          tip: 'Alvo fácil para aumentar stats ou derrubar rápido.',
        },
        {
          pokemonId: 45,
          name: 'Vileplume',
          level: 29,
          types: ['Grass', 'Poison'],
          moves: 'Petal Dance · PoisonPowder · Mega Drain · Acid',
          tip: 'Fogo, Voador e Psíquico derrubam rápido.',
        },
      ],
      beginnerCounters: ['Charmeleon / Charizard', 'Growlithe / Vulpix / Flareon', 'Fearow / Pidgeotto / Doduo', 'Jolteon/Zapdos (desafio Elétrico de Blue)'],
      tactic:
        'Em Red: SET Mode, sem itens e Nv. ≤29. Em Blue: derrote as 7 treinadoras sem sair; se for fazer o desafio Elétrico, Jolteon (Pin Missile) ou Zapdos (Drill Peck pós-Surf) vencem fácil!',
    },
    relatedAchievementIds: [
      'red-ach-free-coins',
      'red-ach-slot-bar',
      'red-ach-slot-777',
      'red-ach-9999-coins',
      'red-ach-erika',
      'red-ach-erika-challenge',
      'red-ach-hm02-fly',
      'blue-ach-free-coins',
      'blue-ach-erika',
      'blue-ach-erika-sweep',
      'blue-ach-erika-mono',
      'blue-ach-hm02-fly',
      'blue-ach-porygon',
      'blue-ach-trainers-3',
    ],
  },
  {
    id: 'rb-cap-06',
    number: '06',
    title: 'Esconderijo Rocket, Pokémon Tower & Snorlax',
    regionArea: 'Celadon Game Corner → Lavender Tower → Rotas 12 e 16',
    recommendedLevelRange: 'Nv. 28 – 35',
    summary:
      'ATENÇÃO AO ATALHO DA POKÉ DOLL EM RED! Limpe o Esconderijo Rocket em Celadon para conquistar o Silph Scope (ou compre 1 Poké Doll antes para o fantasma da Torre em Red), resgate Mr. Fuji na Pokémon Tower para ganhar a Poké Flute e acorde os dois Snorlax!',
    beginnerNote:
      'Diferente de FRLG, na Gen 1 Gastly/Haunter NÃO possuem Levitate — Dig e Earthquake acertam em cheio! Use a zona de cura branca no 5º andar da Torre se precisar.',
    missableAlerts: [
      'PERDÍVEL (Red — "Dearly Beloved"): Compre uma Poké Doll na Celadon Dept. Store e use-a na batalha contra o fantasma (6º andar da Pokémon Tower) ANTES de derrotar Giovanni no Esconderijo Rocket / ter o Silph Scope!',
      'PERDÍVEL ("The Sleeper Awakens" / "Waking Nightmare"): Só existem 2 Snorlax no jogo (Rota 12 e Rota 16) — salve antes de tocar a Poké Flute para não perder os dois!',
    ],
    steps: [
      {
        id: 'rb6-s1',
        title: '(Red) Use uma Poké Doll no fantasma da Pokémon Tower',
        description:
          'Antes de pegar o Silph Scope, compre uma Poké Doll em Celadon e use-a contra o fantasma de Marowak no 6º andar para liberar "Dearly Beloved" em Red.',
        isMissable: true,
        missableNote: 'Se já tiver o Silph Scope na mochila ou já tiver passado pelo fantasma, essa conquista trava!',
        achievementIds: ['red-ach-pokedoll-ghost'],
      },
      {
        id: 'rb6-s2',
        title: 'Abra o Esconderijo Rocket pelo pôster do Game Corner',
        description:
          'Enfrente o guarda do cassino e acione o botão atrás do pôster para revelar a escada secreta.',
      },
      {
        id: 'rb6-s2-b',
        title: 'Pegue a Lift Key no B4F do Esconderijo Rocket',
        description:
          'Derrote o capanga no subsolo B4F e recolha a chave do elevador derrubada ao lado.',
      },
      {
        id: 'rb6-s2b',
        title: 'Limpe todos os itens e treinadores do Esconderijo Rocket',
        description:
          'Vasculhe todos os andares subterrâneos antes de enfrentar Giovanni.',
        achievementIds: ['red-ach-hideout-all', 'blue-ach-hideout-all'],
      },
      {
        id: 'rb6-s2c',
        title: 'Derrote Giovanni e pegue o Silph Scope',
        description:
          'Time dele: Onix (Nv. 25), Rhyhorn (Nv. 24) e Kangaskhan (Nv. 29).',
        achievementIds: ['red-ach-silph-scope'],
      },
      {
        id: 'rb6-s3',
        title: 'Vença o Rival no 2º andar da Pokémon Tower',
        description:
          'Cure seu time em Lavender Town antes de subir a torre.',
      },
      {
        id: 'rb6-s3b',
        title: 'Capture Gastly na Pokémon Tower',
        description:
          'Use o Silph Scope para revelar e capturar Gastly na torre.',
      },
      {
        id: 'rb6-s3b-b',
        title: 'Capture Cubone na Pokémon Tower',
        description:
          'Garanta Cubone (5–10%) na Pokémon Tower para evoluir em Marowak.',
      },
      {
        id: 'rb6-s3c',
        title: 'Derrote os Rockets no 7º andar e resgate Mr. Fuji',
        description:
          'Após acalmar o fantasma de Marowak, suba até o topo e salve Mr. Fuji.',
        achievementIds: ['red-ach-tower-all'],
      },
      {
        id: 'rb6-s3d',
        title: 'Receba a Poké Flute na casa de Mr. Fuji',
        description:
          'Converse com Mr. Fuji em Lavender Town para ganhar o item que acorda os Snorlax.',
        achievementIds: ['red-ach-pokeflute', 'blue-ach-pokeflute'],
      },
      {
        id: 'rb6-s4',
        title: 'Salve e capture o Snorlax da Rota 12',
        description:
          'Toque a Poké Flute na frente do Snorlax (Nv. 30) ao sul de Lavender. Não deixe desmaiar!',
        isMissable: true,
        missableNote: 'Existem apenas 2 Snorlax no jogo inteiro!',
        achievementIds: ['red-ach-snorlax', 'blue-ach-snorlax'],
      },
      {
        id: 'rb6-s4b',
        title: 'Salve e capture o Snorlax da Rota 16',
        description:
          'Toque a Poké Flute na frente do Snorlax (Nv. 30) a oeste de Celadon. Garanta a captura para os 124 Pokémon!',
        isMissable: true,
        missableNote: 'Existem apenas 2 Snorlax no jogo inteiro!',
        achievementIds: ['red-ach-snorlax', 'blue-ach-snorlax'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 92,
        name: 'Gastly',
        types: ['Ghost', 'Poison'],
        location: 'Pokémon Tower',
        method: 'Grama Alta',
        levelRange: 'Nv. 13–24',
        rate: '85%',
        beginnerTip: 'Imune a Normal/Lutador, mas cuidado com Ground na Gen 1.',
        priority: 'essencial',
      },
      {
        pokemonId: 104,
        name: 'Cubone',
        types: ['Ground'],
        location: 'Pokémon Tower',
        method: 'Grama Alta',
        levelRange: 'Nv. 20–24',
        rate: '5–10%',
        beginnerTip: 'Capture para evoluir em Marowak.',
        priority: 'recomendado',
      },
      {
        pokemonId: 143,
        name: 'Snorlax',
        types: ['Normal'],
        location: 'Rotas 12 & 16',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 30',
        rate: '2 únicos',
        beginnerTip: 'O melhor atacante Normal para a campanha e Sabrina!',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: [
      'red-ach-silph-scope',
      'red-ach-hideout-all',
      'red-ach-pokeflute',
      'red-ach-pokedoll-ghost',
      'red-ach-tower-all',
      'red-ach-snorlax',
      'blue-ach-hideout-all',
      'blue-ach-pokeflute',
      'blue-ach-snorlax',
      'blue-ach-trainers-4',
    ],
  },
  {
    id: 'rb-cap-07',
    number: '07',
    title: 'Safari Zone, Fuchsia & 5º Ginásio (Koga)',
    regionArea: 'Rotas 12–18 → Fuchsia City → Safari Zone',
    recommendedLevelRange: 'Nv. 36 – 43',
    summary:
      'Pegue a Super Rod na Rota 12, desça pelas Rotas 12–15 e Cycling Road até Fuchsia City. Obtenha a Good Rod, Exp. All (50 Pokémon na Dex), os binóculos da guarita da Rota 15, explore a Safari Zone (HM03 Surf e HM04 Strength) e derrote Koga pela Soul Badge.',
    beginnerNote:
      'Na Safari Zone de Red existem conquistas para pegar todos os itens em 1 entrada, capturar 10 Pokémon em 1 entrada e capturar Chansey, Kangaskhan, Tauros e Scyther lá dentro! Faça as trocas de Lickitung (Rota 18) e Jynx (Cerulean) assim que tiver Surf/Good Rod.',
    missableAlerts: [
      'PERDÍVEL (Red — "No Item Left Behind" & "Ninja Gaiden"): Colete todos os itens do Safari em 1 visita e derrote Koga em SET Mode sem itens com Nv. ≤43.',
      'PERDÍVEL (Blue — "Whose Footprints Are These?" & "Natural Antidote"): Vença todos os treinadores do ginásio na mesma entrada e vença Koga usando só tipo Planta (Exeggutor / Venusaur)!',
    ],
    steps: [
      {
        id: 'rb7-s1',
        title: 'Pegue a Super Rod na casinha da Rota 12',
        description:
          'Desça pela ponte da Rota 12 e fale com o Fishing Guru.',
        achievementIds: ['red-ach-rods', 'blue-ach-rods'],
      },
      {
        id: 'rb7-s1b',
        title: 'Olhe nos binóculos do 2º andar da guarita da Rota 15',
        description:
          'Examine o binóculo para registrar a conquista de observação.',
        achievementIds: ['red-ach-binoculars', 'blue-ach-binoculars'],
      },
      {
        id: 'rb7-s1c',
        title: 'Pegue o Exp. All na guarita da Rota 15',
        description:
          'Converse com o assistente do Prof. Oak (exige 50 Pokémon registrados na Pokédex).',
        achievementIds: ['red-ach-exp-all', 'blue-ach-exp-all'],
      },
      {
        id: 'rb7-s2',
        title: 'Pegue a Gold Teeth na Área 3 da Safari Zone',
        description:
          'A dentadura do Warden fica no chão perto da entrada da Secret House.',
      },
      {
        id: 'rb7-s2b',
        title: 'Entre na Secret House da Safari Zone para pegar o HM03 Surf',
        description:
          'Fale com o NPC no fundo da casinha da Área 3 para receber o HM03 Surf.',
        achievementIds: ['red-ach-hm03-surf', 'blue-ach-hm03-surf'],
      },
      {
        id: 'rb7-s2c',
        title: 'Entregue a Gold Teeth ao Warden e receba o HM04 Strength',
        description:
          'Volte à casa do Warden em Fuchsia City para trocar a dentadura pelo HM04 Strength.',
        achievementIds: ['red-ach-hm04-strength', 'blue-ach-hm04-strength'],
      },
      {
        id: 'rb7-s2d',
        title: '(Red) Colete todos os itens da Safari Zone em 1 entrada',
        description:
          'Em Red, pegue todos os itens espalhados pelas áreas do Safari em uma única visita ("No Item Left Behind").',
        achievementIds: ['red-ach-safari-items'],
      },
      {
        id: 'rb7-s2d-b',
        title: 'Capture 10 Pokémon na Safari Zone em 1 entrada',
        description:
          'Capture pelo menos 10 Pokémon na mesma sessão do Safari para liberar a conquista correspondente.',
        achievementIds: ['red-ach-safari-10', 'blue-ach-safari-10'],
      },
      {
        id: 'rb7-s2d-c',
        title: '(Red) Capture Chansey na Safari Zone',
        description:
          'Encontro raro (1–4%) na Safari Zone; rende conquista exclusiva em Pokémon Red.',
        achievementIds: ['red-ach-chansey'],
      },
      {
        id: 'rb7-s2d-d',
        title: '(Red) Capture Kangaskhan na Safari Zone',
        description:
          'Encontro raro na Safari Zone; rende conquista exclusiva em Pokémon Red.',
        achievementIds: ['red-ach-kangaskhan'],
      },
      {
        id: 'rb7-s2d-e',
        title: '(Red) Capture Tauros na Safari Zone',
        description:
          'Encontro raro (1–4%) na Safari Zone; excelente atacante físico e conquista exclusiva em Red.',
        achievementIds: ['red-ach-tauros'],
      },
      {
        id: 'rb7-s2d-f',
        title: '(Red) Capture Scyther na Safari Zone',
        description:
          'Encontro raro na Safari Zone; rende conquista exclusiva em Pokémon Red.',
        achievementIds: ['red-ach-scyther'],
      },
      {
        id: 'rb7-s3',
        title: 'Faça a troca Slowbro → Lickitung na guarita da Rota 18',
        description:
          'Suba ao 2º andar da guarita entre a Cycling Road e Fuchsia City.',
        achievementIds: ['blue-ach-trade-lickitung'],
      },
      {
        id: 'rb7-s3b',
        title: 'Faça a troca Poliwhirl → Jynx em Cerulean City',
        description:
          'Entre na casa ao lado do Centro Pokémon de Cerulean para trocar por Jynx.',
        achievementIds: ['blue-ach-trade-jynx'],
      },
      {
        id: 'rb7-s4',
        title: '(Red) Navegue pelo Ginásio de Fuchsia sem bater nas paredes invisíveis',
        description:
          'Contorne pela borda direita externa para liberar a conquista "Ace of the Maze".',
        achievementIds: ['red-ach-koga-maze', 'blue-ach-koga-sweep'],
      },
      {
        id: 'rb7-s4b',
        title: 'Derrote Koga para conquistar a Soul Badge',
        description:
          'Em Red/Blue, Koga usa Koffing 37, Muk 39, Koffing 37 e Weezing 43 (cuidado com Selfdestruct!).',
        achievementIds: ['red-ach-koga', 'blue-ach-koga'],
      },
      {
        id: 'rb7-s4b-challenge',
        title: 'Desafio de Koga (Red: SET ≤43 · Blue: Mono-Planta)',
        description:
          'Em Red, vença Koga em SET Mode sem itens e no Nv. ≤43. Em Blue, vença usando APENAS tipo Planta (Exeggutor / Venusaur).',
        isMissable: true,
        missableNote: 'Em Red use SET Mode ≤43 sem itens; em Blue use só tipo Planta!',
        achievementIds: ['red-ach-koga-challenge', 'blue-ach-koga-mono'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 102,
        name: 'Exeggcute',
        types: ['Grass', 'Psychic'],
        location: 'Safari Zone',
        method: 'Safari Zone',
        levelRange: 'Nv. 23–27',
        rate: '20%',
        beginnerTip: 'Exeggutor resolve o desafio Mono-Grass contra Koga em Blue facilmente!',
        priority: 'essencial',
      },
      {
        pokemonId: 128,
        name: 'Tauros',
        types: ['Normal'],
        location: 'Safari Zone',
        method: 'Safari Zone',
        levelRange: 'Nv. 26–28',
        rate: '1–4%',
        beginnerTip: 'Gigante físico da Gen 1.',
        priority: 'raro',
      },
      {
        pokemonId: 113,
        name: 'Chansey',
        types: ['Normal'],
        location: 'Safari Zone',
        method: 'Safari Zone',
        levelRange: 'Nv. 23–26',
        rate: '1–4%',
        beginnerTip: 'Vale conquista exclusiva no Safari de Red.',
        priority: 'raro',
      },
      {
        pokemonId: 124,
        name: 'Jynx',
        types: ['Ice', 'Psychic'],
        location: 'Cerulean (Troca: Poliwhirl → Jynx)',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível',
        rate: 'Troca única',
        beginnerTip: 'Excelente contra Koga e Lance!',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Koga',
      city: 'Fuchsia City',
      badgeName: 'Soul Badge',
      specialty: 'Veneno (Poison)',
      recommendedLevel: 43,
      acePokemon: 'Weezing (Nv. 43)',
      teamPokemon: [
        {
          pokemonId: 109,
          name: 'Koffing',
          level: 37,
          types: ['Poison'],
          moves: 'Tackle · Smog · Sludge · Smokescreen',
          tip: 'Na Gen 1 NÃO tem Levitate — Earthquake/Dig acerta com dano dobrado!',
        },
        {
          pokemonId: 89,
          name: 'Muk',
          level: 39,
          types: ['Poison'],
          moves: 'Disable · Poison Gas · Minimize · Sludge',
          tip: 'Derrube antes que acumule Minimize.',
        },
        {
          pokemonId: 109,
          name: 'Koffing',
          level: 37,
          types: ['Poison'],
          moves: 'Tackle · Smog · Sludge · Selfdestruct',
          tip: 'Atenção ao Selfdestruct!',
        },
        {
          pokemonId: 110,
          name: 'Weezing',
          level: 43,
          types: ['Poison'],
          moves: 'Tackle · Smudge · Smokescreen · Selfdestruct',
          tip: 'Psychic (Kadabra/Alakazam/Exeggutor/Jynx) ou Earthquake (Dugtrio/Nidoking) derrubam antes do Selfdestruct.',
        },
      ],
      beginnerCounters: ['Kadabra / Alakazam / Mr. Mime / Jynx', 'Dugtrio / Nidoking (Earthquake)', 'Exeggutor / Venusaur (desafio Planta em Blue)'],
      tactic:
        'Contorne pela borda direita externa para não bater nas paredes invisíveis. Em Red use SET ≤43 sem itens; em Blue use Exeggutor (Psychic) para o desafio Mono-Grass.',
    },
    relatedAchievementIds: [
      'red-ach-hm03-surf',
      'red-ach-safari-items',
      'red-ach-hm04-strength',
      'red-ach-safari-10',
      'red-ach-chansey',
      'red-ach-kangaskhan',
      'red-ach-tauros',
      'red-ach-scyther',
      'red-ach-koga',
      'red-ach-koga-challenge',
      'red-ach-koga-maze',
      'red-ach-rods',
      'red-ach-binoculars',
      'red-ach-exp-all',
      'blue-ach-hm03-surf',
      'blue-ach-hm04-strength',
      'blue-ach-safari-10',
      'blue-ach-koga',
      'blue-ach-koga-sweep',
      'blue-ach-koga-mono',
      'blue-ach-exp-all',
      'blue-ach-binoculars',
      'blue-ach-rods',
      'blue-ach-trade-lickitung',
      'blue-ach-trade-jynx',
      'blue-ach-trainers-5',
      'blue-ach-trainers-6',
    ],
  },
  {
    id: 'rb-cap-08',
    number: '08',
    title: 'Silph Co., Fighting Dojo & 6º Ginásio (Sabrina)',
    regionArea: 'Saffron City → Silph Co. → Dojo → Ginásio de Saffron',
    recommendedLevelRange: 'Nv. 40 – 45',
    summary:
      'Infiltre a Silph Co. em Saffron, receba Lapras grátis no 7º andar após derrotar o Rival, limpe TODAS as portas/itens/treinadores ANTES de derrotar Giovanni para ganhar a Master Ball, escolha Hitmonlee ou Hitmonchan no Fighting Dojo e enfrente Sabrina pela Marsh Badge.',
    beginnerNote:
      'Se estiver jogando Red e quiser "Ekans Dilos", entre no prédio, pegue a Card Key no 5º andar desviando dos Rockets e chegue ao Rival vencendo no máximo 1 treinador — depois saia, cure e limpe o prédio inteiro antes de falar com Giovanni no 11º andar!',
    missableAlerts: [
      'PERDÍVEL ("Hostage Situation" / "Happy Trails"): Limpe TODOS os itens, abra TODAS as portas com a Card Key e derrote TODOS os Rockets da Silph Co. ANTES de enfrentar Giovanni no 11º andar!',
      'PERDÍVEL (Red — "Ekans Dilos" & "Brawn Over Brains"): Chegue ao Rival da Silph vencendo ≤1 treinador e depois vença Sabrina em SET ≤43 sem itens.',
      'PERDÍVEL (Blue — "Mind Crush" & "No Scientific Explanation"): Derrote todos os médiuns sem sair e vença Sabrina usando só tipo Fantasma (Gengar/Haunter)!',
    ],
    steps: [
      {
        id: 'rb8-s1',
        title: '(Red) Pegue a Card Key no 5F e chegue ao Rival vencendo ≤1 treinador',
        description:
          'Desvie dos Rockets para liberar "Ekans Dilos" em Red; depois você pode sair, curar e voltar.',
        isMissable: true,
        missableNote: 'Derrotar mais de 1 treinador antes do Rival trava "Ekans Dilos"!',
        achievementIds: ['red-ach-ekans-dilos'],
      },
      {
        id: 'rb8-s1b',
        title: 'Vença o Rival no 7F da Silph Co.',
        description:
          'Use o teleporte no prédio para alcançar o 7º andar e derrotar o Rival.',
      },
      {
        id: 'rb8-s1b-b',
        title: 'Pegue o Lapras gratuito (Nv. 15) no 7F da Silph Co.',
        description:
          'Converse com o funcionário parado na sala ao lado do Rival após a batalha.',
      },
      {
        id: 'rb8-s1c',
        title: 'Limpe todos os itens, portas e Rockets da Silph Co.',
        description:
          'Vasculhe todos os 11 andares usando a Card Key antes de entrar na sala de Giovanni.',
        isMissable: true,
        missableNote: 'Os Rockets desaparecem após você vencer Giovanni!',
        achievementIds: ['red-ach-silph-all', 'blue-ach-silph-all'],
      },
      {
        id: 'rb8-s2',
        title: 'Derrote Giovanni no 11º andar da Silph Co.',
        description:
          'Time dele: Nidorino 37, Kangaskhan 35, Rhyhorn 37 e Nidoqueen 41.',
      },
      {
        id: 'rb8-s2b',
        title: 'Receba a Master Ball do Presidente da Silph Co.',
        description:
          'Converse com o Presidente logo após derrotar Giovanni.',
        achievementIds: ['red-ach-master-ball', 'blue-ach-master-ball'],
      },
      {
        id: 'rb8-s3',
        title: 'Escolha Hitmonlee ou Hitmonchan no Fighting Dojo',
        description:
          'Prédio à esquerda do Ginásio de Saffron (em Blue, Hitmonlee ajuda muito no desafio Lutador contra Blaine).',
        achievementIds: ['red-ach-dojo', 'blue-ach-dojo'],
      },
      {
        id: 'rb8-s4',
        title: 'Atravesse os warps do Ginásio de Saffron (atalho de 4 em Red)',
        description:
          'Partindo da entrada: Cima → Esquerda-Inferior → Esquerda-Inferior → Baixo-Esquerda.',
        achievementIds: ['red-ach-sabrina-warps', 'blue-ach-sabrina-sweep'],
      },
      {
        id: 'rb8-s4b',
        title: 'Derrote Sabrina para conquistar a Marsh Badge',
        description:
          'Na Gen 1 Psíquico NÃO sofre dano dobrado de Fantasma — use ataques físicos pesados (Snorlax, Tauros, Gyarados)!',
        achievementIds: ['red-ach-sabrina', 'blue-ach-sabrina'],
      },
      {
        id: 'rb8-s4b-challenge',
        title: 'Desafio de Sabrina (Red: SET ≤43 · Blue: Mono-Fantasma)',
        description:
          'Em Red, vença Sabrina em SET Mode sem itens e no Nv. ≤43. Em Blue, vença usando APENAS Fantasmas (Gengar/Haunter com Thunderbolt/Hypnosis/Hyper Beam).',
        isMissable: true,
        missableNote: 'Atente para o limite Nv. 43 (Red) ou Mono-Ghost (Blue)!',
        achievementIds: ['red-ach-sabrina-challenge', 'blue-ach-sabrina-mono'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 131,
        name: 'Lapras',
        types: ['Water', 'Ice'],
        location: 'Silph Co. 7F (Presente)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 15',
        rate: '100% (Único)',
        beginnerTip: 'Excelente contra Blaine, Giovanni e Lance com Surf + Ice Beam.',
        priority: 'essencial',
      },
      {
        pokemonId: 106,
        name: 'Hitmonlee',
        types: ['Fighting'],
        location: 'Fighting Dojo (Escolha)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 30',
        rate: 'Escolha única',
        beginnerTip: 'High Jump Kick de altíssimo poder físico.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Sabrina',
      city: 'Saffron City',
      badgeName: 'Marsh Badge',
      specialty: 'Psíquico (Psychic)',
      recommendedLevel: 43,
      acePokemon: 'Alakazam (Nv. 43)',
      teamPokemon: [
        {
          pokemonId: 64,
          name: 'Kadabra',
          level: 38,
          types: ['Psychic'],
          moves: 'Psybeam · Recover · Psychic · Reflect',
          tip: 'Defesa física muito frágil — Body Slam ou Earthquake derrubam em 1 golpe.',
        },
        {
          pokemonId: 122,
          name: 'Mr. Mime',
          level: 37,
          types: ['Psychic'],
          moves: 'Confusion · Barrier · Light Screen · DoubleSlap',
          tip: 'Fácil de vencer com ataques físicos.',
        },
        {
          pokemonId: 49,
          name: 'Venomoth',
          level: 38,
          types: ['Bug', 'Poison'],
          moves: 'PoisonPowder · Leech Life · Stun Spore · Psybeam',
          tip: 'Fraco a Fogo, Voador, Pedra e Psíquico.',
        },
        {
          pokemonId: 65,
          name: 'Alakazam',
          level: 43,
          types: ['Psychic'],
          moves: 'Psybeam · Recover · Psywave · Reflect',
          tip: 'Cuidado com Recover e Psychic! Ataques físicos pesados (Snorlax/Tauros/Gyarados) vencem antes que recupere.',
        },
      ],
      beginnerCounters: ['Snorlax (Body Slam)', 'Tauros / Gyarados / Dugtrio', 'Gengar / Haunter com Thunderbolt + Hypnosis (apenas desafio Ghost em Blue)'],
      tactic:
        'Para o atalho dos 4 teleportes em Red: partindo da entrada, pegue Cima → Esquerda-Inferior → Esquerda-Inferior → Baixo-Esquerda. Ataque a defesa física fraca dos psíquicos!',
    },
    relatedAchievementIds: [
      'red-ach-master-ball',
      'red-ach-ekans-dilos',
      'red-ach-silph-all',
      'red-ach-dojo',
      'red-ach-sabrina',
      'red-ach-sabrina-challenge',
      'red-ach-sabrina-warps',
      'red-ach-gone-critical',
      'blue-ach-silph-all',
      'blue-ach-master-ball',
      'blue-ach-dojo',
      'blue-ach-sabrina',
      'blue-ach-sabrina-sweep',
      'blue-ach-sabrina-mono',
      'blue-ach-pay-day',
    ],
  },
  {
    id: 'rb-cap-09',
    number: '09',
    title: 'Seafoam Islands, Cinnabar & 7º Ginásio (Blaine)',
    regionArea: 'Rotas 19–20 → Seafoam Islands → Cinnabar Island',
    recommendedLevelRange: 'Nv. 44 – 48',
    summary:
      'Navegue por Pallet (Rota 21 para Tangela) ou Fuchsia (Rotas 19–20) até a Seafoam Islands para capturar Articuno (Nv. 50). Em Cinnabar, reviva seus Fósseis (Helix/Dome + Old Amber), faça as 3 trocas do laboratório, leia todos os diários na Cinnabar Mansion para pegar a Secret Key e derrote Blaine!',
    beginnerNote:
      'Em Pokémon Red, responda o quiz do ginásio perfeitamente (YES, NO, NO, NO, YES, NO) sem lutar com nenhum treinador para ganhar "2000 IQ Super Quiz" — em Pokémon Blue, faça o OPOSTO (lute com todos na mesma entrada para "Get Those Nerds!")!',
    missableAlerts: [
      'PERDÍVEL (Red — "2000 IQ Super Quiz" & "Fire Fighter"): Acerte os 6 quizzes sem enfrentar treinadores e vença Blaine em SET Mode ≤47 sem itens.',
      'PERDÍVEL (Blue — "Get Those Nerds!" & "Fire Punch"): Enfrente todos os treinadores do ginásio na mesma entrada e vença Blaine usando só tipo Lutador (Poliwrath com Surf destrói Blaine!).',
      'PERDÍVEL: Salve manualmente antes de enfrentar Articuno (Nv. 50) no subsolo da Seafoam Islands!',
    ],
    steps: [
      {
        id: 'rb9-s1',
        title: 'Resolva o enigma das pedras com Strength na Seafoam Islands',
        description:
          'Empurre as pedras nos buracos até bloquear a correnteza do subsolo.',
      },
      {
        id: 'rb9-s1b',
        title: 'Salve e capture Articuno (Nv. 50) na Seafoam Islands',
        description:
          'Salve manualmente antes de interagir com o lendário no B4F.',
        isMissable: true,
        missableNote: 'Salve antes de clicar em Articuno!',
      },
      {
        id: 'rb9-s2',
        title: 'Reviva o Helix ou Dome Fossil no Cinnabar Lab',
        description:
          'Entregue o fóssil escolhido no Mt. Moon ao cientista na sala do fundo do laboratório.',
      },
      {
        id: 'rb9-s2-b',
        title: 'Reviva o Old Amber (Aerodactyl) no Cinnabar Lab',
        description:
          'Entregue o Old Amber (pego atrás do Museu de Pewter com Cut) na sala do fundo do laboratório.',
      },
      {
        id: 'rb9-s2b',
        title: 'Faça a troca Raichu → Electrode no Cinnabar Lab',
        description:
          'Converse com o velho na primeira sala do laboratório de Cinnabar.',
        achievementIds: ['blue-ach-trade-electrode'],
      },
      {
        id: 'rb9-s2c',
        title: 'Faça a troca Venonat → Tangela no Cinnabar Lab',
        description:
          'Converse com o cientista na sala central do laboratório.',
        achievementIds: ['blue-ach-trade-tangela'],
      },
      {
        id: 'rb9-s2d',
        title: 'Faça a troca Ponyta → Seel no Cinnabar Lab',
        description:
          'Converse com o NPC na sala do laboratório usando um Ponyta extra da Mansion.',
        achievementIds: ['blue-ach-trade-seel'],
      },
      {
        id: 'rb9-s3',
        title: 'Leia todos os diários da Cinnabar Mansion sem sair do prédio',
        description:
          'Examine todos os livros das mesas em uma única visita para liberar a conquista dos diários.',
        achievementIds: ['red-ach-mansion-journals', 'blue-ach-mansion-journals'],
      },
      {
        id: 'rb9-s3b',
        title: '(Blue) Capture Magmar no subsolo B1F da Cinnabar Mansion',
        description:
          'Exclusivo de Pokémon Blue (4–10% de chance na grama do B1F).',
      },
      {
        id: 'rb9-s3c',
        title: 'Pegue a Secret Key no final da Cinnabar Mansion',
        description:
          'Acione as estátuas de Mewtwo para destrancar as portas e coletar a chave do ginásio.',
      },
      {
        id: 'rb9-s4',
        title: '(Blue) Pesque as 6 espécies na doca de Cinnabar Island',
        description:
          'Requisito da conquista "Fish Fear Me" exclusiva de Pokémon Blue.',
        achievementIds: ['blue-ach-fish-cinnabar'],
      },
      {
        id: 'rb9-s4b',
        title: 'Resolva as 6 máquinas de Quiz do Ginásio de Cinnabar',
        description:
          'Gabarito: YES, NO, NO, NO, YES, NO. Em Blue, erre propositalmente para enfrentar todos os treinadores ("Get Those Nerds!").',
        isMissable: true,
        missableNote: 'Não lute contra treinadores em Red antes de concluir o Super Quiz!',
        achievementIds: ['red-ach-blaine-quiz', 'blue-ach-blaine-sweep'],
      },
      {
        id: 'rb9-s4c',
        title: 'Derrote Blaine para conquistar a Volcano Badge',
        description:
          'Time dele: Growlithe 42, Ponyta 40, Rapidash 42 e Arcanine 47.',
        achievementIds: ['red-ach-blaine', 'blue-ach-blaine'],
      },
      {
        id: 'rb9-s4c-challenge',
        title: 'Desafio de Blaine (Red: SET ≤47 · Blue: Mono-Lutador)',
        description:
          'Em Red, vença Blaine em SET Mode sem itens e no Nv. ≤47. Em Blue, vença usando APENAS tipo Lutador (Poliwrath com Surf destrói Blaine!).',
        isMissable: true,
        missableNote: 'Em Red use SET Mode ≤47 sem itens; em Blue use só tipo Lutador!',
        achievementIds: ['red-ach-blaine-challenge', 'blue-ach-blaine-mono'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 144,
        name: 'Articuno',
        types: ['Ice', 'Flying'],
        location: 'Seafoam Islands (B4F)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: '100% (Único)',
        beginnerTip: 'Excelente contra Lance na Liga Pokémon.',
        priority: 'lendario',
      },
      {
        pokemonId: 77,
        name: 'Ponyta',
        types: ['Fire'],
        location: 'Pokémon Mansion',
        method: 'Grama Alta',
        levelRange: 'Nv. 28–36',
        rate: '15–20%',
        beginnerTip: 'Capture 2 (um para Rapidash e outro para a troca por Seel).',
        priority: 'essencial',
      },
      {
        pokemonId: 126,
        name: 'Magmar',
        types: ['Fire'],
        location: 'Pokémon Mansion B1F (Exclusivo Blue)',
        method: 'Grama Alta',
        levelRange: 'Nv. 34–38',
        rate: '4–10%',
        beginnerTip: 'Exclusivo de Blue!',
        priority: 'raro',
      },
      {
        pokemonId: 142,
        name: 'Aerodactyl',
        types: ['Rock', 'Flying'],
        location: 'Cinnabar Lab (Old Amber)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 30',
        rate: '100% (Único)',
        beginnerTip: 'Pegue o Old Amber atrás do Museu de Pewter com Cut.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Blaine',
      city: 'Cinnabar Island',
      badgeName: 'Volcano Badge',
      specialty: 'Fogo (Fire)',
      recommendedLevel: 47,
      acePokemon: 'Arcanine (Nv. 47)',
      teamPokemon: [
        {
          pokemonId: 58,
          name: 'Growlithe',
          level: 42,
          types: ['Fire'],
          moves: 'Ember · Leer · Take Down · Agility',
          tip: 'Surf derruba na hora.',
        },
        {
          pokemonId: 77,
          name: 'Ponyta',
          level: 40,
          types: ['Fire'],
          moves: 'Tail Whip · Stomp · Growl · Fire Spin',
          tip: 'Cuidado com Fire Spin (na Gen 1 paralisa você por vários turnos!).',
        },
        {
          pokemonId: 78,
          name: 'Rapidash',
          level: 42,
          types: ['Fire'],
          moves: 'Tail Whip · Stomp · Growl · Fire Spin',
          tip: 'Seja mais rápido com Surf ou Earthquake.',
        },
        {
          pokemonId: 59,
          name: 'Arcanine',
          level: 47,
          types: ['Fire'],
          moves: 'Roar · Ember · Fire Blast · Take Down',
          tip: 'Cuidado com Fire Blast! Água e Terra limpam rápido.',
        },
      ],
      beginnerCounters: ['Blastoise / Lapras / Starmie / Vaporeon (Surf)', 'Dugtrio / Rhydon / Nidoking (Earthquake)', 'Poliwrath com Surf (desafio Lutador em Blue!)'],
      tactic:
        'Em Red: acerte os 6 quizzes sem lutar (YES, NO, NO, NO, YES, NO) e vença Blaine em SET Mode ≤47 sem itens. Em Blue: erre para lutar com os treinadores e use Poliwrath (Água/Lutador) para o desafio Lutador!',
    },
    relatedAchievementIds: [
      'red-ach-mansion-journals',
      'red-ach-blaine',
      'red-ach-blaine-challenge',
      'red-ach-blaine-quiz',
      'red-ach-target-acquired',
      'red-ach-surprise-mechanics',
      'red-ach-ditto-faker',
      'blue-ach-mansion-journals',
      'blue-ach-fish-cinnabar',
      'blue-ach-blaine',
      'blue-ach-blaine-sweep',
      'blue-ach-blaine-mono',
      'blue-ach-trade-electrode',
      'blue-ach-trade-tangela',
      'blue-ach-trade-seel',
      'blue-ach-trainers-7',
    ],
  },
  {
    id: 'rb-cap-10',
    number: '10',
    title: 'Power Plant & 8º Ginásio: Viridian (Giovanni)',
    regionArea: 'Rota 10 (Power Plant) → Viridian City Gym',
    recommendedLevelRange: 'Nv. 46 – 50',
    summary:
      'Use Surf ao lado do Centro Pokémon da Rota 10 para invadir a Power Plant — capture Magnemite, Magneton, Electabuzz (Red), os Voltorb/Electrode disfarçados e o lendário Zapdos (Nv. 50). Depois volte a Viridian City e derrote o último líder: Giovanni!',
    beginnerNote:
      'No Ginásio de Viridian há um Revive no corredor inferior — único item do jogo localizado dentro de um Ginásio (vale conquista em Red e Blue!). Em Red, é possível chegar até Giovanni sem pisar em nenhum painel giratório.',
    missableAlerts: [
      'PERDÍVEL: Salve manualmente antes de enfrentar Zapdos (Nv. 50) na Power Plant!',
      'PERDÍVEL (Red — "Blasting off Again"): Derrote Giovanni em SET Mode, sem itens e no Nv. ≤50.',
      'PERDÍVEL (Blue — "Leave the Poké Ball, Take the Badge" / "Mind Games"): Derrote os 8 treinadores sem sair e vença Giovanni usando apenas tipo Psíquico (Starmie/Slowbro/Exeggutor atropelam)!',
    ],
    steps: [
      {
        id: 'rb10-s1',
        title: '(Red) Capture Electabuzz na Power Plant',
        description:
          'Procure Electabuzz (5%) na grama interna da usina (exclusivo de Pokémon Red).',
      },
      {
        id: 'rb10-s1-b',
        title: 'Capture Voltorb disfarçado na Power Plant',
        description:
          'Cheque as Poké Balls no chão da Power Plant para encontrar e capturar um Voltorb estático.',
      },
      {
        id: 'rb10-s1-c',
        title: 'Capture Electrode disfarçado na Power Plant',
        description:
          'Cheque as Poké Balls no chão da Power Plant para encontrar e capturar um Electrode estático.',
      },
      {
        id: 'rb10-s1b',
        title: 'Salve e capture Zapdos (Nv. 50) na Power Plant',
        description:
          'O lendário elétrico aguarda no canto final da usina.',
        isMissable: true,
        missableNote: 'Salve antes de interagir com Zapdos!',
      },
      {
        id: 'rb10-s2',
        title: 'Pegue o Revive no corredor inferior do Ginásio de Viridian',
        description:
          'Único item localizado dentro de um ginásio em todo o jogo (vale conquista em Red e Blue).',
        achievementIds: ['red-ach-gym-item', 'blue-ach-gym-item'],
      },
      {
        id: 'rb10-s2b',
        title: '(Red) Chegue até Giovanni sem pisar nos painéis giratórios',
        description:
          'Siga pela borda superior do ginásio evitando os spin tiles para liberar "Spin to Lose".',
        achievementIds: ['red-ach-viridian-nospin', 'blue-ach-giovanni-sweep'],
      },
      {
        id: 'rb10-s2c',
        title: 'Derrote Giovanni para conquistar a Earth Badge',
        description:
          'Time dele: Rhyhorn 45, Dugtrio 42, Nidoqueen 44, Nidoking 45 e Rhydon 50.',
        achievementIds: ['red-ach-giovanni', 'blue-ach-giovanni'],
      },
      {
        id: 'rb10-s2c-challenge',
        title: 'Desafio de Giovanni (Red: SET ≤50 · Blue: Mono-Psíquico)',
        description:
          'Em Red, vença Giovanni em SET Mode sem itens e no Nv. ≤50. Em Blue, vença usando APENAS tipo Psíquico (Starmie/Slowbro/Exeggutor).',
        isMissable: true,
        missableNote: 'Em Red: SET Mode ≤50 sem itens. Em Blue: use só Psíquicos!',
        achievementIds: ['red-ach-giovanni-challenge', 'blue-ach-giovanni-mono'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 125,
        name: 'Electabuzz',
        types: ['Electric'],
        location: 'Power Plant (Exclusivo Red)',
        method: 'Grama Alta',
        levelRange: 'Nv. 33–36',
        rate: '5%',
        beginnerTip: 'Exclusivo de Pokémon Red!',
        priority: 'raro',
      },
      {
        pokemonId: 145,
        name: 'Zapdos',
        types: ['Electric', 'Flying'],
        location: 'Power Plant (Fundo)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: '100% (Único)',
        beginnerTip: 'Um dos melhores Pokémon de toda a geração com Thunderbolt + Drill Peck.',
        priority: 'lendario',
      },
    ],
    gymStrategy: {
      leader: 'Giovanni',
      city: 'Viridian City',
      badgeName: 'Earth Badge',
      specialty: 'Terra (Ground)',
      recommendedLevel: 50,
      acePokemon: 'Rhydon (Nv. 50)',
      teamPokemon: [
        {
          pokemonId: 111,
          name: 'Rhyhorn',
          level: 45,
          types: ['Ground', 'Rock'],
          moves: 'Stomp · Tail Whip · Fury Attack · Horn Drill',
          tip: '4x fraco a Água e Planta.',
        },
        {
          pokemonId: 51,
          name: 'Dugtrio',
          level: 42,
          types: ['Ground'],
          moves: 'Growl · Dig · Sand Attack · Slash',
          tip: 'Rápido, mas tem HP baixíssimo — Surf ou Ice Beam derrubam em 1 golpe.',
        },
        {
          pokemonId: 31,
          name: 'Nidoqueen',
          level: 44,
          types: ['Poison', 'Ground'],
          moves: 'Scratch · Tail Whip · Body Slam · Double Kick',
          tip: 'Fraca a Água, Gelo, Terra e Psíquico.',
        },
        {
          pokemonId: 34,
          name: 'Nidoking',
          level: 45,
          types: ['Poison', 'Ground'],
          moves: 'Tackle · Horn Attack · Poison Sting · Thrash',
          tip: 'Mesmas fraquezas da Nidoqueen.',
        },
        {
          pokemonId: 112,
          name: 'Rhydon',
          level: 50,
          types: ['Ground', 'Rock'],
          moves: 'Stomp · Tail Whip · Fury Attack · Horn Drill',
          tip: 'Muito lento e Special baixa: qualquer Surf derruba na hora!',
        },
      ],
      beginnerCounters: ['Starmie / Lapras / Blastoise / Slowbro (Surf + Ice Beam)', 'Exeggutor / Venusaur', 'Starmie / Slowbro / Exeggutor (desafio Psíquico em Blue!)'],
      tactic:
        'Em Red: evite spin tiles até Giovanni e vença em SET Mode ≤50 sem itens. Em Blue: derrote os 8 treinadores internos sem sair e vença usando só Starmie/Slowbro/Exeggutor!',
    },
    relatedAchievementIds: [
      'red-ach-giovanni',
      'red-ach-giovanni-challenge',
      'red-ach-viridian-nospin',
      'red-ach-gym-item',
      'red-ach-halfway-solo',
      'blue-ach-giovanni',
      'blue-ach-giovanni-sweep',
      'blue-ach-giovanni-mono',
      'blue-ach-gym-item',
      'blue-ach-items-manmade',
    ],
  },
  {
    id: 'rb-cap-11',
    number: '11',
    title: 'Victory Road, Liga Pokémon & Cerulean Cave (Mewtwo)',
    regionArea: 'Rota 23 → Victory Road → Indigo Plateau → Cerulean Cave',
    recommendedLevelRange: 'Nv. 50 – 70',
    summary:
      'Atravesse a Victory Road capturando Moltres (Nv. 50), vença a Elite Four + Campeão e acesse a Cerulean Cave para capturar Mewtwo (Nv. 70) e fechar os 124 Pokémon nativos e desafios finais da Liga!',
    beginnerNote:
      'Na Liga de Red/Blue, compre bastante Full Restores e Revives antes de subir as escadas! Leve Elétrico (Lorelei), Psíquico/Voador (Bruno e Agatha), Gelo (Lance) e cobertura equilibrada para o Rival.',
    missableAlerts: [
      'PERDÍVEL: Salve manualmente antes de Moltres (Victory Road) e de Mewtwo (Cerulean Cave)! Em Red há conquista extra ("A Fair Fight") por capturar Mewtwo SEM usar a Master Ball!',
      'PERDÍVEL ("Gotta Catch \'em All"): Não perca nenhum Snorlax, ave lendária ou Mewtwo para fechar os 124 Pokémon nativos de Red/Blue.',
    ],
    steps: [
      {
        id: 'rb11-s1',
        title: 'Atravesse a Victory Road coletando itens e derrotando treinadores',
        description:
          'Empurre as pedras nos botões com Strength e garanta todas as TMs da caverna.',
        achievementIds: ['red-ach-victory-road'],
      },
      {
        id: 'rb11-s1b',
        title: 'Salve e capture Moltres (Nv. 50) no 2F da Victory Road',
        description:
          'Salve manualmente antes de iniciar o combate com a ave lendária de Fogo.',
        isMissable: true,
        missableNote: 'Salve antes de enfrentar Moltres!',
        achievementIds: ['red-ach-birds', 'blue-ach-birds'],
      },
      {
        id: 'rb11-s2',
        title: 'Derrote a Elite Four e o Campeão no Indigo Plateau',
        description:
          'Lorelei (Gelo/Água), Bruno (Lutador/Onix), Agatha (Fantasma/Veneno), Lance (Dragão) e seu Rival (Pidgeot, Alakazam, Rhydon, Gyarados/Arcanine/Exeggutor + Inicial Nv. 65).',
        achievementIds: ['red-ach-champion', 'blue-ach-champion'],
      },
      {
        id: 'rb11-s3',
        title: '(Red) Capture todas as espécies da Cerulean Cave em 1 entrada',
        description:
          'Entre surfando ao norte de Cerulean e capture as espécies dos andares da caverna sem sair ("Area Unknown").',
        achievementIds: ['red-ach-cerulean-cave-all'],
      },
      {
        id: 'rb11-s3b',
        title: 'Salve e capture Mewtwo (Nv. 70) na Cerulean Cave',
        description:
          'Salve manualmente antes de interagir com Mewtwo no subsolo B1F da Cerulean Cave.',
        isMissable: true,
        missableNote: 'Mewtwo é encontro único — salve antes!',
        achievementIds: ['red-ach-mewtwo', 'blue-ach-mewtwo'],
      },
      {
        id: 'rb11-s3b-challenge',
        title: '(Red) Capture Mewtwo SEM usar a Master Ball',
        description:
          'Em Pokémon Red, capture Mewtwo usando apenas Poké/Great/Ultra Balls para liberar "A Fair Fight".',
        isMissable: true,
        missableNote: 'Não use Master Ball em Red se quiser a conquista "A Fair Fight"!',
        achievementIds: ['red-ach-mewtwo-fair'],
      },
      {
        id: 'rb11-s3c',
        title: 'Complete os 124 Pokémon nativos da Pokédex',
        description:
          'Evolua seus Pokémon e confirme todos os estáticos, trocas, fósseis e presentes.',
        achievementIds: ['red-ach-dex-124', 'blue-ach-dex-124'],
      },
      {
        id: 'rb11-s4',
        title: '(Red) Desafio da Liga: Solo (sem Mew/Mewtwo)',
        description:
          'Em Red, vença a Elite Four e o Campeão usando apenas 1 Pokémon (sem Mew nem Mewtwo).',
        achievementIds: ['red-ach-elite-solo'],
      },
      {
        id: 'rb11-s4-r2',
        title: '(Red) Desafio da Liga: Só Exclusivos de Red',
        description:
          'Em Red, vença a Liga Pokémon usando apenas espécies exclusivas da versão Red.',
        achievementIds: ['red-ach-red-loyalty'],
      },
      {
        id: 'rb11-s4-r3',
        title: '(Red) Desafio da Liga: Sem Desmaios (Nv. ≤60)',
        description:
          'Em Red, vença a Liga Pokémon sem nenhum Pokémon desmaiar e com toda a equipe no Nv. ≤60.',
        achievementIds: ['red-ach-prof-perfect'],
      },
      {
        id: 'rb11-s4-r4',
        title: '(Red) Desafio da Liga: Smogon (SET, sem itens, Nv. ≤50)',
        description:
          'Em Red, vença a Liga no modo SET, sem usar itens em batalha e com o time no Nv. ≤50.',
        achievementIds: ['red-ach-smogon'],
      },
      {
        id: 'rb11-s4-b1',
        title: '(Blue) Desafio da Liga: Só Exclusivos de Blue',
        description:
          'Em Blue, vença a Liga Pokémon usando apenas espécies exclusivas da versão Blue.',
        achievementIds: ['blue-ach-league-blue'],
      },
      {
        id: 'rb11-s4-b2',
        title: '(Blue) Desafio da Liga: Só Pokémon da Safari Zone',
        description:
          'Em Blue, vença a Liga Pokémon usando apenas espécies capturadas na Safari Zone.',
        achievementIds: ['blue-ach-league-safari'],
      },
      {
        id: 'rb11-s4-b3',
        title: '(Blue) Desafio da Liga: Só Pokémon "Fada"',
        description:
          'Em Blue, vença a Liga Pokémon usando apenas espécies classificadas como Fada em gerações futuras.',
        achievementIds: ['blue-ach-league-fairy'],
      },
      {
        id: 'rb11-s4-b4',
        title: '(Blue) Desafio da Liga: Só Pokémon não-evoluídos',
        description:
          'Em Blue, vença a Liga Pokémon usando apenas Pokémon em sua forma básica / não-evoluída.',
        achievementIds: ['blue-ach-league-babies'],
      },
      {
        id: 'rb11-s4-b5',
        title: '(Blue) Desafio da Liga: Só tipo Água',
        description:
          'Em Blue, vença a Liga Pokémon usando apenas Pokémon do tipo Água.',
        achievementIds: ['blue-ach-league-water'],
      },
      {
        id: 'rb11-s4b',
        title: 'Colete todas as TMs do jogo',
        description:
          'Revise rotas, cavernas, lojas e cidades para fechar a coleta de todas as TMs.',
        achievementIds: ['red-ach-all-tms', 'blue-ach-all-tms'],
      },
      {
        id: 'rb11-s4b-b',
        title: '(Red) Colete todos os itens invisíveis (Itemfinder)',
        description:
          'Use o Itemfinder em Kanto para coletar todos os itens ocultos da conquista de 100% em Red.',
        achievementIds: ['red-ach-living-itemfinder'],
      },
      {
        id: 'rb11-s4b-c',
        title: '(Red) Derrote todos os treinadores restantes',
        description:
          'Revise todas as rotas e dungeons em Red para derrotar os treinadores que faltaram.',
        achievementIds: ['red-ach-genocide-route'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 146,
        name: 'Moltres',
        types: ['Fire', 'Flying'],
        location: 'Victory Road (2F)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: '100% (Único)',
        beginnerTip: 'Salve antes de interagir!',
        priority: 'lendario',
      },
      {
        pokemonId: 150,
        name: 'Mewtwo',
        types: ['Psychic'],
        location: 'Cerulean Cave (B1F)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: '100% (Único)',
        beginnerTip: 'Em Red tente Sleep/Freeze + Ultra Balls para a conquista "A Fair Fight"; em Blue a Master Ball é liberada!',
        priority: 'lendario',
      },
    ],
    gymStrategy: {
      leader: 'Elite Four & Campeão Rival',
      city: 'Indigo Plateau',
      badgeName: 'Hall da Fama de Kanto',
      specialty: 'Gelo · Lutador · Fantasma · Dragão · Misto',
      recommendedLevel: 55,
      acePokemon: 'Inicial do Rival (Nv. 65)',
      teamPokemon: [
        {
          pokemonId: 131,
          name: 'Lapras (Lorelei)',
          level: 56,
          types: ['Water', 'Ice'],
          tip: 'Use Thunderbolt (Zapdos/Jolteon/Raichu/Starmie).',
        },
        {
          pokemonId: 68,
          name: 'Machamp (Bruno)',
          level: 58,
          types: ['Fighting'],
          tip: 'Psíquico ou Voador vencem muito rápido.',
        },
        {
          pokemonId: 94,
          name: 'Gengar (Agatha)',
          level: 60,
          types: ['Ghost', 'Poison'],
          tip: 'Na Gen 1 NÃO tem Levitate — Earthquake ou Psychic dão OHKO!',
        },
        {
          pokemonId: 149,
          name: 'Dragonite (Lance)',
          level: 62,
          types: ['Dragon', 'Flying'],
          tip: '4x fraco a Gelo (Ice Beam / Blizzard de Lapras, Starmie, Jynx ou Articuno).',
        },
      ],
      beginnerCounters: ['Starmie (Surf/Ice Beam/Thunderbolt/Psychic)', 'Zapdos (Thunderbolt/Drill Peck)', 'Lapras / Jynx (Ice Beam)', 'Snorlax / Alakazam / Nidoking'],
      tactic:
        'A dupla Starmie + Zapdos (ou Lapras + Alakazam/Nidoking) cobre praticamente toda a Liga Pokémon da 1ª geração sem dificuldades.',
    },
    relatedAchievementIds: [
      'red-ach-victory-road',
      'red-ach-champion',
      'red-ach-elite-solo',
      'red-ach-red-loyalty',
      'red-ach-prof-perfect',
      'red-ach-smogon',
      'red-ach-birds',
      'red-ach-mewtwo',
      'red-ach-cerulean-cave-all',
      'red-ach-mewtwo-fair',
      'red-ach-gifts',
      'red-ach-all-trades',
      'red-ach-game-corner-all',
      'red-ach-stationary-all',
      'red-ach-red-exclusives',
      'red-ach-dex-124',
      'red-ach-all-tms',
      'red-ach-buy-tms',
      'red-ach-living-itemfinder',
      'red-ach-genocide-route',
      'red-ach-halfway-party',
      'red-ach-frozen-today',
      'blue-ach-champion',
      'blue-ach-league-blue',
      'blue-ach-league-safari',
      'blue-ach-league-fairy',
      'blue-ach-league-babies',
      'blue-ach-league-water',
      'blue-ach-blue-exclusives',
      'blue-ach-stationary-all',
      'blue-ach-birds',
      'blue-ach-mewtwo',
      'blue-ach-dex-124',
      'blue-ach-gifts',
      'blue-ach-all-tms',
      'blue-ach-items-routes',
      'blue-ach-items-caves',
      'blue-ach-items-jizo',
      'blue-ach-items-cities',
      'blue-ach-trainers-8',
    ],
  },
];
