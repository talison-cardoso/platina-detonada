import { WalkthroughChapter } from '@/lib/types';

export function getBdspChapters(gameId: string): WalkthroughChapter[] {
  const isSp = gameId === 'shiningpearl';
  const coverName = isSp ? 'Palkia' : 'Dialga';
  const coverId = isSp ? 484 : 483;

  return [
    {
      id: 'bdsp-cap-01',
      number: '01',
      title: 'Twinleaf Town, Lago Verity & 1º Ginásio (Roark)',
      regionArea: 'Twinleaf → Sandgem → Jubilife → Oreburgh City',
      recommendedLevelRange: 'Nv. 5–15',
      summary:
        'Escolha Turtwig, Chimchar ou Piplup na maleta do Prof. Rowan, pegue o Pokétch em Jubilife City, vença Barry e conquiste a Coal Badge de Roark em Oreburgh.',
      beginnerNote:
        'Exp. Share fica sempre ativo para todo o time em BDSP — capture Starly e Shinx cedo enquanto treina seu inicial até Nv. 14.',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-01-start',
          title: 'Receber inicial no Lago Verity e pegar Pokétch',
          description: 'Visite o laboratório em Sandgem Town e complete o quiz dos 3 palhaços em Jubilife City para ganhar o Pokétch.',
        },
        {
          id: 'bdsp-01-roark',
          title: 'Encontrar Roark na Oreburgh Mine e vencer a Coal Badge',
          description: 'Fale com Roark no fundo da mina para ele voltar ao ginásio e derrote Geodude, Onix e Cranidos.',
        },
      ],
      keyEncounters: [
        { pokemonId: 396, name: 'Starly', types: ['Normal', 'Flying'], location: 'Rota 201', method: 'Grama Alta', levelRange: 'Nv. 2–4', rate: 'Comum', beginnerTip: 'Essencial contra Gardenia e Maylene!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Roark',
        city: 'Oreburgh City',
        badgeName: 'Coal Badge',
        specialty: 'Pedra (Rock)',
        recommendedLevel: 14,
        acePokemon: 'Cranidos (Nv. 14)',
        teamPokemon: [
          { pokemonId: 74, name: 'Geodude', level: 12, types: ['Rock', 'Ground'], tip: 'Fraqueza 4x a Água e Planta.' },
          { pokemonId: 95, name: 'Onix', level: 12, types: ['Rock', 'Ground'], tip: 'Fraqueza 4x a Água e Planta.' },
          { pokemonId: 408, name: 'Cranidos', level: 14, types: ['Rock'], tip: 'Headbutt bate muito forte; derrube com Mach Punch/Water/Grass!' },
        ],
        beginnerCounters: ['Monferno (Mach Punch)', 'Turtwig', 'Piplup', 'Budew'],
        tactic: 'Ataques de Água, Planta ou o Mach Punch do Monferno vencem o time inteiro.',
      },
    },
    {
      id: 'bdsp-cap-02',
      number: '02',
      title: 'Floaroma, Eterna Forest & 2º Ginásio (Gardenia)',
      regionArea: 'Jubilife → Floaroma Town → Eterna Forest → Eterna City',
      recommendedLevelRange: 'Nv. 16–23',
      summary:
        'Resgate o Valley Windworks da Team Galactic (onde Drifloon aparece às sextas), receba Mew/Jirachi em Floaroma se tiver saves compatíveis e vença Gardenia em Eterna.',
      beginnerNote:
        'Um casal de idosos no sudoeste de Floaroma Town entrega Mew (save de Let’s Go) e Jirachi (save de Sword/Shield) gratuitamente no Nv. 1–5!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-02-windworks',
          title: 'Expulsar a Team Galactic de Valley Windworks',
          description: 'Pegue a chave na Floaroma Meadow, vença Mars (Purugly Nv. 16) e atravesse a Eterna Forest ao lado de Cheryl.',
        },
        {
          id: 'bdsp-02-gardenia',
          title: 'Derrotar Gardenia no Eterna Gym',
          description: 'Encontre todas as 4 treinadoras escondidas no ginásio e vença Cherubi, Turtwig e Roserade pela Forest Badge!',
        },
      ],
      keyEncounters: [
        { pokemonId: 425, name: 'Drifloon', types: ['Ghost', 'Flying'], location: 'Valley Windworks (Sextas-feiras)', method: 'Estático / Lendário', levelRange: 'Nv. 22', rate: '1x toda sexta', beginnerTip: 'Aparece apenas às sextas após expulsar a Team Galactic!', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Gardenia',
        city: 'Eterna City',
        badgeName: 'Forest Badge',
        specialty: 'Planta (Grass)',
        recommendedLevel: 22,
        acePokemon: 'Roserade (Nv. 22)',
        teamPokemon: [
          { pokemonId: 420, name: 'Cherubi', level: 19, types: ['Grass'], tip: 'Setup rápido.' },
          { pokemonId: 387, name: 'Turtwig', level: 19, types: ['Grass'], tip: 'Usa Reflect.' },
          { pokemonId: 407, name: 'Roserade', level: 22, types: ['Grass', 'Poison'], tip: 'Grass Knot é poderoso — ataque com Fogo, Voador ou Gelo!' },
        ],
        beginnerCounters: ['Monferno', 'Staravia', 'Crobat / Golbat'],
        tactic: 'Wing Attack de Staravia e Flame Wheel de Monferno resolvem com tranquilidade.',
      },
    },
    {
      id: 'bdsp-cap-03',
      number: '03',
      title: 'Grand Underground, Wayward Cave, Hearthome & Solaceon',
      regionArea: 'Grand Underground → Cycling Road → Hearthome → Solaceon',
      recommendedLevelRange: 'Nv. 23–28',
      summary:
        'Desbloqueie o Explorer Kit em Eterna City, capture exclusivos e Gible na Wayward Cave (não precisa mais de Strength!), passe por Hearthome e siga até Veilstone.',
      beginnerNote:
        'Diferente de Diamond/Pearl originais, na Wayward Cave secreta sob a Cycling Road os blocos de Strength foram removidos — Gible já pode ser capturado aqui!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-ext-underground'],
      steps: [
        {
          id: 'bdsp-03-underground',
          title: 'Explorar o Grand Underground com o Explorer Kit',
          description: 'Receba o kit ao lado do Centro Pokémon de Eterna e desça nos Hideaways em busca de Houndour, Ralts, Togepi e fósseis.',
        },
        {
          id: 'bdsp-03-hearthome',
          title: 'Pegar Gible e passar por Hearthome e Solaceon',
          description: 'Fantina ainda não está no ginásio (ela volta após o 4º!) — experimente os Super Contests e avance à Rota 215.',
        },
      ],
      keyEncounters: [
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Wayward Cave (Sala secreta sob Cycling Road)', method: 'Grama Alta', levelRange: 'Nv. 15–19', rate: '15%', beginnerTip: 'Excelente escolha para evoluir em Garchomp!', priority: 'essencial' },
      ],
    },
    {
      id: 'bdsp-cap-04',
      number: '04',
      title: 'Veilstone City & 3º Ginásio (Maylene)',
      regionArea: 'Rota 215 → Veilstone City → Veilstone Gym',
      recommendedLevelRange: 'Nv. 28–32',
      summary:
        'Chegue a Veilstone City, libere o acesso do Grand Underground dos 32 NPCs e derrote Maylene e seu Lucario para conquistar a Cobble Badge.',
      beginnerNote:
        'O Lucario de Maylene é Aço/Lutador (fraco a Fogo, Terra e Lutador, e neutro a Voador/Psíquico!).',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms', 'bdsp-obj-ext-underground'],
      steps: [
        {
          id: 'bdsp-04-veilstone',
          title: 'Atravessar a Rota 215 até Veilstone City',
          description: 'Garanta o TM de Shock Wave / Brick Break e enfrente os capangas na frente do depósito Galactic depois.',
        },
        {
          id: 'bdsp-04-maylene',
          title: 'Derrotar Maylene no Veilstone Gym',
          description: 'Empurre os sacos de pancada e derrote Meditite, Machoke e Lucario Nv. 30 pela Cobble Badge.',
        },
      ],
      keyEncounters: [
        isSp
          ? { pokemonId: 410, name: 'Shieldon', types: ['Rock', 'Steel'], location: 'Armor Fossil (Underground)', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: 'Exclusivo SP', beginnerTip: 'Reviva em Oreburgh Museum.', priority: 'recomendado' }
          : { pokemonId: 408, name: 'Cranidos', types: ['Rock'], location: 'Skull Fossil (Underground)', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: 'Exclusivo BD', beginnerTip: 'Reviva em Oreburgh Museum.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Maylene',
        city: 'Veilstone City',
        badgeName: 'Cobble Badge',
        specialty: 'Lutador (Fighting)',
        recommendedLevel: 31,
        acePokemon: 'Lucario (Nv. 30)',
        teamPokemon: [
          { pokemonId: 307, name: 'Meditite', level: 27, types: ['Fighting', 'Psychic'], tip: 'Cuidado com Drain Punch.' },
          { pokemonId: 67, name: 'Machoke', level: 27, types: ['Fighting'], tip: 'Fácil de derrubar com Voador/Psíquico.' },
          { pokemonId: 448, name: 'Lucario', level: 30, types: ['Fighting', 'Steel'], tip: 'Fogo (Monferno/Houndoom) ou Terra resolve rápido!' },
        ],
        beginnerCounters: ['Monferno', 'Houndoom', 'Staravia', 'Gyarados'],
        tactic: 'Ataques de Fogo e Terra derrubam Lucario sem sofrer resistências.',
      },
    },
    {
      id: 'bdsp-cap-05',
      number: '05',
      title: 'Pastoria City & 4º Ginásio (Crasher Wake)',
      regionArea: 'Valor Lakefront → Pastoria City → Pastoria Gym',
      recommendedLevelRange: 'Nv. 29–34',
      summary:
        'Chegue a Pastoria City pelo litoral de Valor Lakefront, visite o Great Marsh (Defog HM) e enfrente Crasher Wake no ginásio aquático pela Fen Badge.',
      beginnerNote:
        'Contra Crasher Wake, lembre-se que Quagsire é Água/Terra (4x fraco a Planta e imune a Elétrico!) — um golpe de Planta resolve o time inteiro facilmente.',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-05-greatmarsh',
          title: 'Visitar o Great Marsh e obter o HM Defog',
          description: 'Explore o Great Marsh na entrada de Pastoria City para pegar Defog com o NPC logo na área inicial e treinar até o Nv. 30.',
        },
        {
          id: 'bdsp-05-wake',
          title: 'Derrotar Crasher Wake no Pastoria Gym (4º)',
          description: 'Mude o nível da água nos botões e vença Gyarados, Quagsire e Floatzel pela Fen Badge.',
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Crasher Wake',
        city: 'Pastoria City',
        badgeName: 'Fen Badge',
        specialty: 'Água (Water)',
        recommendedLevel: 31,
        acePokemon: 'Floatzel (Nv. 30)',
        teamPokemon: [
          { pokemonId: 130, name: 'Gyarados', level: 27, types: ['Water', 'Flying'], tip: 'Fraqueza 4x a Elétrico!' },
          { pokemonId: 195, name: 'Quagsire', level: 27, types: ['Water', 'Ground'], tip: 'Imune a Elétrico — fraqueza 4x a Planta!' },
          { pokemonId: 419, name: 'Floatzel', level: 30, types: ['Water'], tip: 'Muito rápido e com Ice Fang/Crunch; ataque com Planta ou Elétrico.' },
        ],
        beginnerCounters: ['Torterra / Grotle', 'Roserade', 'Luxray (contra Gyarados/Floatzel)', 'Gastrodon'],
        tactic: 'Use Elétrico em Gyarados e ataques de Planta (Roserade/Torterra) contra Quagsire e Floatzel.',
      },
    },
    {
      id: 'bdsp-cap-06',
      number: '06',
      title: 'Celestic Town, Hearthome City & 5º Ginásio (Fantina)',
      regionArea: 'Rota 210 → Celestic Town (Surf HM) → Hearthome Gym',
      recommendedLevelRange: 'Nv. 33–38',
      summary:
        'Obtenha a Secret Potion com Cynthia, cure os Psyducks da Rota 210, receba o HM Surf em Celestic Town e retorne a Hearthome City para vencer Fantina pela Relic Badge.',
      beginnerNote:
        'Contra Fantina, leve ataques Noturnos (Bite/Crunch) ou Fantasmas (Shadow Claw/Shadow Ball) e cuidado com a velocidade de Gengar e Mismagius!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-06-celestic',
          title: 'Curar os Psyducks e liberar o HM Surf em Celestic Town',
          description: 'Derrote o capanga Galactic com a Secret Potion de Cynthia, ajude a avó dela nas ruínas e garanta o HM Surf.',
        },
        {
          id: 'bdsp-05-fantina',
          title: 'Retornar a Hearthome e vencer Fantina (5º)',
          description: 'Resolva as questões de aritmética nas portas do ginásio e derrote Drifblim, Gengar e Mismagius pela Relic Badge.',
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Fantina',
        city: 'Hearthome City',
        badgeName: 'Relic Badge',
        specialty: 'Fantasma (Ghost)',
        recommendedLevel: 36,
        acePokemon: 'Mismagius (Nv. 36)',
        teamPokemon: [
          { pokemonId: 426, name: 'Drifblim', level: 32, types: ['Ghost', 'Flying'], tip: 'Fraco a Elétrico, Pedra e Gelo.' },
          { pokemonId: 94, name: 'Gengar', level: 34, types: ['Ghost', 'Poison'], tip: 'Velocidade alta; ataque com Noturno ou Terra.' },
          { pokemonId: 429, name: 'Mismagius', level: 36, types: ['Ghost'], tip: 'Sp. Atk alto com Shadow Ball/Dazzling Gleam.' },
        ],
        beginnerCounters: ['Luxray (Crunch)', 'Gyarados (Crunch)', 'Honchkrow / Skuntank', 'Houndoom'],
        tactic: 'Ataques Noturnos como Crunch e Bite funcionam contra todos os três!',
      },
    },
    {
      id: 'bdsp-cap-07',
      number: '07',
      title: 'Iron Island, Canalave City (Byron) & Lagos de Sinnoh',
      regionArea: 'Canalave City → Iron Island → Canalave Gym → Lagos',
      recommendedLevelRange: 'Nv. 38–43',
      summary:
        'Explore a Iron Island com Riley (receba o ovo de Riolu!), conquiste a Mine Badge de Byron em Canalave (6º) e defenda os lagos Valor e Verity da Team Galactic.',
      beginnerNote:
        'Deixe 1 espaço livre no time antes de terminar a Iron Island para pegar o ovo de Riolu!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-06-byron',
          title: 'Vencer Byron no Canalave Gym (6º)',
          description: 'Derrote Bronzor, Steelix e Bastiodon usando Fogo, Lutador ou Terra para ganhar a Mine Badge.',
        },
        {
          id: 'bdsp-06-lakes',
          title: 'Defender os Lagos Valor e Verity',
          description: 'Vença Saturn no Lago Valor e Mars no Lago Verity, depois siga para o norte congelado rumo a Snowpoint City.',
        },
      ],
      keyEncounters: [
        { pokemonId: 447, name: 'Riolu', types: ['Fighting'], location: 'Iron Island (Ovo de Riley)', method: 'Presente / Fóssil', levelRange: 'Nv. 1', rate: '1x Ovo', beginnerTip: 'Evolui para Lucario com amizade durante o Dia!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Byron',
        city: 'Canalave City',
        badgeName: 'Mine Badge',
        specialty: 'Aço (Steel)',
        recommendedLevel: 40,
        acePokemon: 'Bastiodon (Nv. 41)',
        teamPokemon: [
          { pokemonId: 436, name: 'Bronzor', level: 36, types: ['Steel', 'Psychic'], tip: 'Levitate anula Terra; use Fogo.' },
          { pokemonId: 208, name: 'Steelix', level: 36, types: ['Steel', 'Ground'], tip: 'Fraco a Fogo, Água e Lutador.' },
          { pokemonId: 411, name: 'Bastiodon', level: 41, types: ['Rock', 'Steel'], tip: 'Fraqueza 4x a Terra e Lutador (tem Sturdy).' },
        ],
        beginnerCounters: ['Infernape', 'Lucario', 'Gastrodon / Empoleon', 'Torterra'],
        tactic: 'Close Combat e Earthquake quebram facilmente Steelix e Bastiodon.',
      },
    },
    {
      id: 'bdsp-cap-08',
      number: '08',
      title: `Snowpoint City (Candice), Veilstone HQ & ${coverName} no Spear Pillar`,
      regionArea: 'Rotas 216–217 → Snowpoint Gym → Galactic HQ → Mt. Coronet',
      recommendedLevelRange: 'Nv. 42–48',
      summary:
        'Vença Candice em Snowpoint City (7º Ginásio), invada o QG da Team Galactic em Veilstone pela Master Ball e enfrente Cyrus + o lendário da capa no Spear Pillar!',
      beginnerNote:
        'Não deixe passar a sala de Cyrus no QG Galactic para coletar a Master Ball! E salve antes da luta dupla/chefe no topo do Spear Pillar.',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-galactic', 'bdsp-obj-leg-cover'],
      steps: [
        {
          id: 'bdsp-07-candice',
          title: 'Vencer Candice em Snowpoint City (7º)',
          description: 'Quebre as bolas de neve do piso deslizante e vença Snover, Sneasel, Medicham e Abomasnow pela Icicle Badge.',
        },
        {
          id: 'bdsp-07-spear',
          title: `Invadir o HQ Galactic e capturar ${coverName} no Spear Pillar`,
          description: `Derrote Cyrus no QG e depois no topo do Mt. Coronet para capturar ${coverName} (Nv. 47) e pegar seu Orb!`,
        },
      ],
      keyEncounters: [
        { pokemonId: coverId, name: coverName, types: isSp ? ['Water', 'Dragon'] : ['Steel', 'Dragon'], location: 'Spear Pillar', method: 'Estático / Lendário', levelRange: 'Nv. 47', rate: '1x', beginnerTip: `Lendário exclusivo da capa! Pegue o ${isSp ? 'Lustrous Orb' : 'Adamant Orb'} atrás do altar.`, priority: 'lendario' },
      ],
      gymStrategy: {
        leader: 'Candice',
        city: 'Snowpoint City',
        badgeName: 'Icicle Badge',
        specialty: 'Gelo (Ice)',
        recommendedLevel: 43,
        acePokemon: 'Abomasnow (Nv. 42)',
        teamPokemon: [
          { pokemonId: 459, name: 'Snover', level: 38, types: ['Grass', 'Ice'], tip: 'Fraqueza 4x a Fogo.' },
          { pokemonId: 215, name: 'Sneasel', level: 38, types: ['Dark', 'Ice'], tip: 'Fraqueza 4x a Lutador.' },
          { pokemonId: 308, name: 'Medicham', level: 40, types: ['Fighting', 'Psychic'], tip: 'Sabe Ice Punch.' },
          { pokemonId: 460, name: 'Abomasnow', level: 42, types: ['Grass', 'Ice'], tip: 'Fraqueza 4x a Fogo.' },
        ],
        beginnerCounters: ['Infernape', 'Lucario', 'Houndoom'],
        tactic: 'Ataques de Fogo, Lutador e Aço vencem todas as peças de Candice.',
      },
    },
    {
      id: 'bdsp-cap-09',
      number: '09',
      title: 'Trio do Lago, Sunyshore City (Volkner) & Victory Road',
      regionArea: 'Lagos de Sinnoh → Rota 222 → Sunyshore Gym → Victory Road',
      recommendedLevelRange: 'Nv. 47–55',
      summary:
        'Capture Uxie, Azelf e marque Mesprit, conquiste a 8ª insígnia contra Volkner em Sunyshore City e atravesse a Victory Road rumo à Liga de Sinnoh.',
      beginnerNote:
        'Volkner traz Ambipom e Octillery além de Raichu e Luxray — leve Terra para o elétrico e Lutador para Ambipom!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms', 'bdsp-obj-leg-trio'],
      steps: [
        {
          id: 'bdsp-08-trio',
          title: 'Capturar Uxie, Azelf e liberar Mesprit',
          description: 'Visite Acuity, Valor e Verity para encontrar o Trio do Lago.',
        },
        {
          id: 'bdsp-08-volkner',
          title: 'Derrotar Volkner (8º) e vencer a Victory Road',
          description: 'Conquiste a Beacon Badge com Volkner e atravesse a Victory Road com seu time por volta do Nv. 58–62.',
        },
      ],
      keyEncounters: [
        { pokemonId: 480, name: 'Uxie / Azelf / Mesprit', types: ['Psychic'], location: 'Lagos Acuity, Valor e Verity', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x cada', beginnerTip: 'Salve antes de Uxie e Azelf; rastreie Mesprit com o Pokétch!', priority: 'lendario' },
      ],
      gymStrategy: {
        leader: 'Volkner',
        city: 'Sunyshore City',
        badgeName: 'Beacon Badge',
        specialty: 'Elétrico (Electric)',
        recommendedLevel: 49,
        acePokemon: 'Luxray (Nv. 49)',
        teamPokemon: [
          { pokemonId: 26, name: 'Raichu', level: 46, types: ['Electric'], tip: 'Cuidado com Surf.' },
          { pokemonId: 424, name: 'Ambipom', level: 47, types: ['Normal'], tip: 'Muito rápido; use Lutador.' },
          { pokemonId: 224, name: 'Octillery', level: 47, types: ['Water'], tip: 'Fraco a Planta e Elétrico.' },
          { pokemonId: 405, name: 'Luxray', level: 49, types: ['Electric'], tip: 'Derrube com Earthquake!' },
        ],
        beginnerCounters: ['Garchomp', 'Torterra', 'Gastrodon', 'Hippowdon'],
        tactic: 'Um tipo Terra forte (Garchomp/Gastrodon) controla quase tudo mantendo cobertura para Octillery.',
      },
    },
    {
      id: 'bdsp-cap-10',
      number: '10',
      title: 'Elite Four & Campeã Cynthia na Liga de Sinnoh',
      regionArea: 'Pokémon League (Elite Four)',
      recommendedLevelRange: 'Nv. 60–66',
      summary:
        'Enfrente uma das Ligas mais competitivas da série: Aaron, Bertha, Flint, Lucian e a Campeã Cynthia equipados com Natures, EVs e Held Items competitivos.',
      beginnerNote:
        'O Garchomp Nv. 66 de Cynthia segura Yache Berry (que reduz dano de Gelo na primeira vez!) — prepare um Fada (Togekiss/Gardevoir) ou dois ataques de Gelo consecutivos!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-league'],
      steps: [
        {
          id: 'bdsp-09-e4',
          title: 'Vencer Aaron, Bertha, Flint e Lucian',
          description: 'Tenha X Items ou revives prontos: o Quagsire de Bertha, o Lopunny/Drifblim de Flint e o Bronzong de Lucian têm estratégias competitivas.',
        },
        {
          id: 'bdsp-09-cynthia',
          title: 'Derrotar a Campeã Cynthia e entrar no Hall of Fame',
          description: 'Vença Spiritomb, Roserade, Gastrodon, Lucario, Milotic (Flame Orb + Marvel Scale) e Garchomp!',
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Cynthia (Campeã)',
        city: 'Pokémon League',
        badgeName: 'Hall of Fame de Sinnoh',
        specialty: 'Equipe Competitiva (IVs/EVs/Itens)',
        recommendedLevel: 66,
        acePokemon: 'Garchomp (Nv. 66 · Yache Berry)',
        teamPokemon: [
          { pokemonId: 442, name: 'Spiritomb', level: 61, types: ['Ghost', 'Dark'], tip: 'Única fraqueza é Fada (Dazzling Gleam/Moonblast).' },
          { pokemonId: 407, name: 'Roserade', level: 61, types: ['Grass', 'Poison'], tip: 'Segura Expert Belt; ataque com Fogo ou Gelo.' },
          { pokemonId: 350, name: 'Milotic', level: 63, types: ['Water'], tip: 'Flame Orb ativa Marvel Scale! Use ataques especiais de Planta/Elétrico.' },
          { pokemonId: 445, name: 'Garchomp', level: 66, types: ['Dragon', 'Ground'], tip: 'Yache Berry enfraquece 1 ataque de Gelo — Fada ou Gelo duplo resolve!' },
        ],
        beginnerCounters: ['Togekiss', 'Gyarados (Dragon Dance + Ice Fang)', 'Weavile', 'Garchomp / Gardevoir'],
        tactic: 'Use Fada contra Spiritomb/Garchomp e ataques especiais Elétrico/Planta contra Milotic!',
      },
    },
    {
      id: 'bdsp-cap-11',
      number: '11',
      title: 'Sinnoh Dex (151), Heatran (Stark Mountain), Cresselia & Giratina',
      regionArea: 'Celestic → Sandgem → Stark Mountain → Turnback Cave → Fullmoon Island',
      recommendedLevelRange: 'Nv. 65–72',
      summary:
        'Veja os 151 de Sinnoh para liberar a National Dex, capture Cresselia na Fullmoon Island, Heatran na Stark Mountain e Giratina na Turnback Cave.',
      beginnerNote:
        'Faltou o lendário da outra versão para completar os 150 vistos? Fale com a avó da Cynthia na casa grande ao norte de Celestic Town!',
      missableAlerts: [],
      relatedAchievementIds: [
        'bdsp-obj-dex-sinnoh',
        'bdsp-obj-leg-heatran',
        'bdsp-obj-leg-cresselia',
        'bdsp-obj-leg-giratina',
      ],
      steps: [
        {
          id: 'bdsp-10-natdex',
          title: 'Completar a Sinnoh Dex e liberar a National Dex',
          description: 'Mostre os 150 Pokémon vistos ao Prof. Rowan em Sandgem para receber a National Dex e liberar a Battle Zone + Hideaways completos!',
        },
        {
          id: 'bdsp-10-legends',
          title: 'Capturar Heatran, Cresselia e Giratina',
          description: 'Complete o evento da Stark Mountain com Buck, visite a Fullmoon Island a partir de Canalave e explore a Turnback Cave na Rota 214.',
        },
      ],
      keyEncounters: [
        { pokemonId: 485, name: 'Heatran', types: ['Fire', 'Steel'], location: 'Stark Mountain', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Libera a revanche final da Liga!', priority: 'lendario' },
      ],
    },
    {
      id: 'bdsp-cap-12',
      number: '12',
      title: 'Ramanas Park, Regigigas, National Dex (493) & Shiny Charm',
      regionArea: 'Ramanas Park (Rota 221) → Snowpoint Temple → Valor Lakefront',
      recommendedLevelRange: 'Nv. 70+',
      summary:
        'Troque Mysterious Shards no Ramanas Park para capturar os lendários de Kanto, Johto e Hoenn, leve os 3 Regis para acordar Regigigas em Snowpoint Temple e feche os 493 registros.',
      beginnerNote:
        'Converse com o diretor da Game Freak em Valor Lakefront assim que registrar os 483 não-míticos para pegar seu Shiny Charm!',
      missableAlerts: [],
      relatedAchievementIds: [
        'bdsp-obj-dex-national',
        'bdsp-obj-dex-shiny',
        'bdsp-obj-leg-regigigas',
        'bdsp-obj-leg-ramanas',
      ],
      steps: [
        {
          id: 'bdsp-11-ramanas',
          title: 'Capturar todos os Slates do Ramanas Park + Regigigas',
          description: 'Comece pelos 3 Regis (Discovery Slate), desbloqueie todos os outros lendários (incluindo os exclusivos da sua versão) e acorde Regigigas em Snowpoint Temple.',
        },
        {
          id: 'bdsp-11-national',
          title: 'Completar a National Dex (493) e pegar o Shiny Charm',
          description: 'Use Poké Radar, Trophy Garden, Great Marsh, Swarms e trocas para concluir os 493 registros!',
        },
      ],
      keyEncounters: [
        { pokemonId: 486, name: 'Regigigas', types: ['Normal'], location: 'Snowpoint Temple (B5F)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Leve Regirock, Regice e Registeel na equipe!', priority: 'lendario' },
      ],
    },
    {
      id: 'bdsp-cap-13',
      number: '13',
      title: 'Pós-Jogo Definitivo: Revanche Cynthia (Nv. 88), Battle Tower & Super Contests',
      regionArea: 'Battle Park → Pokémon League (Revanche) → Hearthome Super Contest',
      recommendedLevelRange: 'Nv. 75–88',
      summary:
        'Supere a revanche máxima da Elite Four e Cynthia, vença o Tower Tycoon Palmer na Battle Tower em Single/Double e conquiste o rank Master nos Super Contests!',
      beginnerNote:
        'Se você capturou Arceus em Pokémon Legends: Arceus com o mesmo perfil do Switch, suba até seu quarto em Twinleaf Town para ganhar a Azure Flute (Arceus Nv. 80 no Spear Pillar)!',
      missableAlerts: [],
      relatedAchievementIds: [
        'bdsp-obj-hist-rematch',
        'bdsp-obj-bat-single',
        'bdsp-obj-bat-double',
        'bdsp-obj-ext-contests',
        'bdsp-obj-ext-extras',
      ],
      steps: [
        {
          id: 'bdsp-12-rematch',
          title: 'Vencer a revanche final da Elite Four & Cynthia (Nv. 88)',
          description: 'Volte à Liga após o enredo da Stark Mountain com um time Nv. 85+ e boa cobertura.',
        },
        {
          id: 'bdsp-12-tower-contests',
          title: 'Dominar Battle Tower (Single/Double) e Super Contests Master',
          description: 'Derrote Palmer em sua 21ª e 49ª lutas e vença todas as categorias do Super Contest Show!',
        },
      ],
      keyEncounters: [],
    },
  ];
}
