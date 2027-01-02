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
      regionArea: 'Twinleaf → Rotas 201–203 → Sandgem → Jubilife → Oreburgh City',
      recommendedLevelRange: 'Nv. 5–15',
      summary:
        'Escolha Turtwig, Chimchar ou Piplup na maleta do Prof. Rowan, pegue o Pokétch em Jubilife City, capture Starly/Shinx/Budew, vença Barry, explore a Oreburgh Mine e conquiste a Coal Badge de Roark.',
      beginnerNote:
        'Exp. Share fica sempre ativo para todo o time em BDSP — capture Starly, Shinx e Abra (ou Machop na Rota 207) cedo. Se escolher Chimchar, evolua até Monferno no Nv. 14 para aprender Mach Punch antes de Roark!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-01-start',
          title: 'Escolher Turtwig, Chimchar ou Piplup no Lago Verity',
          description: 'Receba seu inicial na maleta do Prof. Rowan.',
        },
        {
          id: 'bdsp-01-start-dex',
          title: 'Receber a Pokédex em Sandgem Town',
          description: 'Visite o laboratório do Prof. Rowan (capture Starly/Shinx na Rota 202).',
        },
        {
          id: 'bdsp-01-start-poketch',
          title: 'Pegar o Pokétch em Jubilife City',
          description: 'Complete o quiz dos 3 palhaços espalhados pela cidade.',
        },
        {
          id: 'bdsp-01-r203-gate',
          title: 'Vencer Barry na Rota 203',
          description: 'Primeira batalha contra seu rival na saída leste de Jubilife.',
        },
        {
          id: 'bdsp-01-r203-rocksmash',
          title: 'Atravessar o Oreburgh Gate e pegar o app Rock Smash',
          description: 'Capture Geodude, Zubat ou Psyduck no interior se precisar.',
        },
        {
          id: 'bdsp-01-roark',
          title: 'Encontrar Roark no fundo da Oreburgh Mine',
          description: 'Fale com o líder para que ele retorne ao ginásio.',
        },
        {
          id: 'bdsp-01-roark-gym',
          title: 'Derrotar Roark no Oreburgh Gym (Coal Badge)',
          description: 'Vença Geodude, Onix e Cranidos (aproveite Machop na Rota 207 se precisar!).',
        },
      ],
      keyEncounters: [
        { pokemonId: 396, name: 'Starly', types: ['Normal', 'Flying'], location: 'Rota 201 / 202', method: 'Grama Alta', levelRange: 'Nv. 2–4', rate: 'Comum', beginnerTip: 'Essencial contra Gardenia e Maylene (Staraptor com Intimidate)!', priority: 'essencial' },
        { pokemonId: 403, name: 'Shinx', types: ['Electric'], location: 'Rota 202 / 203', method: 'Grama Alta', levelRange: 'Nv. 3–5', rate: 'Comum', beginnerTip: 'Ótimo atacante Elétrico; prefira habilidade Intimidate!', priority: 'essencial' },
        { pokemonId: 406, name: 'Budew', types: ['Grass', 'Poison'], location: 'Rota 204', method: 'Grama Alta', levelRange: 'Nv. 4–5', rate: 'Comum (Dia)', beginnerTip: 'Excelente opção de Planta contra Roark e Crasher Wake (Roserade).', priority: 'recomendado' },
        { pokemonId: 63, name: 'Abra', types: ['Psychic'], location: 'Rota 203', method: 'Grama Alta', levelRange: 'Nv. 4–6', rate: 'Incomum', beginnerTip: 'Capture na primeira Pokébola antes de Teleport!', priority: 'recomendado' },
        { pokemonId: 66, name: 'Machop', types: ['Fighting'], location: 'Rota 207', method: 'Grama Alta', levelRange: 'Nv. 5–7', rate: 'Comum', beginnerTip: 'Boa alternativa física se não escolheu Chimchar.', priority: 'recomendado' },
        { pokemonId: 129, name: 'Magikarp', types: ['Water'], location: 'Rota 218 (Old Rod)', method: 'Old Rod', levelRange: 'Nv. 3–8', rate: '100%', beginnerTip: 'Pegue a Old Rod com o pescador no portão oeste de Jubilife!', priority: 'essencial' },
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
      regionArea: 'Jubilife → Rota 204 → Floaroma Town → Eterna Forest → Eterna City',
      recommendedLevelRange: 'Nv. 16–23',
      summary:
        'Resgate o Valley Windworks da Team Galactic (onde Drifloon aparece toda sexta-feira), receba Mew/Jirachi em Floaroma se tiver saves compatíveis, atravesse a Eterna Forest com Cheryl e vença Gardenia.',
      beginnerNote:
        'Um casal de idosos no sudoeste de Floaroma Town entrega Mew (save de Let’s Go) e Jirachi (save de Sword/Shield) gratuitamente! Em Eterna também há troca de Buizel por Chatot.',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-02-floaroma-gifts',
          title: 'Atravessar a Rota 204 até Floaroma Town',
          description: 'Passe pelo Ravaged Path e pegue a TM de Grass Knot/Pluck no caminho.',
        },
        {
          id: 'bdsp-02-floaroma-mew',
          title: 'Receber Mew/Jirachi em Floaroma (opcional — bônus de save)',
          description: 'O casal no sudoeste dá Mew (save de Let’s Go) e Jirachi (save de Sword/Shield).',
        },
        {
          id: 'bdsp-02-windworks',
          title: 'Pegar a Works Key na Floaroma Meadow',
          description: 'Vença os recrutas da Team Galactic para recuperar a chave.',
        },
        {
          id: 'bdsp-02-windworks-mars',
          title: 'Derrotar Mars em Valley Windworks',
          description: 'Supere Purugly Nv. 17 (cuidado com Fake Out e Scratch!) e siga pela Rota 205.',
        },
        {
          id: 'bdsp-02-eterna-forest',
          title: 'Atravessar a Eterna Forest ao lado de Cheryl',
          description: `Aproveite a cura automática de Cheryl após cada batalha dupla para treinar o time e capturar ${isSp ? 'Misdreavus (noite)' : 'Murkrow (noite)'}, Buneary ou Gastly (depois na Old Chateau!).`,
        },
        {
          id: 'bdsp-02-gardenia',
          title: 'Derrotar Gardenia no Eterna Gym',
          description: 'Encontre todas as 4 treinadoras escondidas no ginásio e vença Cherubi, Turtwig e Roserade pela Forest Badge e TM86 (Grass Knot)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 425, name: 'Drifloon', types: ['Ghost', 'Flying'], location: 'Valley Windworks (Sextas-feiras)', method: 'Estático / Lendário', levelRange: 'Nv. 22', rate: '1x toda sexta', beginnerTip: 'Aparece apenas às sextas após expulsar a Team Galactic!', priority: 'raro' },
        { pokemonId: 418, name: 'Buizel', types: ['Water'], location: 'Rota 205 / Valley Windworks', method: 'Grama Alta', levelRange: 'Nv. 9–11', rate: 'Comum', beginnerTip: 'Ótimo tipo Água rápido se não escolheu Piplup.', priority: 'recomendado' },
        { pokemonId: 422, name: 'Shellos', types: ['Water'], location: 'Rota 205 / Valley Windworks', method: 'Grama Alta', levelRange: 'Nv. 8–11', rate: 'Comum', beginnerTip: 'Gastrodon (Água/Terra) brilha contra Volkner e Bertha!', priority: 'essencial' },
        isSp
          ? { pokemonId: 200, name: 'Misdreavus', types: ['Ghost'], location: 'Eterna Forest (Noite)', method: 'Grama Alta', levelRange: 'Nv. 10–12', rate: 'Exclusivo SP', beginnerTip: 'Evolui para Mismagius com Dusk Stone!', priority: 'recomendado' }
          : { pokemonId: 198, name: 'Murkrow', types: ['Dark', 'Flying'], location: 'Eterna Forest (Noite)', method: 'Grama Alta', levelRange: 'Nv. 10–12', rate: 'Exclusivo BD', beginnerTip: 'Evolui para Honchkrow com Dusk Stone!', priority: 'recomendado' },
        { pokemonId: 151, name: 'Mew', types: ['Psychic'], location: 'Floaroma Town (Casal)', method: 'Presente / Fóssil', levelRange: 'Nv. 1', rate: 'Save Let’s Go', beginnerTip: 'Aprende qualquer TM do jogo!', priority: 'lendario' },
        { pokemonId: 385, name: 'Jirachi', types: ['Steel', 'Psychic'], location: 'Floaroma Town (Casal)', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: 'Save SwSh', beginnerTip: 'Tipo Aço/Psíquico incrível com Serene Grace!', priority: 'lendario' },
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
      regionArea: 'Eterna Galactic → Grand Underground → Cycling Road → Hearthome → Solaceon',
      recommendedLevelRange: 'Nv. 23–28',
      summary:
        'Derrote Jupiter no prédio Galactic de Eterna para liberar a bicicleta, desbloqueie o Explorer Kit para o Grand Underground, capture exclusivos e Gible na Wayward Cave, passe por Hearthome e siga até Solaceon.',
      beginnerNote:
        'No Grand Underground você encontra Pokémon raros que não existiam no Sinnoh original (como Houndoom, Togepi, Ralts, Elekid/Magby, Swinub, Gligar/Teddiursa e Scyther/Pinsir!). E na Wayward Cave secreta sob a Cycling Road Gible já está disponível sem Strength!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-ext-underground'],
      steps: [
        {
          id: 'bdsp-03-eterna-gal',
          title: 'Vencer Jupiter no Eterna Galactic Building',
          description: 'Entre no prédio norte (com Cut) e supere Skuntank Nv. 23.',
        },
        {
          id: 'bdsp-03-eterna-bike',
          title: 'Receber a Bicicleta grátis em Eterna City',
          description: 'Fale com o dono da loja de bicicletas após libertar seus Pokémon.',
        },
        {
          id: 'bdsp-03-underground',
          title: 'Explorar o Grand Underground com o Explorer Kit',
          description: 'Receba o kit ao lado do Centro Pokémon de Eterna e desça nos Hideaways em busca de Houndour, Ralts, Togepi, Munchlax e fósseis de Sinnoh.',
        },
        {
          id: 'bdsp-03-hearthome',
          title: 'Capturar Gible na entrada secreta da Wayward Cave (opcional)',
          description: 'A entrada fica escondida diretamente sob a Cycling Road (sem precisar de Strength!).',
        },
        {
          id: 'bdsp-03-hearthome-happiny',
          title: 'Visitar Hearthome City e seguir até Solaceon Town',
          description: 'Conheça Super Contests/Amity Square, pegue o ovo de Happiny na saída leste e chegue a Solaceon (Ruins e Day Care).',
        },
      ],
      keyEncounters: [
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Wayward Cave (Sala secreta sob Cycling Road)', method: 'Caverna / Subsolo', levelRange: 'Nv. 15–19', rate: '15%', beginnerTip: 'Excelente escolha para evoluir em Garchomp!', priority: 'essencial' },
        { pokemonId: 228, name: 'Houndour', types: ['Dark', 'Fire'], location: 'Grand Underground (Hideaways)', method: 'Caverna / Subsolo', levelRange: 'Nv. 16–22', rate: 'Incomum', beginnerTip: 'Uma das melhores opções de Fogo/Noturno para quem não escolheu Chimchar!', priority: 'essencial' },
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Grand Underground (Hideaways)', method: 'Caverna / Subsolo', levelRange: 'Nv. 16–22', rate: 'Incomum', beginnerTip: 'Gardevoir brilha contra Spiritomb e Garchomp de Cynthia!', priority: 'essencial' },
        { pokemonId: 175, name: 'Togepi', types: ['Fairy'], location: 'Grand Underground (Fountainspring Cave)', method: 'Caverna / Subsolo', levelRange: 'Nv. 16–22', rate: 'Raro', beginnerTip: 'Evolui para Togekiss com Shiny Stone!', priority: 'recomendado' },
        { pokemonId: 446, name: 'Munchlax', types: ['Normal'], location: 'Grand Underground (Hideaways)', method: 'Caverna / Subsolo', levelRange: 'Nv. 16–22', rate: 'Raro', beginnerTip: 'Bem mais fácil que esperar Honey Trees!', priority: 'raro' },
        { pokemonId: 92, name: 'Gastly', types: ['Ghost', 'Poison'], location: 'Old Chateau (Eterna Forest)', method: 'Interior / Prédio', levelRange: 'Nv. 12–16', rate: 'Comum', beginnerTip: 'Aproveite para pegar Rotom no pós-jogo na TV às 20h!', priority: 'recomendado' },
        isSp
          ? { pokemonId: 431, name: 'Glameow', types: ['Normal'], location: 'Rota 218 / Grand Underground', method: 'Grama Alta', levelRange: 'Nv. 20–28', rate: 'Exclusivo SP', beginnerTip: 'Exclusivo de Shining Pearl.', priority: 'recomendado' }
          : { pokemonId: 434, name: 'Stunky', types: ['Poison', 'Dark'], location: 'Rota 206 / Grand Underground', method: 'Grama Alta', levelRange: 'Nv. 14–18', rate: 'Exclusivo BD', beginnerTip: 'Exclusivo de Brilliant Diamond.', priority: 'recomendado' },
      ],
    },
    {
      id: 'bdsp-cap-04',
      number: '04',
      title: 'Veilstone City & 3º Ginásio (Maylene)',
      regionArea: 'Rota 215 → Veilstone City → Veilstone Gym',
      recommendedLevelRange: 'Nv. 28–32',
      summary:
        'Atravesse a chuva da Rota 215 até Veilstone City, explore o Dept. Store (ótimo lugar para comprar TMs e itens!), enfrente os capangas do armazém e derrote Maylene e seu Lucario pela Cobble Badge.',
      beginnerNote:
        'O Lucario de Maylene é Aço/Lutador (fraco a Fogo, Terra e Lutador, e neutro a Voador/Psíquico!). No Dept. Store de Veilstone você já pode comprar TMs de Thunder/Fire/Ice Punch ou X Items.',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms', 'bdsp-obj-ext-underground'],
      steps: [
        {
          id: 'bdsp-04-veilstone',
          title: 'Atravessar a Rota 215 e explorar Veilstone City',
          description: 'Capture Kadabra/Scyther/Ponyta na Rota 215, pegue o TM66 (Payback) e o TM de Shock Wave, visite o Dept. Store e o Metronome Style Shop.',
        },
        {
          id: 'bdsp-04-maylene',
          title: 'Derrotar Maylene no Veilstone Gym',
          description: 'Empurre os sacos de pancada e derrote Meditite, Machoke e Lucario Nv. 30 pela Cobble Badge e TM60 (Drain Punch)!',
        },
        {
          id: 'bdsp-04-fly',
          title: 'Ajudar Dawn/Lucas contra os Galactic Grunts em Veilstone',
          description: 'Vença a dupla em frente ao Galactic Warehouse logo após o ginásio.',
        },
        {
          id: 'bdsp-04-fly-hm',
          title: 'Pegar o HM Fly dentro do Galactic Warehouse',
          description: 'Entre no depósito recém-liberado para obter a viagem rápida.',
        },
      ],
      keyEncounters: [
        isSp
          ? { pokemonId: 410, name: 'Shieldon', types: ['Rock', 'Steel'], location: 'Armor Fossil (Underground)', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: 'Exclusivo SP', beginnerTip: 'Reviva em Oreburgh Museum.', priority: 'recomendado' }
          : { pokemonId: 408, name: 'Cranidos', types: ['Rock'], location: 'Skull Fossil (Underground)', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: 'Exclusivo BD', beginnerTip: 'Reviva em Oreburgh Museum.', priority: 'recomendado' },
        { pokemonId: 123, name: 'Scyther', types: ['Bug', 'Flying'], location: 'Grand Underground (BD)', method: 'Caverna / Subsolo', levelRange: 'Nv. 20–26', rate: 'Exclusivo BD', beginnerTip: 'No SP aparece Pinsir no lugar!', priority: 'raro' },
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
      regionArea: 'Rota 214 → Valor Lakefront → Pastoria City → Great Marsh → Pastoria Gym',
      recommendedLevelRange: 'Nv. 29–34',
      summary:
        'Desça pela Rota 214 e Valor Lakefront (capture Rhyhorn/Hippopotas/Houndoom) até Pastoria City, visite o Great Marsh para pegar o HM Defog e enfrente Crasher Wake pela Fen Badge.',
      beginnerNote:
        'Contra Crasher Wake, lembre-se que Quagsire é Água/Terra (4x fraco a Planta e imune a Elétrico!) — um golpe de Planta resolve quase tudo facilmente. Na Rota 214 não esqueça a Ruin Maniac Cave (Hippopotas)!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-05-r214',
          title: 'Explorar Rota 214 e Ruin Maniac Cave até Pastoria',
          description: 'Capture Hippopotas, Geodude e Rhyhorn, passe pelo Hotel Grand Lake e chegue a Pastoria City.',
        },
        {
          id: 'bdsp-05-greatmarsh',
          title: 'Visitar o Great Marsh e obter o HM Defog',
          description: 'Explore o Great Marsh na entrada de Pastoria City para pegar Defog com o NPC logo na área inicial e procurar Skorupi, Croagunk ou Carnivine.',
        },
        {
          id: 'bdsp-05-wake',
          title: 'Derrotar Crasher Wake no Pastoria Gym (4º)',
          description: 'Mude o nível da água nos botões e vença Gyarados, Quagsire e Floatzel pela Fen Badge e TM55 (Brine)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 449, name: 'Hippopotas', types: ['Ground'], location: 'Ruin Maniac Cave (Rota 214)', method: 'Caverna / Subsolo', levelRange: 'Nv. 22–24', rate: 'Comum', beginnerTip: 'Hippowdon é excelente tanque de Terra contra Volkner!', priority: 'recomendado' },
        { pokemonId: 451, name: 'Skorupi', types: ['Poison', 'Bug'], location: 'Great Marsh', method: 'Safari Zone', levelRange: 'Nv. 22–26', rate: 'Diário', beginnerTip: 'Drapion (Venenoso/Noturno) tem só fraqueza a Terra!', priority: 'recomendado' },
        { pokemonId: 453, name: 'Croagunk', types: ['Poison', 'Fighting'], location: 'Great Marsh', method: 'Safari Zone', levelRange: 'Nv. 22–26', rate: 'Diário', beginnerTip: 'Toxicroak é ótimo contra Lutador e Fada.', priority: 'recomendado' },
        { pokemonId: 214, name: 'Heracross', types: ['Bug', 'Fighting'], location: 'Árvores de Mel / Underground', method: 'Headbutt / Árvore', levelRange: 'Nv. 10–15', rate: 'Raro', beginnerTip: 'Um dos melhores atacantes físicos de Sinnoh!', priority: 'raro' },
      ],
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
        'Persiga o capanga Galactic até Valor Lakefront para pegar a Secret Potion com Cynthia, cure os Psyducks da Rota 210, receba o HM Surf em Celestic Town e vença Fantina em Hearthome pela Relic Badge.',
      beginnerNote:
        'Contra Fantina, leve ataques Noturnos (Bite/Crunch) ou Fantasmas (Shadow Claw/Shadow Ball) e cuidado com a velocidade de Gengar e Mismagius!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-06-grunt-chase',
          title: 'Perseguir e derrotar o Galactic Grunt até Valor Lakefront',
          description: 'Fale com o recruta fora do Great Marsh e corra atrás dele até vencê-lo.',
        },
        {
          id: 'bdsp-06-grunt-potion',
          title: 'Receber a Secret Potion com Cynthia',
          description: 'Entregue por Cynthia logo após a fuga do recruta.',
        },
        {
          id: 'bdsp-06-celestic',
          title: 'Curar os Psyducks da Rota 210',
          description: 'Use a Secret Potion e atravesse a neblina (use Defog!).',
        },
        {
          id: 'bdsp-06-celestic-surf',
          title: 'Vencer o Galactic nas ruínas e pegar o HM Surf em Celestic',
          description: 'Ajude a avó de Cynthia após derrotar o capanga.',
        },
        {
          id: 'bdsp-05-fantina',
          title: 'Retornar a Hearthome e vencer Fantina (5º)',
          description: 'Resolva as questões de aritmética nas portas do ginásio e derrote Drifblim, Gengar e Mismagius pela Relic Badge e TM65 (Shadow Claw)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 220, name: 'Swinub', types: ['Ice', 'Ground'], location: 'Grand Underground (Glacial Cavern)', method: 'Caverna / Subsolo', levelRange: 'Nv. 28–34', rate: 'Comum', beginnerTip: 'Mamoswine é uma das melhores armas contra Garchomp de Cynthia!', priority: 'essencial' },
        { pokemonId: 359, name: 'Absol', types: ['Dark'], location: 'Grand Underground', method: 'Caverna / Subsolo', levelRange: 'Nv. 28–34', rate: 'Raro', beginnerTip: 'Muito útil contra Fantina e Lucian.', priority: 'recomendado' },
      ],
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
      regionArea: 'Rota 218 → Canalave City → Iron Island → Canalave Gym → Lagos',
      recommendedLevelRange: 'Nv. 38–43',
      summary:
        'Surfe pela Rota 218 até Canalave City, explore a Iron Island com Riley (receba o ovo de Riolu!), conquiste a Mine Badge de Byron (6º) e defenda os lagos Valor e Verity da Team Galactic.',
      beginnerNote:
        'Deixe 1 espaço livre no time antes de terminar a Iron Island para pegar o ovo de Riolu! E no Canalave Library você aprende a história de Dialga/Palkia e dos Lagos.',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms'],
      steps: [
        {
          id: 'bdsp-07-ironisland',
          title: 'Explorar Iron Island com Riley',
          description: 'Pegue o barco em Canalave e limpe a caverna em batalhas duplas (há uma Shiny Stone no fim!).',
        },
        {
          id: 'bdsp-07-ironisland-riolu',
          title: 'Receber o ovo de Riolu com Riley',
          description: 'Deixe 1 espaço livre na equipe ao concluir a Iron Island.',
        },
        {
          id: 'bdsp-06-byron',
          title: 'Vencer Byron no Canalave Gym (6º)',
          description: 'Use os elevadores do ginásio e derrote Bronzor, Steelix e Bastiodon usando Fogo, Lutador ou Terra para ganhar a Mine Badge e TM91 (Flash Cannon).',
        },
        {
          id: 'bdsp-06-lakes',
          title: 'Defender o Lago Valor e derrotar Saturn',
          description: 'Primeira defesa após o tremor na biblioteca de Canalave.',
        },
        {
          id: 'bdsp-06-lakes-verity',
          title: 'Defender o Lago Verity e derrotar Mars',
          description: 'Depois siga para o norte congelado pelo Mt. Coronet rumo a Snowpoint City.',
        },
      ],
      keyEncounters: [
        { pokemonId: 447, name: 'Riolu', types: ['Fighting'], location: 'Iron Island (Ovo de Riley)', method: 'Presente / Fóssil', levelRange: 'Nv. 1', rate: '1x Ovo', beginnerTip: 'Evolui para Lucario com amizade durante o Dia!', priority: 'essencial' },
        { pokemonId: 456, name: 'Finneon', types: ['Water'], location: 'Rota 218 (Good Rod)', method: 'Good Rod', levelRange: 'Nv. 15–20', rate: 'Comum', beginnerTip: 'Importante para a Sinnoh Dex.', priority: 'recomendado' },
        { pokemonId: 436, name: 'Bronzor', types: ['Steel', 'Psychic'], location: 'Mt. Coronet', method: 'Caverna / Subsolo', levelRange: 'Nv. 28–32', rate: 'Comum', beginnerTip: 'Ótimo tanque defensivo com Levitate.', priority: 'recomendado' },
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
        'Cruze a nevasca das Rotas 216–217 (pegue HM Rock Climb na casa nevada!), vença Candice em Snowpoint City (7º), invada o QG Galactic em Veilstone pela Master Ball e enfrente Cyrus + o lendário da capa no Spear Pillar!',
      beginnerNote:
        'Não deixe passar a sala de Cyrus no QG Galactic para coletar a Master Ball! E salve antes da luta dupla/chefe no topo do Spear Pillar.',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-galactic', 'bdsp-obj-leg-cover'],
      steps: [
        {
          id: 'bdsp-08-snowroutes',
          title: 'Cruzar a nevasca das Rotas 216–217 até Snowpoint City',
          description: 'Capture Snover, Sneasel e Medicham se quiser reforçar o time.',
        },
        {
          id: 'bdsp-08-snowroutes-rockclimb',
          title: 'Pegar o app Rock Climb na Rota 217',
          description: 'Encontrado na neve atrás da cabana da rota.',
        },
        {
          id: 'bdsp-07-candice',
          title: 'Vencer Candice em Snowpoint City (7º)',
          description: 'Quebre as bolas de neve do piso deslizante e vença Snover, Sneasel, Medicham e Abomasnow pela Icicle Badge e TM72 (Avalanche).',
        },
        {
          id: 'bdsp-08-hq',
          title: 'Invadir o Galactic HQ, vencer Cyrus e pegar a Master Ball',
          description: 'Use a Storage Key fora do depósito para acessar a sala de Cyrus.',
        },
        {
          id: 'bdsp-08-hq-trio',
          title: 'Vencer Saturn e libertar Uxie, Mesprit e Azelf',
          description: 'Encerra o resgate no subsolo do QG de Veilstone.',
        },
        {
          id: 'bdsp-07-spear',
          title: 'Vencer Mars e Jupiter em dupla com Barry no Spear Pillar',
          description: 'Escalada final pelo Mt. Coronet.',
        },
        {
          id: 'bdsp-07-spear-cyrus',
          title: 'Derrotar Cyrus no Spear Pillar',
          description: 'Time Nv. 45–48 no topo de Sinnoh.',
        },
        {
          id: 'bdsp-07-spear-cover',
          title: `Capturar ${coverName} (Nv. 47) no Spear Pillar`,
          description: `Lendário exclusivo da capa (pegue o ${isSp ? 'Lustrous Orb' : 'Adamant Orb'} atrás do altar!).`,
        },
      ],
      keyEncounters: [
        { pokemonId: coverId, name: coverName, types: isSp ? ['Water', 'Dragon'] : ['Steel', 'Dragon'], location: 'Spear Pillar', method: 'Estático / Lendário', levelRange: 'Nv. 47', rate: '1x', beginnerTip: `Lendário exclusivo da capa! Pegue o ${isSp ? 'Lustrous Orb' : 'Adamant Orb'} atrás do altar.`, priority: 'lendario' },
        { pokemonId: 215, name: 'Sneasel', types: ['Dark', 'Ice'], location: 'Rota 216 / 217', method: 'Grama Alta', levelRange: 'Nv. 32–36', rate: 'Comum', beginnerTip: 'Evolua para Weavile com Razor Claw (Victory Road) à noite para destruir Garchomp!', priority: 'essencial' },
        { pokemonId: 459, name: 'Snover', types: ['Grass', 'Ice'], location: 'Rota 216 / 217', method: 'Grama Alta', levelRange: 'Nv. 32–36', rate: 'Comum', beginnerTip: 'Evolui para Abomasnow no Nv. 40.', priority: 'recomendado' },
        { pokemonId: 349, name: 'Feebas', types: ['Water'], location: 'Mt. Coronet (Lago B1F)', method: 'Good Rod', levelRange: 'Nv. 15–20', rate: '4 tiles aleatórios', beginnerTip: 'Aparece em apenas 4 quadrados da água que mudam todo dia!', priority: 'raro' },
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
      regionArea: 'Lagos de Sinnoh → Rota 222 → Sunyshore Gym → Rota 223 → Victory Road',
      recommendedLevelRange: 'Nv. 47–55',
      summary:
        'Capture Uxie, Azelf e libere Mesprit nos três lagos, siga pela Rota 222 até Sunyshore City para conquistar a 8ª insígnia contra Volkner, pegue Waterfall com Jasmine e atravesse a Victory Road!',
      beginnerNote:
        'Volkner traz Ambipom e Octillery além de Raichu e Luxray — leve Terra para os Elétricos e Lutador para Ambipom! Na saída da Victory Road você acha a Razor Claw para evoluir Sneasel em Weavile.',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-gyms', 'bdsp-obj-leg-trio'],
      steps: [
        {
          id: 'bdsp-08-trio',
          title: 'Capturar Uxie no Lago Acuity (Nv. 50)',
          description: 'Excelente tanque defensivo — salve antes da luta.',
        },
        {
          id: 'bdsp-08-trio-azelf',
          title: 'Capturar Azelf no Lago Valor (Nv. 50)',
          description: 'Atacante rápido e muito forte.',
        },
        {
          id: 'bdsp-08-trio-mesprit',
          title: 'Liberar Mesprit no Lago Verity (errante)',
          description: 'Rastreie o lendário pelo mapa de Sinnoh usando o Pokétch.',
        },
        {
          id: 'bdsp-08-volkner',
          title: 'Derrotar Volkner no Sunyshore Gym (Beacon Badge)',
          description: 'Vença as engrenagens do ginásio e supere Raichu, Ambipom, Octillery e Luxray.',
        },
        {
          id: 'bdsp-08-volkner-waterfall',
          title: 'Receber o HM Waterfall com Jasmine',
          description: 'Encontre-a na praia norte de Sunyshore City.',
        },
        {
          id: 'bdsp-09-victoryroad',
          title: 'Cruzar a Rota 223 e a Victory Road',
          description: 'Capture Gabite/Floatzel/Rhyhorn/Steelix na Victory Road, pegue o TM de Earthquake (na Wayward Cave!) e chegue ao Centro Pokémon da Liga com time Nv. 58–62.',
        },
      ],
      keyEncounters: [
        { pokemonId: 480, name: 'Uxie', types: ['Psychic'], location: 'Lake Acuity', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Ótimo tanque defensivo; salve antes!', priority: 'lendario' },
        { pokemonId: 482, name: 'Azelf', types: ['Psychic'], location: 'Lake Valor', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Atacante rápido e muito forte.', priority: 'lendario' },
        { pokemonId: 481, name: 'Mesprit', types: ['Psychic'], location: 'Lake Verity (Errante)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: 'Errante', beginnerTip: 'Use Mean Look ou Quick Ball ao encontrá-lo no mapa!', priority: 'lendario' },
        { pokemonId: 444, name: 'Gabite', types: ['Dragon', 'Ground'], location: 'Victory Road / Underground', method: 'Caverna / Subsolo', levelRange: 'Nv. 44–48', rate: 'Incomum', beginnerTip: 'Evolui para Garchomp no Nv. 48!', priority: 'recomendado' },
        { pokemonId: 112, name: 'Rhydon', types: ['Ground', 'Rock'], location: 'Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 43–47', rate: 'Comum', beginnerTip: 'Forte tanque físico de Terra.', priority: 'recomendado' },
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
        'Enfrente uma das Ligas mais competitivas da série: Aaron (Inseto), Bertha (Terra), Flint (Fogo), Lucian (Psíquico) e a Campeã Cynthia equipados com Natures, EVs e Held Items competitivos.',
      beginnerNote:
        'O Garchomp Nv. 66 de Cynthia segura Yache Berry (que reduz dano de Gelo na primeira vez!) — prepare um Fada (Togekiss/Gardevoir) ou dois ataques de Gelo consecutivos!',
      missableAlerts: [],
      relatedAchievementIds: ['bdsp-obj-hist-league'],
      steps: [
        {
          id: 'bdsp-09-e4',
          title: 'Elite Four: derrotar Aaron (Inseto)',
          description: 'Cuidado com o Drapion (Sniper) como ace.',
        },
        {
          id: 'bdsp-09-e4-bertha',
          title: 'Elite Four: derrotar Bertha (Terra)',
          description: 'Leve Planta para Quagsire e Whiscash.',
        },
        {
          id: 'bdsp-09-e4-flint',
          title: 'Elite Four: derrotar Flint (Fogo)',
          description: 'Cuidado com a agilidade de Lopunny e Drifblim.',
        },
        {
          id: 'bdsp-09-e4-lucian',
          title: 'Elite Four: derrotar Lucian (Psíquico)',
          description: 'Prepare golpes de Fogo ou Noturno para o Bronzong.',
        },
        {
          id: 'bdsp-09-cynthia',
          title: 'Derrotar a Campeã Cynthia e entrar no Hall of Fame',
          description: 'Vença Spiritomb, Roserade, Gastrodon, Lucario, Milotic (Flame Orb + Marvel Scale) e Garchomp!',
        },
      ],
      keyEncounters: [
        { pokemonId: 442, name: 'Spiritomb', types: ['Ghost', 'Dark'], location: 'Rota 209 (Hallowed Tower)', method: 'Estático / Lendário', levelRange: 'Nv. 25', rate: 'Fale com 32 NPCs no Underground', beginnerTip: 'Ótimo Pokémon raro para colecionar (precisa de Odd Keystone)!', priority: 'raro' },
      ],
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
      regionArea: 'Celestic → Sandgem → Battle Zone → Stark Mountain → Turnback Cave → Fullmoon Island',
      recommendedLevelRange: 'Nv. 65–72',
      summary:
        'Veja os 151 de Sinnoh para liberar a National Dex, pegue Rotom e Eevee grátis, capture Cresselia na Fullmoon Island, Heatran na Stark Mountain e Giratina na Turnback Cave!',
      beginnerNote:
        'Faltou o lendário da outra versão para completar os 150 vistos? Fale com a avó da Cynthia na casa grande ao norte de Celestic Town! Em Hearthome, Bebe entrega Eevee grátis após a National Dex.',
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
          description: 'Mostre os 150 Pokémon vistos ao Prof. Rowan em Sandgem para receber a National Dex, o Poké Radar e liberar a Battle Zone + Hideaways completos!',
        },
        {
          id: 'bdsp-11-rotom-eevee',
          title: 'Capturar Rotom na Old Chateau (20h–03h59)',
          description: 'Interaja com a TV do 2º andar para encontrar Rotom (Nv. 20).',
        },
        {
          id: 'bdsp-11-rotom-eevee-gift',
          title: 'Receber Eevee grátis com Bebe em Hearthome',
          description: 'Visite a casa ao lado do Centro Pokémon após obter a National Dex.',
        },
        {
          id: 'bdsp-10-legends',
          title: 'Completar a Stark Mountain com Buck e capturar Heatran',
          description: 'Volte à sala principal após encerrar o evento com Buck para enfrentar Heatran (Nv. 70).',
        },
        {
          id: 'bdsp-10-legends-cresselia',
          title: 'Visitar a Fullmoon Island e liberar Cresselia',
          description: 'Pegue o barco em Canalave e obtenha a Lunar Feather.',
        },
        {
          id: 'bdsp-10-legends-giratina',
          title: 'Capturar Giratina na Turnback Cave (Rota 214)',
          description: 'Encontre 3 pilares em menos de 30 salas para chegar à câmara de Giratina (Nv. 70).',
        },
      ],
      keyEncounters: [
        { pokemonId: 485, name: 'Heatran', types: ['Fire', 'Steel'], location: 'Stark Mountain', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Libera a revanche final da Liga!', priority: 'lendario' },
        { pokemonId: 487, name: 'Giratina', types: ['Ghost', 'Dragon'], location: 'Turnback Cave (Rota 214)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Encontre 3 pilares em menos de 30 salas para chegar à câmara!', priority: 'lendario' },
        { pokemonId: 488, name: 'Cresselia', types: ['Psychic'], location: 'Fullmoon Island (Errante)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: 'Errante', beginnerTip: 'Pegue a Lunar Feather para curar o garoto de Canalave.', priority: 'lendario' },
        { pokemonId: 479, name: 'Rotom', types: ['Electric', 'Ghost'], location: 'Old Chateau (20h–03h59)', method: 'Estático / Lendário', levelRange: 'Nv. 20', rate: '1x', beginnerTip: 'Pega a Secret Key no quarto para mudar de forma!', priority: 'raro' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Hearthome City (Casa da Bebe)', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '1x Pós-NatDex', beginnerTip: 'Presente gratuito com National Dex.', priority: 'recomendado' },
      ],
    },
    {
      id: 'bdsp-cap-12',
      number: '12',
      title: 'Ramanas Park, Regigigas, National Dex (493) & Shiny Charm',
      regionArea: 'Ramanas Park (Rota 221) → Snowpoint Temple → Valor Lakefront',
      recommendedLevelRange: 'Nv. 70+',
      summary:
        'Troque Mysterious Shards do Grand Underground por Slates no Ramanas Park para capturar os lendários de Kanto, Johto e Hoenn, leve os 3 Regis para acordar Regigigas em Snowpoint Temple e feche os 493 registros!',
      beginnerNote:
        'Converse com o diretor da Game Freak em Valor Lakefront assim que registrar os 483 não-míticos para pegar seu Shiny Charm! Exclusivos do Ramanas Park: BD tem Entei/Raikou/Suicune/Ho-Oh; SP tem Articuno/Zapdos/Moltres/Lugia.',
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
          title: 'Ramanas Park: capturar os 3 Regis (Discovery Slate)',
          description: 'Troque Mysterious Shards do Grand Underground por slates na Rota 221.',
        },
        {
          id: 'bdsp-11-ramanas-trio',
          title: `Ramanas Park: capturar o trio de ${isSp ? 'Kanto (Articuno/Zapdos/Moltres)' : 'Johto (Raikou/Entei/Suicune)'}`,
          description: `Exclusivos de ${isSp ? 'Shining Pearl (inclui Lugia!)' : 'Brilliant Diamond (inclui Ho-Oh!)'}.`,
        },
        {
          id: 'bdsp-11-ramanas-latis',
          title: 'Ramanas Park: capturar Latias e Latios',
          description: 'Desbloqueados por meio do Soul Slate.',
        },
        {
          id: 'bdsp-11-ramanas-weather',
          title: 'Ramanas Park: capturar Groudon, Kyogre e Rayquaza',
          description: 'Inclui o último slate do parque (Stratospheric Slate).',
        },
        {
          id: 'bdsp-11-ramanas-mewtwo',
          title: 'Ramanas Park: capturar Mewtwo (Genome Slate)',
          description: 'Salve antes da batalha e leve Timer/Dusk Balls.',
        },
        {
          id: 'bdsp-11-ramanas-regigigas',
          title: 'Acordar e capturar Regigigas no Snowpoint Temple',
          description: 'Leve Regirock, Regice e Registeel na equipe até o B5F.',
        },
        {
          id: 'bdsp-11-national',
          title: 'Completar a National Dex (493)',
          description: 'Use Poké Radar, Trophy Garden, Great Marsh, Swarms diários e trocas.',
        },
        {
          id: 'bdsp-11-national-charm',
          title: 'Receber o Shiny Charm em Valor Lakefront',
          description: 'Fale com o diretor da Game Freak após registrar os 483 não-míticos.',
        },
      ],
      keyEncounters: [
        { pokemonId: 486, name: 'Regigigas', types: ['Normal'], location: 'Snowpoint Temple (B5F)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Leve Regirock, Regice e Registeel na equipe!', priority: 'lendario' },
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Ramanas Park (Genome Slate)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Salve antes e use Timer/Dusk Balls.', priority: 'lendario' },
        { pokemonId: 384, name: 'Rayquaza', types: ['Dragon', 'Flying'], location: 'Ramanas Park (Stratospheric Slate)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Último slate do Ramanas Park.', priority: 'lendario' },
        isSp
          ? { pokemonId: 249, name: 'Lugia', types: ['Psychic', 'Flying'], location: 'Ramanas Park (Squall Slate)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: 'Exclusivo SP', beginnerTip: 'Exclusivo de Shining Pearl!', priority: 'lendario' }
          : { pokemonId: 250, name: 'Ho-Oh', types: ['Fire', 'Flying'], location: 'Ramanas Park (Rainbow Slate)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: 'Exclusivo BD', beginnerTip: 'Exclusivo de Brilliant Diamond!', priority: 'lendario' },
        { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], location: 'Rota 228 (Swarm diário)', method: 'Rádio (Swarm / Som)', levelRange: 'Nv. 52–54', rate: 'Swarm', beginnerTip: 'Taxa de captura muito baixa — leve Falseswipe + Sleep!', priority: 'raro' },
      ],
    },
    {
      id: 'bdsp-cap-13',
      number: '13',
      title: 'Pós-Jogo Definitivo: Revanche Cynthia (Nv. 88), Battle Tower & Super Contests',
      regionArea: 'Battle Park → Pokémon League (Revanche) → Hearthome Super Contest',
      recommendedLevelRange: 'Nv. 75–88',
      summary:
        'Supere a revanche máxima dos Líderes, da Elite Four e de Cynthia (Nv. 88), vença o Tower Tycoon Palmer na Battle Tower em Single/Double, capture Arceus (evento com save de PLA!) e conquiste o rank Master nos Super Contests!',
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
          description: 'Volte à Liga após o enredo da Stark Mountain com um time Nv. 85+ e boa cobertura (Cynthia traz Porygon-Z, Togekiss, Lucario, Milotic, Roserade/Spiritomb e Garchomp Nv. 88!).',
        },
        {
          id: 'bdsp-12-tower-contests',
          title: 'Derrotar Palmer na Battle Tower (Single)',
          description: 'Vença a 21ª e a 49ª lutas consecutivas no modo Single.',
        },
        {
          id: 'bdsp-12-tower-double',
          title: 'Derrotar Palmer na Battle Tower (Double)',
          description: 'Vença a 21ª e a 49ª lutas consecutivas no modo Double.',
        },
        {
          id: 'bdsp-12-tower-contests-master',
          title: 'Vencer as 5 categorias do Super Contest Show (Master)',
          description: 'Conclua Cool, Beauty, Cute, Smart e Tough em Hearthome City.',
        },
        {
          id: 'bdsp-13-underground-statues',
          title: 'Completar estátuas raras e decorações da Secret Base',
          description: 'Use Diglett Boost (40/40 brilhos no Underground) para achar estátuas Shiny/Coloridas e ampliar suas chances de encontrar espécies raras nos Hideaways!',
        },
      ],
      keyEncounters: [
        { pokemonId: 493, name: 'Arceus (Bônus Save PLA)', types: ['Normal'], location: 'Spear Pillar (Azure Flute)', method: 'Estático / Lendário', levelRange: 'Nv. 80', rate: 'Save Legends: Arceus', beginnerTip: 'Requer ter completado a missão principal de Arceus no mesmo console!', priority: 'lendario' },
      ],
    },
  ];
}
