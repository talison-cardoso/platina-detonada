import { WalkthroughChapter } from '@/lib/types';

export function getGsChapters(gameId: string): WalkthroughChapter[] {
  const isSilver = gameId === 'silver';
  const pfx = isSilver ? 'slv' : 'gld';
  const mascot = isSilver ? 'Lugia' : 'Ho-Oh';
  const earlyWing = isSilver ? 'Silver Wing' : 'Rainbow Wing';
  const lateWing = isSilver ? 'Rainbow Wing' : 'Silver Wing';
  const lateMascot = isSilver ? 'Ho-Oh' : 'Lugia';
  const earlyLocation = isSilver ? 'Whirl Islands' : 'Tin Tower';
  const lateLocation = isSilver ? 'Tin Tower' : 'Whirl Islands';

  return [
    {
      id: 'gs-cap-01',
      number: '01',
      title: 'New Bark Town, Cherrygrove & o Primeiro Rival',
      regionArea: 'New Bark Town → Rotas 29–30',
      recommendedLevelRange: 'Nv. 5–8',
      summary:
        'Configure o relógio interno, escolha seu inicial com o Prof. Elm, entregue o recado ao Mr. Pokémon e dê nome ao seu rival.',
      beginnerNote:
        'Cyndaquil é o inicial mais confortável no começo de Johto, mas Totodile e Chikorita também funcionam muito bem combinados com Geodude e Mareep.',
      missableAlerts: [
        'Você precisa ajustar o dia da semana e o horário corretamente no início: muitos encontros e eventos dependem do ciclo manhã/dia/noite.',
      ],
      steps: [
        {
          id: 'gs-01-clock',
          title: 'Ajustar hora e dia da semana',
          description: 'Defina a hora, o minuto e o dia da semana corretos para ativar o ciclo dia/noite e os eventos semanais.',
        },
        {
          id: 'gs-01-gear',
          title: 'Pegar a Pokégear com sua mãe',
          description: 'Desça as escadas em casa e fale com sua mãe para receber a Pokégear.',
        },
        {
          id: 'gs-01-starter',
          title: 'Escolher seu Pokémon inicial',
          description: 'Entre no laboratório do Prof. Elm e escolha Chikorita, Cyndaquil ou Totodile.',
        },
        {
          id: 'gs-01-potion',
          title: 'Receber a Potion do assistente',
          description: 'Ao sair do laboratório do Prof. Elm, fale com o assistente para pegar uma Potion gratuita.',
        },
        {
          id: 'gs-01-cherrygrove',
          title: 'Chegar a Cherrygrove City',
          description: 'Siga para o oeste pela Rota 29 até entrar em Cherrygrove City.',
        },
        {
          id: 'gs-01-mapcard',
          title: 'Pegar o Map Card com o guia',
          description: 'Fale com o senhor na entrada de Cherrygrove City para fazer o tour rápido e receber o Map Card.',
        },
        {
          id: 'gs-01-mrpokemon',
          title: 'Receber o Mystery Egg com Mr. Pokémon',
          description: 'Suba ao norte pela Rota 30 até a casa do Mr. Pokémon para pegar o Mystery Egg.',
        },
        {
          id: 'gs-01-oak-dex',
          title: 'Receber a Pokédex do Prof. Oak',
          description: 'Ainda na casa do Mr. Pokémon, converse com o Prof. Oak para receber a sua Pokédex.',
        },
        {
          id: 'gs-01-rival',
          title: 'Enfrentar o rival na saída de Cherrygrove',
          description: 'Após receber a ligação do Prof. Elm, volte a Cherrygrove e enfrente o misterioso "???" (ele usa o inicial com vantagem).', achievementIds: [`${pfx}-ach-rival`],
        },
        {
          id: 'gs-01-name-rival',
          title: 'Entregar o ovo ao Elm e nomear o rival',
          description: 'No laboratório em New Bark, reporte o roubo ao policial e dê um nome ao rival para liberar a primeira conquista.',
        },
        {
          id: 'gs-01-pokeballs',
          title: 'Receber as 5 Poké Bolas do assistente',
          description: 'Ao sair novamente para a Rota 29, o assistente ensina a capturar e entrega 5 Poké Bolas.',
        },
      ],
      keyEncounters: [
        {
          pokemonId: 74,
          name: 'Geodude',
          types: ['Rock', 'Ground'],
          location: 'Rota 46 / Dark Cave',
          method: 'Grama Alta',
          levelRange: 'Nv. 2–5',
          rate: '40%–60%',
          beginnerTip: 'Ótimo tanque para os primeiros ginásios.',
          priority: 'essencial',
        },
      ],
      relatedAchievementIds: [`${pfx}-ach-rival`],
    },
    {
      id: 'gs-cap-02',
      number: '02',
      title: 'Violet City, Sprout Tower & Falkner',
      regionArea: 'Rotas 30–31 → Violet City',
      recommendedLevelRange: 'Nv. 8–12',
      summary:
        'Explore a Sprout Tower para ganhar o HM05 Flash, opcionalmente troque Bellsprout por Onix e derrote Falkner pela 1ª insígnia.',
      beginnerNote:
        'Em Violet City há uma troca ótima: um garoto na casa próxima ao ginásio troca qualquer Bellsprout por um Onix (Rocky).',
      missableAlerts: [
        'As conquistas de limite de nível no Set Mode contra Falkner (≤ Nv. 9) são perdíveis!',
      ],
      steps: [
        {
          id: 'gs-02-violet',
          title: 'Chegar a Violet City pela Rota 31',
          description: 'Atravesse a Rota 30 e 31 até Violet City e cure seu time no PokéCenter.',
        },
        {
          id: 'gs-02-bellsprout',
          title: 'Capturar um Bellsprout (opcional)',
          description: 'Capture um Bellsprout na Rota 31 se quiser trocá-lo por Onix em Violet City.',
        },
        {
          id: 'gs-02-onix-trade',
          title: 'Trocar Bellsprout por Onix (Rocky)',
          description: 'Na casa a sudoeste do ginásio, troque Bellsprout por Onix para dominar Falkner e Bugsy.', achievementIds: [`${pfx}-ach-trade-onix`],
        },
        {
          id: 'gs-02-sprout',
          title: 'Subir a Sprout Tower e vencer o Elder',
          description: 'Derrote os monges da torre ao norte e vença o Elder Li para receber o HM05 Flash.',
        },
        {
          id: 'gs-02-falkner',
          title: 'Derrotar Falkner (Zephyr Badge)',
          description: 'Entre no ginásio de Violet e vença Falkner (Pidgey Nv. 7 e Pidgeotto Nv. 9) para receber o TM31 Mud-Slap.', achievementIds: [`${pfx}-ach-falkner`],
        },
        {
          id: 'gs-02-falkner-challenge',
          title: 'Desafio: Derrote Falkner no modo Set (Nv. ≤ 9)',
          description: 'Ative Battle Style = SET e vença Falkner sem nenhum Pokémon acima do nível 9.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Falkner fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-falkner-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-02-falkner-mono',
                title: '(Silver) Desafio: Derrote Falkner só com tipo Voador',
                description: 'Em Pokémon Silver, vença Falkner utilizando apenas Pokémon do tipo Voador.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Falkner sem cumprir o mono-tipo Voador, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-falkner-mono'],
              },
            ]
          : []),
        {
          id: 'gs-02-egg',
          title: 'Pegar o Mystery Egg no PokéCenter',
          description: 'Após sair do ginásio, atenda a ligação do Prof. Elm e pegue o ovo com o assistente dentro do PokéCenter.',
        },
      ],
      keyEncounters: [
        {
          pokemonId: 69,
          name: 'Bellsprout',
          types: ['Grass', 'Poison'],
          location: 'Rota 31',
          method: 'Grama Alta',
          levelRange: 'Nv. 3–6',
          rate: '20%–30%',
          beginnerTip: 'Excelente moeda de troca por Onix em Violet.',
          priority: 'recomendado',
        },
      ],
      gymStrategy: {
        leader: 'Falkner',
        city: 'Violet City',
        badgeName: 'Zephyr Badge',
        specialty: 'Voador',
        recommendedLevel: 9,
        acePokemon: 'Pidgeotto (Nv. 9)',
        teamPokemon: [
          {
            pokemonId: 16,
            name: 'Pidgey',
            level: 7,
            types: ['Normal', 'Flying'],
            moves: 'Tackle, Mud-Slap',
            tip: 'Fraco a Pedra e Elétrico; cai em 1 ou 2 golpes.',
          },
          {
            pokemonId: 17,
            name: 'Pidgeotto',
            level: 9,
            types: ['Normal', 'Flying'],
            moves: 'Tackle, Mud-Slap, Gust',
            tip: 'Cuidado com a redução de precisão de Mud-Slap.',
          },
        ],
        beginnerCounters: ['Geodude', 'Onix (troca)', 'Mareep'],
        tactic: 'Use golpes de Pedra ou Elétrico para finalizar rápido antes de acumular Mud-Slap.',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-falkner`, `${pfx}-ach-falkner-cap`, `${pfx}-ach-falkner-mono`, `${pfx}-ach-trade-onix`]
        : [`${pfx}-ach-falkner`, `${pfx}-ach-falkner-cap`, `${pfx}-ach-trade-onix`],
    },
    {
      id: 'gs-cap-03',
      number: '03',
      title: 'Union Cave, Slowpoke Well & Bugsy',
      regionArea: 'Rota 32 → Union Cave → Azalea Town',
      recommendedLevelRange: 'Nv. 12–17',
      summary:
        'Capture Mareep na Rota 32, atravesse a Union Cave, expulse a Equipe Rocket de Slowpoke Well e conquiste a 2ª insígnia.',
      beginnerNote:
        'O Scyther de Bugsy usa Fury Cutter, que dobra de poder a cada acerto consecutivo — derrube-o o mais rápido possível!',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-03-mareep',
          title: 'Capturar Mareep na Rota 32',
          description: 'Aproveite o caminho sul da Rota 32 para capturar um Mareep (um dos melhores Pokémon de Johto).',
        },
        {
          id: 'gs-03-oldrod',
          title: 'Pegar a Old Rod no PokéCenter da Rota 32',
          description: 'Converse com o pescador dentro do PokéCenter antes da Union Cave para ganhar a Old Rod.',
        },
        {
          id: 'gs-03-union',
          title: 'Atravessar a Union Cave',
          description: 'Siga para o sul pela caverna até a Rota 33 e Azalea Town.',
        },
        {
          id: 'gs-03-kurt',
          title: 'Falar com Kurt em Azalea Town',
          description: 'Visite a casa de Kurt a noroeste; ele correrá para o Slowpoke Well após saber da Equipe Rocket.',
        },
        {
          id: 'gs-03-well',
          title: 'Expulsar a Equipe Rocket de Slowpoke Well',
          description: 'Entre no poço a leste, derrote os capangas Rocket e Proton/Executivo para salvar os Slowpoke.', achievementIds: [`${pfx}-ach-slowpoke`],
        },
        {
          id: 'gs-03-bugsy',
          title: 'Derrotar Bugsy (Hive Badge)',
          description: 'Vença Bugsy (Metapod 14, Kakuna 14 e Scyther 16) no ginásio de Azalea para receber o TM49 Fury Cutter.', achievementIds: [`${pfx}-ach-bugsy`],
        },
        {
          id: 'gs-03-bugsy-challenge',
          title: 'Desafio: Derrote Bugsy no modo Set (Nv. ≤ 16)',
          description: 'Ative Battle Style = SET e vença Bugsy sem nenhum Pokémon acima do nível 16.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Bugsy fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-bugsy-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-03-bugsy-mono',
                title: '(Silver) Desafio: Derrote Bugsy só com tipo Inseto',
                description: 'Em Pokémon Silver, vença Bugsy utilizando apenas Pokémon do tipo Inseto.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Bugsy sem cumprir o mono-tipo Inseto, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-bugsy-mono'],
              },
            ]
          : []),
        {
          id: 'gs-03-rival',
          title: 'Vencer o rival na saída oeste de Azalea',
          description: 'Cure o time no PokéCenter e siga para a esquerda rumo à Ilex Forest para enfrentar o rival (Gastly 12, Zubat 14, inicial 16).',
        },
      ],
      keyEncounters: [
        {
          pokemonId: 179,
          name: 'Mareep',
          types: ['Electric'],
          location: 'Rota 32',
          method: 'Grama Alta',
          levelRange: 'Nv. 6–7',
          rate: '20%–30%',
          beginnerTip: 'Vira Ampharos no Nv. 30.',
          priority: 'essencial',
        },
      ],
      gymStrategy: {
        leader: 'Bugsy',
        city: 'Azalea Town',
        badgeName: 'Hive Badge',
        specialty: 'Inseto',
        recommendedLevel: 16,
        acePokemon: 'Scyther (Nv. 16)',
        teamPokemon: [
          {
            pokemonId: 11,
            name: 'Metapod',
            level: 14,
            types: ['Bug'],
            moves: 'Tackle, String Shot, Harden',
            tip: 'Alvo fácil para ganhar vantagem de turno.',
          },
          {
            pokemonId: 14,
            name: 'Kakuna',
            level: 14,
            types: ['Bug', 'Poison'],
            moves: 'Poison Sting, String Shot, Harden',
            tip: 'Atenção ao veneno de Poison Sting.',
          },
          {
            pokemonId: 123,
            name: 'Scyther',
            level: 16,
            types: ['Bug', 'Flying'],
            moves: 'Quick Attack, Leer, Fury Cutter',
            tip: 'Não deixe Fury Cutter acumular; use golpes de Pedra ou Fogo.',
          },
        ],
        beginnerCounters: ['Geodude', 'Onix', 'Quilava', 'Pidgeotto'],
        tactic: 'Derrube Scyther primeiro com Rock Throw ou Ember.',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-slowpoke`, `${pfx}-ach-bugsy`, `${pfx}-ach-bugsy-cap`, `${pfx}-ach-bugsy-mono`, `${pfx}-ach-mystery-egg`]
        : [`${pfx}-ach-slowpoke`, `${pfx}-ach-bugsy`, `${pfx}-ach-bugsy-cap`, `${pfx}-ach-mystery-egg`, `${pfx}-ach-kurt-ball`],
    },
    {
      id: 'gs-cap-04',
      number: '04',
      title: 'Ilex Forest, Goldenrod City & Whitney',
      regionArea: 'Ilex Forest → Rota 34 → Goldenrod City',
      recommendedLevelRange: 'Nv. 17–21',
      summary:
        'Devolva o Farfetch’d para pegar o HM01 Cut, consiga o Radio Card, troque Drowzee por Machop e encare a famosa Miltank de Whitney.',
      beginnerNote:
        'Em Goldenrod Department Store você também pode comprar os TMs dos socos elementais (Fire, Ice e Thunder Punch) — excelentes na Gen 2!',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-04-farfetchd',
          title: 'Devolver o Farfetch’d na Ilex Forest',
          description: 'Empurre o Farfetch’d até o mestre dele para ganhar o HM01 Cut.',
        },
        {
          id: 'gs-04-headbutt',
          title: 'Pegar o TM02 Headbutt na floresta',
          description: 'Fale com o NPC no meio da Ilex Forest para obter o TM02 Headbutt (útil para achar Heracross nas árvores).',
        },
        {
          id: 'gs-04-radio',
          title: 'Ganhar o Radio Card na Radio Tower',
          description: 'No térreo da Radio Tower em Goldenrod, fale com a atendente da direita e responda: Sim, Sim, Não, Sim, Não.',
        },
        {
          id: 'gs-04-bike',
          title: 'Pegar a Bicycle na Bike Shop',
          description: 'Entre na loja de bicicletas no leste de Goldenrod e aceite divulgá-la para ganhar a bicicleta grátis.',
        },
        {
          id: 'gs-04-machop',
          title: 'Trocar Drowzee por Machop (opcional)',
          description: 'Capture um Drowzee na Rota 34 e troque por Machop no 5º andar do shopping de Goldenrod.', achievementIds: [`${pfx}-ach-trade-machop`],
        },
        {
          id: 'gs-04-whitney',
          title: 'Derrotar Whitney (Plain Badge)',
          description: 'Vença Clefairy (Nv. 18) e Miltank (Nv. 20) no ginásio. Depois de vencer, fale com ela novamente após o choro para receber a insígnia e o TM45 Attract.', achievementIds: [`${pfx}-ach-whitney`],
        },
        {
          id: 'gs-04-whitney-challenge',
          title: 'Desafio: Derrote Whitney no modo Set (Nv. ≤ 20)',
          description: 'Ative Battle Style = SET e vença Whitney sem nenhum Pokémon acima do nível 20.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Whitney fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-whitney-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-04-whitney-mono',
                title: '(Silver) Desafio: Derrote Whitney só com tipo Normal',
                description: 'Em Pokémon Silver, vença Whitney utilizando apenas Pokémon do tipo Normal.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Whitney sem cumprir o mono-tipo Normal, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-whitney-mono'],
              },
            ]
          : []),
        {
          id: 'gs-04-squirtbottle',
          title: 'Pegar a Squirtbottle na floricultura',
          description: 'Após conquistar a Plain Badge, visite a casa de flores ao lado do ginásio para receber a Squirtbottle.',
        },
      ],
      keyEncounters: [
        {
          pokemonId: 66,
          name: 'Machop',
          types: ['Fighting'],
          location: 'Goldenrod Dept. Store',
          method: 'Troca no Jogo',
          levelRange: 'Igual ao Drowzee',
          rate: 'Garantido',
          beginnerTip: 'Excelente contra Miltank (Rollout causa dano reduzido!).',
          priority: 'essencial',
        },
      ],
      gymStrategy: {
        leader: 'Whitney',
        city: 'Goldenrod City',
        badgeName: 'Plain Badge',
        specialty: 'Normal',
        recommendedLevel: 20,
        acePokemon: 'Miltank (Nv. 20)',
        teamPokemon: [
          {
            pokemonId: 35,
            name: 'Clefairy',
            level: 18,
            types: ['Normal'],
            moves: 'Doubleslap, Mimic, Encore, Metronome',
            tip: 'Tente derrotá-la antes que use Metronome aleatório.',
          },
          {
            pokemonId: 241,
            name: 'Miltank',
            level: 20,
            types: ['Normal'],
            moves: 'Rollout, Attract, Stomp, Milk Drink',
            tip: 'Attract falha contra Pokémon fêmeas; use golpes Lutador ou Pedra para parar Rollout.',
          },
        ],
        beginnerCounters: ['Machop (troca)', 'Heracross', 'Geodude', 'Onix'],
        tactic: 'Machop fêmea (da troca em Goldenrod!) é imune ao Attract e resiste ao Rollout.',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-whitney`, `${pfx}-ach-whitney-cap`, `${pfx}-ach-whitney-mono`, `${pfx}-ach-trade-machop`]
        : [`${pfx}-ach-whitney`, `${pfx}-ach-whitney-cap`, `${pfx}-ach-trade-machop`, `${pfx}-ach-spearow`, `${pfx}-ach-haircut`],
    },
    {
      id: 'gs-cap-05',
      number: '05',
      title: 'Sudowoodo, Ecruteak City & Morty',
      regionArea: 'Rotas 35–37 → Ecruteak City',
      recommendedLevelRange: 'Nv. 21–26',
      summary:
        'Use a Squirtbottle no Sudowoodo, encontre Bill para pegar Eevee depois, acorde os Cães Lendários na Burned Tower e derrote Morty.',
      beginnerNote:
        'Volte à casa do Bill em Goldenrod assim que encontrá-lo no PokéCenter de Ecruteak para receber o Eevee grátis (Nv. 20).',
      missableAlerts: [
        'Sudowoodo na Rota 36 é encontro único no jogo — salve antes de usar a Squirtbottle.',
      ],
      steps: [
        {
          id: 'gs-05-sudowoodo',
          title: 'Regar Sudowoodo na Rota 36',
          description: 'Use a Squirtbottle na árvore bloqueando o caminho para batalhar/capturar Sudowoodo (Nv. 20).',
        },
        {
          id: 'gs-05-bill',
          title: 'Encontrar Bill no PokéCenter de Ecruteak',
          description: 'Converse com Bill para liberar o presente do Eevee na casa dele em Goldenrod City.',
        },
        {
          id: 'gs-05-kimono',
          title: 'Derrotar as 5 Kimono Girls (HM03 Surf)',
          description: 'No teatro ao lado do PokéCenter, derrote as 5 dançarinas e fale com o senhor na plateia para ganhar o HM03 Surf.',
        },
        {
          id: 'gs-05-burned',
          title: 'Vencer o rival na Burned Tower',
          description: 'Entre na torre a noroeste e derrote o rival (Haunter 20, Zubat 20, Magnemite 18 e inicial 22).',
        },
        {
          id: 'gs-05-beasts',
          title: 'Liberar Entei, Raikou e Suicune',
          description: 'Desça para o subsolo da Burned Tower para despertar os três Cães Lendários errantes.',
        },
        {
          id: 'gs-05-morty',
          title: 'Derrotar Morty (Fog Badge)',
          description: 'No ginásio de Ecruteak, siga o caminho invisível pelos treinadores e vença Morty (Gengar Nv. 25) pelo TM30 Shadow Ball.', achievementIds: [`${pfx}-ach-morty`],
        },
        {
          id: 'gs-05-morty-challenge',
          title: 'Desafio: Derrote Morty no modo Set (Nv. ≤ 25)',
          description: 'Ative Battle Style = SET e vença Morty sem nenhum Pokémon acima do nível 25.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Morty fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-morty-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-05-morty-mono',
                title: '(Silver) Desafio: Derrote Morty só com Fantasma/Noturno',
                description: 'Em Pokémon Silver, vença Morty utilizando apenas Pokémon dos tipos Fantasma ou Noturno.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Morty sem cumprir a restrição de tipos, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-morty-mono'],
              },
            ]
          : []),
      ],
      keyEncounters: [
        {
          pokemonId: 133,
          name: 'Eevee',
          types: ['Normal'],
          location: 'Goldenrod (casa do Bill)',
          method: 'Presente / Fóssil',
          levelRange: 'Nv. 20',
          rate: 'Único',
          beginnerTip: 'Excelente como Espeon ou Umbreon.',
          priority: 'essencial',
        },
      ],
      gymStrategy: {
        leader: 'Morty',
        city: 'Ecruteak City',
        badgeName: 'Fog Badge',
        specialty: 'Fantasma',
        recommendedLevel: 25,
        acePokemon: 'Gengar (Nv. 25)',
        teamPokemon: [
          {
            pokemonId: 92,
            name: 'Gastly',
            level: 21,
            types: ['Ghost', 'Poison'],
            moves: 'Lick, Spite, Mean Look, Curse',
            tip: 'Cuidado com Curse reduzindo sua vida.',
          },
          {
            pokemonId: 93,
            name: 'Haunter',
            level: 21,
            types: ['Ghost', 'Poison'],
            moves: 'Hypnosis, Mimic, Curse, Night Shade',
            tip: 'Leve Awakenings contra Hypnosis.',
          },
          {
            pokemonId: 94,
            name: 'Gengar',
            level: 25,
            types: ['Ghost', 'Poison'],
            moves: 'Hypnosis, Shadow Ball, Mean Look, Dream Eater',
            tip: 'Shadow Ball causa muito dano em Psíquicos; Pokémon Normal é imune!',
          },
          {
            pokemonId: 93,
            name: 'Haunter',
            level: 23,
            types: ['Ghost', 'Poison'],
            moves: 'Spite, Mean Look, Mimic, Night Shade',
            tip: 'Night Shade ignora tipos e tira sempre 23 HP.',
          },
        ],
        beginnerCounters: ['Umbreon', 'Noctowl / Pidgeotto (imunes a Shadow Ball)', 'Graveler (Dig)'],
        tactic: 'Evite golpes Normal/Lutador e use ataques Terra (Dig/Magnitude) ou Noturno (Bite).',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-morty`, `${pfx}-ach-morty-cap`, `${pfx}-ach-morty-mono`]
        : [`${pfx}-ach-morty`, `${pfx}-ach-morty-cap`, `${pfx}-ach-bill-eevee`],
    },
    {
      id: 'gs-cap-06',
      number: '06',
      title: 'Olivine Lighthouse, Cianwood & Chuck',
      regionArea: 'Rotas 38–41 → Cianwood City',
      recommendedLevelRange: 'Nv. 26–30',
      summary:
        'Encontre Jasmine no farol de Olivine, navegue até Cianwood City, pegue a SecretPotion, vença Chuck e libere o HM02 Fly.',
      beginnerNote:
        'Antes de sair de Olivine, aproveite para pegar a Good Rod na casa próxima ao PokéCenter e a HM04 Strength no restaurante!',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-06-strength',
          title: 'Pegar o HM04 Strength em Olivine',
          description: 'Converse com o marinheiro no restaurante de Olivine City para receber o HM04 Strength.',
        },
        {
          id: 'gs-06-goodrod',
          title: 'Pegar a Good Rod em Olivine',
          description: 'Visite a casa do pescador próxima ao PokéCenter de Olivine para ganhar a Good Rod.',
        },
        {
          id: 'gs-06-lighthouse',
          title: 'Subir o Olivine Lighthouse e falar com Jasmine',
          description: 'Chegue ao topo do farol para descobrir que o Ampharos (Amphy) precisa da SecretPotion de Cianwood.',
        },
        {
          id: 'gs-06-surf',
          title: 'Navegar pelas Rotas 40 e 41 até Cianwood',
          description: 'Use Surf para oeste a partir de Olivine até chegar em Cianwood City.',
        },
        {
          id: 'gs-06-potion',
          title: 'Pegar a SecretPotion na farmácia',
          description: 'Entre na casa ao sul de Cianwood (Cianwood Pharmacy) para pegar o remédio do Amphy.',
        },
        {
          id: 'gs-06-chuck',
          title: 'Derrotar Chuck (Storm Badge)',
          description: 'Empurre as pedras com Strength no ginásio e vença Primeape (27) e Poliwrath (30) pelo TM01 Dynamicpunch.', achievementIds: [`${pfx}-ach-chuck`],
        },
        {
          id: 'gs-06-chuck-challenge',
          title: 'Desafio: Derrote Chuck no modo Set (Nv. ≤ 30)',
          description: 'Ative Battle Style = SET e vença Chuck sem nenhum Pokémon acima do nível 30.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Chuck fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-chuck-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-06-chuck-mono',
                title: '(Silver) Desafio: Derrote Chuck só com tipo Lutador',
                description: 'Em Pokémon Silver, vença Chuck utilizando apenas Pokémon do tipo Lutador.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Chuck sem cumprir o mono-tipo Lutador, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-chuck-mono'],
              },
            ]
          : []),
        {
          id: 'gs-06-fly',
          title: 'Receber o HM02 Fly fora do ginásio',
          description: 'Fale com a esposa de Chuck em frente ao ginásio de Cianwood para ganhar o HM02 Fly.',
        },
      ],
      keyEncounters: [
        {
          pokemonId: 129,
          name: 'Magikarp / Tentacruel',
          types: ['Water', 'Poison'],
          location: 'Rotas 40–41',
          method: 'Surf',
          levelRange: 'Nv. 15–25',
          rate: 'Comum',
          beginnerTip: 'Mantine (Gold) aparece na Rota 41.',
          priority: 'recomendado',
        },
      ],
      gymStrategy: {
        leader: 'Chuck',
        city: 'Cianwood City',
        badgeName: 'Storm Badge',
        specialty: 'Lutador',
        recommendedLevel: 30,
        acePokemon: 'Poliwrath (Nv. 30)',
        teamPokemon: [
          {
            pokemonId: 57,
            name: 'Primeape',
            level: 27,
            types: ['Fighting'],
            moves: 'Leer, Rage, Karate Chop, Fury Swipes',
            tip: 'Defesa baixa; ataques Voadores e Psíquicos vencem fácil.',
          },
          {
            pokemonId: 62,
            name: 'Poliwrath',
            level: 30,
            types: ['Water', 'Fighting'],
            moves: 'Hypnosis, Mind Reader, Surf, Dynamicpunch',
            tip: 'Leve Awakenings e evite tomar Dynamicpunch (sempre confunde!).',
          },
        ],
        beginnerCounters: ['Espeon / Kadabra', 'Pidgeotto / Noctowl', 'Ampharos (vs Poliwrath)'],
        tactic: 'Ataques Voador, Psíquico e Elétrico (em Poliwrath) resolvem rapidamente.',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-chuck`, `${pfx}-ach-chuck-cap`, `${pfx}-ach-chuck-mono`]
        : [`${pfx}-ach-chuck`, `${pfx}-ach-chuck-cap`, `${pfx}-ach-shuckle`],
    },
    {
      id: 'gs-cap-07',
      number: '07',
      title: 'Retorno a Olivine & Jasmine',
      regionArea: 'Olivine City',
      recommendedLevelRange: 'Nv. 31–35',
      summary:
        'Voe de volta para Olivine, cure Amphy no topo do farol e derrote os Pokémon de Aço de Jasmine pela 6ª insígnia.',
      beginnerNote:
        'O tipo Steel estreou em Gold & Silver e resiste a quase tudo — priorize Fogo, Terra ou Lutador.',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-07-amphy',
          title: 'Entregar a SecretPotion no farol',
          description: 'Volte ao topo do Olivine Lighthouse e entregue o remédio para curar Amphy.',
        },
        {
          id: 'gs-07-jasmine',
          title: 'Derrotar Jasmine (Mineral Badge)',
          description: 'Entre no ginásio de Olivine e vença os dois Magnemite (30) e Steelix (35) pelo TM23 Iron Tail.', achievementIds: [`${pfx}-ach-jasmine`],
        },
        {
          id: 'gs-07-jasmine-challenge',
          title: 'Desafio: Derrote Jasmine no modo Set (Nv. ≤ 35)',
          description: 'Ative Battle Style = SET e vença Jasmine sem nenhum Pokémon acima do nível 35.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Jasmine fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-jasmine-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-07-jasmine-mono',
                title: '(Silver) Desafio: Derrote Jasmine só com tipo Aço',
                description: 'Em Pokémon Silver, vença Jasmine utilizando apenas Pokémon do tipo Aço.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Jasmine sem cumprir o mono-tipo Aço, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-jasmine-mono'],
              },
            ]
          : []),
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Jasmine',
        city: 'Olivine City',
        badgeName: 'Mineral Badge',
        specialty: 'Aço',
        recommendedLevel: 34,
        acePokemon: 'Steelix (Nv. 35)',
        teamPokemon: [
          {
            pokemonId: 81,
            name: 'Magnemite',
            level: 30,
            types: ['Electric', 'Steel'],
            moves: 'Thunderbolt, Supersonic, Sonicboom, Thunder Wave',
            tip: '4x fraco a Terra.',
          },
          {
            pokemonId: 208,
            name: 'Steelix',
            level: 35,
            types: ['Steel', 'Ground'],
            moves: 'Screech, Sunny Day, Rock Throw, Iron Tail',
            tip: 'Defesa física altíssima, mas Special Defense baixa (Surf e Fogo funcionam super bem!).',
          },
        ],
        beginnerCounters: ['Typhlosion / Arcanine / Ninetales', 'Feraligatr / Surf', 'Graveler (Earthquake/Dig)'],
        tactic: 'Ataques Especiais de Fogo e Água ignoram a defesa física absurda de Steelix.',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-jasmine`, `${pfx}-ach-jasmine-cap`, `${pfx}-ach-jasmine-mono`, `${pfx}-ach-trade-voltorb`]
        : [`${pfx}-ach-jasmine`, `${pfx}-ach-jasmine-cap`, `${pfx}-ach-trade-voltorb`],
    },
    {
      id: 'gs-cap-08',
      number: '08',
      title: 'Lake of Rage, Base Rocket & Pryce',
      regionArea: 'Rota 42 → Mahogany Town → Lake of Rage',
      recommendedLevelRange: 'Nv. 30–35',
      summary:
        'Lide com o Gyarados Vermelho no Lago da Fúria, ajude Lance na base secreta da Equipe Rocket em Mahogany e derrote Pryce.',
      beginnerNote:
        'Não esqueça de levar a Red Scale ao Mr. Pokémon (Rota 30) para receber o Exp. Share!',
      missableAlerts: [
        'O Gyarados Vermelho (Shiny) no Lake of Rage é encontro único.',
      ],
      steps: [
        {
          id: 'gs-08-gyarados',
          title: 'Capturar o Gyarados Vermelho no Lake of Rage',
          description: 'Suba ao norte de Mahogany pela Rota 43, use Surf e lide com o Gyarados Shiny (Nv. 30) para obter a Red Scale.',
        },
        {
          id: 'gs-08-hideout',
          title: 'Entrar no esconderijo Rocket em Mahogany',
          description: 'Fale com Lance na margem do lago, volte à loja de souvenirs em Mahogany e desça a escada secreta.',
        },
        {
          id: 'gs-08-passwords',
          title: 'Obter as senhas da Base Rocket',
          description: 'Derrote os executivos dentro do esconderijo em Mahogany para conseguir as senhas da porta trancada.',
        },
        {
          id: 'gs-08-electrodes',
          title: 'Neutralizar os 3 Electrode da antena',
          description: 'Derrote ou capture os três Electrode que alimentam o sinal de rádio da Equipe Rocket.', achievementIds: [`${pfx}-ach-rocket-mahogany`],
        },
        {
          id: 'gs-08-whirlpool',
          title: 'Receber o HM06 Whirlpool de Lance',
          description: 'Ao desligar a máquina em Mahogany, Lance agradece e entrega o HM06 Whirlpool.',
        },
        {
          id: 'gs-08-pryce',
          title: 'Derrotar Pryce (Glacier Badge)',
          description: 'No ginásio de gelo de Mahogany, vença Seel (27), Dewgong (29) e Piloswine (31) para receber o TM16 Icy Wind.', achievementIds: [`${pfx}-ach-pryce`],
        },
        {
          id: 'gs-08-pryce-challenge',
          title: 'Desafio: Derrote Pryce no modo Set (Nv. ≤ 31)',
          description: 'Ative Battle Style = SET e vença Pryce sem nenhum Pokémon acima do nível 31.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Pryce fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-pryce-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-08-pryce-mono',
                title: '(Silver) Desafio: Derrote Pryce só com tipo Gelo',
                description: 'Em Pokémon Silver, vença Pryce utilizando apenas Pokémon do tipo Gelo.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Pryce sem cumprir o mono-tipo Gelo, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-pryce-mono'],
              },
            ]
          : []),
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
          beginnerTip: 'Sempre Shiny!',
          priority: 'essencial',
        },
      ],
      gymStrategy: {
        leader: 'Pryce',
        city: 'Mahogany Town',
        badgeName: 'Glacier Badge',
        specialty: 'Gelo',
        recommendedLevel: 31,
        acePokemon: 'Piloswine (Nv. 31)',
        teamPokemon: [
          {
            pokemonId: 86,
            name: 'Seel',
            level: 27,
            types: ['Water'],
            moves: 'Headbutt, Icy Wind, Aurora Beam, Rest',
            tip: 'Use golpes Elétricos ou Planta.',
          },
          {
            pokemonId: 87,
            name: 'Dewgong',
            level: 29,
            types: ['Water', 'Ice'],
            moves: 'Headbutt, Icy Wind, Aurora Beam, Rest',
            tip: 'Resiste muito bem a Gelo; ataque com Elétrico ou Lutador.',
          },
          {
            pokemonId: 221,
            name: 'Piloswine',
            level: 31,
            types: ['Ice', 'Ground'],
            moves: 'Icy Wind, Fury Attack, Mist, Blizzard',
            tip: 'Fraco a Água, Fogo, Planta e Lutador.',
          },
        ],
        beginnerCounters: ['Ampharos', 'Machoke / Heracross', 'Typhlosion / Feraligatr'],
        tactic: 'Ataques de Elétrico contra Seel/Dewgong e Água/Fogo contra Piloswine.',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-rocket-mahogany`, `${pfx}-ach-pryce`, `${pfx}-ach-pryce-cap`, `${pfx}-ach-pryce-mono`, `${pfx}-ach-phone`]
        : [`${pfx}-ach-rocket-mahogany`, `${pfx}-ach-pryce`, `${pfx}-ach-pryce-cap`],
    },
    {
      id: 'gs-cap-09',
      number: '09',
      title: `Radio Tower & ${mascot}`,
      regionArea: `Goldenrod City → ${earlyLocation}`,
      recommendedLevelRange: 'Nv. 34–40',
      summary: `Voe para Goldenrod, expulse a Equipe Rocket da Radio Tower, receba a ${earlyWing} e capture ${mascot} (Nv. 40)!`,
      beginnerNote: isSilver
        ? 'Em Silver, a Silver Wing libera Lugia (Nv. 40) nas Whirl Islands logo após a Radio Tower.'
        : 'Em Gold, a Rainbow Wing libera Ho-Oh (Nv. 40) no topo da Tin Tower em Ecruteak City.',
      missableAlerts: [
        `${mascot} é encontro único — salve antes de iniciar a batalha.`,
      ],
      steps: [
        {
          id: 'gs-09-disguise',
          title: 'Entrar na Radio Tower (disfarce no Underground)',
          description: 'Voe para Goldenrod, vista o uniforme Rocket no Underground (opcional ou lute) e suba até o 5º andar.',
        },
        {
          id: 'gs-09-basementkey',
          title: 'Obter a Basement Key no 5º andar',
          description: 'Derrote o falso Diretor no 5º andar para conseguir a chave do subsolo.',
        },
        {
          id: 'gs-09-director',
          title: 'Vencer o rival no Underground de Goldenrod',
          description: 'Abra a porta com a Basement Key no subsolo e derrote o rival (Nv. 28–32).',
        },
        {
          id: 'gs-09-director-b',
          title: 'Libertar o verdadeiro Diretor e pegar a Card Key',
          description: 'Derrote os capangas no depósito subterrâneo e fale com o Diretor para receber a Card Key.',
        },
        {
          id: 'gs-09-clear-tower',
          title: 'Limpar o topo da Radio Tower',
          description: 'Volte ao 3º andar da torre, abra a porta com o Card Key e derrote todos os executivos no topo.', achievementIds: [`${pfx}-ach-rocket-radio`],
        },
        {
          id: 'gs-09-wing',
          title: `Receber a ${earlyWing}`,
          description: `O Diretor agradecido entrega a ${earlyWing} — ela libera ${mascot} em ${earlyLocation}.`,
        },
        {
          id: 'gs-09-mascot',
          title: `Capturar ${mascot} (Nv. 40)`,
          description: `Vá até ${earlyLocation} e enfrente ${mascot}. Leve muitas Ultra Balls e salve antes!`, achievementIds: [isSilver ? `${pfx}-ach-lugia` : `${pfx}-ach-hooh`],
        },
      ],
      keyEncounters: [
        {
          pokemonId: isSilver ? 249 : 250,
          name: mascot,
          types: isSilver ? ['Psychic', 'Flying'] : ['Fire', 'Flying'],
          location: earlyLocation,
          method: 'Estático / Lendário',
          levelRange: 'Nv. 40',
          rate: 'Único',
          beginnerTip: 'Mascote da capa da sua versão.',
          priority: 'lendario',
        },
      ],
      relatedAchievementIds: [
        `${pfx}-ach-rocket-radio`,
        isSilver ? `${pfx}-ach-lugia` : `${pfx}-ach-hooh`,
      ],
    },
    {
      id: 'gs-cap-10',
      number: '10',
      title: 'Ice Path, Blackthorn & Clair',
      regionArea: 'Ice Path → Blackthorn City → Dragon’s Den',
      recommendedLevelRange: 'Nv. 36–42',
      summary:
        'Resolva os puzzles de gelo da Ice Path para achar o HM07 Waterfall, derrote Clair e passe no desafio da Dragon’s Den.',
      beginnerNote:
        'Dentro da caverna atrás do ginásio (Dragon’s Den), use Surf e Whirlpool até a casinha do ancião para validar sua 8ª insígnia.',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-10-icepath',
          title: 'Atravessar a Ice Path',
          description: 'A leste de Mahogany, resolva os puzzles de piso escorregadio até chegar a Blackthorn City.',
        },
        {
          id: 'gs-10-waterfall',
          title: 'Pegar o HM07 Waterfall na Ice Path',
          description: 'Ainda no andar principal de gelo da Ice Path, deslize até a Poké Bola com o HM07 Waterfall.',
        },
        {
          id: 'gs-10-clair',
          title: 'Derrotar Clair (Rising Badge)',
          description: 'No ginásio de Blackthorn, vença os 3 Dragonair (Nv. 37) e o Kingdra (Nv. 40).', achievementIds: [`${pfx}-ach-clair`],
        },
        {
          id: 'gs-10-clair-challenge',
          title: 'Desafio: Derrote Clair no modo Set (Nv. ≤ 40)',
          description: 'Ative Battle Style = SET e vença Clair sem nenhum Pokémon acima do nível 40.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Clair fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-clair-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-10-clair-mono',
                title: '(Silver) Desafio: Derrote Clair só com tipo Dragão',
                description: 'Em Pokémon Silver, vença Clair utilizando apenas Pokémon do tipo Dragão.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Clair sem cumprir o mono-tipo Dragão, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-clair-mono'],
              },
            ]
          : []),
        {
          id: 'gs-10-dragonsden',
          title: 'Passar no teste da Dragon’s Den',
          description: 'Use Surf atrás do ginásio até o templo e responda ao ancião para validar oficialmente a Rising Badge.',
        },
        {
          id: 'gs-10-dragonbreath',
          title: 'Pegar o TM24 Dragonbreath com Clair',
          description: 'Saia da Dragon’s Den (ou retorne ao ginásio) e fale com Clair para receber o TM24 Dragonbreath.',
        },
        {
          id: 'gs-10-masterball',
          title: 'Pegar a Master Ball com o Prof. Elm',
          description: 'Voe para New Bark Town após a 8ª insígnia e fale com o Prof. Elm para receber a Master Ball!',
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
          rate: '20%–30%',
          beginnerTip: 'Excelente tipo Gelo/Terra.',
          priority: 'recomendado',
        },
      ],
      gymStrategy: {
        leader: 'Clair',
        city: 'Blackthorn City',
        badgeName: 'Rising Badge',
        specialty: 'Dragão',
        recommendedLevel: 40,
        acePokemon: 'Kingdra (Nv. 40)',
        teamPokemon: [
          {
            pokemonId: 148,
            name: 'Dragonair',
            level: 37,
            types: ['Dragon'],
            moves: 'Thunder Wave, Surf / Thunderbolt / Ice Beam, Slam, Dragonbreath',
            tip: 'Os 3 Dragonair são fracos a Gelo e Dragão.',
          },
          {
            pokemonId: 230,
            name: 'Kingdra',
            level: 40,
            types: ['Water', 'Dragon'],
            moves: 'Smokescreen, Surf, Hyper Beam, Dragonbreath',
            tip: 'Na Gen 2, Kingdra só tem fraqueza a Dragão!',
          },
        ],
        beginnerCounters: ['Lapras (Ice Beam)', 'Piloswine', 'Ampharos', 'Feraligatr'],
        tactic: 'Derrube os Dragonair com ataques de Gelo e use golpes neutros fortes contra Kingdra.',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-clair`, `${pfx}-ach-clair-cap`, `${pfx}-ach-clair-mono`, `${pfx}-ach-beasts`, `${pfx}-ach-trade-rhydon`, `${pfx}-ach-hidden-25`]
        : [`${pfx}-ach-clair`, `${pfx}-ach-clair-cap`, `${pfx}-ach-beasts`, `${pfx}-ach-trade-rhydon`, `${pfx}-ach-tyrogue`, `${pfx}-ach-trainers-johto-50`],
    },
    {
      id: 'gs-cap-11',
      number: '11',
      title: 'Victory Road & Liga Pokémon (Indigo Plateau)',
      regionArea: 'Rotas 26–27 → Victory Road → Indigo Plateau',
      recommendedLevelRange: 'Nv. 42–50',
      summary:
        'Use Waterfall nas Tohjo Falls, atravesse a Victory Road, enfrente o rival e derrote a Elite Four e o Campeão Lance!',
      beginnerNote:
        'Em Gold & Silver, a Liga é um pouco mais curta em níveis que em Kanto original, mas Lance traz 3 Dragonite (Nv. 47, 47 e 50)!',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-11-tohjo',
          title: 'Atravessar as Tohjo Falls e Rota 26',
          description: 'Saia de New Bark pelo mar a leste usando Surf e Waterfall para chegar ao continente de Kanto.',
        },
        {
          id: 'gs-11-victory',
          title: 'Atravessar a Victory Road',
          description: 'Suba a caverna final até alcançar a saída rumo ao Indigo Plateau.',
        },
        {
          id: 'gs-11-rival-vr',
          title: 'Enfrentar o rival na saída da Victory Road',
          description: 'Derrote o rival (Nv. 34–38) logo antes de entrar no Indigo Plateau.',
        },
        {
          id: 'gs-11-elite-will',
          title: 'Derrotar Will (Psíquico)',
          description: 'Abra a Liga contra Xatu (40/41), Jynx (41), Exeggutor (41) e Slowbro (41).',
        },
        {
          id: 'gs-11-elite-koga',
          title: 'Derrotar Koga (Veneno)',
          description: 'Vença Ariados (40), Venomoth (41), Forretress (43), Muk (42) e Crobat (44).',
        },
        {
          id: 'gs-11-elite-bruno',
          title: 'Derrotar Bruno (Lutador)',
          description: 'Vença Hitmontop (42), Hitmonlee (42), Hitmonchan (42), Onix (43) e Machamp (46).',
        },
        {
          id: 'gs-11-elite-karen',
          title: 'Derrotar Karen (Noturno)',
          description: 'Vença Umbreon (42), Vileplume (42), Gengar (45), Murkrow (44) e Houndoom (47).',
        },
        {
          id: 'gs-11-lance',
          title: 'Derrotar o Campeão Lance',
          description: 'Use Gelo e Pedra/Elétrico contra Gyarados (44), Aerodactyl (46), Charizard (46) e os três Dragonite (47, 47, 50)!', achievementIds: [`${pfx}-ach-elite4`, `${pfx}-ach-five-chumps`],
        },
        {
          id: 'gs-11-unown',
          title: 'Completar os 26 Unown (opcional)',
          description: 'Se quiser a conquista extra, volte às Ruins of Alph para resolver os puzzles e capturar todos os Unown.', achievementIds: [`${pfx}-ach-unown`],
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Lance',
        city: 'Indigo Plateau',
        badgeName: 'Campeão da Liga',
        specialty: 'Dragão / Voador',
        recommendedLevel: 50,
        acePokemon: 'Dragonite (Nv. 50)',
        teamPokemon: [
          {
            pokemonId: 130,
            name: 'Gyarados',
            level: 44,
            types: ['Water', 'Flying'],
            moves: 'Flail, Rain Dance, Surf, Hyper Beam',
            tip: '4x fraco a Elétrico!',
          },
          {
            pokemonId: 149,
            name: 'Dragonite',
            level: 50,
            types: ['Dragon', 'Flying'],
            moves: 'Hyper Beam, Fire Blast, Safeguard, Outrage',
            tip: '4x fraco a Gelo — Ice Beam ou Ice Punch vence em 1 ou 2 golpes.',
          },
          {
            pokemonId: 142,
            name: 'Aerodactyl',
            level: 46,
            types: ['Rock', 'Flying'],
            moves: 'Wing Attack, Ancientpower, Rock Slide, Hyper Beam',
            tip: 'Fraco a Água, Gelo e Elétrico.',
          },
          {
            pokemonId: 6,
            name: 'Charizard',
            level: 46,
            types: ['Fire', 'Flying'],
            moves: 'Flamethrower, Wing Attack, Slash, Hyper Beam',
            tip: '4x fraco a Pedra; fraco a Água e Elétrico.',
          },
        ],
        beginnerCounters: ['Lapras (Ice Beam)', 'Ampharos (ThunderPunch)', 'Alakazam (Ice Punch)'],
        tactic: 'Todos os 6 Pokémon de Lance são do tipo Voador! Leve Gelo, Elétrico e Pedra.',
      },
      relatedAchievementIds: isSilver
        ? [`${pfx}-ach-elite4`, `${pfx}-ach-five-chumps`, `${pfx}-ach-unown`, `${pfx}-ach-tms-50`]
        : [`${pfx}-ach-elite4`, `${pfx}-ach-five-chumps`, `${pfx}-ach-unown`, `${pfx}-ach-trainers-johto-100`],
    },
    {
      id: 'gs-cap-12',
      number: '12',
      title: 'Kanto: S.S. Aqua, Vermilion, Saffron & Celadon',
      regionArea: 'Olivine → Vermilion → Saffron → Celadon',
      recommendedLevelRange: 'Nv. 46–52',
      summary:
        'Embarque no S.S. Aqua rumo a Kanto e conquiste rapidamente as insígnias de Lt. Surge, Sabrina e Erika!',
      beginnerNote:
        'O time dos líderes de Kanto já está próximo do nível da Liga, então você pode enfrentá-los quase em qualquer ordem inicial.',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-12-ticket',
          title: 'Receber o S.S. Ticket com o Prof. Elm',
          description: 'Fale com o Prof. Elm em New Bark Town para ganhar a passagem do navio S.S. Aqua.',
        },
        {
          id: 'gs-12-ssaqua',
          title: 'Viajar no S.S. Aqua até Vermilion City',
          description: 'Em Olivine, embarque no navio, ajude o senhor a achar sua neta perdida e desembarque em Vermilion.',
        },
        {
          id: 'gs-12-surge',
          title: 'Derrotar Lt. Surge (Thunder Badge)',
          description: 'No ginásio de Vermilion, use ataques Terra para vencer Raichu (44), Electrode (40/40), Magneton (40) e Electabuzz (46).', achievementIds: [`${pfx}-ach-surge`],
        },
        {
          id: 'gs-12-surge-challenge',
          title: 'Desafio: Derrote Lt. Surge no modo Set (Nv. ≤ 46)',
          description: 'Ative Battle Style = SET e vença Lt. Surge sem nenhum Pokémon acima do nível 46.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Lt. Surge fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-surge-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-12-surge-mono',
                title: '(Silver) Desafio: Derrote Lt. Surge só com tipo Elétrico',
                description: 'Em Pokémon Silver, vença Lt. Surge utilizando apenas Pokémon do tipo Elétrico.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Lt. Surge sem cumprir o mono-tipo Elétrico, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-surge-mono'],
              },
            ]
          : []),
        {
          id: 'gs-12-sabrina',
          title: 'Derrotar Sabrina (Marsh Badge)',
          description: 'Siga para o norte até Saffron City e vença Espeon (46), Mr. Mime (46) e Alakazam (48).', achievementIds: [`${pfx}-ach-sabrina`],
        },
        {
          id: 'gs-12-sabrina-challenge',
          title: 'Desafio: Derrote Sabrina no modo Set (Nv. ≤ 48)',
          description: 'Ative Battle Style = SET e vença Sabrina sem nenhum Pokémon acima do nível 48.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Sabrina fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-sabrina-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-12-sabrina-mono',
                title: '(Silver) Desafio: Derrote Sabrina só com tipo Psíquico',
                description: 'Em Pokémon Silver, vença Sabrina utilizando apenas Pokémon do tipo Psíquico.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Sabrina sem cumprir o mono-tipo Psíquico, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-sabrina-mono'],
              },
            ]
          : []),
        {
          id: 'gs-12-erika',
          title: 'Derrotar Erika (Rainbow Badge)',
          description: 'Vá para oeste até Celadon City e vença Tangela (44), Jumpluff (40), Victreebel (40) e Bellossom (40).', achievementIds: [`${pfx}-ach-erika`],
        },
        {
          id: 'gs-12-erika-challenge',
          title: 'Desafio: Derrote Erika no modo Set (Nv. ≤ 46)',
          description: 'Ative Battle Style = SET e vença Erika sem nenhum Pokémon acima do nível 46.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Erika fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-erika-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-12-erika-mono',
                title: '(Silver) Desafio: Derrote Erika só com tipo Planta',
                description: 'Em Pokémon Silver, vença Erika utilizando apenas Pokémon do tipo Planta.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Erika sem cumprir o mono-tipo Planta, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-erika-mono'],
              },
            ]
          : []),
      ],
      keyEncounters: [
        {
          pokemonId: 228,
          name: 'Houndour',
          types: ['Dark', 'Fire'],
          location: 'Rota 7 (noite)',
          method: 'Grama Alta',
          levelRange: 'Nv. 15–18',
          rate: '20%',
          beginnerTip: 'Ótima opção ofensiva em Kanto.',
          priority: 'recomendado',
        },
      ],
      gymStrategy: {
        leader: 'Sabrina',
        city: 'Saffron City',
        badgeName: 'Marsh Badge',
        specialty: 'Psíquico',
        recommendedLevel: 48,
        acePokemon: 'Alakazam (Nv. 48)',
        teamPokemon: [
          { pokemonId: 196, name: 'Espeon', level: 46, types: ['Psychic'], tip: 'Rápido; use golpes físicos ou Noturno.' },
          { pokemonId: 122, name: 'Mr. Mime', level: 46, types: ['Psychic'], tip: 'Defesa física baixa.' },
          { pokemonId: 65, name: 'Alakazam', level: 48, types: ['Psychic'], tip: 'Ataque físico forte derruba rápido.' },
        ],
        beginnerCounters: ['Umbreon', 'Houndoom', 'Snorlax (Shadow Ball)'],
        tactic: 'Ataques Noturno (imunes a Psíquico!) e golpes físicos resolvem o ginásio.',
      },
      relatedAchievementIds: isSilver
        ? [
            `${pfx}-ach-surge`,
            `${pfx}-ach-surge-cap`,
            `${pfx}-ach-surge-mono`,
            `${pfx}-ach-sabrina`,
            `${pfx}-ach-sabrina-cap`,
            `${pfx}-ach-sabrina-mono`,
            `${pfx}-ach-erika`,
            `${pfx}-ach-erika-cap`,
            `${pfx}-ach-erika-mono`,
            `${pfx}-ach-dolls`,
          ]
        : [
            `${pfx}-ach-surge`,
            `${pfx}-ach-surge-cap`,
            `${pfx}-ach-sabrina`,
            `${pfx}-ach-sabrina-cap`,
            `${pfx}-ach-erika`,
            `${pfx}-ach-erika-cap`,
            `${pfx}-ach-items-50`,
            `${pfx}-ach-hidden-50`,
          ],
    },
    {
      id: 'gs-cap-13',
      number: '13',
      title: 'Fuchsia, Power Plant, Lavender & Misty',
      regionArea: 'Fuchsia → Power Plant → Lavender → Cerulean',
      recommendedLevelRange: 'Nv. 48–52',
      summary:
        'Vença Janine em Fuchsia, devolva a Machine Part na Power Plant, pegue o Expansion Card da Poké Flute e derrote Misty em Cerulean.',
      beginnerNote:
        'Pegue a Machine Part boia/escondida na piscina do ginásio de Cerulean depois de expulsar o capanga Rocket.',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-13-janine',
          title: 'Derrotar Janine (Soul Badge)',
          description: 'Em Fuchsia City, descubra qual ninja é a líder e vença Crobat (36), Ariados (33), Weezing (36/36) e Venomoth (39).', achievementIds: [`${pfx}-ach-janine`],
        },
        {
          id: 'gs-13-janine-challenge',
          title: 'Desafio: Derrote Janine no modo Set (Nv. ≤ 39)',
          description: 'Ative Battle Style = SET e vença Janine sem nenhum Pokémon acima do nível 39.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Janine fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-janine-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-13-janine-mono',
                title: '(Silver) Desafio: Derrote Janine só com tipo Veneno',
                description: 'Em Pokémon Silver, vença Janine utilizando apenas Pokémon do tipo Veneno.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Janine sem cumprir o mono-tipo Veneno, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-janine-mono'],
              },
            ]
          : []),
        {
          id: 'gs-13-powerplant',
          title: 'Visitar a Power Plant (Rota 10)',
          description: 'Fale com o gerente da usina ao leste de Cerulean para descobrir o roubo da Machine Part.',
        },
        {
          id: 'gs-13-grunt',
          title: 'Vencer o capanga Rocket na Ponte Nugget',
          description: 'Flagre o capanga Rocket no ginásio de Cerulean e derrote-o ao norte (Rota 24) para saber onde ele escondeu a peça.',
        },
        {
          id: 'gs-13-machinepart',
          title: 'Pegar a Machine Part no ginásio de Cerulean',
          description: 'Volte ao ginásio de Cerulean e investigue o quadrado no meio da piscina superior esquerda para pegar a Machine Part.',
        },
        {
          id: 'gs-13-restore',
          title: 'Restaurar a energia da Power Plant',
          description: 'Devolva a Machine Part ao gerente na Power Plant para reativar o trem magnético (Magnet Train).',
          ...(isSilver ? {} : { achievementIds: ['gld-ach-machine-part'] }),
        },
        {
          id: 'gs-13-expansion',
          title: 'Pegar o Expansion Card em Lavender Town',
          description: 'Com a energia restaurada, entre na Radio Tower de Lavender e receba o Expansion Card (rádio da Poké Flute).',
        },
        {
          id: 'gs-13-misty',
          title: 'Derrotar Misty (Cascade Badge)',
          description: 'Encontre Misty no extremo norte da Rota 25, volte ao ginásio de Cerulean e vença Starmie (47).', achievementIds: [`${pfx}-ach-misty`],
        },
        {
          id: 'gs-13-misty-challenge',
          title: 'Desafio: Derrote Misty no modo Set (Nv. ≤ 47)',
          description: 'Ative Battle Style = SET e vença Misty sem nenhum Pokémon acima do nível 47.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Misty fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-misty-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-13-misty-mono',
                title: '(Silver) Desafio: Derrote Misty só com tipo Água',
                description: 'Em Pokémon Silver, vença Misty utilizando apenas Pokémon do tipo Água.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Misty sem cumprir o mono-tipo Água, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-misty-mono'],
              },
            ]
          : []),
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Misty',
        city: 'Cerulean City',
        badgeName: 'Cascade Badge',
        specialty: 'Água',
        recommendedLevel: 48,
        acePokemon: 'Starmie (Nv. 47)',
        teamPokemon: [
          { pokemonId: 55, name: 'Golduck', level: 42, types: ['Water'], tip: 'Fraco a Elétrico e Planta.' },
          { pokemonId: 195, name: 'Quagsire', level: 42, types: ['Water', 'Ground'], tip: '4x fraco a Planta (Elétrico não funciona!).' },
          { pokemonId: 131, name: 'Lapras', level: 44, types: ['Water', 'Ice'], tip: 'Use Elétrico ou Lutador.' },
          { pokemonId: 121, name: 'Starmie', level: 47, types: ['Water', 'Psychic'], tip: 'Muito rápida; use Elétrico, Planta ou Noturno.' },
        ],
        beginnerCounters: ['Ampharos', 'Meganium / Victreebel', 'Umbreon / Houndoom'],
        tactic: 'Leve um tipo Planta para derrubar Quagsire e um Elétrico para o resto.',
      },
      relatedAchievementIds: isSilver
        ? [
            `${pfx}-ach-janine`,
            `${pfx}-ach-janine-cap`,
            `${pfx}-ach-janine-mono`,
            `${pfx}-ach-misty`,
            `${pfx}-ach-misty-cap`,
            `${pfx}-ach-misty-mono`,
            `${pfx}-ach-trade-aerodactyl`,
            `${pfx}-ach-hidden-50`,
          ]
        : [
            `${pfx}-ach-janine`,
            `${pfx}-ach-janine-cap`,
            `${pfx}-ach-misty`,
            `${pfx}-ach-misty-cap`,
            `${pfx}-ach-machine-part`,
            `${pfx}-ach-trade-aerodactyl`,
          ],
    },
    {
      id: 'gs-cap-14',
      number: '14',
      title: `Snorlax, Brock & ${lateMascot}`,
      regionArea: `Vermilion → Pewter City → ${lateLocation}`,
      recommendedLevelRange: 'Nv. 50–55',
      summary: `Acorde o Snorlax em Vermilion, derrote Brock em Pewter City, pegue a ${lateWing} e capture ${lateMascot} (Nv. 70)!`,
      beginnerNote:
        'Na casa ao norte da Rota 25 (acima de Cerulean), o avô do Bill presenteia pedras evolutivas ao ver os Pokémon pedidos!',
      missableAlerts: [
        `Snorlax e ${lateMascot} são encontros únicos — salve antes de iniciar cada batalha.`,
      ],
      steps: [
        {
          id: 'gs-14-snorlax',
          title: 'Acordar e capturar Snorlax (Nv. 50)',
          description: 'Sintonize a rádio no topo (canal Poké Flute) em frente ao Snorlax de Vermilion para liberar a Diglett’s Cave.',
          ...(isSilver ? {} : { achievementIds: ['gld-ach-snorlax'] }),
        },
        {
          id: 'gs-14-diglett',
          title: 'Atravessar a Diglett’s Cave até Pewter City',
          description: 'Saia da caverna na Rota 2 e suba até Pewter City.',
        },
        {
          id: 'gs-14-brock',
          title: 'Derrotar Brock (Boulder Badge)',
          description: 'No ginásio de Pewter, vença Graveler (41), Rhyhorn (41), Kabutops (42), Omastar (42) e Onix (44).', achievementIds: [`${pfx}-ach-brock`],
        },
        {
          id: 'gs-14-brock-challenge',
          title: 'Desafio: Derrote Brock no modo Set (Nv. ≤ 44)',
          description: 'Ative Battle Style = SET e vença Brock sem nenhum Pokémon acima do nível 44.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Brock fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-brock-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-14-brock-mono',
                title: '(Silver) Desafio: Derrote Brock só com tipo Pedra',
                description: 'Em Pokémon Silver, vença Brock utilizando apenas Pokémon do tipo Pedra.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Brock sem cumprir o mono-tipo Pedra, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-brock-mono'],
              },
            ]
          : []),
        {
          id: 'gs-14-wing',
          title: `Receber a ${lateWing} em Pewter City`,
          description: `Fale com o senhor de óculos perto do PokéCenter para receber a ${lateWing}.`,
        },
        {
          id: 'gs-14-mascot',
          title: `Capturar ${lateMascot} (Nv. 70)`,
          description: `Volte a Johto até ${lateLocation} para desafiar ${lateMascot} no Nv. 70 (prepare muitas Ultra Balls!).`, achievementIds: [isSilver ? `${pfx}-ach-hooh` : `${pfx}-ach-lugia`],
        },
      ],
      keyEncounters: [
        {
          pokemonId: 143,
          name: 'Snorlax',
          types: ['Normal'],
          location: 'Frente da Diglett’s Cave',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 50',
          rate: 'Único',
          beginnerTip: 'Excelente adição física/tanque para enfrentar Red.',
          priority: 'lendario',
        },
        {
          pokemonId: isSilver ? 250 : 249,
          name: lateMascot,
          types: isSilver ? ['Fire', 'Flying'] : ['Psychic', 'Flying'],
          location: lateLocation,
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70',
          rate: 'Único',
          beginnerTip: 'Segundo lendário de capa — vem no nível 70.',
          priority: 'lendario',
        },
      ],
      relatedAchievementIds: isSilver
        ? [
            `${pfx}-ach-brock`,
            `${pfx}-ach-brock-cap`,
            `${pfx}-ach-brock-mono`,
            `${pfx}-ach-hooh`,
            `${pfx}-ach-trade-rapidash`,
          ]
        : [
            `${pfx}-ach-brock`,
            `${pfx}-ach-brock-cap`,
            `${pfx}-ach-lugia`,
            `${pfx}-ach-snorlax`,
            `${pfx}-ach-bills-grandpa`,
            `${pfx}-ach-trade-rapidash`,
            `${pfx}-ach-rival-mtmoon`,
          ],
    },
    {
      id: 'gs-cap-15',
      number: '15',
      title: 'Seafoam Islands (Blaine) & Viridian (Blue)',
      regionArea: 'Cinnabar → Seafoam Islands → Viridian City',
      recommendedLevelRange: 'Nv. 54–60',
      summary:
        'Encontre Blue em Cinnabar Island, derrote Blaine nas Seafoam Islands e vença Blue em Viridian para fechar as 16 insígnias!',
      beginnerNote:
        'Blue possui o time de ginásio mais forte de toda a 2ª Geração (Nv. 54–58) — cure e leve revives antes da luta.',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-15-cinnabar',
          title: 'Falar com Blue em Cinnabar Island',
          description: 'Navegue para o sul de Pallet Town até as ruínas de Cinnabar e converse com Blue para que ele retorne ao ginásio de Viridian.',
        },
        {
          id: 'gs-15-blaine',
          title: 'Derrotar Blaine (Volcano Badge)',
          description: 'Use Surf para leste de Cinnabar até Seafoam Islands e vença Magcargo (45), Magmar (45) e Rapidash (50).', achievementIds: [`${pfx}-ach-blaine`],
        },
        {
          id: 'gs-15-blaine-challenge',
          title: 'Desafio: Derrote Blaine no modo Set (Nv. ≤ 50)',
          description: 'Ative Battle Style = SET e vença Blaine sem nenhum Pokémon acima do nível 50.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Blaine fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-blaine-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-15-blaine-mono',
                title: '(Silver) Desafio: Derrote Blaine só com tipo Fogo',
                description: 'Em Pokémon Silver, vença Blaine utilizando apenas Pokémon do tipo Fogo.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Blaine sem cumprir o mono-tipo Fogo, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-blaine-mono'],
              },
            ]
          : []),
        {
          id: 'gs-15-blue',
          title: 'Derrotar Blue (Earth Badge)',
          description: 'Vá ao ginásio de Viridian City e vença os 6 Pokémon de Blue (Nv. 54–58) para completar as 16 insígnias!', achievementIds: [`${pfx}-ach-blue`],
        },
        {
          id: 'gs-15-blue-challenge',
          title: 'Desafio: Derrote Blue no modo Set (Nv. ≤ 58)',
          description: 'Ative Battle Style = SET e vença Blue sem nenhum Pokémon acima do nível 58.',
          isMissable: true,
          missableNote: 'PERDÍVEL: se vencer Blue fora das regras de nível ou modo Set, a conquista de desafio é perdida neste save.',
          achievementIds: [`${pfx}-ach-blue-cap`],
        },
        ...(isSilver
          ? [
              {
                id: 'gs-15-blue-special',
                title: '(Silver) Desafio: Derrote Blue com equipe especial',
                description: 'Em Pokémon Silver, conclua o desafio especial de equipe contra Blue no ginásio de Viridian.',
                isMissable: true,
                missableNote: 'PERDÍVEL: se vencer Blue fora dos requisitos especiais, a conquista é perdida neste save.',
                achievementIds: ['slv-ach-blue-special'],
              },
            ]
          : []),
        {
          id: 'gs-15-oak',
          title: 'Liberar o Mt. Silver com o Prof. Oak',
          description: 'Volte a Pallet Town e fale com o Prof. Oak no laboratório para abrir a entrada do Mt. Silver.',
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Blue',
        city: 'Viridian City',
        badgeName: 'Earth Badge',
        specialty: 'Time Misto',
        recommendedLevel: 58,
        acePokemon: 'Arcanine / Gyarados / Exeggutor (Nv. 58)',
        teamPokemon: [
          { pokemonId: 18, name: 'Pidgeot', level: 56, types: ['Normal', 'Flying'], tip: 'Fraco a Elétrico, Gelo e Pedra.' },
          { pokemonId: 65, name: 'Alakazam', level: 54, types: ['Psychic'], tip: 'Derrube com golpes Físicos ou Noturno.' },
          { pokemonId: 112, name: 'Rhydon', level: 56, types: ['Ground', 'Rock'], tip: '4x fraco a Água e Planta.' },
          { pokemonId: 103, name: 'Exeggutor', level: 58, types: ['Grass', 'Psychic'], tip: 'Fogo, Gelo, Voador e Inseto vencem bem.' },
          { pokemonId: 130, name: 'Gyarados', level: 58, types: ['Water', 'Flying'], tip: '4x fraco a Elétrico.' },
          { pokemonId: 59, name: 'Arcanine', level: 58, types: ['Fire'], tip: 'Fraco a Água, Terra e Pedra.' },
        ],
        beginnerCounters: ['Ampharos', 'Lapras', 'Tyranitar / Snorlax'],
        tactic: 'Alterne bem os tipos: Elétrico contra Pidgeot/Gyarados e Água contra Rhydon/Arcanine.',
      },
      relatedAchievementIds: isSilver
        ? [
            `${pfx}-ach-blaine`,
            `${pfx}-ach-blaine-cap`,
            `${pfx}-ach-blaine-mono`,
            `${pfx}-ach-blue`,
            `${pfx}-ach-blue-cap`,
            `${pfx}-ach-blue-special`,
          ]
        : [
            `${pfx}-ach-blaine`,
            `${pfx}-ach-blaine-cap`,
            `${pfx}-ach-blue`,
            `${pfx}-ach-blue-cap`,
            `${pfx}-ach-trainers-kanto-100`,
          ],
    },
    {
      id: 'gs-cap-16',
      number: '16',
      title: 'Mt. Silver & o Duelo Final contra Red',
      regionArea: 'Rota 28 → Mt. Silver',
      recommendedLevelRange: 'Nv. 65–81',
      summary:
        'Atravesse o Mt. Silver (onde Larvitar e Sneasel vivem) e derrote Red no topo da montanha para encerrar a jornada clássica de Johto e Kanto!',
      beginnerNote:
        'O nível dos Pokémon de Red é muito alto (Nv. 73–81), mas como a IA não usa estratégias competitivas, um time bem treinado no Nv. 60–68 consegue vencer.',
      missableAlerts: [],
      steps: [
        {
          id: 'gs-16-route28',
          title: 'Seguir para oeste pela Rota 28 até Mt. Silver',
          description: 'No portão oeste de Victory Road (Rota 22), vire para a esquerda e siga até o PokéCenter do Mt. Silver.',
        },
        {
          id: 'gs-16-larvitar',
          title: 'Capturar Larvitar no interior do Mt. Silver (opcional)',
          description: 'Se quiser um Tyranitar na equipe, capture Larvitar (Nv. 15–20) na primeira sala da caverna.',
        },
        {
          id: 'gs-16-climb',
          title: 'Escalar o Mt. Silver até o cume',
          description: 'Use Flash na caverna escura e siga o caminho para o topo da montanha.',
        },
        {
          id: 'gs-16-red',
          title: 'Derrotar Red no topo do Mt. Silver',
          description: 'Vença Pikachu (81), Espeon (73), Snorlax (75), Venusaur (77), Charizard (77) e Blastoise (77) para se consagrar Mestre Pokémon!', achievementIds: [`${pfx}-ach-red`, `${pfx}-ach-seeing-red`],
        },
      ],
      keyEncounters: [
        {
          pokemonId: 246,
          name: 'Larvitar',
          types: ['Rock', 'Ground'],
          location: 'Mt. Silver',
          method: 'Caverna / Subsolo',
          levelRange: 'Nv. 15–20',
          rate: '15%',
          beginnerTip: 'Evolui para Tyranitar no Nv. 55.',
          priority: 'raro',
        },
      ],
      gymStrategy: {
        leader: 'Red',
        city: 'Mt. Silver',
        badgeName: 'Mestre Pokémon',
        specialty: 'Lenda de Kanto',
        recommendedLevel: 70,
        acePokemon: 'Pikachu (Nv. 81)',
        teamPokemon: [
          { pokemonId: 25, name: 'Pikachu', level: 81, types: ['Electric'], moves: 'Charm, Quick Attack, Thunderbolt, Thunder', tip: 'Defesa baixíssima — um Earthquake acaba com ele!' },
          { pokemonId: 196, name: 'Espeon', level: 73, types: ['Psychic'], moves: 'Mud-Slap, Swift, Morning Sun, Psychic', tip: 'Use Umbreon/Houndoom ou golpes físicos pesados.' },
          { pokemonId: 143, name: 'Snorlax', level: 75, types: ['Normal'], moves: 'Amnesia, Snore, Rest, Body Slam', tip: 'Derrube com golpes Lutador (alta Defesa física baixa!).' },
          { pokemonId: 3, name: 'Venusaur', level: 77, types: ['Grass', 'Poison'], moves: 'Sunny Day, Giga Drain, Synthesis, Solarbeam', tip: 'Use Fogo, Gelo ou Voador.' },
          { pokemonId: 6, name: 'Charizard', level: 77, types: ['Fire', 'Flying'], moves: 'Flamethrower, Wing Attack, Slash, Fire Spin', tip: 'Fraco a Pedra (4x), Água e Elétrico.' },
          { pokemonId: 9, name: 'Blastoise', level: 77, types: ['Water'], moves: 'Rain Dance, Surf, Blizzard, Whirlpool', tip: 'Use Elétrico ou Planta.' },
        ],
        beginnerCounters: ['Tyranitar / Rhydon (Earthquake)', 'Ampharos', 'Machamp / Heracross', 'Lapras'],
        tactic: 'Leve Hyper Potions, Full Restores e Revives de sobra; elimine Pikachu logo com um golpe de Terra.',
      },
      relatedAchievementIds: isSilver
        ? [
            `${pfx}-ach-red`,
            `${pfx}-ach-seeing-red`,
            `${pfx}-ach-hidden-100`,
            `${pfx}-ach-tms-100`,
            `${pfx}-ach-gotta-catch`,
          ]
        : [
            `${pfx}-ach-red`,
            `${pfx}-ach-seeing-red`,
            `${pfx}-ach-weekly-siblings`,
            `${pfx}-ach-all-tms`,
            `${pfx}-ach-items-100`,
            `${pfx}-ach-hidden-100`,
            `${pfx}-ach-gifts`,
            `${pfx}-ach-gotta-catch`,
          ],
    },
  ];
}
