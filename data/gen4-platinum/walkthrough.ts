import { WalkthroughChapter } from '@/lib/types';

export const PLATINUM_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'pt-cap-01',
    number: '01',
    title: 'Twinleaf, Lago Verity & Jubilife City',
    regionArea: 'Twinleaf Town → Sandgem → Jubilife City',
    recommendedLevelRange: 'Nv. 5 – 10',
    summary:
      'Inicie sua aventura em Twinleaf Town, escolha seu inicial no Lago Verity após encontrar Cyrus e o Prof. Rowan, receba a Pokédex em Sandgem Town, pegue o Pokétch em Jubilife City e vença seu rival Barry na saída para Oreburgh.',
    beginnerNote:
      'Chimchar é o melhor inicial de Sinnoh (resolve Roark, Gardenia, Byron e Candice). Piplup e Turtwig também são excelentes — se escolher Turtwig ou Piplup, já planeje capturar um Houndour (Rota 214) ou Magmar (Fuego Ironworks) mais à frente.',
    missableAlerts: [
      'Visite a casa da sua mãe em Twinleaf logo após receber a Pokédex para ganhar o Journal.',
      'Converse com o pescador na passagem entre Jubilife City e a Rota 218 (oeste) para garantir a Old Rod cedo.',
    ],
    steps: [
      {
        id: 'pt-c1-s1',
        title: 'Assista à TV e desça para falar com sua mãe em Twinleaf',
        description:
          'Comece no quarto, desça as escadas e receba o aviso para procurar seu amigo Barry.',
      },
      {
        id: 'pt-c1-s2',
        title: 'Visite a casa de Barry ao noroeste de Twinleaf Town',
        description:
          'Suba até o quarto de Barry e siga-o para fora em direção à Rota 201.',
      },
      {
        id: 'pt-c1-s3',
        title: 'Vá até o Lago Verity com Barry',
        description:
          'Suba pela Rota 201 e entre no lago para encontrar o misterioso Cyrus e o Prof. Rowan.',
      },
      {
        id: 'pt-c1-s4',
        title: 'Escolha Turtwig, Chimchar ou Piplup na maleta de Rowan',
        description:
          'Após serem atacados por dois Starly Nv. 2, abra a maleta para escolher seu inicial e vencer o Starly.',
        achievementIds: ['pt-ach-starter'],
      },
      {
        id: 'pt-c1-s5',
        title: 'Enfrente Barry na primeira batalha de inicial',
        description:
          'De volta à saída do lago em direção à Rota 201, enfrente o inicial com vantagem de tipo sobre o seu.',
      },
      {
        id: 'pt-c1-s6',
        title: 'Receba a Pokédex no laboratório do Prof. Rowan em Sandgem',
        description:
          'Atravesse a Rota 201 até Sandgem Town e fale com Rowan para liberar capturas (e receber TM27 Return).',
        achievementIds: ['pt-ach-pokedex'],
      },
      {
        id: 'pt-c1-s7',
        title: 'Volte a Twinleaf Town para receber os Running Shoes e o Journal',
        description:
          'Converse com sua mãe em casa para liberar a corrida (segure B).',
      },
      {
        id: 'pt-c1-s7-parcel',
        title: 'Receba o Parcel com a mãe de Barry em Twinleaf',
        description:
          'Ao sair de casa, fale com a mãe de Barry para pegar o pacote destinado ao rival.',
      },
      {
        id: 'pt-c1-s8',
        title: 'Assista à demonstração de captura com Lucas/Dawn (Rota 202)',
        description:
          'Suba ao norte de Sandgem para receber 5 Poké Balls após o tutorial.',
      },
      {
        id: 'pt-c1-s9',
        title: 'Capture Starly na Rota 202',
        description:
          'Ótimo atacante físico e voador (evolui para Staraptor).',
      },
      {
        id: 'pt-c1-s9-shinx',
        title: 'Capture Shinx na Rota 202',
        description:
          'Excelente elétrico para o início do jogo (evolui para Luxray).',
      },
      {
        id: 'pt-c1-s9-bidoof',
        title: 'Capture Bidoof na Rota 202',
        description:
          'Ao evoluir para Bibarel, torna-se o melhor carregador de HMs de Sinnoh.',
      },
      {
        id: 'pt-c1-s10',
        title: 'Entregue o Parcel para Barry na Trainers’ School de Jubilife',
        description:
          'Entre na escola a oeste do Centro Pokémon e entregue o pacote para ganhar o Town Map.',
      },
      {
        id: 'pt-c1-s11',
        title: 'Responda os 3 palhaços de Jubilife City',
        description:
          'Fale com os três palhaços espalhados pela cidade para coletar os 3 cupons (a resposta é "Yes" para todos).',
      },
      {
        id: 'pt-c1-s12',
        title: 'Receba o relógio Pokétch com o presidente da Pokétch Co.',
        description:
          'Retorne ao homem perto do centro de Jubilife para ganhar o Pokétch com seus primeiros aplicativos.',
        achievementIds: ['pt-ach-poketch'],
      },
      {
        id: 'pt-c1-s13',
        title: 'Pegue a Old Rod na passagem oeste para a Rota 218',
        description:
          'Fale com o pescador dentro do portão esquerdo de Jubilife City para garantir a vara de pesca inicial.',
      },
      {
        id: 'pt-c1-s14',
        title: 'Derrote Barry na entrada da Rota 203',
        description:
          'Cure sua equipe antes de sair ao leste de Jubilife; Barry usa Starly Nv. 7 e o inicial Nv. 9.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 396,
        name: 'Starly',
        types: ['Normal', 'Flying'],
        location: 'Rotas 201, 202 e 203',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–5',
        rate: '40%',
        beginnerTip: 'Evolui para Staraptor (Nv. 34) — melhor voador da campanha com Intimidate e Close Combat.',
        priority: 'essencial',
      },
      {
        pokemonId: 403,
        name: 'Shinx',
        types: ['Electric'],
        location: 'Rotas 202 e 203',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–4',
        rate: '25%',
        beginnerTip: 'Dê preferência a um com habilidade Intimidate.',
        priority: 'essencial',
      },
      {
        pokemonId: 399,
        name: 'Bidoof',
        types: ['Normal'],
        location: 'Rotas 201 e 202',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '30%',
        beginnerTip: 'Bibarel carrega até 6 HMs diferentes ao longo da jornada!',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: ['pt-ach-starter', 'pt-ach-pokedex', 'pt-ach-poketch'],
  },
  {
    id: 'pt-cap-02',
    number: '02',
    title: 'Oreburgh City & 1º Ginásio (Roark)',
    regionArea: 'Rota 203 → Oreburgh Gate → Oreburgh City & Mine',
    recommendedLevelRange: 'Nv. 10 – 15',
    summary:
      'Atravesse a Oreburgh Gate (recebendo HM06 Rock Smash), encontre Roark dentro da Oreburgh Mine e derrote o 1º Líder de Ginásio para conquistar a Coal Badge.',
    beginnerNote:
      'Se começou com Chimchar, evolua-o para Monferno no Nv. 14 para ganhar Mach Punch (super efetivo em todo o ginásio). Se escolheu Turtwig ou Piplup, Absorb e Bubble vencem sem dificuldade.',
    missableAlerts: [
      'A casa ao norte da Rota 207 / entrada do Mining Museum revive seus fósseis depois que você ganhar o Explorer Kit em Eterna.',
    ],
    steps: [
      {
        id: 'pt-c2-s1',
        title: 'Pegue a HM06 Rock Smash na Oreburgh Gate',
        description:
          'Logo ao entrar na caverna no final da Rota 203, fale com o Hiker parado na entrada.',
      },
      {
        id: 'pt-c2-s2',
        title: 'Capture um Geodude ou Machop na Oreburgh Gate / Mine',
        description:
          'Machop ajuda contra Roark e ainda pode ser trocado por um Abra na casa perto do Poké Mart de Oreburgh.',
      },
      {
        id: 'pt-c2-s3',
        title: 'Encontre Barry em frente ao Ginásio de Oreburgh City',
        description:
          'Ele avisa que o líder Roark está trabalhando no fundo da Oreburgh Mine.',
      },
      {
        id: 'pt-c2-s4',
        title: 'Desça até o fundo da Oreburgh Mine e fale com Roark',
        description:
          'Vá ao sul da cidade, entre na mina e fale com Roark para que ele retorne ao ginásio.',
      },
      {
        id: 'pt-c2-s5',
        title: 'Derrote Roark no Ginásio de Oreburgh City',
        description:
          'Vença Geodude (Nv. 12), Onix (Nv. 12) e Cranidos (Nv. 14) para ganhar a Coal Badge e TM76 Stealth Rock.',
        achievementIds: ['pt-ach-coal-badge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 66,
        name: 'Machop',
        types: ['Fighting'],
        location: 'Rota 207 & Oreburgh Mine',
        method: 'Grama Alta',
        levelRange: 'Nv. 5–7',
        rate: '20%',
        beginnerTip: 'Excelente opção Lutadora cedo e útil na troca por Abra em Oreburgh.',
        priority: 'recomendado',
      },
      {
        pokemonId: 74,
        name: 'Geodude',
        types: ['Rock', 'Ground'],
        location: 'Oreburgh Gate & Mine',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 5–8',
        rate: '25%',
        beginnerTip: 'Aguenta muito dano físico durante a primeira metade de Sinnoh.',
        priority: 'recomendado',
      },
      {
        pokemonId: 63,
        name: 'Abra',
        types: ['Psychic'],
        location: 'Rota 203 ou troca por Machop em Oreburgh',
        method: 'Troca no Jogo',
        levelRange: 'Nv. 5–8',
        rate: 'Troca / 15%',
        beginnerTip: 'Abra trocado ganha 50% mais XP e vira Kadabra no Nv. 16!',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Roark',
      city: 'Oreburgh City',
      badgeName: 'Coal Badge',
      specialty: 'Pedra',
      recommendedLevel: 14,
      acePokemon: 'Cranidos Nv. 14',
      teamPokemon: [
        {
          pokemonId: 74,
          name: 'Geodude',
          level: 12,
          types: ['Rock', 'Ground'],
          moves: 'Rock Throw, Stealth Rock, Defense Curl, Rollout',
          tip: '4x fraco a Água e Planta.',
        },
        {
          pokemonId: 95,
          name: 'Onix',
          level: 12,
          types: ['Rock', 'Ground'],
          moves: 'Rock Throw, Screech, Bind, Rock Tomb',
          tip: '4x fraco a Água e Planta; Defesa Especial muito baixa.',
        },
        {
          pokemonId: 408,
          name: 'Cranidos',
          level: 14,
          types: ['Rock'],
          moves: 'Headbutt, Leer, Focus Energy, Pursuit',
          tip: 'Ataque físico altíssimo — finalize rápido com golpes de Água, Planta ou Lutador.',
        },
      ],
      beginnerCounters: ['Piplup (Bubble)', 'Turtwig (Absorb)', 'Monferno (Mach Punch)', 'Machop'],
      tactic: 'Evite deixar Cranidos usar Focus Energy seguido de Headbutt. Um golpe especial de Água ou Planta resolve Geodude e Onix em 1 turno.',
    },
    relatedAchievementIds: ['pt-ach-coal-badge'],
  },
  {
    id: 'pt-cap-03',
    number: '03',
    title: 'Valley Windworks, Eterna Forest & Gardenia',
    regionArea: 'Floaroma Town → Eterna Forest → Eterna City → Old Chateau',
    recommendedLevelRange: 'Nv. 15 – 23',
    summary:
      'Expulse a Equipe Galactic de Jubilife e Valley Windworks (enfrentando Mars), atravesse a Eterna Forest com Cheryl, vença Gardenia pela 2ª insígnia, limpe o prédio da Equipe Galactic em Eterna, receba o Ovo de Togepi de Cynthia e capture Rotom na Old Chateau!',
    beginnerNote:
      'Em Platinum, Rotom (Nv. 20) já está disponível na Old Chateau logo após vencer Gardenia e conseguir Cut (basta visitar a TV entre 20h e 03h59)!',
    missableAlerts: [
      'Volte ao lado de fora do Valley Windworks numa sexta-feira para capturar Drifloon Nv. 15.',
      'Pegue o Explorer Kit com o homem ao lado do Centro Pokémon de Eterna City — ele libera o Underground (fósseis e Spiritomb).',
    ],
    steps: [
      {
        id: 'pt-c3-s1',
        title: 'Ajude o Prof. Rowan contra os recrutas Galactic em Jubilife',
        description:
          'Volte a Jubilife City (usando Rock Smash no desvio superior se quiser) e vença a dupla com Lucas/Dawn.',
      },
      {
        id: 'pt-c3-s2',
        title: 'Suba pela Rota 204 até Floaroma Town',
        description:
          'Atravesse o Ravaged Path (use Rock Smash) até chegar a Floaroma Town.',
      },
      {
        id: 'pt-c3-s2-sprayduck',
        title: 'Pegue o Sprayduck na floricultura de Floaroma Town',
        description:
          'Entre na floricultura da cidade para receber o regador de Berries.',
      },
      {
        id: 'pt-c3-s3',
        title: 'Derrote os recrutas Galactic no Floaroma Meadow',
        description:
          'Entre no campo a noroeste de Floaroma Town e enfrente a dupla Galactic.',
      },
      {
        id: 'pt-c3-s3-key',
        title: 'Pegue a Works Key no Floaroma Meadow',
        description:
          'Após vencer os recrutas, pegue a chave da usina Valley Windworks.',
      },
      {
        id: 'pt-c3-s4',
        title: 'Derrote a Comandante Mars no Valley Windworks',
        description:
          'Abra a usina a leste da Rota 205 e vença Zubat (Nv. 15) e Purugly (Nv. 17) para salvar o funcionário.',
        achievementIds: ['pt-ach-windworks'],
      },
      {
        id: 'pt-c3-s4-drifloon',
        title: 'Capture Drifloon (Nv. 15) fora do Valley Windworks às sextas',
        description:
          'Após expulsar a Equipe Galactic, visite o lado de fora da usina em uma sexta-feira para capturar Drifloon.',
        achievementIds: ['pt-ach-drifloon'],
      },
      {
        id: 'pt-c3-s5',
        title: 'Atravesse a Eterna Forest acompanhando Cheryl',
        description:
          'Todas as batalhas são em dupla e Cheryl cura seu time após cada luta — ótimo lugar para treinar!',
      },
      {
        id: 'pt-c3-s6',
        title: 'Receba HM01 Cut com Cynthia em Eterna City',
        description:
          'Ela aguarda em frente à estátua de Dialga/Palkia a nordeste de Eterna City.',
      },
      {
        id: 'pt-c3-s7',
        title: 'Pegue o Explorer Kit na casa ao lado do Centro Pokémon',
        description:
          'O Underground Man entrega a ferramenta para escavar fósseis (Skull ou Armor conforme seu ID).',
      },
      {
        id: 'pt-c3-s8',
        title: 'Derrote Gardenia no Ginásio de Eterna City',
        description:
          'Vença as treinadoras em ordem e depois Turtwig (Nv. 20), Cherrim (Nv. 20) e Roserade (Nv. 22).',
        achievementIds: ['pt-ach-forest-badge'],
      },
      {
        id: 'pt-c3-s9',
        title: 'Limpe o prédio da Equipe Galactic e vença Jupiter',
        description:
          'Use Cut na entrada norte de Eterna; vença Jupiter (Zubat Nv. 21 e Skuntank Nv. 23) para salvar o dono da Bike Shop.',
        achievementIds: ['pt-ach-jupiter-eterna'],
      },
      {
        id: 'pt-c3-s10',
        title: 'Pegue a Bicycle gratuita na Bike Shop de Eterna',
        description:
          'Após o resgate em Eterna, o dono agradece e entrega sua bicicleta.',
      },
      {
        id: 'pt-c3-s11',
        title: 'Receba o Ovo de Togepi com Cynthia em Eterna',
        description:
          'Com 1 espaço livre na equipe, fale com Cynthia perto da entrada da Bike Shop/Rota 206.',
        achievementIds: ['pt-ach-togepi-egg'],
      },
      {
        id: 'pt-c3-s12',
        title: 'Capture Rotom na TV da Old Chateau (20:00 – 03:59)',
        description:
          'Volte à Eterna Forest, corte os arbustos à direita da entrada e interaja com a TV no 2º andar à noite.',
        achievementIds: ['pt-ach-rotom'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 479,
        name: 'Rotom',
        types: ['Electric', 'Ghost'],
        location: 'Old Chateau (TV — 20h às 04h)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 20',
        rate: '100% (Único)',
        beginnerTip: 'Imune a Terra (Levitate) e Normal/Lutador — estrela da campanha de Platinum!',
        priority: 'lendario',
      },
      {
        pokemonId: 175,
        name: 'Togepi',
        types: ['Normal'],
        location: 'Eterna City (Ovo da Cynthia)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 1',
        rate: '100% (Único)',
        beginnerTip: 'Evolua para Togetic por amizade e Togekiss com Shiny Stone!',
        priority: 'essencial',
      },
      {
        pokemonId: 425,
        name: 'Drifloon',
        types: ['Ghost', 'Flying'],
        location: 'Valley Windworks (Sextas)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 15',
        rate: '1x/semana',
        beginnerTip: 'Reaparece toda sexta-feira após expulsar Mars.',
        priority: 'raro',
      },
      {
        pokemonId: 418,
        name: 'Buizel',
        types: ['Water'],
        location: 'Rota 205 & Valley Windworks',
        method: 'Grama Alta',
        levelRange: 'Nv. 7–11',
        rate: '35%',
        beginnerTip: 'Rápido e físico — ótima escolha se não escolheu Piplup.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Gardenia',
      city: 'Eterna City',
      badgeName: 'Forest Badge',
      specialty: 'Planta',
      recommendedLevel: 22,
      acePokemon: 'Roserade Nv. 22',
      teamPokemon: [
        {
          pokemonId: 387,
          name: 'Turtwig',
          level: 20,
          types: ['Grass'],
          moves: 'Grass Knot, Razor Leaf, Sunny Day, Reflect',
          tip: 'Usa Sunny Day — excelente para quem tem golpes de Fogo.',
        },
        {
          pokemonId: 421,
          name: 'Cherrim',
          level: 20,
          types: ['Grass'],
          moves: 'Leech Seed, Magical Leaf, Safeguard, Grass Knot',
          tip: 'Derrube rápido antes que Leech Seed se acumule.',
        },
        {
          pokemonId: 407,
          name: 'Roserade',
          level: 22,
          types: ['Grass', 'Poison'],
          moves: 'Magical Leaf, Grass Knot, Poison Sting, Stun Spore',
          tip: 'Especial muito forte; Staravia (Wing Attack) ou Monferno (Flame Wheel) vencem fácil.',
        },
      ],
      beginnerCounters: ['Staravia (Wing Attack)', 'Monferno (Flame Wheel)', 'Golbat', 'Ponyta'],
      tactic: 'Staravia e Monferno limpam as 3 adversárias. Se tiver Piplup ou Turtwig, use Staravia (Nv. 14+) para não sofrer com Magical Leaf.',
    },
    relatedAchievementIds: [
      'pt-ach-windworks',
      'pt-ach-drifloon',
      'pt-ach-forest-badge',
      'pt-ach-jupiter-eterna',
      'pt-ach-togepi-egg',
      'pt-ach-rotom',
    ],
  },
  {
    id: 'pt-cap-04',
    number: '04',
    title: 'Wayward Cave, Hearthome & 3º Ginásio (Fantina)',
    regionArea: 'Rota 206 → Wayward Cave → Mt. Coronet → Hearthome City',
    recommendedLevelRange: 'Nv. 23 – 28',
    summary:
      'Desça pela Cycling Road, explore o porão secreto da Wayward Cave para garantir Gible e TM26 Earthquake, vença Barry em Hearthome, ganhe Eevee de Bebe e derrote Fantina — que em Platinum é a 3ª Líder de Ginásio!',
    beginnerNote:
      'Não deixe de pegar a entrada secreta da Wayward Cave (logo à esquerda da entrada principal, escondida sob a ponte da Cycling Road). Em Platinum você não precisa mais de HM Strength!',
    missableAlerts: [
      'O Eevee gratuito na casa da Bebe (ao lado do Centro Pokémon de Hearthome) vem no Nv. 20 — ótimo para evoluir em Flareon, Jolteon, Vaporeon, Umbreon, Leafeon ou Glaceon.',
    ],
    steps: [
      {
        id: 'pt-c4-s1',
        title: 'Desça a Cycling Road (Rota 206)',
        description:
          'Passe por todos os ciclistas até o fim da ponte para chegar ao trecho com grama e Gligar.',
      },
      {
        id: 'pt-c4-s2',
        title: 'Capture um Gligar na Rota 206 (opcional recomendado)',
        description:
          'Exclusivo na campanha de Platinum, evolui para Gliscor com Razor Fang à noite.',
      },
      {
        id: 'pt-c4-s3',
        title: 'Escorte Mira na entrada principal da Wayward Cave',
        description:
          'Ajude Mira (Kadabra) a sair da caverna — você ganha cura automática após cada batalha!',
      },
      {
        id: 'pt-c4-s4',
        title: 'Entre na caverna secreta de Wayward Cave e capture Gible',
        description:
          'Ande colado na parede logo à esquerda da entrada principal, sob os trilhos da ponte, e encontre Gible (20%).',
        achievementIds: ['pt-ach-gible'],
      },
      {
        id: 'pt-c4-s5',
        title: 'Colete a TM26 Earthquake no fundo do subsolo secreto',
        description:
          'Use a bicicleta nas rampas de salto de Wayward Cave B1F para alcançar a melhor TM de Terra do jogo.',
      },
      {
        id: 'pt-c4-s6',
        title: 'Atravesse o túnel sul do Mt. Coronet (Rota 207 → 208)',
        description:
          'Encontre Cyrus rapidamente dentro da montanha e siga leste até Hearthome City.',
      },
      {
        id: 'pt-c4-s7',
        title: 'Pegue a Odd Keystone na Rota 208',
        description:
          'Fale com o Black Belt parado na área sul próxima às árvores da Rota 208.',
      },
      {
        id: 'pt-c4-s8',
        title: 'Receba Eevee Nv. 20 na casa da Bebe em Hearthome',
        description:
          'A casa fica à esquerda do Centro Pokémon — deixe um espaço livre na equipe.',
        achievementIds: ['pt-ach-eevee'],
      },
      {
        id: 'pt-c4-s9',
        title: 'Converse com Fantina em frente ao Contest Hall',
        description:
          'Em Platinum ela volta imediatamente ao Ginásio para aceitar o seu desafio (3ª insígnia!).',
      },
      {
        id: 'pt-c4-s10',
        title: 'Derrote Fantina no Ginásio de Hearthome City',
        description:
          'Siga as marcas azuis da lanterna para encontrar o caminho correto até Duskull (Nv. 24), Haunter (Nv. 24) e Mismagius (Nv. 26).',
        achievementIds: ['pt-ach-relic-badge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 443,
        name: 'Gible',
        types: ['Dragon', 'Ground'],
        location: 'Wayward Cave (Entrada Secreta)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 15–17',
        rate: '20%',
        beginnerTip: 'Evolui para Gabite (Nv. 24) e Garchomp (Nv. 48) — o Pokémon mais forte de toda Sinnoh!',
        priority: 'essencial',
      },
      {
        pokemonId: 207,
        name: 'Gligar',
        types: ['Ground', 'Flying'],
        location: 'Rota 206',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–17',
        rate: '20%',
        beginnerTip: 'Adição excelente de Platinum; use Razor Fang (Rota 214) à noite.',
        priority: 'essencial',
      },
      {
        pokemonId: 133,
        name: 'Eevee',
        types: ['Normal'],
        location: 'Hearthome City (casa da Bebe)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 20',
        rate: '100% (Único)',
        beginnerTip: 'Umbreon (Sombrio) ajuda demais contra Fantina e Lucian!',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Fantina',
      city: 'Hearthome City',
      badgeName: 'Relic Badge',
      specialty: 'Fantasma',
      recommendedLevel: 26,
      acePokemon: 'Mismagius Nv. 26',
      teamPokemon: [
        {
          pokemonId: 355,
          name: 'Duskull',
          level: 24,
          types: ['Ghost'],
          moves: 'Will-O-Wisp, Pursuit, Shadow Sneak, Future Sight',
          tip: 'Cuidado com Will-O-Wisp que queima atacantes físicos.',
        },
        {
          pokemonId: 93,
          name: 'Haunter',
          level: 24,
          types: ['Ghost', 'Poison'],
          moves: 'Shadow Claw, Sucker Punch, Hypnosis, Confuse Ray',
          tip: 'Use golpes Sombrio ou Psíquico antes de ser colocado para dormir.',
        },
        {
          pokemonId: 429,
          name: 'Mismagius',
          level: 26,
          types: ['Ghost'],
          moves: 'Shadow Ball, Psybeam, Magical Leaf, Confuse Ray',
          tip: 'Um dos chefes mais difíceis do início de Platinum — use Luxio (Bite), Crobat (Bite), Floatzel (Crunch) ou Umbreon.',
        },
      ],
      beginnerCounters: ['Luxio (Bite)', 'Crobat (Bite)', 'Floatzel (Crunch)', 'Bibarel (imune a Shadow Ball)'],
      tactic: 'Pokémon Normais (como Bibarel/Staravia com ataques Sombrio/Voador) são IMUNES a Shadow Ball — ótima estratégia para travar a Mismagius!',
    },
    relatedAchievementIds: ['pt-ach-gible', 'pt-ach-eevee', 'pt-ach-relic-badge'],
  },
  {
    id: 'pt-cap-05',
    number: '05',
    title: 'Solaceon, Lost Tower & Veilstone (Maylene)',
    regionArea: 'Rotas 209–215 → Solaceon Town → Veilstone City',
    recommendedLevelRange: 'Nv. 28 – 33',
    summary:
      'Vença Barry na saída de Hearthome, suba a Lost Tower (pegando HM04 Strength), visite Solaceon Ruins, cruze as Rotas 210 e 215 até Veilstone City, ganhe Porygon grátis, derrote Maylene (4ª insígnia) e recupere a Pokédex com Lucas/Dawn para pegar HM02 Fly.',
    beginnerNote:
      'Se ainda não tem um tipo Fogo no time, aproveite a Rota 214 logo abaixo de Veilstone para capturar Houndour antes de enfrentar Maylene ou Byron!',
    missableAlerts: [
      'A casa ao norte do Poké Mart de Veilstone entrega um Porygon Nv. 25 de graça em Platinum.',
      'Não esqueça de pegar o item Razor Fang escondido no mato da Rota 214 (evolui Gligar → Gliscor à noite).',
    ],
    steps: [
      {
        id: 'pt-c5-s1',
        title: 'Derrote Barry na saída leste de Hearthome City',
        description:
          'Ele aparece logo no portão para a Rota 209 com Staravia, Buizel/Ponyta/Roselia e inicial evoluído.',
      },
      {
        id: 'pt-c5-s2',
        title: 'Insira a Odd Keystone na Hallowed Tower (Rota 209)',
        description:
          'Apenas interaja com a torre de pedra quebrada para já ativar o requisito de Spiritomb.',
      },
      {
        id: 'pt-c5-s3',
        title: 'Suba até o topo da Lost Tower e pegue HM04 Strength',
        description:
          'Derrote os treinadores na torre ao leste da Rota 209 e converse com as duas senhoras no último andar.',
      },
      {
        id: 'pt-c5-s4',
        title: 'Explore Solaceon Town e pegue o app Pokémon History (opcional)',
        description:
          'Na cidade fica o Pokémon Day Care e as Solaceon Ruins (ótimo lugar para achar Unown e itens).',
      },
      {
        id: 'pt-c5-s5',
        title: 'Suba à Rota 210 e siga leste pela Rota 215 (chuva)',
        description:
          'O caminho ao norte está bloqueado pelos Psyduck — vá para leste atravessando a ponte chuvosa até Veilstone.',
      },
      {
        id: 'pt-c5-s6',
        title: 'Receba Porygon Nv. 25 grátis em Veilstone City',
        description:
          'Entre na casa perto do Poké Mart de Veilstone e fale com o homem de jaleco/dono da casa.',
        achievementIds: ['pt-ach-porygon'],
      },
      {
        id: 'pt-c5-s7',
        title: 'Pegue a Coin Case no palhaço de Veilstone (opcional)',
        description:
          'Se quiser jogar no Game Corner para juntar fichas de TMs (Ice Beam, Thunderbolt, Flamethrower).',
      },
      {
        id: 'pt-c5-s8',
        title: 'Derrote Maylene no Ginásio de Veilstone City',
        description:
          'Empurre os sacos de pancada e painéis até enfrentar Meditite (Nv. 28), Machoke (Nv. 29) e Lucario (Nv. 32).',
        achievementIds: ['pt-ach-cobble-badge'],
      },
      {
        id: 'pt-c5-s9',
        title: 'Ajude Lucas/Dawn contra os recrutas Galactic em Veilstone',
        description:
          'Saia do ginásio e vença a batalha em dupla em frente ao armazém ao norte da cidade.',
      },
      {
        id: 'pt-c5-s10',
        title: 'Recolha a HM02 Fly dentro do armazém da Equipe Galactic',
        description:
          'Entre no depósito logo após derrotar os recrutas para liberar viagem rápida por toda Sinnoh!',
        achievementIds: ['pt-ach-hm-fly'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 137,
        name: 'Porygon',
        types: ['Normal'],
        location: 'Veilstone City (Presente)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: '100% (Único)',
        beginnerTip: 'Excelente atacante Especial; evolui para Porygon2 e Porygon-Z.',
        priority: 'essencial',
      },
      {
        pokemonId: 228,
        name: 'Houndour',
        types: ['Dark', 'Fire'],
        location: 'Rota 214',
        method: 'Grama Alta',
        levelRange: 'Nv. 21–24',
        rate: '20%',
        beginnerTip: 'Melhor adição de Fogo/Sombrio fora Chimchar!',
        priority: 'essencial',
      },
      {
        pokemonId: 280,
        name: 'Ralts',
        types: ['Psychic'],
        location: 'Rotas 208 e 209',
        method: 'Grama Alta',
        levelRange: 'Nv. 16–20',
        rate: '15%–20%',
        beginnerTip: 'Gardevoir ou Gallade (Dawn Stone em macho).',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Maylene',
      city: 'Veilstone City',
      badgeName: 'Cobble Badge',
      specialty: 'Lutador',
      recommendedLevel: 32,
      acePokemon: 'Lucario Nv. 32',
      teamPokemon: [
        {
          pokemonId: 307,
          name: 'Meditite',
          level: 28,
          types: ['Fighting', 'Psychic'],
          moves: 'Drain Punch, Confusion, Rock Tomb, Fake Out',
          tip: 'Fraco a Voador e Fantasma.',
        },
        {
          pokemonId: 67,
          name: 'Machoke',
          level: 29,
          types: ['Fighting'],
          moves: 'Karate Chop, Rock Tomb, Strength, Focus Energy',
          tip: 'Cuidado com Rock Tomb se estiver de Staravia.',
        },
        {
          pokemonId: 448,
          name: 'Lucario',
          level: 32,
          types: ['Fighting', 'Steel'],
          moves: 'Drain Punch, Force Palm, Metal Claw, Bone Rush',
          tip: 'Muito perigoso! Ataque com Fogo (Monferno/Houndoom), Terra (Gabite/Gastrodon) ou Lutador.',
        },
      ],
      beginnerCounters: ['Staravia (Aerial Ace)', 'Monferno/Infernape', 'Houndoom', 'Gabite'],
      tactic: 'Staravia vence Meditite e Machoke facilmente; troque para Fogo ou Terra contra Lucario (Aço resiste a Voador e Psíquico!).',
    },
    relatedAchievementIds: ['pt-ach-porygon', 'pt-ach-cobble-badge', 'pt-ach-hm-fly'],
  },
  {
    id: 'pt-cap-06',
    number: '06',
    title: 'Pastoria City, Great Marsh & Crasher Wake',
    regionArea: 'Rotas 214–213 → Pastoria City → Great Marsh → Rota 210',
    recommendedLevelRange: 'Nv. 33 – 38',
    summary:
      'Desça pelas Rotas 214 e 213 até Pastoria City, colete a HM05 Defog dentro do Great Marsh, vença Crasher Wake (5ª insígnia), persiga o recruta da Equipe Galactic e receba a SecretPotion de Cynthia para curar os Psyduck.',
    beginnerNote:
      'Crasher Wake tem três Pokémon bem distintos: Gyarados (4x Elétrico), Quagsire (4x Planta) e Floatzel (Elétrico/Planta). Se não tiver tipo Planta, qualquer ataque Especial forte resolve Quagsire.',
    missableAlerts: [
      'A mulher logo na entrada direita do Great Marsh entrega HM05 Defog — você precisa dela para atravessar a Rota 210.',
      'Compre Quick Balls no Poké Mart de Pastoria City — são as melhores Poké Balls para capturas rápidas!',
    ],
    steps: [
      {
        id: 'pt-c6-s1',
        title: 'Desça pela Rota 214 até Valor Lakefront',
        description:
          'Capture Houndour na grama e pegue a Razor Fang se planeja evoluir Gligar.',
      },
      {
        id: 'pt-c6-s2',
        title: 'Passe pelo Hotel Grand Lake e siga oeste pela Rota 213',
        description:
          'A praia leva diretamente a Pastoria City.',
      },
      {
        id: 'pt-c6-s3',
        title: 'Entre no Great Marsh e receba a HM05 Defog',
        description:
          'Pague a entrada e fale imediatamente com a treinadora de cabelo verde à direita do portão.',
        achievementIds: ['pt-ach-defog-marsh'],
      },
      {
        id: 'pt-c6-s4',
        title: 'Derrote Barry em frente ao Ginásio de Pastoria City',
        description:
          'Vença o rival novamente antes de entrar no ginásio.',
      },
      {
        id: 'pt-c6-s5',
        title: 'Derrote Crasher Wake no Ginásio de Pastoria City',
        description:
          'Ajuste o nível da água nos botões (amarelo/verde/azul) e vença Gyarados (Nv. 33), Quagsire (Nv. 34) e Floatzel (Nv. 37).',
        achievementIds: ['pt-ach-fen-badge'],
      },
      {
        id: 'pt-c6-s6',
        title: 'Persiga e derrote o recruta Galactic após a explosão',
        description:
          'Saia do ginásio, fale com Looker e siga o recruta até a Rota 213 para derrotá-lo.',
      },
      {
        id: 'pt-c6-s7',
        title: 'Receba a SecretPotion de Cynthia no lado leste de Valor Lakefront',
        description:
          'Logo após vencer o recruta, Cynthia surge perto do Lake Valor e entrega o remédio para os Psyduck.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 451,
        name: 'Skorupi',
        types: ['Poison', 'Bug'],
        location: 'Great Marsh (Binóculos)',
        method: 'Safari Zone',
        levelRange: 'Nv. 20–26',
        rate: 'Diário',
        beginnerTip: 'Evolui para Drapion (apenas fraqueza a Terra!).',
        priority: 'recomendado',
      },
      {
        pokemonId: 114,
        name: 'Tangela',
        types: ['Grass'],
        location: 'Great Marsh',
        method: 'Safari Zone',
        levelRange: 'Nv. 24–28',
        rate: '20%–30%',
        beginnerTip: 'Ótimo tipo Planta exclusivo de Platinum.',
        priority: 'recomendado',
      },
      {
        pokemonId: 453,
        name: 'Croagunk',
        types: ['Poison', 'Fighting'],
        location: 'Great Marsh',
        method: 'Safari Zone',
        levelRange: 'Nv. 20–26',
        rate: 'Diário',
        beginnerTip: 'Dry Skin torna-o imune a Água (ótimo contra Crasher Wake).',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Crasher Wake',
      city: 'Pastoria City',
      badgeName: 'Fen Badge',
      specialty: 'Água',
      recommendedLevel: 37,
      acePokemon: 'Floatzel Nv. 37',
      teamPokemon: [
        {
          pokemonId: 130,
          name: 'Gyarados',
          level: 33,
          types: ['Water', 'Flying'],
          moves: 'Bite, Dragon Rage, Waterfall, Scary Face',
          tip: '4x fraco a Elétrico!',
        },
        {
          pokemonId: 195,
          name: 'Quagsire',
          level: 34,
          types: ['Water', 'Ground'],
          moves: 'Mud Shot, Aqua Tail, Amnesia, Slam',
          tip: 'Imune a Elétrico e 4x fraco a Planta.',
        },
        {
          pokemonId: 419,
          name: 'Floatzel',
          level: 37,
          types: ['Water'],
          moves: 'Crunch, Aqua Jet, Ice Fang, Water Pulse',
          tip: 'Muito rápido — cuidado com Ice Fang se estiver usando tipo Planta ou Dragão!',
        },
      ],
      beginnerCounters: ['Luxray (Spark)', 'Rotom (Shock Wave)', 'Roserade (Magical Leaf)', 'Torterra'],
      tactic: 'Luxray ou Rotom derrubam Gyarados e Floatzel; use um tipo Planta (ou ataque físico forte neutro) no Quagsire.',
    },
    relatedAchievementIds: ['pt-ach-fen-badge', 'pt-ach-defog-marsh'],
  },
  {
    id: 'pt-cap-07',
    number: '07',
    title: 'Celestic Town, Iron Island & Byron',
    regionArea: 'Rota 210 → Celestic Town → Rota 218 → Canalave & Iron Island',
    recommendedLevelRange: 'Nv. 37 – 42',
    summary:
      'Cure os Psyduck na Rota 210, dissipe a neblina com Defog até Celestic Town, vença Cyrus nas Ruínas para receber HM03 Surf, navegue até Fuego Ironworks e Iron Island (Ovo de Riolu de Riley), vença Barry na ponte de Canalave e derrote Byron (6ª insígnia).',
    beginnerNote:
      'Iron Island rende dois prêmios incríveis: o Ovo de Riolu (deixe 1 espaço livre na equipe!) e uma Shiny Stone logo na saída do subsolo para evoluir Togetic ou Roselia!',
    missableAlerts: [
      'A Fuego Ironworks (acessível de Surf ao norte de Floaroma Town) abriga Magmar e Magnemite — ambos excelentes adições da Dex de Platinum.',
    ],
    steps: [
      {
        id: 'pt-c7-s1',
        title: 'Cure os Psyduck na Rota 210 usando a SecretPotion',
        description:
          'Voe para Solaceon Town, suba ao norte da Rota 210 e entregue o remédio de Cynthia ao bando.',
      },
      {
        id: 'pt-c7-s2',
        title: 'Entregue o Old Charm para a avó de Cynthia em Celestic Town',
        description:
          'Atravesse o trecho com neblina usando HM05 Defog até chegar a Celestic Town.',
      },
      {
        id: 'pt-c7-s3',
        title: 'Derrote Cyrus nas Ruínas de Celestic Town',
        description:
          'Expulse o recruta na entrada da caverna e vença Cyrus (Sneasel, Golbat e Murkrow) em frente ao mural.',
        achievementIds: ['pt-ach-cyrus-celestic'],
      },
      {
        id: 'pt-c7-s4',
        title: 'Receba a HM03 Surf da avó de Cynthia',
        description:
          'Após o discurso de Cyrus, ela entrega a HM03 Surf dentro das ruínas.',
      },
      {
        id: 'pt-c7-s5-rod',
        title: 'Pegue a Good Rod no início da Rota 218',
        description:
          'Voe para Jubilife, siga a oeste para a Rota 218 e fale com o pescador na costa para ganhar a Good Rod.',
      },
      {
        id: 'pt-c7-s5',
        title: 'Use Surf na Rota 218 até Canalave City',
        description:
          'Atravesse o canal usando Surf para chegar em Canalave City.',
      },
      {
        id: 'pt-c7-s6',
        title: 'Derrote Barry na ponte central de Canalave City',
        description:
          'Logo ao atravessar a ponte para o lado oeste da cidade, Barry desafia seu time (Nv. 34–38).',
      },
      {
        id: 'pt-c7-s7',
        title: 'Visite Fuego Ironworks com Surf (opcional recomendado)',
        description:
          'Suba o rio acima de Floaroma Town para capturar Magmar e Magnemite e pegar a TM35 Flamethrower.',
      },
      {
        id: 'pt-c7-s8',
        title: 'Navegue até Iron Island e ajude Riley no subsolo',
        description:
          'Pegue o barco no píer de Canalave; limpe a caverna em batalhas em dupla com Riley (cura automática!).',
      },
      {
        id: 'pt-c7-s9',
        title: 'Receba o Ovo de Riolu com Riley em Iron Island',
        description:
          'Vença os dois recrutas Galactic ao lado de Riley (tenha 1 espaço livre na equipe para o Ovo).',
        achievementIds: ['pt-ach-riolu-egg'],
      },
      {
        id: 'pt-c7-s9-stone',
        title: 'Pegue a Shiny Stone à esquerda da saída de Iron Island',
        description:
          'Antes de deixar o subsolo de Iron Island, colete a Shiny Stone no canto esquerdo.',
      },
      {
        id: 'pt-c7-s10',
        title: 'Derrote Byron no Ginásio de Canalave City',
        description:
          'Suba os elevadores móveis até enfrentar Bronzor (Nv. 37), Steelix (Nv. 38) e Bastiodon (Nv. 41).',
        achievementIds: ['pt-ach-mine-badge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 447,
        name: 'Riolu',
        types: ['Fighting'],
        location: 'Iron Island (Ovo de Riley)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 1',
        rate: '100% (Único)',
        beginnerTip: 'Evolui para Lucario por felicidade de dia — estrela contra Candice e Cynthia!',
        priority: 'essencial',
      },
      {
        pokemonId: 126,
        name: 'Magmar',
        types: ['Fire'],
        location: 'Fuego Ironworks',
        method: 'Grama Alta',
        levelRange: 'Nv. 28–30',
        rate: '15%–20%',
        beginnerTip: 'Ótimo tipo Fogo adicionado em Platinum.',
        priority: 'essencial',
      },
      {
        pokemonId: 81,
        name: 'Magnemite',
        types: ['Electric', 'Steel'],
        location: 'Fuego Ironworks',
        method: 'Grama Alta',
        levelRange: 'Nv. 28–30',
        rate: '15%–20%',
        beginnerTip: 'Evolui para Magnezone subindo 1 nível dentro do Mt. Coronet.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Byron',
      city: 'Canalave City',
      badgeName: 'Mine Badge',
      specialty: 'Aço',
      recommendedLevel: 41,
      acePokemon: 'Bastiodon Nv. 41',
      teamPokemon: [
        {
          pokemonId: 436,
          name: 'Bronzor',
          level: 37,
          types: ['Steel', 'Psychic'],
          moves: 'Flash Cannon, Hypnosis, Psychic, Confuse Ray',
          tip: 'Levitate torna-o imune a Terra — use Fogo ou Sombrio!',
        },
        {
          pokemonId: 208,
          name: 'Steelix',
          level: 38,
          types: ['Steel', 'Ground'],
          moves: 'Rock Slide, Iron Tail, Screech, Sandstorm',
          tip: 'Defesa Especial baixíssima: Surf ou Flamethrower derrubam em 1 turno.',
        },
        {
          pokemonId: 411,
          name: 'Bastiodon',
          level: 41,
          types: ['Rock', 'Steel'],
          moves: 'Stone Edge, Iron Defense, Flash Cannon, Taunt',
          tip: '4x fraco a Lutador e Terra!',
        },
      ],
      beginnerCounters: ['Infernape', 'Houndoom', 'Garchomp/Gabite (Earthquake)', 'Gastrodon (Surf)'],
      tactic: 'Ataques especiais de Água e Fogo atravessam facilmente a enorme Defesa física do time do Byron.',
    },
    relatedAchievementIds: ['pt-ach-cyrus-celestic', 'pt-ach-riolu-egg', 'pt-ach-mine-badge'],
  },
  {
    id: 'pt-cap-08',
    number: '08',
    title: 'Os Três Lagos, Rota Gelada & Candice',
    regionArea: 'Biblioteca Canalave → Lakes Valor/Verity → Rotas 216–217 → Snowpoint',
    recommendedLevelRange: 'Nv. 41 – 45',
    summary:
      'Após a reunião na Biblioteca de Canalave, defenda Lake Valor (Saturn) e Lake Verity (Mars), atravesse as nevascas do norte pegando HM08 Rock Climb, vença Candice pela 7ª insígnia e testemunhe a derrota de Barry em Lake Acuity.',
    beginnerNote:
      'Aproveite a Rota 217 para capturar Swinub (→ Mamoswine) ou Sneasel (→ Weavile)! Ambos destroem o Garchomp de Cynthia na Liga.',
    missableAlerts: [
      'A HM08 Rock Climb está escondida atrás da casa no meio da nevasca na Rota 217 (logo à direita).',
      'Leve um Eevee até a pedra gelada (Ice Rock) na Rota 217 se quiser evoluí-lo para Glaceon.',
    ],
    steps: [
      {
        id: 'pt-c8-s1',
        title: 'Reúna-se com Rowan, Dawn/Lucas e Barry na Biblioteca de Canalave',
        description:
          'Suba ao último andar da biblioteca à esquerda da cidade para ouvir a lenda dos três lagos e sentir o tremor.',
      },
      {
        id: 'pt-c8-s2',
        title: 'Derrote o Comandante Saturn em Lake Valor',
        description:
          'Voe para Pastoria/Hotel Grand Lake, entre no lago seco e derrote Saturn (Golbat, Bronzor e Toxicroak).',
        achievementIds: ['pt-ach-lake-defense'],
      },
      {
        id: 'pt-c8-s3',
        title: 'Derrote a Comandante Mars em Lake Verity',
        description:
          'Voe para Twinleaf Town, entre em Lake Verity e vença Mars (Golbat, Bronzor e Purugly).',
      },
      {
        id: 'pt-c8-s4',
        title: 'Atravesse o Mt. Coronet Norte até a Rota 216',
        description:
          'Entre por Celestic Town (oeste) usando Strength e Surf até sair na rota coberta de neve.',
      },
      {
        id: 'pt-c8-s5',
        title: 'Colete a HM08 Rock Climb na nevasca da Rota 217',
        description:
          'Siga subindo pela neve; a Poké Ball da HM08 está logo atrás da primeira cabana à direita.',
      },
      {
        id: 'pt-c8-s6',
        title: 'Capture um Sneasel, Swinub ou Snorunt na Rota 217',
        description:
          'Garanta um atacante de Gelo para facilitar tanto contra o Cyrus quanto contra a Liga.',
      },
      {
        id: 'pt-c8-s7',
        title: 'Derrote Candice no Ginásio de Snowpoint City',
        description:
          'Quebre todas as bolas de neve deslizando no gelo e vença Sneasel, Piloswine, Abomasnow e Froslass (Nv. 44).',
        achievementIds: ['pt-ach-icicle-badge'],
      },
      {
        id: 'pt-c8-s8',
        title: 'Vá até Lake Acuity para encontrar Barry e Jupiter',
        description:
          'Use Rock Climb na ladeira oeste de Acuity Lakefront e presencie o plano de Jupiter.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 215,
        name: 'Sneasel',
        types: ['Dark', 'Ice'],
        location: 'Rotas 216–217 & Lake Acuity',
        method: 'Grama Alta',
        levelRange: 'Nv. 32–36',
        rate: '25%',
        beginnerTip: 'Evolui para Weavile com Razor Claw à noite.',
        priority: 'essencial',
      },
      {
        pokemonId: 220,
        name: 'Swinub',
        types: ['Ice', 'Ground'],
        location: 'Rota 217 & Acuity Lakefront',
        method: 'Grama Alta',
        levelRange: 'Nv. 32–35',
        rate: '20%',
        beginnerTip: 'Mamoswine (aprende AncientPower no Move Reminder de Pastoria) tem Ice Shard + Earthquake!',
        priority: 'essencial',
      },
      {
        pokemonId: 361,
        name: 'Snorunt',
        types: ['Ice'],
        location: 'Rota 216 & Acuity Lakefront',
        method: 'Grama Alta',
        levelRange: 'Nv. 32–34',
        rate: '10%–15%',
        beginnerTip: 'Snorunt fêmea vira Froslass com Dawn Stone.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Candice',
      city: 'Snowpoint City',
      badgeName: 'Icicle Badge',
      specialty: 'Gelo',
      recommendedLevel: 44,
      acePokemon: 'Froslass Nv. 44',
      teamPokemon: [
        {
          pokemonId: 215,
          name: 'Sneasel',
          level: 40,
          types: ['Dark', 'Ice'],
          moves: 'Slash, Icy Wind, Faint Attack, Avalanche',
          tip: '4x fraco a Lutador!',
        },
        {
          pokemonId: 221,
          name: 'Piloswine',
          level: 40,
          types: ['Ice', 'Ground'],
          moves: 'Ice Fang, Take Down, Mud Bomb, Blizzard',
          tip: 'Fraco a Água, Fogo, Lutador e Aço.',
        },
        {
          pokemonId: 460,
          name: 'Abomasnow',
          level: 42,
          types: ['Grass', 'Ice'],
          moves: 'Grass Whistle, Wood Hammer, Avalanche, Swagger',
          tip: '4x fraco a Fogo; cria granizo com Snow Warning.',
        },
        {
          pokemonId: 478,
          name: 'Froslass',
          level: 44,
          types: ['Ice', 'Ghost'],
          moves: 'Double Team, Blizzard, Shadow Ball, Psychic',
          tip: 'Muito chata por causa de Double Team + Blizzard 100% no granizo — derrote em 1 golpe com Fogo, Aço ou Sombrio!',
        },
      ],
      beginnerCounters: ['Infernape', 'Houndoom', 'Lucario', 'Magmar/Magmortar'],
      tactic: 'Evite usar tipo Dragão ou Terra contra Candice. Derrube Froslass antes que ela acumule Double Team.',
    },
    relatedAchievementIds: ['pt-ach-lake-defense', 'pt-ach-icicle-badge'],
  },
  {
    id: 'pt-cap-09',
    number: '09',
    title: 'Invasão ao HQ da Equipe Galactic',
    regionArea: 'Veilstone City → Galactic Warehouse & HQ',
    recommendedLevelRange: 'Nv. 44 – 47',
    summary:
      'Pegue a Storage Key com o agente Looker, invada os depósitos e o quartel-general da Equipe Galactic em Veilstone City, enfrente Cyrus para conquistar a Master Ball e derrote Saturn para libertar Uxie, Mesprit e Azelf.',
    beginnerNote:
      'Não use a Master Ball no Giratina ainda se quiser capturar Mesprit, Cresselia ou uma das Aves Errantes de Kanto facilmente — Dusk Balls funcionam maravilhosamente no Distortion World!',
    missableAlerts: [
      'Recolha o item Dubious Disc no andar subterrâneo do HQ da Equipe Galactic (evolui Porygon2 → Porygon-Z).',
    ],
    steps: [
      {
        id: 'pt-c9-s1',
        title: 'Pegue a Storage Key com Looker em Veilstone City',
        description:
          'Fale com o recruta parado na frente da sede Galactic; ele derruba a chave e Looker abre o armazém à esquerda.',
      },
      {
        id: 'pt-c9-s2',
        title: 'Encontre a Galactic Key no fundo do Warehouse',
        description:
          'Atravesse os teleportadores do armazém até encontrar a chave principal (e pegue a TM49 Snatch no caminho).',
      },
      {
        id: 'pt-c9-s3',
        title: 'Abra o prédio principal da Equipe Galactic (HQ)',
        description:
          'Use a Galactic Key na porta trancada da sede à direita de Veilstone e siga os painéis.',
      },
      {
        id: 'pt-c9-s4',
        title: 'Derrote Cyrus no escritório do Galactic HQ',
        description:
          'Vença Sneasel (Nv. 44), Golbat (Nv. 44) e Honchkrow (Nv. 46).',
        achievementIds: ['pt-ach-galactic-hq'],
      },
      {
        id: 'pt-c9-s4-mb',
        title: 'Receba a Master Ball com Cyrus',
        description:
          'Após vencer a batalha no escritório, Cyrus reconhece sua força e entrega a Master Ball.',
      },
      {
        id: 'pt-c9-s5',
        title: 'Derrote Saturn no laboratório do Galactic HQ',
        description:
          'Siga pelo teleportador verde e vença Saturn (Golbat, Bronzor e Toxicroak Nv. 44).',
      },
      {
        id: 'pt-c9-s5-trio',
        title: 'Aperte o botão para libertar o Trio dos Lagos',
        description:
          'Após vencer Saturn, pressione o painel para soltar Uxie, Mesprit e Azelf.',
      },
    ],
    keyEncounters: [],
    relatedAchievementIds: ['pt-ach-galactic-hq'],
  },
  {
    id: 'pt-cap-10',
    number: '10',
    title: 'Mt. Coronet, Spear Pillar & Distortion World',
    regionArea: 'Mt. Coronet → Spear Pillar → Distortion World',
    recommendedLevelRange: 'Nv. 46 – 50',
    summary:
      'Escale o Mt. Coronet usando Surf, Strength e Rock Climb até Spear Pillar, derrote Mars & Jupiter em dupla com Barry, mergulhe no icônico Distortion World para resolver os enigmas de gravidade, derrote a equipe final de Cyrus e capture Giratina (Nv. 47) na Origin Forme!',
    beginnerNote:
      'Leve pelo menos 30 Dusk Balls, 15 Ultra Balls e um bom estoque de Revives/Hyper Potions antes de subir o Mt. Coronet — você não poderá sair facilmente durante o clímax!',
    missableAlerts: [
      'Se você derrotar ou fugir de Giratina no Distortion World, ele reaparecerá em Turnback Cave no Nv. 70 após a Liga (junto com o portal para pegar a Griseous Orb).',
    ],
    steps: [
      {
        id: 'pt-c10-s1',
        title: 'Entre na entrada sul do Mt. Coronet (Rota 207)',
        description:
          'Use Surf na lagoa interna e suba usando Rock Climb no caminho da direita.',
      },
      {
        id: 'pt-c10-s2',
        title: 'Escale os andares de neve e cavernas até Spear Pillar',
        description:
          'Derrote os recrutas Galactic pelo caminho até alcançar o topo do templo sob o céu distorcido.',
      },
      {
        id: 'pt-c10-s3',
        title: 'Vença Mars e Jupiter em batalha em dupla com Barry',
        description:
          'Derrote a dupla no topo de Spear Pillar — Barry cura seu time logo após o duelo.',
      },
      {
        id: 'pt-c10-s4',
        title: 'Entre no portal aberto por Giratina para o Distortion World',
        description:
          'Acompanhe Cynthia através do portal após a aparição dramática de Giratina.',
      },
      {
        id: 'pt-c10-s5',
        title: 'Resolva o puzzle das pedras (Strength) e plataformas móveis',
        description:
          'Empurre os três pedregulhos nos buracos correspondentes junto aos espíritos de Uxie, Mesprit e Azelf (Cynthia cura seu time antes da luta final!).',
      },
      {
        id: 'pt-c10-s6',
        title: 'Derrote Cyrus no clímax do Distortion World',
        description:
          'Enfrente Houndoom (Nv. 45), Honchkrow (Nv. 47), Gyarados (Nv. 46), Crobat (Nv. 46) e Weavile (Nv. 48).',
        achievementIds: ['pt-ach-distortion-cyrus'],
      },
      {
        id: 'pt-c10-s7',
        title: 'Salve e capture Giratina Nv. 47 (Origin Forme)',
        description:
          'Dusk Balls têm bônus máximo aqui! Enfraqueça com cuidado e aplique sono ou paralisia.',
        achievementIds: ['pt-ach-giratina'],
      },
      {
        id: 'pt-c10-s8',
        title: 'Saia para Sendoff Spring e fale com o Prof. Rowan em Sandgem',
        description:
          'Após retornar pela saída aberta por Cynthia, vá reportar o ocorrido ao professor.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 487,
        name: 'Giratina',
        types: ['Ghost', 'Dragon'],
        location: 'Distortion World',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 47',
        rate: '100% (Único)',
        beginnerTip: 'Excelente lendário para usar na Liga (imune a Lutador/Normal e muito resistente).',
        priority: 'lendario',
      },
      {
        pokemonId: 359,
        name: 'Absol',
        types: ['Dark'],
        location: 'Mt. Coronet (Topo)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 38–40',
        rate: '10%–20%',
        beginnerTip: 'Bom atacante Sombrio físico se quiser cobertura para Lucian.',
        priority: 'raro',
      },
    ],
    relatedAchievementIds: ['pt-ach-distortion-cyrus', 'pt-ach-giratina'],
  },
  {
    id: 'pt-cap-11',
    number: '11',
    title: 'Sunyshore City & 8º Ginásio (Volkner)',
    regionArea: 'Rota 222 → Sunyshore City → Vista Lighthouse',
    recommendedLevelRange: 'Nv. 47 – 51',
    summary:
      'Agora que o bloqueio de Valor Lakefront acabou, siga pela Rota 222 até Sunyshore City, chame Volkner no Farol Vista, conquiste a 8ª insígnia (Beacon Badge) e receba HM07 Waterfall de Jasmine na praia norte.',
    beginnerNote:
      'Garchomp (ou qualquer Pokémon com Earthquake) derrota sozinho quase todo o ginásio de Volkner — tome cuidado apenas com o Ice Fang do Luxray!',
    missableAlerts: [
      'A casa no topo leste de Sunyshore (Julia) dá uma fita diária diferente todos os dias da semana.',
    ],
    steps: [
      {
        id: 'pt-c11-s1',
        title: 'Atravesse a Rota 222 rumo a Sunyshore City',
        description:
          'Voe para Pastoria/Hotel Grand Lake e siga pelo leste recém-liberado (ótimo lugar para pegar Electabuzz!).',
      },
      {
        id: 'pt-c11-s2',
        title: 'Converse com Flint e depois chame Volkner no Vista Lighthouse',
        description:
          'Entre no farol no sudeste da cidade e fale com Volkner para que ele volte ao ginásio.',
      },
      {
        id: 'pt-c11-s3',
        title: 'Derrote Volkner no Ginásio de Sunyshore City',
        description:
          'Gire as engrenagens azuis e verdes para alcançar Jolteon (Nv. 46), Raichu (Nv. 46), Luxray (Nv. 48) e Electivire (Nv. 50).',
        achievementIds: ['pt-ach-beacon-badge'],
      },
      {
        id: 'pt-c11-s4',
        title: 'Receba a HM07 Waterfall com Jasmine na praia norte',
        description:
          'Suba pela saída norte de Sunyshore até a areia e fale com Jasmine (Líder de Olivine em Johto!).',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 125,
        name: 'Electabuzz',
        types: ['Electric'],
        location: 'Rota 222',
        method: 'Grama Alta',
        levelRange: 'Nv. 39–41',
        rate: '25%',
        beginnerTip: 'Excelente opção Elétrica para o fim do jogo (evolui para Electivire com Electirizer).',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Volkner',
      city: 'Sunyshore City',
      badgeName: 'Beacon Badge',
      specialty: 'Elétrico',
      recommendedLevel: 50,
      acePokemon: 'Electivire Nv. 50',
      teamPokemon: [
        {
          pokemonId: 135,
          name: 'Jolteon',
          level: 46,
          types: ['Electric'],
          moves: 'Charge Beam, Quick Attack, Last Resort, Iron Tail',
          tip: 'Rápido, mas frágil contra Earthquake.',
        },
        {
          pokemonId: 26,
          name: 'Raichu',
          level: 46,
          types: ['Electric'],
          moves: 'Spark, Quick Attack, Focus Blast, Thunder Wave',
          tip: 'Cuidado com Focus Blast em Pokémon de Pedra/Aço.',
        },
        {
          pokemonId: 405,
          name: 'Luxray',
          level: 48,
          types: ['Electric'],
          moves: 'Spark, Ice Fang, Crunch, Roar',
          tip: 'Tem Ice Fang — não subestime se estiver com Garchomp em HP baixo!',
        },
        {
          pokemonId: 466,
          name: 'Electivire',
          level: 50,
          types: ['Electric'],
          moves: 'ThunderPunch, Quick Attack, Fire Punch, Giga Impact',
          tip: 'Cobertura gigante com Fire Punch + ThunderPunch; finalize com Earthquake forte.',
        },
      ],
      beginnerCounters: ['Garchomp (Earthquake)', 'Gastrodon', 'Mamoswine', 'Gliscor'],
      tactic: 'Um bom Pokémon do tipo Terra com Earthquake vence todos os quatro com velocidade.',
    },
    relatedAchievementIds: ['pt-ach-beacon-badge'],
  },
  {
    id: 'pt-cap-12',
    number: '12',
    title: 'Victory Road & Liga Pokémon (Cynthia)',
    regionArea: 'Rota 223 → Victory Road → Pokémon League',
    recommendedLevelRange: 'Nv. 53 – 62',
    summary:
      'Navegue pela Rota 223, escale a cachoeira até a Victory Road, vença Barry na porta da Liga e enfrente uma das Ligas Pokémon mais difíceis de toda a franquia: Aaron, Bertha, Flint, Lucian e a lendária Campeã Cynthia!',
    beginnerNote:
      'Compre Full Restores, Hyper Potions e Revives em quantidade antes da Liga. O Garchomp de Cynthia (Nv. 62) tem Earthquake, Dragon Rush, Brick Break e Flamethrower — um Pokémon com ataque de Gelo rápido ou X-Speed/X-Attack faz toda a diferença!',
    missableAlerts: [
      'Não deixe de pegar a TM29 Psychic (Rota 211/Victory Road) e a Razor Claw escondida na Victory Road (para evoluir Sneasel → Weavile).',
    ],
    steps: [
      {
        id: 'pt-c12-s1',
        title: 'Atravesse a Rota 223 usando Surf e HM07 Waterfall',
        description:
          'Suba as correntes até o Centro Pokémon da entrada sul da Victory Road.',
      },
      {
        id: 'pt-c12-s2',
        title: 'Atravesse a Victory Road até a saída norte',
        description:
          'Use Strength, Rock Smash, Surf, Waterfall e Rock Climb (e colete a Razor Claw!).',
        achievementIds: ['pt-ach-victory-road'],
      },
      {
        id: 'pt-c12-s3',
        title: 'Derrote Barry antes de entrar na Liga Pokémon',
        description:
          'Ele aparece de surpresa na recepção da Liga com time entre Nv. 47 e 51.',
      },
      {
        id: 'pt-c12-s4',
        title: 'Estoque Full Restores, Revives e Full Heals na loja da Liga',
        description:
          'Cure seu time e salve o jogo antes de passar pelas portas.',
      },
      {
        id: 'pt-c12-s5',
        title: 'Vença Aaron (Inseto) da Elite Four',
        description:
          'Use Fogo/Voador contra Yanmega, Scizor, Vespiquen e Heracross; use Terra no Drapion Nv. 53.',
        achievementIds: ['pt-ach-e4-aaron'],
      },
      {
        id: 'pt-c12-s6',
        title: 'Vença Bertha (Terra) da Elite Four',
        description:
          'Use Planta/Água contra Whiscash, Hippowdon, Golem e Rhyperior; use Gelo no Gliscor Nv. 53.',
        achievementIds: ['pt-ach-e4-bertha'],
      },
      {
        id: 'pt-c12-s7',
        title: 'Vença Flint (Fogo) da Elite Four',
        description:
          'Agora Flint tem 5 Pokémon de Fogo de verdade! Use Surf e Earthquake contra Houndoom, Flareon, Rapidash, Infernape e Magmortar (Nv. 57).',
        achievementIds: ['pt-ach-e4-flint'],
      },
      {
        id: 'pt-c12-s8',
        title: 'Vença Lucian (Psíquico) da Elite Four',
        description:
          'Ataques Sombrio/Fantasma resolvem Mr. Mime, Espeon e Alakazam; use Fogo no Bronzong e Voador/Fantasma no Gallade (Nv. 59).',
        achievementIds: ['pt-ach-e4-lucian'],
      },
      {
        id: 'pt-c12-s9',
        title: 'Derrote a Campeã Cynthia e entre no Hall of Fame',
        description:
          'Supere Spiritomb (Nv. 58), Roserade (Nv. 58), Togekiss (Nv. 60), Lucario (Nv. 60), Milotic (Nv. 58) e Garchomp (Nv. 62)!',
        achievementIds: ['pt-ach-cynthia'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 458,
        name: 'Mantyke',
        types: ['Water', 'Flying'],
        location: 'Rota 223',
        method: 'Surf',
        levelRange: 'Nv. 30–40',
        rate: '20%',
        beginnerTip: 'Evolui para Mantine ao subir de nível com um Remoraid na equipe.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Cynthia (Campeã)',
      city: 'Liga Pokémon de Sinnoh',
      badgeName: 'Hall of Fame',
      specialty: 'Equipe Mista',
      recommendedLevel: 60,
      acePokemon: 'Garchomp Nv. 62',
      teamPokemon: [
        {
          pokemonId: 442,
          name: 'Spiritomb',
          level: 58,
          types: ['Ghost', 'Dark'],
          moves: 'Dark Pulse, Psychic, Silver Wind, Shadow Ball',
          tip: 'Sem fraquezas na Gen 4 — ótimo momento para usar X-Items (setup) e preparar um sweep!',
        },
        {
          pokemonId: 407,
          name: 'Roserade',
          level: 58,
          types: ['Grass', 'Poison'],
          moves: 'Energy Ball, Sludge Bomb, Shadow Ball, Extrasensory',
          tip: 'Fraco a Fogo, Voador, Gelo e Psíquico.',
        },
        {
          pokemonId: 468,
          name: 'Togekiss',
          level: 60,
          types: ['Normal', 'Flying'],
          moves: 'Air Slash, Aura Sphere, Water Pulse, Shock Wave',
          tip: 'Use Elétrico, Gelo ou Pedra antes que flinche seu time.',
        },
        {
          pokemonId: 448,
          name: 'Lucario',
          level: 60,
          types: ['Fighting', 'Steel'],
          moves: 'Aura Sphere, Flash Cannon, Stone Edge, Psychic',
          tip: 'Derrube rápido com Fogo, Terra ou Lutador.',
        },
        {
          pokemonId: 350,
          name: 'Milotic',
          level: 58,
          types: ['Water'],
          moves: 'Surf, Ice Beam, Recover, Mirror Coat',
          tip: 'Muito tanque — cuidado com Mirror Coat contra golpes Especiais.',
        },
        {
          pokemonId: 445,
          name: 'Garchomp',
          level: 62,
          types: ['Dragon', 'Ground'],
          moves: 'Earthquake, Dragon Rush, Brick Break, Flamethrower',
          tip: '4x fraco a Gelo! Um Weavile, Mamoswine ou golpe de Gelo rápido é a chave da vitória.',
        },
      ],
      beginnerCounters: ['Weavile (Ice Punch/Avalanche)', 'Mamoswine (Ice Shard)', 'Garchomp próprio', 'Giratina'],
      tactic: 'Spiritomb não bate tão forte — use-o para dar buff no seu atacante mais rápido (Dragon Dance, Swords Dance ou X-Speed) e atravessar a equipe da Campeã.',
    },
    relatedAchievementIds: [
      'pt-ach-victory-road',
      'pt-ach-e4-aaron',
      'pt-ach-e4-bertha',
      'pt-ach-e4-flint',
      'pt-ach-e4-lucian',
      'pt-ach-cynthia',
    ],
  },
  {
    id: 'pt-cap-13',
    number: '13',
    title: 'Pós-Game: Battle Frontier, Stark Mountain & Lendários',
    regionArea: 'Fight/Survival/Resort Areas → Stark Mountain → Lagos → Spear Pillar',
    recommendedLevelRange: 'Nv. 50 – 75',
    summary:
      'Complete a visualização dos 210 Pokémon de Sinnoh para liberar a National Dex, desbrave a ilha de pós-game (Battle Frontier, Stark Mountain com Buck e Heatran, Villa e Battleground de revanches) e capture todos os lendários extras de Platinum: Trio dos Lagos, Dialga, Palkia, Cresselia, Aves de Kanto, Regigigas e Spiritomb!',
    beginnerNote:
      'Para completar os 210 vistos rapidamente antes de pegar a National Dex, lembre-se de examinar o livro na mansão atrás do Centro Pokémon de Celestic Town (isso registra a vista de Manaphy!).',
    missableAlerts: [
      'Depois de derrotar Heatran ou qualquer lendário estático, salve antes — se errar a captura, basta resetar.',
      'Ao enfrentar Regigigas em Snowpoint Temple, ele está no Nv. 1! Use False Swipe e Dusk/Timer Balls para não nocauteá-lo.',
    ],
    steps: [
      {
        id: 'pt-c13-s1',
        title: 'Examine o livro na mansão de Celestic Town (Manaphy visto)',
        description:
          'Necessário para completar os 210 Pokémon vistos da Sinnoh Dex sem precisar de evento.',
      },
      {
        id: 'pt-c13-s2',
        title: 'Receba a National Pokédex e o Poké Radar em Sandgem Town',
        description:
          'Com os 210 Pokémon vistos, fale com o Prof. Rowan (e Prof. Oak!) para desbloquear todo o pós-game.',
        achievementIds: ['pt-ach-national-dex'],
      },
      {
        id: 'pt-c13-s3',
        title: 'Pegue a Super Rod na entrada da Fight Area',
        description:
          'Pegue o barco em Snowpoint City até a Fight Area e fale com o pescador logo no cais norte.',
      },
      {
        id: 'pt-c13-s4',
        title: 'Visite a Battle Frontier e conquiste seus Prints',
        description:
          'São 5 arenas em Platinum: Battle Tower, Factory, Arcade, Castle e Hall (revanches contra os Frontier Brains).',
        achievementIds: ['pt-ach-frontier'],
      },
      {
        id: 'pt-c13-s5',
        title: 'Recolha a Villa gratuita na Resort Area',
        description:
          'Explore as Rotas 225–230 até a Resort Area e aceite a casa de presente do homem da entrada.',
      },
      {
        id: 'pt-c13-s6',
        title: 'Conclua a missão de Stark Mountain acompanhando Buck',
        description:
          'Derrote Mars, Jupiter e Charon na caverna vulcânica com Buck e depois fale com ele na casa de Survival Area.',
      },
      {
        id: 'pt-c13-s7',
        title: 'Capture Heatran Nv. 50 no fundo de Stark Mountain',
        description:
          'Retorne ao fundo da montanha após conversar com Buck para enfrentar o lendário Fogo/Aço.',
        achievementIds: ['pt-ach-heatran'],
      },
      {
        id: 'pt-c13-s8',
        title: 'Capture Uxie, Azelf e Mesprit nos Três Lagos (Nv. 50)',
        description:
          'Uxie e Azelf são estáticos; Mesprit foge e vaga por Sinnoh (rastreie pelo Marking Map do Pokétch).',
        achievementIds: ['pt-ach-lake-trio'],
      },
      {
        id: 'pt-c13-s9',
        title: 'Pegue a Adamant Orb na caverna secreta do Mt. Coronet',
        description:
          'Use Waterfall dentro do Mt. Coronet para acessar a sala secreta e coletar a Adamant Orb.',
      },
      {
        id: 'pt-c13-s9-lustrous',
        title: 'Pegue a Lustrous Orb na caverna secreta do Mt. Coronet',
        description:
          'Na mesma sala secreta atrás da cachoeira do Mt. Coronet, colete a Lustrous Orb.',
      },
      {
        id: 'pt-c13-s10-celestic',
        title: 'Fale com a avó de Cynthia em Celestic Town',
        description:
          'Ouça a história sobre Dialga e Palkia para liberar os portais no topo do Spear Pillar.',
      },
      {
        id: 'pt-c13-s10',
        title: 'Capture Dialga e Palkia no Spear Pillar (Nv. 70)',
        description:
          'Suba em Spear Pillar e toque nos dois portais (um por vez) para capturar ambos no mesmo save.',
        achievementIds: ['pt-ach-dialga-palkia'],
      },
      {
        id: 'pt-c13-s11',
        title: 'Capture Cresselia (Nv. 50) após visitar Fullmoon Island',
        description:
          'Fale com o filho do marinheiro em Canalave City, pegue a Lunar Wing na ilha e rastreie Cresselia por Sinnoh.',
        achievementIds: ['pt-ach-cresselia'],
      },
      {
        id: 'pt-c13-s12-oak',
        title: 'Visite o Prof. Oak em Eterna City (Up-Grade + aves)',
        description:
          'Fale com o Prof. Oak na casa dele em Eterna para receber o Up-Grade e liberar as 3 aves errantes.',
      },
      {
        id: 'pt-c13-s12',
        title: 'Capture Articuno, Zapdos e Moltres errantes (Nv. 60)',
        description:
          'Use o Marking Map do Pokétch para rastrear e capturar as 3 aves lendárias por Sinnoh.',
        achievementIds: ['pt-ach-kanto-birds'],
      },
      {
        id: 'pt-c13-s13',
        title: 'Pegue a Griseous Orb em Turnback Cave / Distortion World',
        description:
          'Após a Liga, entre em Turnback Cave (Rota 214) e atravesse o portal para coletar a orbe de Giratina.',
      },
      {
        id: 'pt-c13-s14',
        title: 'Capture Spiritomb na Hallowed Tower (Rota 209)',
        description:
          'Com a Odd Keystone inserida e 32 interações com outros jogadores no Underground, Spiritomb aparece no Nv. 25.',
        achievementIds: ['pt-ach-spiritomb'],
      },
      {
        id: 'pt-c13-s15',
        title: 'Capture Regigigas Nv. 1 em Snowpoint Temple',
        description:
          'Leve Regirock, Regice e Registeel na equipe até o último andar de Snowpoint Temple.',
        achievementIds: ['pt-ach-regigigas'],
      },
      {
        id: 'pt-c13-s16',
        title: 'Enfrente os Líderes de Ginásio no Battleground (Survival Area)',
        description:
          'Todos os dias aparecem Líderes e parceiros aleatórios para revanches de nível alto — ótimo para treinar até Nv. 100!',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 485,
        name: 'Heatran',
        types: ['Fire', 'Steel'],
        location: 'Stark Mountain',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: '100% (Único)',
        beginnerTip: 'Excelente defensor; fraco 4x a Terra.',
        priority: 'lendario',
      },
      {
        pokemonId: 483,
        name: 'Dialga',
        types: ['Steel', 'Dragon'],
        location: 'Spear Pillar',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: '100% (Único)',
        beginnerTip: 'Exige Adamant Orb e visita à avó de Cynthia.',
        priority: 'lendario',
      },
      {
        pokemonId: 484,
        name: 'Palkia',
        types: ['Water', 'Dragon'],
        location: 'Spear Pillar',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: '100% (Único)',
        beginnerTip: 'Exige Lustrous Orb — capturável no mesmo save que Dialga.',
        priority: 'lendario',
      },
      {
        pokemonId: 488,
        name: 'Cresselia',
        types: ['Psychic'],
        location: 'Errante após Fullmoon Island',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: 'Errante',
        beginnerTip: 'Use Mean Look ou reserve uma Master Ball.',
        priority: 'lendario',
      },
      {
        pokemonId: 486,
        name: 'Regigigas',
        types: ['Normal'],
        location: 'Snowpoint Temple',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 1',
        rate: 'Requer 3 Regis',
        beginnerTip: 'Use False Swipe obrigatoriamente por estar no Nv. 1!',
        priority: 'lendario',
      },
    ],
    relatedAchievementIds: [
      'pt-ach-national-dex',
      'pt-ach-lake-trio',
      'pt-ach-heatran',
      'pt-ach-dialga-palkia',
      'pt-ach-cresselia',
      'pt-ach-kanto-birds',
      'pt-ach-regigigas',
      'pt-ach-frontier',
      'pt-ach-spiritomb',
    ],
  },
];
