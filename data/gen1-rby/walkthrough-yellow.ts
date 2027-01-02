import { WalkthroughChapter } from '@/lib/types';

export const YELLOW_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'yel-cap-01',
    number: '01',
    title: 'Pikachu Inicial, Oak’s Parcel & Rival na Rota 22',
    regionArea: 'Pallet Town → Rota 1 → Viridian → Rota 22',
    recommendedLevelRange: 'Nv. 5 – 9',
    summary:
      'Receba o Pikachu especial do Prof. Oak, vença a primeira luta contra o Eevee do Rival, entregue o Oak’s Parcel para liberar a Pokédex, capture Mankey e Nidoran♂ na Rota 22 e DERROTE o Rival na Rota 22 ANTES de seguir para Pewter City!',
    beginnerNote:
      'Em Pokémon Yellow, Pikachu não evolui (recusa Thunder Stone) e não ajuda contra Brock. Para vencer Brock sem sofrimento, capture Mankey (Nv. 2–5, aprende Low Kick Nv. 9) e Nidoran♂ (aprende Double Kick já no Nv. 12 em Yellow!) na Rota 22!',
    missableAlerts: [
      'PERDÍVEL ("Smell You Later!"): Derrote o Rival na Rota 22 (Spearow 9 e Eevee 8) ANTES de viajar para Pewter City / vencer Brock!',
      'Dica do Eevee do Campeão: vencer o Rival no Lab + Rota 22 garante que ele evolua para Jolteon no futuro; vencer 1 dá Flareon; perder/pular as duas dá Vaporeon!',
    ],
    steps: [
      {
        id: 'y1-s1',
        title: 'Pegue a Potion gratuita no PC do seu quarto',
        description:
          'Interaja com o computador em Pallet Town antes de descer as escadas.',
      },
      {
        id: 'y1-s1b',
        title: 'Receba o Pikachu inicial do Prof. Oak',
        description:
          'Ande em direção à grama ao norte de Pallet Town para o Prof. Oak capturar um Pikachu selvagem para você.',
      },
      {
        id: 'y1-s1c',
        title: 'Enfrente o Eevee do Rival no laboratório',
        description:
          'O Rival rouba o Eevee da mesa e desafia você logo em seguida.',
      },
      {
        id: 'y1-s2',
        title: 'Pegue a Potion grátis com o atendente na Rota 1',
        description:
          'Converse com o funcionário do Poké Mart parado na estrada da Rota 1.',
      },
      {
        id: 'y1-s2b',
        title: 'Retire o Oak’s Parcel no Poké Mart de Viridian City',
        description:
          'Entre na loja de Viridian para receber a encomenda do Prof. Oak.',
      },
      {
        id: 'y1-s2c',
        title: 'Entregue o Oak’s Parcel e receba a Pokédex',
        description:
          'Volte ao laboratório em Pallet Town para liberar a Pokédex e a compra de Poké Balls.',
        achievementIds: ['yel-ach-pokedex'],
      },
      {
        id: 'y1-s2d',
        title: 'Pegue o Town Map com Daisy na casa do Rival',
        description:
          'Passe na casa ao lado da sua e fale com a irmã do Rival.',
      },
      {
        id: 'y1-s3',
        title: 'Converse com Pikachu nas diferentes faixas de amizade',
        description:
          'Fale com Pikachu no mapa ao longo da jornada (0–50, 51–100...) para registrar as reações de humor.',
        achievementIds: ['yel-ach-pika-mood-1', 'yel-ach-pika-mood-2', 'yel-ach-pika-mood-3', 'yel-ach-pika-mood-5'],
      },
      {
        id: 'y1-s3b',
        title: 'Tente soltar o Pikachu no PC ("Release")',
        description:
          'Use a opção Release em um Centro Pokémon — Pikachu se recusa a sair.',
        achievementIds: ['yel-ach-pika-release'],
      },
      {
        id: 'y1-s3c',
        title: 'Pule um degrau na Rota 1 e veja Pikachu dançar',
        description:
          'Salte uma saliência (ledge) e converse com ele para liberar "Look, I\'m Dancing!".',
        achievementIds: ['yel-ach-pika-dance'],
      },
      {
        id: 'y1-s3d',
        title: 'Fale com Pikachu após capturar Pidgey ou Rattata',
        description:
          'Registrar uma captura inicial destrava uma reação exclusiva do Pikachu.',
        achievementIds: ['yel-ach-pika-catch'],
      },
      {
        id: 'y1-s4',
        title: 'Capture Mankey na Rota 22',
        description:
          'Mankey aprende Low Kick (Nv. 9) em Yellow e resolve a batalha contra Brock com facilidade.',
      },
      {
        id: 'y1-s4-b',
        title: 'Capture Nidoran♂ na Rota 22',
        description:
          'Exclusivamente em Yellow, Nidoran♂ aprende Double Kick já no Nv. 12 — excelente contra Brock.',
      },
      {
        id: 'y1-s4b',
        title: 'Monte uma equipe completa de 6 Pokémon',
        description:
          'Encha os 6 espaços da party para liberar a conquista inicial de equipe.',
        achievementIds: ['yel-ach-full-team'],
      },
      {
        id: 'y1-s4c',
        title: 'Derrote o Rival na Rota 22 antes de ir para Pewter',
        description:
          'Ele usa Spearow (Nv. 9) e Eevee (Nv. 8). Vencer aqui influencia a evolução futura do Eevee!',
        isMissable: true,
        missableNote: 'Conquista perdível "Smell You Later!" se ir para Pewter sem derrotá-lo!',
        achievementIds: ['yel-ach-rival-r22'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 56,
        name: 'Mankey',
        types: ['Fighting'],
        location: 'Rota 22',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–5',
        rate: '10%',
        beginnerTip: 'Aprende Low Kick no Nv. 9 — vence Brock sozinho!',
        priority: 'essencial',
      },
      {
        pokemonId: 32,
        name: 'Nidoran♂',
        types: ['Poison'],
        location: 'Rota 22',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–6',
        rate: '35%',
        beginnerTip: 'Exclusivamente em Yellow aprende Double Kick já no Nv. 12 (contra Nv. 43 em Red/Blue!).',
        priority: 'essencial',
      },
      {
        pokemonId: 19,
        name: 'Rattata',
        types: ['Normal'],
        location: 'Rota 1 & Rota 22',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '55%',
        beginnerTip: 'Capture cedo para a Pokédex.',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: [
      'yel-ach-pokedex',
      'yel-ach-rival-r22',
      'yel-ach-full-team',
      'yel-ach-pika-mood-1',
      'yel-ach-pika-mood-2',
      'yel-ach-pika-mood-3',
      'yel-ach-pika-mood-5',
      'yel-ach-pika-catch',
      'yel-ach-pika-release',
      'yel-ach-pika-dance',
    ],
  },
  {
    id: 'yel-cap-02',
    number: '02',
    title: 'Viridian Forest & 1º Ginásio: Pewter (Brock)',
    regionArea: 'Viridian Forest → Pewter City',
    recommendedLevelRange: 'Nv. 9 – 13',
    summary:
      'Atravesse a Viridian Forest (em Yellow NÃO há Weedle, mas Pidgeotto raro Nv. 9 pode aparecer!), tome Poison Sting num Weedle/ou fale com Pikachu para status e conquiste a Boulder Badge contra Brock.',
    beginnerNote:
      'Dentro do Centro Pokémon de Pewter há um Jigglypuff cantando no canto: fale com ele e depois fale com Pikachu ("Jigglypuff Used Sing")!',
    missableAlerts: [
      'Fale com Pikachu enquanto estiver envenenado ("Better Bring Full Heal") antes de curar no Centro Pokémon!',
      'Em Pewter, lembre-se de falar com o Jigglypuff do Centro Pokémon e depois com Pikachu.',
    ],
    steps: [
      {
        id: 'y2-s1',
        title: 'Capture Caterpie na Viridian Forest',
        description:
          'Em Yellow, Butterfree já aprende Confusion no Nv. 10 — excelente ajuda inicial.',
      },
      {
        id: 'y2-s1b',
        title: 'Capture Pidgey na Viridian Forest',
        description:
          'Também ajuda contra os treinadores de insetos da floresta (Pidgeotto raro Nv. 9 também pode aparecer).',
      },
      {
        id: 'y2-s1c',
        title: 'Fale com Pikachu sob efeito de Poison ou Paralysis',
        description:
          'Se Pikachu sofrer status negativo na floresta, converse com ele no mapa antes de curar ("Better Bring Full Heal").',
        achievementIds: ['yel-ach-pika-status'],
      },
      {
        id: 'y2-s2',
        title: 'Fale com o Jigglypuff no Centro Pokémon de Pewter',
        description:
          'Converse com o Jigglypuff cantando no canto do Pokémon Center.',
      },
      {
        id: 'y2-s2b',
        title: 'Fale com Pikachu logo após a cena do Jigglypuff',
        description:
          'Converse com Pikachu imediatamente depois para registrar "Jigglypuff Used Sing".',
        achievementIds: ['yel-ach-pika-jiggly'],
      },
      {
        id: 'y2-s3',
        title: 'Derrote Brock para conquistar a Boulder Badge',
        description:
          'Com Mankey (Low Kick Nv. 9), Nidoran♂ (Double Kick Nv. 12) ou Butterfree (Confusion Nv. 10), Geodude 10 e Onix 12 caem facilmente.',
        achievementIds: ['yel-ach-brock'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 10,
        name: 'Caterpie',
        types: ['Bug'],
        location: 'Viridian Forest',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–6',
        rate: '35%',
        beginnerTip: 'Butterfree (Nv. 10) já aprende Confusion no Nv. 10 em Yellow!',
        priority: 'essencial',
      },
      {
        pokemonId: 16,
        name: 'Pidgey',
        types: ['Normal', 'Flying'],
        location: 'Viridian Forest',
        method: 'Grama Alta',
        levelRange: 'Nv. 4–7',
        rate: '35%',
        beginnerTip: 'Ajuda contra os insetos e na cobertura do time.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Brock',
      city: 'Pewter City',
      badgeName: 'Boulder Badge',
      specialty: 'Pedra (Rock)',
      recommendedLevel: 12,
      acePokemon: 'Onix (Nv. 12)',
      teamPokemon: [
        {
          pokemonId: 74,
          name: 'Geodude',
          level: 10,
          types: ['Rock', 'Ground'],
          moves: 'Tackle · Defense Curl',
          tip: 'Low Kick (Mankey) ou Double Kick (Nidoran) derrubam rápido.',
        },
        {
          pokemonId: 95,
          name: 'Onix',
          level: 12,
          types: ['Rock', 'Ground'],
          moves: 'Tackle · Screech · Bind · Bide',
          tip: 'Em Yellow ele tem 2 níveis a menos (Nv. 12). Ataque pesado ou especial derrota antes de Bide liberar.',
        },
      ],
      beginnerCounters: ['Mankey (Low Kick Nv. 9)', 'Nidoran♂/♀ (Double Kick Nv. 12)', 'Butterfree (Confusion Nv. 10)'],
      tactic:
        'Se escolheu usar só Pikachu por diversão, precisa de nível alto e Slam/Quick Attack — para qualquer jogador normal, Mankey ou Nidoran♂ resolvem em 2 turnos!',
    },
    relatedAchievementIds: [
      'yel-ach-brock',
      'yel-ach-pika-mood-4',
      'yel-ach-pika-mood-6',
      'yel-ach-pika-mood-8',
      'yel-ach-pika-mood-9',
      'yel-ach-pika-status',
      'yel-ach-pika-jiggly',
    ],
  },
  {
    id: 'yel-cap-03',
    number: '03',
    title: 'Mt. Moon (Jessie & James), Cerulean & Os 2 Primeiros Iniciais',
    regionArea: 'Rotas 3–4 → Mt. Moon → Cerulean → Rotas 24–25',
    recommendedLevelRange: 'Nv. 13 – 22',
    summary:
      'Compre o Magikarp ($500), capture Clefairy e Sandshrew no Mt. Moon, derrote Jessie & James no Mt. Moon usando APENAS Pikachu, pegue Bulbasaur de presente em Cerulean, Charmander na Rota 24, ajude Bill (conversa dupla com Pikachu!) e derrote Misty.',
    beginnerNote:
      'Para ganhar Bulbasaur de Melanie (casa à esquerda do Centro Pokémon de Cerulean), a amizade do Pikachu precisa estar ≥ 147! Truque clássico: use Potions no Pikachu no menu mesmo quando ele já estiver com HP cheio até ele sorrir/amar você!',
    missableAlerts: [
      'PERDÍVEL ("Prepare for Trouble!"): Na saída do Mt. Moon, Jessie & James desafiam você com Ekans, Meowth e Koffing (Nv. 14). Vença usando APENAS o Pikachu sem trocar de Pokémon!',
      'PERDÍVEL ("Surprised Pikachu Face"): Na casa do Bill (Rota 25), fale com o Pikachu enquanto Bill ainda é um Clefairy, ajude Bill a voltar ao normal e fale com o Pikachu novamente!',
    ],
    steps: [
      {
        id: 'y3-s1',
        title: 'Compre o Magikarp ($500) no Centro Pokémon da Rota 4',
        description:
          'Fale com o vendedor antes de entrar no Mt. Moon.',
        achievementIds: ['yel-ach-magikarp-scam'],
      },
      {
        id: 'y3-s1b',
        title: 'Capture Sandshrew no Mt. Moon ou Rota 4',
        description:
          'Ótima opção Terrestre antes da Diglett’s Cave.',
      },
      {
        id: 'y3-s1c',
        title: 'Capture 2 Clefairy no Mt. Moon',
        description:
          'Guarde uma Clefairy extra para trocar por Mr. Mime na casinha da Rota 2.',
      },
      {
        id: 'y3-s1d',
        title: 'Escolha entre Helix Fossil ou Dome Fossil no Mt. Moon',
        description:
          'Derrote o Super Nerd na sala final para escolher seu fóssil.',
        achievementIds: ['yel-ach-fossil'],
      },
      {
        id: 'y3-s2',
        title: 'Derrote Jessie & James no Mt. Moon SÓ com Pikachu',
        description:
          'Cure Pikachu e garanta nível 16–18 (ThunderShock + Quick Attack + Thunder Wave). Não envie nenhum outro Pokémon para o campo!',
        isMissable: true,
        missableNote: 'Se outro Pokémon entrar em batalha, a conquista falha!',
        achievementIds: ['yel-ach-jessie-mtmoon'],
      },
      {
        id: 'y3-s3',
        title: 'Receba Bulbasaur com Melanie em Cerulean (amizade ≥ 147)',
        description:
          'Casa à esquerda do Centro Pokémon. Dica: use Potions no Pikachu mesmo com HP cheio para subir a amizade!',
        achievementIds: ['yel-ach-gift-bulbasaur'],
      },
      {
        id: 'y3-s3b',
        title: 'Vença o Rival na entrada da Nugget Bridge',
        description:
          'Suba ao norte de Cerulean City com seu time curado.',
        achievementIds: ['yel-ach-rival-nugget'],
      },
      {
        id: 'y3-s3c',
        title: 'Receba o Charmander gratuito no platô da Rota 24',
        description:
          'Converse com o treinador parado acima da Nugget Bridge.',
        achievementIds: ['yel-ach-gift-charmander'],
      },
      {
        id: 'y3-s3d',
        title: 'Fale com Pikachu na casa do Bill antes de restaurá-lo',
        description:
          'Interaja com Pikachu enquanto Bill ainda estiver transformado em Clefairy.',
        isMissable: true,
        missableNote: 'Parte 1 da conquista perdível "Surprised Pikachu Face"!',
      },
      {
        id: 'y3-s3e',
        title: 'Restaure Bill no Sea Cottage e pegue o S.S. Ticket',
        description:
          'Use o computador para devolver a forma humana a Bill e receber a passagem do S.S. Anne.',
        isMissable: true,
        missableNote: 'Necessário antes de falar com Pikachu novamente para "Surprised Pikachu Face"!',
      },
      {
        id: 'y3-s3e-b',
        title: 'Fale com Pikachu novamente após restaurar Bill',
        description:
          'Converse com Pikachu logo depois de devolver a forma humana a Bill para concluir a conquista.',
        isMissable: true,
        missableNote: 'Parte 2 da conquista perdível "Surprised Pikachu Face"!',
        achievementIds: ['yel-ach-pika-bill'],
      },
      {
        id: 'y3-s4',
        title: 'Derrote Misty para conquistar a Cascade Badge',
        description:
          'Misty tem Staryu (18) e Starmie (21). Bulbasaur (Vine Whip Nv. 13) + Pikachu vencem tranquilamente.',
        achievementIds: ['yel-ach-misty'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 27,
        name: 'Sandshrew',
        types: ['Ground'],
        location: 'Mt. Moon & Rota 4',
        method: 'Grama Alta',
        levelRange: 'Nv. 8–12',
        rate: '15–25%',
        beginnerTip: 'Excelente opção terrestre antes da Diglett’s Cave.',
        priority: 'essencial',
      },
      {
        pokemonId: 35,
        name: 'Clefairy',
        types: ['Normal'],
        location: 'Mt. Moon',
        method: 'Grama Alta',
        levelRange: 'Nv. 9–12',
        rate: '4–12%',
        beginnerTip: 'Guarde uma para trocar por Mr. Mime na casinha da Rota 2!',
        priority: 'essencial',
      },
      {
        pokemonId: 1,
        name: 'Bulbasaur',
        types: ['Grass', 'Poison'],
        location: 'Cerulean City (Melanie)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 10',
        rate: '100% (Amizade ≥ 147)',
        beginnerTip: 'Use Potions no Pikachu no menu mesmo com HP cheio se Melanie ainda não entregar!',
        priority: 'essencial',
      },
      {
        pokemonId: 4,
        name: 'Charmander',
        types: ['Fire'],
        location: 'Rota 24 (Rapaz ao norte)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 10',
        rate: '100% (Presente)',
        beginnerTip: 'Fica no platô logo acima da Nugget Bridge.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Misty',
      city: 'Cerulean City',
      badgeName: 'Cascade Badge',
      specialty: 'Água (Water)',
      recommendedLevel: 21,
      acePokemon: 'Starmie (Nv. 21)',
      teamPokemon: [
        {
          pokemonId: 120,
          name: 'Staryu',
          level: 18,
          types: ['Water'],
          moves: 'Tackle · Water Gun',
          tip: 'Derrube rápido com Pikachu ou Bulbasaur.',
        },
        {
          pokemonId: 121,
          name: 'Starmie',
          level: 21,
          types: ['Water', 'Psychic'],
          moves: 'Tackle · Water Gun · Harden · BubbleBeam',
          tip: 'Starmie está no Nv. 21 em Yellow! Bulbasaur/Ivysaur resiste a BubbleBeam e acerta com Vine Whip.',
        },
      ],
      beginnerCounters: ['Bulbasaur / Ivysaur (Vine Whip)', 'Pikachu (ThunderShock / Thunderbolt se Nv. 26)', 'Oddish / Bellsprout (Rotas 24–25)'],
      tactic:
        'Pegue Bulbasaur com Melanie e suba alguns níveis na Rota 24–25 antes de enfrentar Misty: ele + Pikachu limpam o ginásio sem sustos.',
    },
    relatedAchievementIds: [
      'yel-ach-magikarp-scam',
      'yel-ach-fossil',
      'yel-ach-jessie-mtmoon',
      'yel-ach-misty',
      'yel-ach-rival-nugget',
      'yel-ach-gift-bulbasaur',
      'yel-ach-gift-charmander',
      'yel-ach-pika-mood-7',
      'yel-ach-pika-mood-10',
      'yel-ach-pika-mood-11',
      'yel-ach-pika-sleep',
      'yel-ach-pika-bill',
    ],
  },
  {
    id: 'yel-cap-04',
    number: '04',
    title: 'Vermilion, Lt. Surge (Só Raichu!) & Squirtle Squad',
    regionArea: 'Rotas 5–6 → Vermilion → S.S. Anne → Diglett’s Cave',
    recommendedLevelRange: 'Nv. 21 – 28',
    summary:
      'Desça para Vermilion, fale com a Clefairy do Fan Club e com o Pikachu para a conquista perdível, pesque e fale com Pikachu ("Buckethead"), pegue HM01 Cut no S.S. Anne, derrote o Raichu único (Nv. 28!) de Lt. Surge e receba Squirtle da Oficial Jenny!',
    beginnerNote:
      'Diferente de Red/Blue, Lt. Surge possui APENAS um Raichu Nv. 28 com Mega Punch/Mega Kick! Diglett ou Dugtrio (5% na Diglett’s Cave!) ou Sandslash vencem fácil, mas cuidado com Mega Kick físico.',
    missableAlerts: [
      'PERDÍVEL ("Clefairy Used Attract"): Ao visitar o Pokémon Fan Club pela primeira vez (para o Bike Voucher), interaja com a Clefairy à esquerda e fale com Pikachu antes de sair!',
      'Lembre-se de usar uma Vara de Pesca depois de pegar a Old Rod em Vermilion e falar com Pikachu ("Buckethead").',
    ],
    steps: [
      {
        id: 'y4-s1',
        title: 'Interaja com a Clefairy do Pokémon Fan Club',
        description:
          'Na sua primeira visita ao Pokémon Fan Club de Vermilion, fale com a Clefairy à esquerda.',
        isMissable: true,
        missableNote: 'Parte 1 da conquista perdível "Clefairy Used Attract"!',
      },
      {
        id: 'y4-s1-b',
        title: 'Fale com Pikachu antes de sair do Fan Club',
        description:
          'Converse com Pikachu logo após interagir com a Clefairy para liberar "Clefairy Used Attract".',
        isMissable: true,
        missableNote: 'Conquista perdível "Clefairy Used Attract"!',
        achievementIds: ['yel-ach-pika-fanclub'],
      },
      {
        id: 'y4-s1b',
        title: 'Pegue o Bike Voucher no Pokémon Fan Club',
        description:
          'Ouça a história do Presidente do Fan Club para receber o vale-bicicleta.',
      },
      {
        id: 'y4-s1c',
        title: 'Pegue a Old Rod em Vermilion City',
        description:
          'Visite a casa do pescador ao lado do Centro Pokémon.',
      },
      {
        id: 'y4-s1d',
        title: 'Pesque com a Old Rod em qualquer água',
        description:
          'Use a vara de pesca recém-recebida pelo menos uma vez antes de conversar com Pikachu.',
      },
      {
        id: 'y4-s1d-b',
        title: 'Fale com Pikachu após pescar ("Buckethead")',
        description:
          'Converse com Pikachu logo depois de usar a vara de pesca para liberar a conquista "Buckethead".',
        achievementIds: ['yel-ach-pika-bucket'],
      },
      {
        id: 'y4-s2',
        title: 'Derrote o Rival no corredor do S.S. Anne',
        description:
          'Time dele: Spearow 19, Rattata 16, Sandshrew 18 e Eevee 20.',
        achievementIds: ['yel-ach-rival-ssanne'],
      },
      {
        id: 'y4-s2b',
        title: 'Ajude o Capitão do S.S. Anne para receber o HM01 Cut',
        description:
          'Entre na cabine do Capitão ao final do corredor para pegar o HM01.',
      },
      {
        id: 'y4-s3',
        title: 'Capture Diglett na Diglett’s Cave',
        description:
          'Diglett aprende Dig cedo e facilita a batalha contra o Raichu de Lt. Surge.',
      },
      {
        id: 'y4-s3b',
        title: 'Pegue o HM05 Flash na guarita da Rota 2',
        description:
          'Atravesse a Diglett’s Cave até a Rota 2 e converse com o assistente do Prof. Oak.',
      },
      {
        id: 'y4-s3c',
        title: 'Faça a troca Clefairy → Mr. Mime na Rota 2',
        description:
          'Em Yellow pede Clefairy (e não Abra!) para liberar "It\'s Mr. Mime Time!".',
        achievementIds: ['yel-ach-trade-mrmime'],
      },
      {
        id: 'y4-s4',
        title: 'Derrote Lt. Surge (Raichu Nv. 28) pela Thunder Badge',
        description:
          'Cuidado com Mega Punch/Mega Kick físicos do Raichu — Diglett/Dugtrio ou Sandslash resolvem rápido.',
        achievementIds: ['yel-ach-surge'],
      },
      {
        id: 'y4-s4b',
        title: 'Receba o Squirtle (Nv. 10) com a Oficial Jenny em Vermilion',
        description:
          'Após vencer Lt. Surge, fale com a Oficial Jenny no centro da cidade.',
        achievementIds: ['yel-ach-gift-squirtle'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 7,
        name: 'Squirtle',
        types: ['Water'],
        location: 'Vermilion City (Oficial Jenny após Lt. Surge)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 10',
        rate: '100% (Presente)',
        beginnerTip: 'Completa o trio de Kanto junto de Pikachu, Bulbasaur e Charmander!',
        priority: 'essencial',
      },
      {
        pokemonId: 50,
        name: 'Diglett',
        types: ['Ground'],
        location: 'Diglett’s Cave',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–22',
        rate: '95%',
        beginnerTip: 'Usa Dig contra o Raichu Nv. 28 de Lt. Surge.',
        priority: 'essencial',
      },
      {
        pokemonId: 122,
        name: 'Mr. Mime',
        types: ['Psychic'],
        location: 'Rota 2 (Troca: Clefairy → Mr. Mime)',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível',
        rate: 'Troca única',
        beginnerTip: 'Em Yellow pede Clefairy (e não Abra)!',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Lt. Surge',
      city: 'Vermilion City',
      badgeName: 'Thunder Badge',
      specialty: 'Elétrico (Electric)',
      recommendedLevel: 26,
      acePokemon: 'Raichu (Nv. 28)',
      teamPokemon: [
        {
          pokemonId: 26,
          name: 'Raichu',
          level: 28,
          types: ['Electric'],
          moves: 'Thunderbolt · Growl · Mega Punch · Mega Kick',
          tip: 'Em Yellow é o ÚNICO Pokémon de Lt. Surge! Cuidado porque Mega Punch/Mega Kick causam dano físico alto até em Diglett/Sandshrew — use Sand Attack ou vença rápido com Dig!',
        },
      ],
      beginnerCounters: ['Diglett / Dugtrio (Dig Nv. 19)', 'Sandslash / Graveler', 'Nidoking / Nidoqueen'],
      tactic:
        'Se achar um Dugtrio Nv. 29–31 raro na Diglett’s Cave (5%), ele derrota o Raichu Nv. 28 de Surge em 1 único Dig/Earthquake!',
    },
    relatedAchievementIds: [
      'yel-ach-rival-ssanne',
      'yel-ach-surge',
      'yel-ach-gift-squirtle',
      'yel-ach-trade-mrmime',
      'yel-ach-pika-mood-13',
      'yel-ach-pika-mood-14',
      'yel-ach-pika-bucket',
      'yel-ach-pika-fanclub',
    ],
  },
  {
    id: 'yel-cap-05',
    number: '05',
    title: 'Rock Tunnel (Sem Flash!) & 4º Ginásio: Celadon (Erika)',
    regionArea: 'Rotas 9–10 → Rock Tunnel → Celadon City',
    recommendedLevelRange: 'Nv. 26 – 32',
    summary:
      'Pegue a Bicycle em Cerulean, atravesse o Rock Tunnel DA ROTA 9 ATÉ LAVENDER SEM USAR FLASH ("Who Needs Flash?"), chegue a Celadon City, evolua seu time com Eevee/Thunderbolt no Pikachu e derrote Erika!',
    beginnerNote:
      'Em Pokémon Yellow, Pikachu aprende Thunderbolt no Nv. 26! Fale com ele logo após aprender Thunderbolt (ou Thunder) para ganhar a conquista perdível "Signature Move", e tente usar uma Thunder Stone nele ("No need for the B Button")!',
    missableAlerts: [
      'PERDÍVEL ("Signature Move"): Quando Pikachu aprender Thunderbolt (Nv. 26) ou Thunder (Nv. 41 / TM25), converse com ele no mapa imediatamente!',
      'Desafio do Rock Tunnel ("Who Needs Flash?"): Atravesse da entrada da Rota 9 até sair em Lavender Town sem usar HM05 Flash nenhuma vez!',
    ],
    steps: [
      {
        id: 'y5-s1',
        title: 'Troque o Bike Voucher pela Bicycle em Cerulean City',
        description:
          'Retorne rapidamente à loja de bicicletas antes de partir para o Rock Tunnel.',
      },
      {
        id: 'y5-s1b',
        title: 'Atravesse o Rock Tunnel da Rota 9 até Lavender SEM usar Flash',
        description:
          'Você consegue enxergar o contorno das paredes no escuro na Gen 1 — siga sem ativar Flash para "Who Needs Flash?"!',
        achievementIds: ['yel-ach-rock-tunnel-noflash'],
      },
      {
        id: 'y5-s2',
        title: 'Pegue o Eevee gratuito (Nv. 25) na Celadon Mansion',
        description:
          'Entre pela porta dos fundos do prédio e suba até a cobertura.',
      },
      {
        id: 'y5-s2b',
        title: 'Tente usar uma Thunder Stone no Pikachu',
        description:
          'Compre uma Thunder Stone na Loja de Departamentos e tente aplicar no Pikachu ("No need for the B Button").',
        achievementIds: ['yel-ach-pika-thunderstone'],
      },
      {
        id: 'y5-s2c',
        title: 'Fale com Pikachu após ele aprender Thunderbolt (Nv. 26)',
        description:
          'Assim que ele aprender Thunderbolt (ou Thunder no Nv. 41 / TM25), converse com ele no mapa imediatamente.',
        isMissable: true,
        missableNote: 'Conquista perdível "Signature Move"!',
        achievementIds: ['yel-ach-pika-thunder'],
      },
      {
        id: 'y5-s3',
        title: 'Pegue o HM02 Fly na casinha da Rota 16',
        description:
          'Corte o arbusto a oeste de Celadon City para entrar na casa secreta.',
      },
      {
        id: 'y5-s3b',
        title: 'Resgate Vulpix no Game Corner de Celadon',
        description:
          'Vulpix custa 1.000 fichas no cassino (única forma de obtê-lo em Yellow).',
      },
      {
        id: 'y5-s3c',
        title: 'Derrote Erika para conquistar a Rainbow Badge',
        description:
          'Time dela: Tangela (Nv. 30), Weepinbell (Nv. 32) e Gloom (Nv. 32).',
        achievementIds: ['yel-ach-erika'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 133,
        name: 'Eevee',
        types: ['Normal'],
        location: 'Celadon Mansion',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: '100% (Único)',
        beginnerTip: 'Vaporeon ou Flareon complementam muito bem o trio de iniciais + Pikachu.',
        priority: 'essencial',
      },
      {
        pokemonId: 37,
        name: 'Vulpix',
        types: ['Fire'],
        location: 'Celadon Game Corner',
        method: 'Game Corner',
        levelRange: 'Nv. 18',
        rate: '1.000 fichas',
        beginnerTip: 'Única forma de pegar Vulpix em Yellow!',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Erika',
      city: 'Celadon City',
      badgeName: 'Rainbow Badge',
      specialty: 'Planta (Grass)',
      recommendedLevel: 32,
      acePokemon: 'Gloom (Nv. 32)',
      teamPokemon: [
        {
          pokemonId: 114,
          name: 'Tangela',
          level: 30,
          types: ['Grass'],
          moves: 'Constrict · Bind · Vine Whip · Mega Drain',
          tip: 'Fogo ou Voador vencem rápido.',
        },
        {
          pokemonId: 70,
          name: 'Weepinbell',
          level: 32,
          types: ['Grass', 'Poison'],
          moves: 'Acid · Razor Leaf · Stun Spore · Sleep Powder',
          tip: 'Charmeleon, Fearow ou Mr. Mime vencem sem sustos.',
        },
        {
          pokemonId: 44,
          name: 'Gloom',
          level: 32,
          types: ['Grass', 'Poison'],
          moves: 'Acid · Petal Dance · Stun Spore · Sleep Powder',
          tip: 'Derrube com Charmeleon/Charizard ou golpes Voadores/Psíquicos.',
        },
      ],
      beginnerCounters: ['Charmeleon / Charizard', 'Vulpix / Flareon', 'Fearow / Pidgeotto / Kadabra'],
      tactic:
        'Em Yellow Erika usa as evoluções médias no Nv. 30–32. Charmeleon com Ember/Flamethrower ou Fearow com Fury Attack/Fly resolvem em poucos turnos.',
    },
    relatedAchievementIds: [
      'yel-ach-rock-tunnel-noflash',
      'yel-ach-erika',
      'yel-ach-pika-mood-12',
      'yel-ach-pika-mood-15',
      'yel-ach-pika-mood-16',
      'yel-ach-pika-thunderstone',
      'yel-ach-pika-thunder',
    ],
  },
  {
    id: 'yel-cap-06',
    number: '06',
    title: 'Hideout & Pokémon Tower (Jessie & James Só de Pikachu!)',
    regionArea: 'Celadon Rocket Hideout → Pokémon Tower → Rota 5 (Machoke) → Snorlax',
    recommendedLevelRange: 'Nv. 28 – 35',
    summary:
      'Invada o Esconderijo Rocket de Celadon e a Pokémon Tower! Em AMBOS os locais você enfrenta Jessie & James e precisa vencê-los usando APENAS o Pikachu para as conquistas perdíveis. Também capture Cubone para trocar por Machoke (→ Machamp!) na Rota 5 e acorde os dois Snorlax!',
    beginnerNote:
      'Dentro da Pokémon Tower fale com o Pikachu para a conquista "Scared of Ghosts"! Para Jessie & James, mantenha Pikachu com Nv. 28–33, Thunderbolt e Quick Attack.',
    missableAlerts: [
      'PERDÍVEL ("Make it Double!"): Derrote Jessie & James no Esconderijo Rocket de Celadon usando APENAS o Pikachu!',
      'PERDÍVEL ("Unite All Peoples Within Our Nation"): Derrote Jessie & James no topo da Pokémon Tower usando APENAS o Pikachu!',
      'PERDÍVEL ("The Sleeper Awakens"): Salve antes dos dois Snorlax (Rotas 12 e 16)!',
    ],
    steps: [
      {
        id: 'y6-s1',
        title: 'Derrote Jessie & James no Esconderijo Rocket SÓ com Pikachu',
        description:
          'Antes da sala de Giovanni no B4F, eles usam Koffing, Meowth e Ekans (Nv. 25). Não troque de Pokémon!',
        isMissable: true,
        missableNote: 'Conquista perdível "Make it Double!"!',
        achievementIds: ['yel-ach-jessie-hideout'],
      },
      {
        id: 'y6-s1b',
        title: 'Derrote Giovanni no Esconderijo Rocket',
        description:
          'Enfrente o líder da Equipe Rocket no subsolo B4F.',
        achievementIds: ['yel-ach-hideout-clear'],
      },
      {
        id: 'y6-s1c',
        title: 'Pegue o Silph Scope derrubado por Giovanni',
        description:
          'Item essencial para identificar os fantasmas da Pokémon Tower.',
      },
      {
        id: 'y6-s2',
        title: 'Vença o Rival no 2º andar da Pokémon Tower',
        description:
          'Suba a torre de Lavender com seu time recuperado.',
        achievementIds: ['yel-ach-rival-tower'],
      },
      {
        id: 'y6-s2b',
        title: 'Fale com Pikachu dentro da Pokémon Tower',
        description:
          'Converse com seu Pikachu assustado dentro da torre para liberar "Scared of Ghosts".',
        achievementIds: ['yel-ach-pika-ghost'],
      },
      {
        id: 'y6-s2c',
        title: 'Capture 2 Cubone na Pokémon Tower',
        description:
          'Guarde um dos Cubone para trocar por Machoke na passagem subterrânea da Rota 5.',
      },
      {
        id: 'y6-s2d',
        title: 'Faça a troca Cubone → Machoke na Rota 5',
        description:
          'O Machoke recebido evolui imediatamente para Machamp após a troca!',
        achievementIds: ['yel-ach-trade-machoke'],
      },
      {
        id: 'y6-s2e',
        title: 'Derrote o fantasma de Marowak no 6º andar da Torre',
        description:
          'Use o Silph Scope para revelar o espírito e liberar a escada para o último andar.',
        achievementIds: ['yel-ach-tower-ghost'],
      },
      {
        id: 'y6-s2f',
        title: 'Derrote Jessie & James no 7º andar da Torre SÓ com Pikachu',
        description:
          'Eles têm Meowth, Arbok e Weezing (Nv. 27). Vença sem colocar outro Pokémon em campo!',
        isMissable: true,
        missableNote: 'Conquista perdível "Unite All Peoples Within Our Nation"!',
        achievementIds: ['yel-ach-jessie-tower'],
      },
      {
        id: 'y6-s3',
        title: 'Resgate Mr. Fuji no topo da Pokémon Tower',
        description:
          'Fale com ele no 7º andar após derrotar Jessie & James.',
      },
      {
        id: 'y6-s3b',
        title: 'Receba a Poké Flute na casa de Mr. Fuji',
        description:
          'Converse com Mr. Fuji em Lavender Town para receber a flauta.',
      },
      {
        id: 'y6-s3c',
        title: 'Salve e capture o Snorlax da Rota 12',
        description:
          'Salve manualmente antes de tocar a Poké Flute na frente do Snorlax Nv. 30.',
        isMissable: true,
        missableNote: 'Existem apenas 2 Snorlax no jogo!',
        achievementIds: ['yel-ach-snorlax'],
      },
      {
        id: 'y6-s3d',
        title: 'Salve e capture o Snorlax da Rota 16',
        description:
          'Salve manualmente antes de acordar o Snorlax Nv. 30 a oeste de Celadon.',
        isMissable: true,
        missableNote: 'Existem apenas 2 Snorlax no jogo!',
        achievementIds: ['yel-ach-snorlax'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 104,
        name: 'Cubone',
        types: ['Ground'],
        location: 'Pokémon Tower',
        method: 'Grama Alta',
        levelRange: 'Nv. 18–24',
        rate: '10–15%',
        beginnerTip: 'Troque um Cubone por Machoke na passagem da Rota 5 para ter Machamp imediatamente!',
        priority: 'essencial',
      },
      {
        pokemonId: 68,
        name: 'Machamp (via Troca)',
        types: ['Fighting'],
        location: 'Rota 5 (Troca: Cubone → Machoke)',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível',
        rate: 'Troca única',
        beginnerTip: 'Machoke evolui na hora ao concluir a troca!',
        priority: 'essencial',
      },
      {
        pokemonId: 143,
        name: 'Snorlax',
        types: ['Normal'],
        location: 'Rotas 12 & 16',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 30',
        rate: '2 únicos',
        beginnerTip: 'Essencial contra Sabrina!',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: [
      'yel-ach-jessie-hideout',
      'yel-ach-hideout-clear',
      'yel-ach-rival-tower',
      'yel-ach-tower-ghost',
      'yel-ach-jessie-tower',
      'yel-ach-snorlax',
      'yel-ach-trade-machoke',
      'yel-ach-pika-ghost',
    ],
  },
  {
    id: 'yel-cap-07',
    number: '07',
    title: 'Maratona Rotas 12–15, Safari Perfectionist & 5º Ginásio (Koga)',
    regionArea: 'Rotas 12–15 → Fuchsia City → Safari Zone',
    recommendedLevelRange: 'Nv. 38 – 50',
    summary:
      'Cuidado duplo em Yellow! A maratona das Rotas 12–15 exige derrotar TODOS os treinadores de lá em UMA SESSÃO sem sair da área, o Safari tem o desafio dos 209 passos restantes para HM03 Surf, e Koga salta para o Nv. 50 (Venonat 44/46/48 + Venomoth 50)!',
    beginnerNote:
      'Se preferir não enfrentar Koga Nv. 50 agora, você pode ir para Saffron (Silph Co. e Sabrina depois) — mas note que Koga usa apenas Venonat e Venomoth em Yellow, super frágeis contra Charizard (Flamethrower) ou Fearow/Pidgeot/Alakazam!',
    missableAlerts: [
      'PERDÍVEL ("The Long Way Gauntlet"): Entre nas Rotas 12–15 (abaixo de Lavender, após Snorlax da Rota 12) equipado com bastante Potions/Ether e derrote TODOS os treinadores das Rotas 12, 13, 14 e 15 sem cruzar nenhuma guarita nem usar Fly até terminar!',
      'Desafio do Safari ("Safari Perfectionist"): Alcance o NPC da Secret House (HM03 Surf) restando ≥ 209 passos!',
    ],
    steps: [
      {
        id: 'y7-s1',
        title: 'Capture Farfetch’d selvagem nas Rotas 12–13',
        description:
          'Exclusivo de Pokémon Yellow como encontro selvagem na grama alta.',
      },
      {
        id: 'y7-s1b',
        title: 'Conclua a maratona das Rotas 12–15 em 1 sessão',
        description:
          'Derrote todos os treinadores das Rotas 12, 13, 14 e 15 sem cruzar guaritas nem usar Fly ("The Long Way Gauntlet").',
        isMissable: true,
        missableNote: 'Sair para curar no meio trava a conquista se você já venceu os primeiros!',
        achievementIds: ['yel-ach-gauntlet-12-15'],
      },
      {
        id: 'y7-s2',
        title: 'Chegue ao HM03 Surf no Safari com ≥ 209 passos restantes',
        description:
          'Siga direto sem desvios: Central → Área 1 Leste → Área 2 Norte → Área 3 Oeste → Secret House.',
        achievementIds: ['yel-ach-safari-209'],
      },
      {
        id: 'y7-s3',
        title: 'Pegue a Gold Teeth na Área 3 da Safari Zone',
        description:
          'Recolha a dentadura no chão perto da Secret House.',
      },
      {
        id: 'y7-s3b',
        title: 'Entregue a Gold Teeth ao Warden (HM04 Strength)',
        description:
          'Retorne à casa do Warden em Fuchsia City para receber o HM04 Strength.',
      },
      {
        id: 'y7-s3c',
        title: 'Capture Scyther na Safari Zone',
        description:
          'Em outra visita ao Safari, garanta Scyther (4–5%) para a Pokédex de Yellow.',
      },
      {
        id: 'y7-s3c-b',
        title: 'Capture Pinsir na Safari Zone',
        description:
          'Capture Pinsir (4–5%) na Safari Zone sem precisar gastar fichas no Game Corner.',
      },
      {
        id: 'y7-s3c-c',
        title: 'Capture Kangaskhan na Safari Zone',
        description:
          'Garanta Kangaskhan na Safari Zone (também necessário para troca por Muk em Cinnabar).',
      },
      {
        id: 'y7-s3c-d',
        title: 'Capture Chansey na Safari Zone',
        description:
          'Encontro raro dentro da Safari Zone — útil para completar a Pokédex.',
      },
      {
        id: 'y7-s3c-e',
        title: 'Capture Tauros na Safari Zone',
        description:
          'Excelente atacante físico e encontro raro na Safari Zone.',
      },
      {
        id: 'y7-s3c-f',
        title: 'Capture Tangela na Safari Zone',
        description:
          'Garanta Tangela na Safari Zone para a troca por Parasect na guarita da Rota 18.',
      },
      {
        id: 'y7-s3d',
        title: 'Faça a troca Tangela → Parasect na guarita da Rota 18',
        description:
          'Suba ao 2º andar da guarita para trocar o Tangela da Safari Zone por Parasect.',
        achievementIds: ['yel-ach-trade-parasect'],
      },
      {
        id: 'y7-s3e',
        title: 'Derrote Koga para conquistar a Soul Badge',
        description:
          'Time dele: Venonat (44/46/48) e Venomoth (50) — Fogo, Voador e Psíquico vencem com facilidade.',
        achievementIds: ['yel-ach-koga'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 83,
        name: 'Farfetch’d',
        types: ['Normal', 'Flying'],
        location: 'Rotas 12 & 13 (Selvagem em Yellow)',
        method: 'Grama Alta',
        levelRange: 'Nv. 24–31',
        rate: '5–15%',
        beginnerTip: 'Selvagem apenas em Pokémon Yellow!',
        priority: 'essencial',
      },
      {
        pokemonId: 123,
        name: 'Scyther',
        types: ['Bug', 'Flying'],
        location: 'Safari Zone',
        method: 'Safari Zone',
        levelRange: 'Nv. 25–30',
        rate: '4–5%',
        beginnerTip: 'Junto com Pinsir, ambos existem no Safari de Yellow!',
        priority: 'raro',
      },
      {
        pokemonId: 127,
        name: 'Pinsir',
        types: ['Bug'],
        location: 'Safari Zone',
        method: 'Safari Zone',
        levelRange: 'Nv. 25–30',
        rate: '4–5%',
        beginnerTip: 'Capture no Safari sem gastar 6.500 fichas no cassino.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Koga',
      city: 'Fuchsia City',
      badgeName: 'Soul Badge',
      specialty: 'Veneno / Inseto (Poison / Bug)',
      recommendedLevel: 46,
      acePokemon: 'Venomoth (Nv. 50)',
      teamPokemon: [
        {
          pokemonId: 48,
          name: 'Venonat',
          level: 44,
          types: ['Bug', 'Poison'],
          moves: 'Tackle · Sleep Powder · Toxic · Psychic',
          tip: 'Cuidado com Sleep Powder + Psychic!',
        },
        {
          pokemonId: 48,
          name: 'Venonat',
          level: 46,
          types: ['Bug', 'Poison'],
          moves: 'Supersonic · Confusion · Toxic · Psychic',
          tip: 'Fogo ou Voador derruba em 1 golpe.',
        },
        {
          pokemonId: 48,
          name: 'Venonat',
          level: 48,
          types: ['Bug', 'Poison'],
          moves: 'Tackle · Toxic · Double-Edge · Psychic',
          tip: 'Apesar do nível 48, os stats base de Venonat são baixos.',
        },
        {
          pokemonId: 49,
          name: 'Venomoth',
          level: 50,
          types: ['Bug', 'Poison'],
          moves: 'Double Team · Leech Life · Toxic · Psychic',
          tip: 'Derrube rápido com Charizard, Arcanine, Fearow ou Mr. Mime/Kadabra antes que acumule Double Team!',
        },
      ],
      beginnerCounters: ['Charizard / Arcanine / Ninetales (Flamethrower)', 'Fearow / Dodrio / Pidgeot (Drill Peck / Fly)', 'Mr. Mime / Kadabra / Alakazam (Psychic)'],
      tactic:
        'Apesar dos níveis altos (44–50), os 4 Pokémon são da família Venonat: golpes de Fogo, Voador e Psíquico vencem com enorme facilidade.',
    },
    relatedAchievementIds: [
      'yel-ach-safari-209',
      'yel-ach-gauntlet-12-15',
      'yel-ach-koga',
      'yel-ach-trade-parasect',
      'yel-ach-pika-mood-17',
      'yel-ach-pika-mood-18',
    ],
  },
  {
    id: 'yel-cap-08',
    number: '08',
    title: 'Silph Co. (Jessie & James), Dojo & 6º Ginásio: Saffron (Sabrina)',
    regionArea: 'Saffron City → Silph Co. → Dojo → Ginásio de Saffron',
    recommendedLevelRange: 'Nv. 44 – 50',
    summary:
      'Infiltre a Silph Co., derrote o Rival e pegue Lapras (Nv. 15) no 7F, vença a última aparição de Jessie & James no 11F usando APENAS o Pikachu ("Denounce the Evils of Truth and Love"), ganhe a Master Ball de Giovanni, escolha Hitmon no Dojo e enfrente Sabrina (Abra/Kadabra/Alakazam todos Nv. 50!).',
    beginnerNote:
      'Na Silph Co., Jessie & James usam Weezing, Arbok e Meowth Nv. 31 logo antes da sala de Giovanni! Deixe seu Pikachu na frente com Thunderbolt e leve Potions/Revive caso falhe.',
    missableAlerts: [
      'PERDÍVEL ("Denounce the Evils of Truth and Love"): Derrote Jessie & James no 11º andar da Silph Co. usando APENAS o Pikachu!',
    ],
    steps: [
      {
        id: 'y8-s1',
        title: 'Derrote o Rival no 7º andar da Silph Co.',
        description:
          'Time dele: Sandslash, Cloyster/Ninetales/Magneton, Exeggutor, Kadabra e a evolução do Eevee.',
        achievementIds: ['yel-ach-rival-silph'],
      },
      {
        id: 'y8-s1b',
        title: 'Pegue o Lapras gratuito (Nv. 15) no 7F da Silph Co.',
        description:
          'Converse com o funcionário ao lado do Rival após a batalha.',
      },
      {
        id: 'y8-s1c',
        title: 'Derrote Jessie & James no 11F da Silph Co. SÓ com Pikachu',
        description:
          'Eles usam Weezing, Arbok e Meowth (Nv. 31) logo antes da sala de Giovanni.',
        isMissable: true,
        missableNote: 'Última batalha contra Jessie & James ("Denounce the Evils of Truth and Love")!',
        achievementIds: ['yel-ach-jessie-silph'],
      },
      {
        id: 'y8-s1d',
        title: 'Derrote Giovanni no 11º andar da Silph Co.',
        description:
          'Entre na sala final do presidente e expulse a Equipe Rocket de Saffron.',
        achievementIds: ['yel-ach-silph-clear'],
      },
      {
        id: 'y8-s1e',
        title: 'Receba a Master Ball do Presidente da Silph Co.',
        description:
          'Fale com o Presidente após vencer Giovanni.',
      },
      {
        id: 'y8-s2',
        title: 'Escolha Hitmonlee ou Hitmonchan no Fighting Dojo',
        description:
          'Derrote o mestre do Dojo ao lado do Ginásio de Saffron e escolha seu lutador.',
        achievementIds: ['yel-ach-dojo'],
      },
      {
        id: 'y8-s2b',
        title: 'Derrote Sabrina para conquistar a Marsh Badge',
        description:
          'Abra 50 (só Flash!), Kadabra 50 e Alakazam 50 — use golpes físicos fortes (Snorlax, Dugtrio, Tauros, Gyarados).',
        achievementIds: ['yel-ach-sabrina'],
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
        beginnerTip: 'Excelente usuário de Surf e Ice Beam.',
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
        beginnerTip: 'Complementa a Pokédex de Yellow.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Sabrina',
      city: 'Saffron City',
      badgeName: 'Marsh Badge',
      specialty: 'Psíquico (Psychic)',
      recommendedLevel: 48,
      acePokemon: 'Alakazam (Nv. 50)',
      teamPokemon: [
        {
          pokemonId: 63,
          name: 'Abra',
          level: 50,
          types: ['Psychic'],
          moves: 'Flash',
          tip: 'Em Yellow ele só conhece Flash! Turno grátis para montar buff ou nocautear.',
        },
        {
          pokemonId: 64,
          name: 'Kadabra',
          level: 50,
          types: ['Psychic'],
          moves: 'Psychic · Psywave · Recover · Kinesis',
          tip: 'Defesa física baixíssima — Body Slam/Earthquake/Slash dão 1 hit KO!',
        },
        {
          pokemonId: 65,
          name: 'Alakazam',
          level: 50,
          types: ['Psychic'],
          moves: 'Psychic · Psywave · Recover · Reflect',
          tip: 'Não dê chance de usar Recover/Reflect: use Snorlax, Tauros ou Dugtrio rápido.',
        },
      ],
      beginnerCounters: ['Snorlax (Body Slam / Hyper Beam)', 'Dugtrio (Earthquake / Slash)', 'Tauros / Gyarados / Nidoking'],
      tactic:
        'Use o Abra Nv. 50 inicial (que só tem Flash!) para posicionar seu atacante físico mais forte ou usar X Speed/direto no Alakazam antes do Psychic.',
    },
    relatedAchievementIds: [
      'yel-ach-rival-silph',
      'yel-ach-jessie-silph',
      'yel-ach-silph-clear',
      'yel-ach-dojo',
      'yel-ach-sabrina',
      'yel-ach-trade-dugtrio',
    ],
  },
  {
    id: 'yel-cap-09',
    number: '09',
    title: 'Seafoam Islands, Cinnabar & 7º Ginásio (Blaine)',
    regionArea: 'Rotas 19–20 → Seafoam Islands → Cinnabar Island',
    recommendedLevelRange: 'Nv. 48 – 54',
    summary:
      'Capture Articuno (Nv. 50) na Seafoam Islands, explore a Pokémon Mansion em Cinnabar (em Yellow tem Growlithe/Ditto e NÃO tem Koffing nem Magmar!), faça as 3 trocas de Cinnabar (Muk, Dewgong e Rhydon!), reviva seus Fósseis e enfrente o Blaine (Ninetales 48, Rapidash 50, Arcanine 54)!',
    beginnerNote:
      'Em Pokémon Yellow, as 3 trocas do laboratório de Cinnabar mudam completamente: Kangaskhan → Muk, Growlithe → Dewgong e Golduck → Rhydon!',
    missableAlerts: [
      'PERDÍVEL: Salve antes de Articuno (Nv. 50) na Seafoam Islands!',
    ],
    steps: [
      {
        id: 'y9-s1',
        title: 'Resolva o enigma das pedras com Strength na Seafoam Islands',
        description:
          'Empurre as pedras nos buracos para bloquear a correnteza do subsolo.',
      },
      {
        id: 'y9-s1b',
        title: 'Salve e capture Articuno (Nv. 50) na Seafoam Islands',
        description:
          'Salve manualmente antes de interagir com o lendário no B4F.',
        isMissable: true,
        missableNote: 'Salve antes de clicar no Articuno!',
      },
      {
        id: 'y9-s2',
        title: 'Capture Growlithe na Cinnabar Mansion',
        description:
          'Guarde um Growlithe para a troca por Dewgong no laboratório de Cinnabar.',
      },
      {
        id: 'y9-s2b',
        title: 'Pegue a Secret Key na Cinnabar Mansion',
        description:
          'Acione as estátuas para abrir o caminho até a chave do ginásio de Blaine.',
      },
      {
        id: 'y9-s2c',
        title: 'Reviva o Helix ou Dome Fossil no Cinnabar Lab',
        description:
          'Entregue o fóssil escolhido no Mt. Moon ao cientista na sala dos fundos do laboratório.',
      },
      {
        id: 'y9-s2c-b',
        title: 'Reviva o Old Amber (Aerodactyl) no Cinnabar Lab',
        description:
          'Entregue o Old Amber (pego atrás do Museu de Pewter) ao cientista no fundo do laboratório.',
      },
      {
        id: 'y9-s2d',
        title: 'Faça a troca Kangaskhan → Muk no Cinnabar Lab',
        description:
          'Troca exclusiva de Pokémon Yellow no laboratório.',
        achievementIds: ['yel-ach-trade-muk'],
      },
      {
        id: 'y9-s2e',
        title: 'Faça a troca Growlithe → Dewgong no Cinnabar Lab',
        description:
          'Use o Growlithe capturado na Cinnabar Mansion.',
        achievementIds: ['yel-ach-trade-dewgong'],
      },
      {
        id: 'y9-s2f',
        title: 'Faça a troca Golduck → Rhydon no Cinnabar Lab',
        description:
          'Conclui as 3 trocas exclusivas do Cinnabar Lab em Yellow.',
        achievementIds: ['yel-ach-trade-rhydon'],
      },
      {
        id: 'y9-s3',
        title: 'Responda às perguntas das máquinas no Ginásio de Cinnabar',
        description:
          'Gabarito: YES, NO, NO, NO, YES, NO.',
      },
      {
        id: 'y9-s3b',
        title: 'Derrote Blaine para conquistar a Volcano Badge',
        description:
          'Blaine usa Ninetales (48), Rapidash (50) e Arcanine (54).',
        achievementIds: ['yel-ach-blaine'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 58,
        name: 'Growlithe',
        types: ['Fire'],
        location: 'Pokémon Mansion',
        method: 'Grama Alta',
        levelRange: 'Nv. 26–38',
        rate: '15%',
        beginnerTip: 'Em Yellow aparece na Mansion e é pedido na troca por Dewgong!',
        priority: 'essencial',
      },
      {
        pokemonId: 144,
        name: 'Articuno',
        types: ['Ice', 'Flying'],
        location: 'Seafoam Islands (B4F)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: '100% (Único)',
        beginnerTip: 'Salve antes de enfrentar!',
        priority: 'lendario',
      },
    ],
    gymStrategy: {
      leader: 'Blaine',
      city: 'Cinnabar Island',
      badgeName: 'Volcano Badge',
      specialty: 'Fogo (Fire)',
      recommendedLevel: 52,
      acePokemon: 'Arcanine (Nv. 54)',
      teamPokemon: [
        {
          pokemonId: 38,
          name: 'Ninetales',
          level: 48,
          types: ['Fire'],
          moves: 'Quick Attack · Tail Whip · Confuse Ray · Flamethrower',
          tip: 'Cuidado com Confuse Ray; Surf derruba rápido.',
        },
        {
          pokemonId: 78,
          name: 'Rapidash',
          level: 50,
          types: ['Fire'],
          moves: 'Growl · Take Down · Agility · Fire Spin',
          tip: 'Derrube rápido antes do Fire Spin.',
        },
        {
          pokemonId: 59,
          name: 'Arcanine',
          level: 54,
          types: ['Fire'],
          moves: 'Reflect · Take Down · Flamethrower · Fire Blast',
          tip: 'Água (Blastoise/Lapras/Gyarados/Starmie/Vaporeon) e Earthquake dominam.',
        },
      ],
      beginnerCounters: ['Blastoise / Lapras / Vaporeon / Starmie (Surf)', 'Dugtrio / Nidoking / Rhydon (Earthquake)', 'Gyarados'],
      tactic:
        'Blastoise ou Vaporeon com Surf (e um usuário de Earthquake) passam pelos 3 Pokémon de Fogo do Blaine sem dificuldades.',
    },
    relatedAchievementIds: [
      'yel-ach-blaine',
      'yel-ach-trade-muk',
      'yel-ach-trade-dewgong',
      'yel-ach-trade-rhydon',
    ],
  },
  {
    id: 'yel-cap-10',
    number: '10',
    title: 'Power Plant, 8º Ginásio (Giovanni) & Rival na Rota 22',
    regionArea: 'Power Plant → Viridian City Gym → Rota 22',
    recommendedLevelRange: 'Nv. 50 – 55',
    summary:
      'Capture Zapdos (Nv. 50) na Power Plant, volte a Viridian City para derrotar Giovanni (Dugtrio 50, Persian 53, Nidoqueen 53, Nidoking 55, Rhydon 55) e derrote o Rival novamente na Rota 22 antes da Victory Road!',
    beginnerNote:
      'Diferente de Red/Blue, em Yellow Giovanni usa um Persian Nv. 53 no lugar do Rhyhorn! Tenha atenção ao Slash de Persian (quase sempre crítico na Gen 1).',
    missableAlerts: [
      'PERDÍVEL: Salve antes de enfrentar Zapdos (Nv. 50) na Power Plant!',
    ],
    steps: [
      {
        id: 'y10-s1',
        title: 'Capture Grimer na Power Plant',
        description:
          'Use Surf ao lado do Centro Pokémon da Rota 10 para entrar na usina e capturar Grimer.',
      },
      {
        id: 'y10-s1-b',
        title: 'Capture Muk na Power Plant',
        description:
          'Garanta Muk nos corredores da Power Plant (ou evolua seu Grimer no Nv. 38).',
      },
      {
        id: 'y10-s1b',
        title: 'Salve e capture Zapdos (Nv. 50) na Power Plant',
        description:
          'Salve manualmente antes de iniciar o combate com Zapdos no final da usina.',
        isMissable: true,
        missableNote: 'Salve antes de interagir com Zapdos!',
      },
      {
        id: 'y10-s2',
        title: 'Derrote Giovanni no Ginásio de Viridian (Earth Badge)',
        description:
          'Blastoise/Lapras/Venusaur + um golpe Lutador para o Persian derrubam o time inteiro de Giovanni.',
        achievementIds: ['yel-ach-giovanni'],
      },
      {
        id: 'y10-s3',
        title: 'Vença o Rival na Rota 22 rumo à Liga Pokémon',
        description:
          'Seu Rival testa Sandslash, Exeggcute, Cloyster/Ninetales/Magneton, Kadabra e a evolução do Eevee antes da Victory Road.',
        achievementIds: ['yel-ach-rival-r22-end'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 145,
        name: 'Zapdos',
        types: ['Electric', 'Flying'],
        location: 'Power Plant',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: '100% (Único)',
        beginnerTip: 'Excelente opção elétrica para complementar o Pikachu na Liga!',
        priority: 'lendario',
      },
    ],
    gymStrategy: {
      leader: 'Giovanni',
      city: 'Viridian City',
      badgeName: 'Earth Badge',
      specialty: 'Terra (Ground)',
      recommendedLevel: 54,
      acePokemon: 'Rhydon (Nv. 55)',
      teamPokemon: [
        {
          pokemonId: 51,
          name: 'Dugtrio',
          level: 50,
          types: ['Ground'],
          moves: 'Dig · Sand Attack · Fissure · Earthquake',
          tip: 'Cuidado com Fissure/Earthquake — derrube no Turno 1 com Surf ou Ice Beam!',
        },
        {
          pokemonId: 53,
          name: 'Persian',
          level: 53,
          types: ['Normal'],
          moves: 'Slash · Double Team · Fury Swipes · Screech',
          tip: 'Exclusivo de Yellow no time de Giovanni! Machamp/Hitmonlee ou ataques pesados resolvem rápido.',
        },
        {
          pokemonId: 31,
          name: 'Nidoqueen',
          level: 53,
          types: ['Poison', 'Ground'],
          moves: 'Tail Whip · Body Slam · Double Kick · Earthquake',
          tip: 'Surf, Ice Beam ou Psychic derrubam.',
        },
        {
          pokemonId: 34,
          name: 'Nidoking',
          level: 55,
          types: ['Poison', 'Ground'],
          moves: 'Leer · Thrash · Double Kick · Earthquake',
          tip: 'Mesmas fraquezas da Nidoqueen.',
        },
        {
          pokemonId: 112,
          name: 'Rhydon',
          level: 55,
          types: ['Ground', 'Rock'],
          moves: 'Fury Attack · Horn Drill · Leer · Earthquake',
          tip: 'Qualquer Surf de Água ou Razor Leaf de Venusaur derrota instantaneamente.',
        },
      ],
      beginnerCounters: ['Blastoise / Lapras / Vaporeon (Surf + Ice Beam)', 'Venusaur (Razor Leaf)', 'Machamp / Alakazam'],
      tactic:
        'Blastoise ou Lapras com Surf + Ice Beam limpa 4 dos 5 Pokémon de Giovanni, sobrando apenas Persian para seu atacante físico/lutador.',
    },
    relatedAchievementIds: ['yel-ach-giovanni', 'yel-ach-rival-r22-end'],
  },
  {
    id: 'yel-cap-11',
    number: '11',
    title: 'Liga Pokémon, Desafio Solo Pikachu, Lendários & 129 Pokémon',
    regionArea: 'Victory Road → Indigo Plateau → Cerulean Cave',
    recommendedLevelRange: 'Nv. 55 – 70+',
    summary:
      'Capture Moltres (Nv. 50) na Victory Road, conquiste a Liga Pokémon contra o Campeão e seu Eevee evoluído (Jolteon/Flareon/Vaporeon), capture Mewtwo + Lickitung na Cerulean Cave, complete os 129 Pokémon nativos e enfrente o grande desafio final de Yellow: vencer a Liga usando APENAS o Pikachu!',
    beginnerNote:
      'Para "Halfway" (6 Pokémon Nv. 50), tenha certeza de não haver nenhum Lendário no time quando o 6º membro subir ao Nv. 50. Para "That\'s Shocking!" (Solo Pikachu), leve Pikachu ao Nv. 85+ com Thunderbolt, Double Team, Thunder Wave, Body Slam/Seismic Toss e muitos X Speed / X Special / Full Restore!',
    missableAlerts: [
      'PERDÍVEL ("Uno, Dos, Tres" & "Creation Gone Wrong"): Salve manualmente antes de Moltres (Victory Road) e Mewtwo (Cerulean Cave)!',
      'PERDÍVEL ("Gotta Catch \'em All - Yellow"): Capture todos os 129 Pokémon nativos de Yellow sem deixar escapar nenhum estático.',
    ],
    steps: [
      {
        id: 'y11-s1',
        title: 'Salve e capture Moltres (Nv. 50) no 2F da Victory Road',
        description:
          'Salve manualmente antes de interagir com a ave lendária de Fogo.',
        isMissable: true,
        missableNote: 'Salve antes de clicar em Moltres!',
        achievementIds: ['yel-ach-birds'],
      },
      {
        id: 'y11-s1b',
        title: 'Suba 6 Pokémon (sem Lendários) até o Nv. 50',
        description:
          'Garanta que nenhum Lendário esteja na equipe quando o 6º membro alcançar o Nv. 50 ("Halfway").',
        achievementIds: ['yel-ach-halfway-50'],
      },
      {
        id: 'y11-s2',
        title: 'Vença a Elite Four e o Campeão Rival ("Pokemon Master!")',
        description:
          'Lorelei (Dewgong 54, Cloyster 53, Slowbro 54, Jynx 56, Lapras 56), Bruno (Machamp 58), Agatha (Gengar 60), Lance (Dragonite 62) e o Campeão (Sandslash 61, Alakazam 59, Exeggutor 61, dois elementais + Jolteon/Flareon/Vaporeon 65).',
        achievementIds: ['yel-ach-champion'],
      },
      {
        id: 'y11-s3',
        title: 'Salve e capture Mewtwo (Nv. 70) na Cerulean Cave',
        description:
          'Em Yellow você pode usar a Master Ball tranquilamente sem perder conquista.',
        isMissable: true,
        missableNote: 'Salve antes de Mewtwo caso decida tentar sem Master Ball.',
        achievementIds: ['yel-ach-mewtwo'],
      },
      {
        id: 'y11-s3b',
        title: 'Capture Lickitung selvagem na Cerulean Cave',
        description:
          'Encontro selvagem exclusivo de Pokémon Yellow dentro da caverna.',
      },
      {
        id: 'y11-s3c',
        title: 'Faça a troca Lickitung → Dugtrio na guarita da Rota 11',
        description:
          'Use o Lickitung capturado na Cerulean Cave para concluir a troca.',
        achievementIds: ['yel-ach-trade-dugtrio'],
      },
      {
        id: 'y11-s4',
        title: 'Complete os 129 Pokémon nativos de Pokémon Yellow',
        description:
          'Confira evoluções, fósseis, presentes, trocas e lendários antes de encerrar a Pokédex.',
        achievementIds: ['yel-ach-dex-129'],
      },
      {
        id: 'y11-s4b',
        title: 'Vença o desafio Solo Pikachu na Liga ("That\'s Shocking!")',
        description:
          'Use X Special, X Speed e Double Team com Pikachu no Nv. 85+ sem levar outro Pokémon no grupo (e sem Surfing Pikachu!).',
        achievementIds: ['yel-ach-pikachu-solo-e4'],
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
        beginnerTip: 'Em Yellow a Master Ball resolve na hora sem penalidade!',
        priority: 'lendario',
      },
      {
        pokemonId: 108,
        name: 'Lickitung',
        types: ['Normal'],
        location: 'Cerulean Cave (Exclusivo de grama em Yellow)',
        method: 'Grama Alta',
        levelRange: 'Nv. 50–55',
        rate: '10%',
        beginnerTip: 'Capture para fazer a troca por Dugtrio na Rota 11.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Elite Four & Campeão (Eevee Evo)',
      city: 'Indigo Plateau',
      badgeName: 'Hall da Fama de Kanto',
      specialty: 'Gelo · Lutador · Fantasma · Dragão · Time do Rival',
      recommendedLevel: 58,
      acePokemon: 'Jolteon / Flareon / Vaporeon (Nv. 65)',
      teamPokemon: [
        {
          pokemonId: 131,
          name: 'Lapras (Lorelei)',
          level: 56,
          types: ['Water', 'Ice'],
          tip: 'Pikachu (Thunderbolt) ou Charizard/Venusaur vencem a sala.',
        },
        {
          pokemonId: 68,
          name: 'Machamp (Bruno)',
          level: 58,
          types: ['Fighting'],
          tip: 'Blastoise para os dois Onix e Alakazam/Fearow/Charizard para os Lutadores.',
        },
        {
          pokemonId: 94,
          name: 'Gengar (Agatha)',
          level: 60,
          types: ['Ghost', 'Poison'],
          tip: 'Sem Levitate na Gen 1 — Earthquake de Dugtrio/Snorlax ou Psychic limpam!',
        },
        {
          pokemonId: 149,
          name: 'Dragonite (Lance)',
          level: 62,
          types: ['Dragon', 'Flying'],
          tip: 'Ice Beam (Lapras/Blastoise/Vaporeon/Articuno) dá 4x de dano!',
        },
      ],
      beginnerCounters: ['Pikachu (Thunderbolt)', 'Blastoise / Lapras (Surf + Ice Beam)', 'Charizard / Venusaur', 'Snorlax / Dugtrio / Alakazam'],
      tactic:
        'Para a jornada normal: Pikachu + Trio de Iniciais + Snorlax + Dugtrio/Lapras vence toda a Liga. Para o desafio "That\'s Shocking!": suba só Pikachu para o Nv. 85–95 e abuse de Double Team + X Speed/X Special no início de cada luta!',
    },
    relatedAchievementIds: [
      'yel-ach-champion',
      'yel-ach-pikachu-solo-e4',
      'yel-ach-halfway-50',
      'yel-ach-birds',
      'yel-ach-mewtwo',
      'yel-ach-dex-129',
    ],
  },
];
