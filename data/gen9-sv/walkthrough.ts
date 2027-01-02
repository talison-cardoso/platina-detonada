import { WalkthroughChapter } from '@/lib/types';

export function getSvChapters(gameId: string): WalkthroughChapter[] {
  const isViolet = gameId === 'violet';
  const coverName = isViolet ? 'Miraidon' : 'Koraidon';
  const coverId = isViolet ? 1008 : 1007;
  const quakingTitanName = isViolet ? 'Iron Treads' : 'Great Tusk';
  const quakingTitanId = isViolet ? 990 : 984;
  const quakingTitanTypes = isViolet ? ['Ground', 'Steel'] : ['Ground', 'Fighting'];
  const exclusiveArmor = isViolet
    ? { id: 937, name: 'Ceruledge', types: ['Fire', 'Ghost'], item: 'Malicious Armor (Zapapico — 10 Sinistea Chips)' }
    : { id: 936, name: 'Armarouge', types: ['Fire', 'Psychic'], item: 'Auspicious Armor (Zapapico — 10 Bronzor Fragments)' };
  const exclusivePseudo = isViolet
    ? { id: 371, name: 'Bagon', types: ['Dragon'], loc: 'Cavernas de Paldea / Alfornada' }
    : { id: 246, name: 'Larvitar', types: ['Rock', 'Ground'], loc: 'South/West Province / Alfornada' };
  const exclusiveDragon = isViolet
    ? { id: 885, name: 'Dreepy', types: ['Dragon', 'Ghost'], loc: 'Casseroya Lake / rios ao norte' }
    : { id: 633, name: 'Deino', types: ['Dark', 'Dragon'], loc: 'Alfornada Cavern / North Province' };
  const exclusiveRockIce = isViolet
    ? { id: 875, name: 'Eiscue', types: ['Ice'], loc: 'North Paldean Sea / praias de Glaseado' }
    : { id: 874, name: 'Stonjourner', types: ['Rock'], loc: 'Asado Desert' };

  return [
    {
      id: 'sv-cap-01',
      number: '01',
      title: 'Cabo Poco, Mesagoza & 1º Ginásio (Katy em Cortondo)',
      regionArea: 'Cabo Poco → Poco Path → Los Platos → Mesagoza → Cortondo',
      recommendedLevelRange: 'Nv. 5–16',
      summary:
        'Escolha Sprigatito, Fuecoco ou Quaxly, salve Koraidon/Miraidon na gruta marinha, chegue à Academia em Mesagoza para iniciar o Treasure Hunt, capture reforços na South Province e vença Katy em Cortondo pela Bug Badge.',
      beginnerNote:
        'Paldea não possui ajuste automático de nível — comece por Cortondo (1º ginásio, Nv. 15) a oeste de Mesagoza! Em Los Platos capture Wooper de Paldea (Clodsire!), Flamigo ou Mankey (evolui para Annihilape!) logo nos primeiros minutos.',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-01-intro',
          title: `Escolher Sprigatito, Fuecoco ou Quaxly e resgatar ${coverName}`,
          description: 'Receba seu inicial e ajude o lendário da capa na Inlet Grotto.',
        },
        {
          id: 'sv-01-intro-nemona',
          title: 'Vencer Nemona na praia de Cabo Poco',
          description: 'Primeira batalha oficial contra sua rival em Paldea.',
        },
        {
          id: 'sv-01-intro-mesagoza',
          title: 'Chegar a Mesagoza, pegar o Tera Orb e iniciar o Treasure Hunt',
          description: 'Desbloqueia as 3 rotas do mapa aberto (Victory Road, Path of Legends e Starfall Street).',
        },
        {
          id: 'sv-01-south-west',
          title: 'Explorar South Province Area 2 até Cortondo',
          description: 'Saia pelo portão oeste de Mesagoza, capture Nacli, Charcadet (raro perto de árvores!), Fidough e Fletchling no caminho até Cortondo.',
        },
        {
          id: 'sv-01-katy',
          title: 'Completar o Olive Roll em Cortondo',
          description: 'Empurre a oliva gigante pelo percurso do teste do ginásio.',
        },
        {
          id: 'sv-01-katy-gym',
          title: 'Derrotar Katy em Cortondo (Bug Badge)',
          description: 'Vença Nymble, Tarountula e Teddiursa Tera Inseto pelo TM021 (Pounce)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 932, name: 'Nacli', types: ['Rock'], location: 'South Province Areas 1–3', method: 'Grama Alta', levelRange: 'Nv. 10–15', rate: 'Comum', beginnerTip: 'Garganacl é incrível contra Katy, Bombirdier, Mela e Grusha!', priority: 'essencial' },
        { pokemonId: 194, name: 'Wooper (Paldea)', types: ['Poison', 'Ground'], location: 'South Province Area 1 (Lagos)', method: 'Grama Alta', levelRange: 'Nv. 5–9', rate: 'Comum', beginnerTip: 'Evolui para Clodsire (tanque fantástico para Iono, Mela e Atticus)!', priority: 'essencial' },
        { pokemonId: 973, name: 'Flamigo', types: ['Flying', 'Fighting'], location: 'South Province (Lagos)', method: 'Grama Alta', levelRange: 'Nv. 8–14', rate: 'Comum', beginnerTip: 'Estatísticas altíssimas para o início — vence Katy, Klawf e Giacomo fácil!', priority: 'essencial' },
        { pokemonId: 56, name: 'Mankey', types: ['Fighting'], location: 'South Province Area 5', method: 'Grama Alta', levelRange: 'Nv. 12–16', rate: 'Incomum', beginnerTip: 'Use Rage Fist 20x com Primeape para evoluir em Annihilape!', priority: 'recomendado' },
        { pokemonId: 935, name: 'Charcadet', types: ['Fire'], location: 'South Province Area 3 / East Area 1', method: 'Grama Alta', levelRange: 'Nv. 12–18', rate: 'Raro', beginnerTip: `Evolui para ${exclusiveArmor.name} com ${exclusiveArmor.item}!`, priority: 'essencial' },
        { pokemonId: 921, name: 'Pawmi', types: ['Electric'], location: 'South Province Area 1', method: 'Grama Alta', levelRange: 'Nv. 4–9', rate: 'Comum', beginnerTip: 'Evolui para Pawmot (Elétrico/Lutador).', priority: 'recomendado' },
        { pokemonId: 661, name: 'Fletchling', types: ['Normal', 'Flying'], location: 'Poco Path / South Province', method: 'Grama Alta', levelRange: 'Nv. 4–9', rate: 'Comum', beginnerTip: 'Talonflame ajuda muito contra Katy e Brassius.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Katy',
        city: 'Cortondo',
        badgeName: 'Bug Badge (Victory Road)',
        specialty: 'Inseto (Tera Teddiursa)',
        recommendedLevel: 15,
        acePokemon: 'Teddiursa (Nv. 15 · Tera Inseto)',
        teamPokemon: [
          { pokemonId: 919, name: 'Nymble', level: 14, types: ['Bug'], tip: 'Fraco a Fogo, Voador e Pedra.' },
          { pokemonId: 917, name: 'Tarountula', level: 14, types: ['Bug'], tip: 'Defesa baixa; Fogo ou Voador vencem rápido.' },
          { pokemonId: 216, name: 'Teddiursa', level: 15, types: ['Normal'], tip: 'Terastalliza para Inseto (Fury Cutter) — finalize com Fogo, Voador ou Pedra!' },
        ],
        beginnerCounters: ['Fuecoco', 'Fletchling', 'Nacli', 'Flamigo'],
        tactic: 'Ataques de Fogo, Voador e Pedra derrubam todos os Pokémon de Katy sem dificuldade.',
      },
    },
    {
      id: 'sv-cap-02',
      number: '02',
      title: '1º Titã: Stony Cliff Titan — Klawf (South Province Area 3)',
      regionArea: 'Mesagoza Leste → South Province Area 3',
      recommendedLevelRange: 'Nv. 14–17',
      summary:
        'Siga pela saída leste de Mesagoza até South Province Area 3 para enfrentar o colossal Klawf (Titã Stony Cliff), liberar a corrida (Dash) em Koraidon/Miraidon e conquistar a Rock Titan Badge!',
      beginnerNote:
        'Derrote Klawf logo cedo — liberar o Dash de montaria deixa toda a exploração de Paldea muito mais rápida. Aproveite a área também para procurar Maschiff, Fidough e Smoliv!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-02-east-exit',
          title: 'Explorar South Province Area 3 e falar com Arven',
          description: 'Saia pelo portão leste de Mesagoza, pegue TMs nos platôs rochosos e siga em direção às falésias onde Klawf se esconde.',
        },
        {
          id: 'sv-02-klawf',
          title: 'Rastrear Klawf nas falésias de South Province Area 3',
          description: 'Derrube a primeira barra de HP do Titã, siga-o até comer a Herba Mystica e vença a segunda fase junto com o Shellder de Arven!',
        },
      ],
      keyEncounters: [
        { pokemonId: 950, name: 'Klawf', types: ['Rock'], location: 'South Province Area 3', method: 'Grama Alta', levelRange: 'Nv. 14–18', rate: 'Comum', beginnerTip: 'Ótimo tanque físico; depois da derrota o Titã reaparece capturável (Nv. 16)!', priority: 'recomendado' },
        { pokemonId: 926, name: 'Fidough', types: ['Fairy'], location: 'South Province Area 2 / 3', method: 'Grama Alta', levelRange: 'Nv. 6–12', rate: 'Comum', beginnerTip: 'Dachsbun é imune a Fogo (ótimo contra Mela!).', priority: 'recomendado' },
        { pokemonId: 928, name: 'Smoliv', types: ['Grass', 'Normal'], location: 'South Province Area 2', method: 'Grama Alta', levelRange: 'Nv. 8–13', rate: 'Comum', beginnerTip: 'Evolui para Arboliva com ótima Sp. Atk.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Stony Cliff Titan (Klawf)',
        city: 'South Province Area 3',
        badgeName: 'Rock Titan Badge (Path of Legends)',
        specialty: 'Pedra (Titã)',
        recommendedLevel: 16,
        acePokemon: 'Klawf (Nv. 16 · Pedra)',
        teamPokemon: [
          { pokemonId: 950, name: 'Klawf', level: 16, types: ['Rock'], tip: 'Anger Shell ativa abaixo de 50% de HP (aumentando Ataque e Velocidade) — finalize rápido com Água, Planta ou Lutador!' },
        ],
        beginnerCounters: ['Sprigatito / Floragato', 'Quaxly / Quaxwell', 'Mankey', 'Flamigo'],
        tactic: 'Use golpes especiais de Água ou Planta para ignorar a boa Defesa física de Klawf e desbloquear o Dash!',
      },
    },
    {
      id: 'sv-cap-03',
      number: '03',
      title: 'East Province & 2º Ginásio (Brassius em Artazon)',
      regionArea: 'South Province Area 3 → East Province Area 1 → Artazon',
      recommendedLevelRange: 'Nv. 15–18',
      summary:
        'Explore a região leste de Paldea após derrotar Klawf, capture Tinkatink nas ruínas próximas, encontre os 10 Sunflora espalhados por Artazon e conquiste a Grass Badge contra Brassius.',
      beginnerNote:
        'Cuidado com o ás de Brassius: Sudowoodo é tipo Pedra, mas Terastalliza para Planta puro (“Truleewoodo”) — troque ataques de Água por Fogo ou Voador!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-02-east-route',
          title: 'Explorar East Province Area 1 até Artazon',
          description: 'Capture Tinkatink nas ruínas, Tadbulb/Wattrel perto da costa e fale com Brassius na praça de Artazon.',
        },
        {
          id: 'sv-01-katy-brassius',
          title: 'Encontrar os 10 Sunflora em Artazon',
          description: 'Reúna os Sunflora escondidos pela praça e pelas ruas da cidade.',
        },
        {
          id: 'sv-01-katy-brassius-gym',
          title: 'Derrotar Brassius em Artazon (Grass Badge)',
          description: 'Vença Petilil, Smoliv e Sudowoodo Tera Planta pelo TM020 (Trailblaze)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 957, name: 'Tinkatink', types: ['Fairy', 'Steel'], location: 'Ruínas de South/East Province', method: 'Grama Alta', levelRange: 'Nv. 14–18', rate: 'Comum', beginnerTip: 'Tinkaton (Fada/Aço) é fantástico contra Team Star e Dragões!', priority: 'essencial' },
        { pokemonId: 938, name: 'Tadbulb', types: ['Electric'], location: 'East Province Area 1 (Rios)', method: 'Grama Alta', levelRange: 'Nv. 13–18', rate: 'Comum', beginnerTip: 'Bellibolt é excelente contra Iono, Kofu e Tera Raids!', priority: 'recomendado' },
        { pokemonId: 940, name: 'Wattrel', types: ['Electric', 'Flying'], location: 'Praias de East Province', method: 'Grama Alta', levelRange: 'Nv. 14–19', rate: 'Comum', beginnerTip: 'Kilowattrel é muito rápido e útil contra Kofu e Bombirdier.', priority: 'recomendado' },
        { pokemonId: 948, name: 'Toedscool', types: ['Ground', 'Grass'], location: 'Florestas de East Province', method: 'Grama Alta', levelRange: 'Nv. 14–19', rate: 'Incomum', beginnerTip: 'Ótima opção de Terra/Planta.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Brassius',
        city: 'Artazon',
        badgeName: 'Grass Badge (Victory Road)',
        specialty: 'Planta (Tera Sudowoodo)',
        recommendedLevel: 17,
        acePokemon: 'Sudowoodo (Nv. 17 · Tera Planta)',
        teamPokemon: [
          { pokemonId: 548, name: 'Petilil', level: 16, types: ['Grass'], tip: 'Fraco a Fogo e Voador.' },
          { pokemonId: 928, name: 'Smoliv', level: 16, types: ['Grass', 'Normal'], tip: 'Fogo/Voador resolvem.' },
          { pokemonId: 185, name: 'Sudowoodo', level: 17, types: ['Rock'], tip: 'Terastalliza para Planta — troque seu golpe de Água para Fogo/Voador na hora!' },
        ],
        beginnerCounters: ['Crocalor', 'Fletchinder', 'Lokix', 'Charcadet'],
        tactic: 'Lembre que Sudowoodo vira tipo Planta puro ao Terastallizar (“Truleewoodo”)!',
      },
    },
    {
      id: 'sv-cap-04',
      number: '04',
      title: '2º Titã: Open Sky Titan — Bombirdier (West Province Area 1)',
      regionArea: 'Cortondo Norte → West Province Area 1',
      recommendedLevelRange: 'Nv. 18–21',
      summary:
        'Suba ao norte de Cortondo pela West Province Area 1 desviando das pedras rolantes para derrotar o Titã Open Sky (Bombirdier), liberar Surf em Koraidon/Miraidon e obter a Flying Titan Badge!',
      beginnerNote:
        'Ter Surf liberado tão cedo permite atravessar rios e alcançar ilhas e TMs espalhadas pelo litoral. Aproveite para capturar Ralts, Tandemaus e Capsakid nas trilhas próximas!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-04-climb-hill',
          title: 'Subir a colina das pedras em West Province Area 1',
          description: 'Use Dash para desviar das pedras jogadas por Bombirdier até o topo da montanha.',
        },
        {
          id: 'sv-04-bombirdier',
          title: 'Vencer Bombirdier nas duas fases e liberar Surf',
          description: 'Derrote o Titã com apoio do Nacli de Arven para ganhar a habilidade Swim/Surf em sua montaria!',
        },
      ],
      keyEncounters: [
        { pokemonId: 962, name: 'Bombirdier', types: ['Flying', 'Dark'], location: 'West Province Area 1', method: 'Grama Alta', levelRange: 'Nv. 17–21', rate: 'Incomum', beginnerTip: 'Ótimo tipo Voador/Noturno para cobrir Psíquicos e Fantasmas.', priority: 'recomendado' },
        { pokemonId: 924, name: 'Tandemaus', types: ['Normal'], location: 'South/West Province', method: 'Grama Alta', levelRange: 'Nv. 15–20', rate: 'Incomum', beginnerTip: 'Maushold com Population Bomb é devastador!', priority: 'recomendado' },
        { pokemonId: 951, name: 'Capsakid', types: ['Grass'], location: 'West Province Area 1', method: 'Grama Alta', levelRange: 'Nv. 16–20', rate: 'Incomum', beginnerTip: 'Evolui para Scovillain (Planta/Fogo) com Fire Stone!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Open Sky Titan (Bombirdier)',
        city: 'West Province Area 1',
        badgeName: 'Flying Titan Badge (Path of Legends)',
        specialty: 'Voador / Noturno (Titã)',
        recommendedLevel: 19,
        acePokemon: 'Bombirdier (Nv. 19 · Voador/Noturno)',
        teamPokemon: [
          { pokemonId: 962, name: 'Bombirdier', level: 19, types: ['Flying', 'Dark'], tip: 'Fraco a Pedra, Elétrico, Gelo e Fada — evite usar Psíquico!' },
        ],
        beginnerCounters: ['Nacli / Naclstack', 'Wattrel / Pawmo', 'Tinkatink'],
        tactic: 'Ataques de Pedra e Elétrico derrotam Bombirdier rapidamente nas duas fases.',
      },
    },
    {
      id: 'sv-cap-05',
      number: '05',
      title: '1ª Base Team Star: Giacomo — Segin Squad (West Province)',
      regionArea: 'West Province Area 1 (Base Segin)',
      recommendedLevelRange: 'Nv. 19–22',
      summary:
        'Infiltre-se na primeira base da Team Star ao norte de Cortondo, use o recurso Let’s Go para derrotar 30 Pokémon em 10 minutos e enfrente Giacomo pela Dark Crew Badge!',
      beginnerNote:
        'Os Starmobiles da Team Star são máquinas modificadas imunes a status e com tipagem pura da base — leve golpes Lutador, Fada ou Inseto!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-teamstar'],
      steps: [
        {
          id: 'sv-05-approach',
          title: 'Falar com Cassiopeia e Clive fora da Base Segin',
          description: 'Siga para o norte de Bombirdier e receba o briefing inicial.',
        },
        {
          id: 'sv-05-approach-gate',
          title: 'Derrotar o guarda do portão da Base Segin',
          description: 'Abre o acesso ao desafio automático com seus 3 Pokémon líderes.',
        },
        {
          id: 'sv-05-giacomo',
          title: 'Limpar o Star Barrage da Base Segin (30 Pokémon)',
          description: 'Use o recurso Let’s Go para vencer os 30 Pokémon em até 10 minutos.',
        },
        {
          id: 'sv-05-giacomo-boss',
          title: 'Derrotar Giacomo (Dark Crew Badge)',
          description: 'Supere Pawniard e o Segin Starmobile (Nv. 20)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 624, name: 'Pawniard', types: ['Dark', 'Steel'], location: 'East Province Area 3 / South Area 5', method: 'Grama Alta', levelRange: 'Nv. 20–26', rate: 'Incomum', beginnerTip: 'Evolui até Kingambit (um dos Pokémon mais fortes de Paldea!).', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Giacomo (Segin Squad)',
        city: 'West Province Area 1',
        badgeName: 'Dark Crew Badge (Starfall Street)',
        specialty: 'Noturno (Segin Starmobile)',
        recommendedLevel: 21,
        acePokemon: 'Segin Starmobile (Nv. 20 · Noturno)',
        teamPokemon: [
          { pokemonId: 624, name: 'Pawniard', level: 21, types: ['Dark', 'Steel'], tip: 'Fraqueza 4x a Lutador; fraco também a Fogo e Terra.' },
          { pokemonId: 966, name: 'Segin Starmobile (Revavroom)', level: 20, types: ['Dark'], tip: 'Habilidade Intimidate e golpe Wicked Torque — use Lutador Especial, Fada ou Inseto!' },
        ],
        beginnerCounters: ['Mankey / Primeape', 'Tinkatink / Tinkatuff', 'Crocalor', 'Nymble / Lokix'],
        tactic: 'Golpes de Fada (Tinkatuff) ou Lutador derrubam tanto Pawniard quanto o Starmobile Noturno.',
      },
    },
    {
      id: 'sv-cap-06',
      number: '06',
      title: 'Levincia & 3º Ginásio (Iono)',
      regionArea: 'East Province Area 2 → Levincia',
      recommendedLevelRange: 'Nv. 22–25',
      summary:
        'Chegue à metrópole costeira de Levincia, visite as lojas (Delibird Presents!) para equipar itens úteis, participe da livestream de esconde-esconde com Mr. Walksabout e vença Iono pela Electric Badge!',
      beginnerNote:
        'O ás Mismagius ganha Tera Elétrico somado à habilidade Levitate — ficando sem nenhuma fraqueza elemental direta! Use poder bruto neutro ou Tinkatuff com Mold Breaker.',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-06-east2',
          title: 'Explorar East Province Area 2 e lojas de Levincia',
          description: 'Capture Finizen/Wiglett/Mareanie na praia e compre itens competitivos (Loaded Dice, Covert Cloak, Charcoal) na loja Delibird Presents de Levincia.',
        },
        {
          id: 'sv-02-iono',
          title: 'Encontrar Mr. Walksabout na livestream de Levincia',
          description: 'Conclua o esconde-esconde do teste de ginásio.',
        },
        {
          id: 'sv-02-iono-gym',
          title: 'Derrotar Iono em Levincia (Electric Badge)',
          description: 'Vença Wattrel, Bellibolt, Luxio e Mismagius Tera Elétrico pelo TM048 (Volt Switch)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 963, name: 'Finizen', types: ['Water'], location: 'East Paldean Sea (Levincia)', method: 'Surf', levelRange: 'Nv. 18–25', rate: 'Comum', beginnerTip: 'Evolui para Palafin no Nv. 38 em co-op (Union Circle)!', priority: 'recomendado' },
        { pokemonId: 960, name: 'Wiglett', types: ['Water'], location: 'Praias de East/West Province', method: 'Grama Alta', levelRange: 'Nv. 15–20', rate: 'Comum', beginnerTip: 'Foge fácil — aproxime-se agachado!', priority: 'recomendado' },
        { pokemonId: 747, name: 'Mareanie', types: ['Poison', 'Water'], location: 'East Paldean Sea', method: 'Surf', levelRange: 'Nv. 20–26', rate: 'Incomum', beginnerTip: 'Toxapex é excelente tanque.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Iono',
        city: 'Levincia',
        badgeName: 'Electric Badge (Victory Road)',
        specialty: 'Elétrico (Tera Mismagius)',
        recommendedLevel: 24,
        acePokemon: 'Mismagius (Nv. 24 · Tera Elétrico)',
        teamPokemon: [
          { pokemonId: 940, name: 'Wattrel', level: 23, types: ['Electric', 'Flying'], tip: 'Fraco a Pedra e Gelo.' },
          { pokemonId: 939, name: 'Bellibolt', level: 23, types: ['Electric'], tip: 'Use Terra.' },
          { pokemonId: 404, name: 'Luxio', level: 23, types: ['Electric'], tip: 'Fraco a Terra.' },
          { pokemonId: 429, name: 'Mismagius', level: 24, types: ['Ghost'], tip: 'Tera Elétrico + Levitate anula Terra! Ataque com golpes neutros fortes ou Mold Breaker (Tinkatuff)!' },
        ],
        beginnerCounters: ['Clodsire', 'Tinkatuff', 'Crocalor / Floragato'],
        tactic: 'Mismagius Tera Elétrico tem Levitate e ZERO fraquezas — vença com poder bruto neutro!',
      },
    },
    {
      id: 'sv-cap-07',
      number: '07',
      title: '2ª Base Team Star: Mela — Schedar Squad (East Province)',
      regionArea: 'East Province Area 1 → Base Schedar',
      recommendedLevelRange: 'Nv. 25–28',
      summary:
        'Invada a base de Fogo da Team Star ao norte de Artazon, supere os Pokémon de fogo de Mela e vença o veloz Schedar Starmobile para conquistar a Fire Crew Badge!',
      beginnerNote:
        'Torkoal ativa sol forte (Drought), enfraquecendo ataques de Água — leve também golpes de Terra ou Pedra como Clodsire ou Naclstack! Depois da luta você já pode buscar Bronzor/Sinistea para evoluir Charcadet!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-teamstar'],
      steps: [
        {
          id: 'sv-07-zapapico-armors',
          title: `Opcional: juntar materiais para ${exclusiveArmor.name}`,
          description: `Em Zapapico um NPC troca ${exclusiveArmor.item} — excelente momento para evoluir Charcadet!`,
        },
        {
          id: 'sv-07-mela',
          title: 'Limpar o Star Barrage da Base Schedar (30 Pokémon)',
          description: 'Derrote os Pokémon no modo Let’s Go para atrair a líder.',
        },
        {
          id: 'sv-07-mela-boss',
          title: 'Derrotar Mela na Base Schedar (Fire Crew Badge)',
          description: 'Supere Torkoal e o Schedar Starmobile (Nv. 26)!',
        },
      ],
      keyEncounters: [
        { pokemonId: exclusiveArmor.id, name: exclusiveArmor.name, types: exclusiveArmor.types, location: 'Zapapico (NPC troca item)', method: 'Presente / Fóssil', levelRange: 'Nv. 25+', rate: `Exclusivo ${isViolet ? 'Violet' : 'Scarlet'}`, beginnerTip: isViolet ? 'Bitter Blade cura HP e é sensacional!' : 'Armor Cannon é um canhão especial devastador!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Mela (Schedar Squad)',
        city: 'East Province Area 1',
        badgeName: 'Fire Crew Badge (Starfall Street)',
        specialty: 'Fogo (Schedar Starmobile)',
        recommendedLevel: 27,
        acePokemon: 'Schedar Starmobile (Nv. 26 · Fogo)',
        teamPokemon: [
          { pokemonId: 324, name: 'Torkoal', level: 27, types: ['Fire'], tip: 'Drought ativa sol e enfraquece Água — prefira Terra ou Pedra!' },
          { pokemonId: 966, name: 'Schedar Starmobile (Revavroom)', level: 26, types: ['Fire'], tip: 'Ganha Speed Boost a cada turno + Blazing Torque — derrube rápido com Earthquake/Bulldoze ou Rock Slide!' },
        ],
        beginnerCounters: ['Clodsire', 'Naclstack', 'Quaxwell', 'Gyarados'],
        tactic: 'Terra e Pedra ignoram o nerf de sol de Drought e punem Mela com facilidade.',
      },
    },
    {
      id: 'sv-cap-08',
      number: '08',
      title: '3º Titã: Lurking Steel Titan — Orthworm (East Province Area 3)',
      regionArea: 'Levincia Norte → East Province Area 3',
      recommendedLevelRange: 'Nv. 27–30',
      summary:
        'Persiga a minhoca metálica gigante pelos morros de East Province Area 3 até derrotar Orthworm, liberar o Salto Alto (High Jump) de montaria e receber a Steel Titan Badge!',
      beginnerNote:
        'Atenção à habilidade Earth Eater de Orthworm: ataques do tipo Terra o CURAM em vez de causar dano — use apenas Fogo ou Lutador! A área é ótima para capturar Varoom, Cyclizar e Larvesta/Glimmet.',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-08-east3',
          title: 'Explorar as escavações de East Province Area 3',
          description: 'Capture Varoom, Cyclizar e aproveite os buracos para achar TMs e pedras evolutivas antes de perseguir Orthworm.',
        },
        {
          id: 'sv-08-orthworm',
          title: 'Perseguir e derrotar o Titã Orthworm',
          description: 'Acerte Orthworm em campo aberto, vença as duas fases junto ao Toedscool de Arven e desbloqueie o High Jump!',
        },
      ],
      keyEncounters: [
        { pokemonId: 968, name: 'Orthworm', types: ['Steel'], location: 'East Province Area 3', method: 'Grama Alta', levelRange: 'Nv. 26–30', rate: 'Incomum', beginnerTip: 'Earth Eater torna-o ótimo tanque contra tipos Terra!', priority: 'recomendado' },
        { pokemonId: 965, name: 'Varoom', types: ['Steel', 'Poison'], location: 'East Province Area 3', method: 'Grama Alta', levelRange: 'Nv. 25–30', rate: 'Comum', beginnerTip: 'Evolui para Revavroom (rápido e forte contra Fadas!).', priority: 'recomendado' },
        { pokemonId: 967, name: 'Cyclizar', types: ['Dragon', 'Normal'], location: 'East Province Area 2', method: 'Grama Alta', levelRange: 'Nv. 22–28', rate: 'Comum', beginnerTip: 'Muito rápido e excelente Shed Tail.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Lurking Steel Titan (Orthworm)',
        city: 'East Province Area 3',
        badgeName: 'Steel Titan Badge (Path of Legends)',
        specialty: 'Aço (Titã · Earth Eater)',
        recommendedLevel: 28,
        acePokemon: 'Orthworm (Nv. 28 · Aço)',
        teamPokemon: [
          { pokemonId: 968, name: 'Orthworm', level: 28, types: ['Steel'], tip: 'Earth Eater anula e CURA golpes Terra! Ataque exclusivamente com Fogo ou Lutador.' },
        ],
        beginnerCounters: ['Crocalor', 'Armarouge / Ceruledge', 'Primeape / Lucario'],
        tactic: 'Nunca use ataques Terra! Fogo e Lutador derrubam Orthworm em poucos turnos.',
      },
    },
    {
      id: 'sv-cap-09',
      number: '09',
      title: 'Porto Marinada & 4º Ginásio (Kofu em Cascarrafa)',
      regionArea: 'West Province Area 2 → Asado Desert → Cascarrafa → Porto Marinada → Cascarrafa Gym',
      recommendedLevelRange: 'Nv. 28–31',
      summary:
        'Atravesse o oeste até Cascarrafa, recupere a carteira de Kofu vencendo o leilão em Porto Marinada e derrote o chef aquático pela Water Badge!',
      beginnerNote:
        'Aproveite o mercado de leilões de Porto Marinada para comprar itens raros e Pokébolas especiais. No Asado Desert você já pode procurar Flittle, Rellor e Gible (ou Larvesta)!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-09-desert-cascarrafa',
          title: 'Explorar West Province Area 2 e o caminho até Cascarrafa',
          description: 'Capture Wattrel/Tadbulb, pegue TMs úteis e converse com Kofu no ginásio para descobrir que ele esqueceu a carteira.',
        },
        {
          id: 'sv-03-kofu',
          title: 'Vencer o leilão de Porto Marinada',
          description: 'Use o dinheiro do ginásio com sabedoria para arrematar o lote da carteira de Kofu.',
        },
        {
          id: 'sv-03-kofu-gym',
          title: 'Devolver a carteira e derrotar Kofu (Water Badge)',
          description: 'Vença Veluza, Wugtrio e Crabominable Tera Água em Cascarrafa!',
        },
      ],
      keyEncounters: [
        { pokemonId: 955, name: 'Flittle', types: ['Psychic'], location: 'Asado Desert / West Area 2', method: 'Grama Alta', levelRange: 'Nv. 22–28', rate: 'Comum', beginnerTip: 'Espathra com Speed Boost + Lumina Crash é absurda!', priority: 'recomendado' },
        { pokemonId: 953, name: 'Rellor', types: ['Bug'], location: 'Asado Desert', method: 'Grama Alta', levelRange: 'Nv. 22–26', rate: 'Incomum', beginnerTip: 'Dê 1000 passos no Let’s Go para evoluir em Rabsca.', priority: 'recomendado' },
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'West Province Area 2 (Cavernas)', method: 'Caverna / Subsolo', levelRange: 'Nv. 25–30', rate: 'Raro', beginnerTip: 'Garchomp é excelente para toda a metade final!', priority: 'essencial' },
        { pokemonId: 636, name: 'Larvesta', types: ['Bug', 'Fire'], location: 'Asado Desert', method: 'Grama Alta', levelRange: 'Nv. 24–28', rate: 'Raro', beginnerTip: 'Evolui para Volcarona no Nv. 59.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Kofu',
        city: 'Cascarrafa',
        badgeName: 'Water Badge (Victory Road)',
        specialty: 'Água (Tera Crabominable)',
        recommendedLevel: 30,
        acePokemon: 'Crabominable (Nv. 30 · Tera Água)',
        teamPokemon: [
          { pokemonId: 976, name: 'Veluza', level: 29, types: ['Water', 'Psychic'], tip: 'Fraco a Planta, Elétrico e Noturno.' },
          { pokemonId: 961, name: 'Wugtrio', level: 29, types: ['Water'], tip: 'Defesa baixa.' },
          { pokemonId: 740, name: 'Crabominable', level: 30, types: ['Fighting', 'Ice'], tip: 'Tera Água remove suas 5 fraquezas originais — use Planta ou Elétrico!' },
        ],
        beginnerCounters: ['Floragato', 'Kilowattrel / Pawmo', 'Bellibolt'],
        tactic: 'Planta e Elétrico derrubam os três Pokémon de Kofu em sequência.',
      },
    },
    {
      id: 'sv-cap-10',
      number: '10',
      title: '3ª Base Team Star: Atticus — Navi Squad (Tagtree Thicket)',
      regionArea: 'East Province Area 3 → Tagtree Thicket (Base Navi)',
      recommendedLevelRange: 'Nv. 31–34',
      summary:
        'Entre na floresta colorida de Tagtree Thicket, capture Shroodle/Bramblin/Impidimp, enfrente a tropa ninja venenosa de Atticus e supere o Navi Starmobile para conquistar a Poison Crew Badge!',
      beginnerNote:
        'O Navi Starmobile tem Toxic Debris (espalha Toxic Spikes ao tomar golpe físico) — ataques especiais de Terra ou Psíquico (Earth Power, Psychic) evitam armadilhas!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-teamstar'],
      steps: [
        {
          id: 'sv-10-tagtree',
          title: 'Explorar as árvores pintadas de Tagtree Thicket',
          description: 'Capture Shroodle, Mimikyu (raro perto da floresta!), e Zorua disfarçado antes de tocar o sino da base.',
        },
        {
          id: 'sv-10-atticus',
          title: 'Limpar o Star Barrage da Base Navi (30 Pokémon)',
          description: 'Use Let’s Go para avançar pela base venenosa.',
        },
        {
          id: 'sv-10-atticus-boss',
          title: 'Derrotar Atticus na Base Navi (Poison Crew Badge)',
          description: 'Supere Skuntank, Muk, Revavroom e Navi Starmobile Veneno (Nv. 32).',
        },
      ],
      keyEncounters: [
        { pokemonId: 944, name: 'Shroodle', types: ['Poison', 'Normal'], location: 'Tagtree Thicket', method: 'Grama Alta', levelRange: 'Nv. 26–30', rate: 'Comum', beginnerTip: 'Evolui para Grafaiai (Prankster + Doodle)!', priority: 'recomendado' },
        { pokemonId: 778, name: 'Mimikyu', types: ['Ghost', 'Fairy'], location: 'Tagtree Thicket (Noite)', method: 'Grama Alta', levelRange: 'Nv. 28–32', rate: 'Raro', beginnerTip: 'Disguise torna Mimikyu incrível contra Dragões e Psíquicos.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Atticus (Navi Squad)',
        city: 'Tagtree Thicket',
        badgeName: 'Poison Crew Badge (Starfall Street)',
        specialty: 'Venenoso (Navi Starmobile)',
        recommendedLevel: 33,
        acePokemon: 'Navi Starmobile (Nv. 32 · Veneno)',
        teamPokemon: [
          { pokemonId: 435, name: 'Skuntank', level: 32, types: ['Poison', 'Dark'], tip: 'Imune a Psíquico — ataque com Terra!' },
          { pokemonId: 89, name: 'Muk', level: 32, types: ['Poison'], tip: 'Fraco a Terra e Psíquico.' },
          { pokemonId: 966, name: 'Revavroom', level: 33, types: ['Steel', 'Poison'], tip: 'Fraqueza 4x a Terra.' },
          { pokemonId: 966, name: 'Navi Starmobile (Revavroom)', level: 32, types: ['Poison'], tip: 'Toxic Debris ativa em golpes físicos; finalize com golpes de Terra ou Psíquico!' },
        ],
        beginnerCounters: ['Clodsire', 'Garchomp / Krokorok', 'Armarouge / Gardevoir'],
        tactic: 'Ataques do tipo Terra acertam os 4 Pokémon de Atticus com dano super efetivo!',
      },
    },
    {
      id: 'sv-cap-11',
      number: '11',
      title: 'Medali & 5º Ginásio (Larry)',
      regionArea: 'West Province Area 3 → Medali',
      recommendedLevelRange: 'Nv. 34–37',
      summary:
        'Chegue a Medali, descubra o prato secreto no restaurante Treasure Eatery enfrentando treinadores com dicas culinárias e derrote o icônico Larry pela Normal Badge!',
      beginnerNote:
        'A resposta do pedido secreto no Treasure Eatery em Medali é: Grilled Rice Balls, porção Média, assado com Fire Blast, com limão!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-11-west3',
          title: 'Explorar West Province Area 3 até Medali',
          description: 'Capture Zorua (disfarçado!), Greavard/Eevee e passe no anfiteatro de Medali.',
        },
        {
          id: 'sv-04-larry',
          title: 'Resolver o pedido secreto no Treasure Eatery (Medali)',
          description: 'Grilled Rice Balls, porção Média, assado com Fire Blast, com limão!',
        },
        {
          id: 'sv-04-larry-gym',
          title: 'Derrotar Larry em Medali (Normal Badge)',
          description: 'Vença Komala, Dudunsparce e Staraptor Tera Normal pelo TM025 (Facade)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 570, name: 'Zorua', types: ['Dark'], location: 'West Province Area 3 (Fora de Medali)', method: 'Grama Alta', levelRange: 'Nv. 28–34', rate: 'Disfarçado!', beginnerTip: 'Use o botão ZL para revelar seu verdadeiro nome acima da cabeça!', priority: 'raro' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'West Province Area 3 (Perto de Medali)', method: 'Grama Alta', levelRange: 'Nv. 26–32', rate: 'Incomum', beginnerTip: 'Sylveon ou Umbreon fortalecem bastante a equipe.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Larry',
        city: 'Medali',
        badgeName: 'Normal Badge (Victory Road)',
        specialty: 'Normal (Tera Staraptor)',
        recommendedLevel: 36,
        acePokemon: 'Staraptor (Nv. 36 · Tera Normal)',
        teamPokemon: [
          { pokemonId: 775, name: 'Komala', level: 35, types: ['Normal'], tip: 'Imune a status por Comatose.' },
          { pokemonId: 982, name: 'Dudunsparce', level: 35, types: ['Normal'], tip: 'Sabe Hyper Drill.' },
          { pokemonId: 398, name: 'Staraptor', level: 36, types: ['Normal', 'Flying'], tip: 'Tera Normal perde a fraqueza Elétrico/Gelo e ganha Facade STAB absurdo — use Lutador ou Pedra!' },
        ],
        beginnerCounters: ['Annihilape', 'Quaquaval', 'Lucario', 'Garganacl'],
        tactic: 'Ataques Lutadores destroem o time inteiro (só cuidado com Aerial Ace antes de Staraptor Terastallizar).',
      },
    },
    {
      id: 'sv-cap-12',
      number: '12',
      title: 'Montenevera & 6º Ginásio (Ryme)',
      regionArea: 'Dalizapa Passage → Montenevera',
      recommendedLevelRange: 'Nv. 40–43',
      summary:
        'Suba as encostas sul de Glaseado (capture Greavard, Riolu e Cetoddle!) até o palco gelado de Montenevera, aqueça a plateia e enfrente as batalhas em dupla musicais de Ryme pela Ghost Badge!',
      beginnerNote:
        'O ginásio de Ryme inteiro usa Double Battles — ataques em área ou duplas Noturno/Fantasma (como Meowscarada, Skeledirge e Houndoom) dominam a apresentação!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-06-dalizapa',
          title: 'Subir Dalizapa Passage até Montenevera',
          description: 'Explore os túneis de neve (capture Glimmet/Riolu/Greavard!), fale com os treinadores e inscreva-se no desafio musical de Montenevera.',
        },
        {
          id: 'sv-05-ryme-tulip',
          title: 'Aquecer a plateia no desafio musical de Montenevera',
          description: 'Vença as batalhas preliminares do teste do 6º ginásio.',
        },
        {
          id: 'sv-05-ryme-gym',
          title: 'Derrotar Ryme em Double Battle (Ghost Badge)',
          description: 'Supere Banette, Mimikyu, Houndstone e Toxtricity Tera Fantasma!',
        },
      ],
      keyEncounters: [
        { pokemonId: 971, name: 'Greavard', types: ['Ghost'], location: 'Dalizapa Passage / Glaseado', method: 'Grama Alta', levelRange: 'Nv. 34–40', rate: 'Comum (Noite)', beginnerTip: 'Evolui para Houndstone no Nv. 30+ à noite!', priority: 'recomendado' },
        { pokemonId: 447, name: 'Riolu', types: ['Fighting'], location: 'South Area 4 / Dalizapa', method: 'Grama Alta', levelRange: 'Nv. 20–36', rate: 'Incomum', beginnerTip: 'Evolui para Lucario com amizade de dia.', priority: 'recomendado' },
        { pokemonId: 969, name: 'Glimmet', types: ['Rock', 'Poison'], location: 'Dalizapa Passage / Cavernas', method: 'Caverna / Subsolo', levelRange: 'Nv. 34–40', rate: 'Incomum', beginnerTip: 'Glimmora é ótimo para hazards e Tera Raids.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Ryme',
        city: 'Montenevera',
        badgeName: 'Ghost Badge (Victory Road)',
        specialty: 'Fantasma (Double Battle)',
        recommendedLevel: 42,
        acePokemon: 'Toxtricity (Nv. 42 · Tera Fantasma)',
        teamPokemon: [
          { pokemonId: 354, name: 'Banette', level: 41, types: ['Ghost'], tip: 'Fraco a Noturno e Fantasma.' },
          { pokemonId: 778, name: 'Mimikyu', level: 41, types: ['Ghost', 'Fairy'], tip: 'Quebre Disguise primeiro e finalize.' },
          { pokemonId: 972, name: 'Houndstone', level: 41, types: ['Ghost'], tip: 'Cuidado com Phantom Force e Play Rough.' },
          { pokemonId: 849, name: 'Toxtricity', level: 42, types: ['Electric', 'Poison'], tip: 'Tera Fantasma — ataques Noturnos, Fantasmas ou em área resolvem!' },
        ],
        beginnerCounters: ['Meowscarada', 'Skeledirge', 'Kingambit / Krookodile', 'Garchomp'],
        tactic: 'Ataques Noturnos (Crunch/Sucker Punch/Night Slash) e Shadow Ball derrotam Ryme com folga.',
      },
    },
    {
      id: 'sv-cap-13',
      number: '13',
      title: `4º Titã: Quaking Earth Titan — ${quakingTitanName} (Asado Desert)`,
      regionArea: 'Cascarrafa Oeste → Asado Desert',
      recommendedLevelRange: 'Nv. 42–46',
      summary: `Vá até o centro do Asado Desert para enfrentar o Paradoxo ${isViolet ? 'do Futuro' : 'do Passado'} ${quakingTitanName} (Titã Quaking Earth), desbloquear a Planagem (Glide) de montaria e garantir a Ground Titan Badge!`,
      beginnerNote: `Após vencê-lo e concluir a rota, você pode voltar ao ponto exato do deserto para capturar um exemplar normal de ${quakingTitanName} Nv. 45 (com selo de Ex-Titã)!`,
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-13-quaking-titan',
          title: `Derrotar o Titã ${quakingTitanName} no Asado Desert`,
          description: `Supere as duas fases de ${quakingTitanName} (Nv. 44) com o Scovillain de Arven para liberar a habilidade Glide!`,
        },
        {
          id: 'sv-13-exclusive-desert',
          title: `Capturar ${exclusiveRockIce.name} (opcional — exclusivo)`,
          description: `Localizado em ${exclusiveRockIce.loc}.`,
        },
        {
          id: 'sv-13-exclusive-extitan',
          title: `Capturar ${quakingTitanName} como Ex-Titã (opcional)`,
          description: 'Retorne ao local do confronto após a cena para encontrá-lo com a marca "Former Titan"!',
        },
      ],
      keyEncounters: [
        { pokemonId: quakingTitanId, name: `${quakingTitanName} (Ex-Titã)`, types: quakingTitanTypes, location: 'Asado Desert', method: 'Estático / Lendário', levelRange: 'Nv. 45', rate: '1x Pós-Luta', beginnerTip: 'Ótimo reforço antecipado antes da Área Zero!', priority: 'essencial' },
        { pokemonId: exclusiveRockIce.id, name: exclusiveRockIce.name, types: exclusiveRockIce.types, location: exclusiveRockIce.loc, method: 'Grama Alta', levelRange: 'Nv. 28–40', rate: `Exclusivo ${isViolet ? 'Violet' : 'Scarlet'}`, beginnerTip: 'Exclusivo importante para fechar os 400 de Paldea!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: `Quaking Earth Titan (${quakingTitanName})`,
        city: 'Asado Desert',
        badgeName: 'Ground Titan Badge (Path of Legends)',
        specialty: isViolet ? 'Terra / Aço (Titã)' : 'Terra / Lutador (Titã)',
        recommendedLevel: 44,
        acePokemon: `${quakingTitanName} (Nv. 44 · ${isViolet ? 'Terra/Aço' : 'Terra/Lutador'})`,
        teamPokemon: [
          {
            pokemonId: quakingTitanId,
            name: quakingTitanName,
            level: 44,
            types: quakingTitanTypes,
            tip: isViolet
              ? 'Iron Treads é fraco a Água, Fogo, Terra e Lutador!'
              : 'Great Tusk é fraco a Água, Planta, Gelo, Voador, Psíquico e Fada!',
          },
        ],
        beginnerCounters: isViolet
          ? ['Quaquaval', 'Skeledirge', 'Garchomp', 'Annihilape']
          : ['Quaquaval', 'Meowscarada', 'Tinkaton', 'Kilowattrel'],
        tactic: isViolet
          ? 'Golpes de Água e Fogo derrubam Iron Treads nas duas fases e desbloqueiam Glide.'
          : 'Golpes especiais de Água, Planta ou Fada superam a alta Defesa física de Great Tusk e liberam Glide.',
      },
    },
    {
      id: 'sv-cap-14',
      number: '14',
      title: 'Alfornada Cavern & 7º Ginásio (Tulip)',
      regionArea: 'South Province Area 6 → Alfornada Cavern → Alfornada',
      recommendedLevelRange: 'Nv. 43–46',
      summary:
        'Atravesse a caverna ao sudoeste de Cortondo até a cidade artística de Alfornada, capture exclusivos raros (Bagon/Larvitar e Deino/Dreepy), complete o Emotional Spectrum Practice e vença Tulip pela Psychic Badge.',
      beginnerNote:
        'Para chegar rápido a Alfornada, entre na Alfornada Cavern ao sudoeste de Cortondo após ter High Jump/Surf.',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-07-alfornada-cavern',
          title: 'Atravesse Alfornada Cavern até o sudoeste de Paldea',
          description: `Capture espécies raras da caverna (como Sableye, ${exclusivePseudo.name} e ${exclusiveDragon.name} exclusivos) até sair em Alfornada.`,
        },
        {
          id: 'sv-07-tulip',
          title: 'Completar o Emotional Spectrum Practice em Alfornada',
          description: 'Conclua o teste de expressões antes de enfrentar a líder.',
        },
        {
          id: 'sv-07-tulip-gym',
          title: 'Derrotar Tulip em Alfornada (Psychic Badge)',
          description: 'Vença Farigiraf, Gardevoir, Espathra e Florges Tera Psíquico pelo TM120 (Psychic)!',
        },
      ],
      keyEncounters: [
        { pokemonId: exclusivePseudo.id, name: exclusivePseudo.name, types: exclusivePseudo.types, location: exclusivePseudo.loc, method: 'Caverna / Subsolo', levelRange: 'Nv. 35–42', rate: `Exclusivo ${isViolet ? 'Violet' : 'Scarlet'}`, beginnerTip: 'Pseudo-lendário exclusivo da versão!', priority: 'raro' },
        { pokemonId: exclusiveDragon.id, name: exclusiveDragon.name, types: exclusiveDragon.types, location: exclusiveDragon.loc, method: isViolet ? 'Grama Alta' : 'Caverna / Subsolo', levelRange: 'Nv. 38–48', rate: `Exclusivo ${isViolet ? 'Violet' : 'Scarlet'}`, beginnerTip: 'Excelente Dragão para fechar a Dex!', priority: 'raro' },
        { pokemonId: 302, name: 'Sableye', types: ['Dark', 'Ghost'], location: 'Alfornada Cavern', method: 'Caverna / Subsolo', levelRange: 'Nv. 36–42', rate: 'Incomum', beginnerTip: 'Única fraqueza é Fada.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Tulip',
        city: 'Alfornada',
        badgeName: 'Psychic Badge (Victory Road)',
        specialty: 'Psíquico (Tera Florges)',
        recommendedLevel: 45,
        acePokemon: 'Florges (Nv. 45 · Tera Psíquico)',
        teamPokemon: [
          { pokemonId: 981, name: 'Farigiraf', level: 44, types: ['Normal', 'Psychic'], tip: 'Imune a Fantasma — ataque com Noturno ou Inseto!' },
          { pokemonId: 282, name: 'Gardevoir', level: 44, types: ['Psychic', 'Fairy'], tip: 'Use Fantasma ou Aço (cuidado com Dazzling Gleam se usar Noturno).' },
          { pokemonId: 956, name: 'Espathra', level: 44, types: ['Psychic'], tip: 'Muito rápida; Shadow Sneak ou golpes Noturnos vencem.' },
          { pokemonId: 671, name: 'Florges', level: 45, types: ['Fairy'], tip: 'Tera Psíquico ganha fraqueza a Noturno, Fantasma e Inseto, mas mantém Moonblast!' },
        ],
        beginnerCounters: ['Skeledirge (Shadow Ball)', 'Ceruledge / Gholdengo', 'Kingambit', 'Tinkaton'],
        tactic: 'Ataques Fantasma e Aço são mais seguros porque Gardevoir e Florges punem tipos Noturnos com Fada!',
      },
    },
    {
      id: 'sv-cap-15',
      number: '15',
      title: 'Glaseado Mountain & 8º Ginásio (Grusha)',
      regionArea: 'Glaseado Mountain → Glaseado Gym',
      recommendedLevelRange: 'Nv. 46–49',
      summary:
        'Escale os picos nevados de Glaseado Mountain em busca de Frigibax e Cetoddle, desça a pista de Snowboard no desafio final dos ginásios e derrote Grusha para reunir as 8 insígnias de Paldea!',
      beginnerNote:
        'O Altaria de Grusha muda de Dragão/Voador para Gelo puro ao Terastallizar — aproveite golpes de Fogo, Lutador, Pedra e Aço!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-08-mountain',
          title: 'Explorar Glaseado Mountain e capturar Frigibax',
          description: 'Suba até o topo da montanha procurando Frigibax (cavernas/beiras nevadas!) e Cetoddle antes de iniciar o teste do último ginásio.',
        },
        {
          id: 'sv-05-grusha',
          title: 'Descer a pista de snowboard em Glaseado Mountain',
          description: 'Complete o teste cronometrado passando pelos portões da montanha.',
        },
        {
          id: 'sv-05-grusha-gym',
          title: 'Derrotar Grusha (Ice Badge)',
          description: 'Vença Frosmoth, Beartic, Cetitan e Altaria Tera Gelo!',
        },
      ],
      keyEncounters: [
        { pokemonId: 996, name: 'Frigibax', types: ['Dragon', 'Ice'], location: 'Glaseado Mountain', method: 'Grama Alta', levelRange: 'Nv. 35–42', rate: 'Incomum', beginnerTip: 'Evolua para Baxcalibur (Nv. 54) antes da Elite Four!', priority: 'essencial' },
        { pokemonId: 974, name: 'Cetoddle', types: ['Ice'], location: 'Glaseado Mountain', method: 'Grama Alta', levelRange: 'Nv. 34–40', rate: 'Comum', beginnerTip: 'Evolui para Cetitan com Ice Stone.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Grusha',
        city: 'Glaseado Mountain',
        badgeName: 'Ice Badge (Victory Road)',
        specialty: 'Gelo (Tera Altaria)',
        recommendedLevel: 48,
        acePokemon: 'Altaria (Nv. 48 · Tera Gelo)',
        teamPokemon: [
          { pokemonId: 873, name: 'Frosmoth', level: 47, types: ['Ice', 'Bug'], tip: 'Fraqueza 4x a Fogo e Pedra.' },
          { pokemonId: 614, name: 'Beartic', level: 47, types: ['Ice'], tip: 'Tem Aqua Jet.' },
          { pokemonId: 975, name: 'Cetitan', level: 47, types: ['Ice'], tip: 'HP enorme.' },
          { pokemonId: 334, name: 'Altaria', level: 48, types: ['Dragon', 'Flying'], tip: 'Tera Gelo recebe 2x de Fogo, Lutador, Pedra e Aço!' },
        ],
        beginnerCounters: ['Skeledirge', 'Armarouge / Ceruledge', 'Tinkaton', 'Garganacl'],
        tactic: 'Skeledirge com Torch Song e Tinkaton Gigaton Hammer varrem Grusha.',
      },
    },
    {
      id: 'sv-cap-16',
      number: '16',
      title: '4ª Base Team Star: Ortega — Ruchbah Squad (North Province)',
      regionArea: 'North Province Area 3 (Base Ruchbah)',
      recommendedLevelRange: 'Nv. 49–52',
      summary:
        'Explore o extremo norte de Paldea próximo a Glaseado para invadir a Base Ruchbah de Ortega, superar suas fadas resistentes e garantir a Fairy Crew Badge!',
      beginnerNote:
        'O Ruchbah Starmobile ativa Misty Terrain (Misty Surge), impedindo status e reduzindo golpes Dragão — use ataques de Aço ou Veneno! Aproveite North Province Area 3 para procurar Chansey e treinar rápido!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-teamstar'],
      steps: [
        {
          id: 'sv-16-north3-farm',
          title: 'Explorar North Province Area 3 e o farol do norte',
          description: 'Capture Chansey (excelente XP com sanduíche Normal!), Tinkatuff e espécies raras do norte.',
        },
        {
          id: 'sv-16-ortega',
          title: 'Limpar o Star Barrage da Base Ruchbah (30 Pokémon)',
          description: 'Use Let’s Go na base nevada de North Province Area 3.',
        },
        {
          id: 'sv-16-ortega-boss',
          title: 'Derrotar Ortega na Base Ruchbah (Fairy Crew Badge)',
          description: 'Supere Azumarill, Wigglytuff, Dachsbun e Ruchbah Starmobile Fada (Nv. 50).',
        },
      ],
      keyEncounters: [
        { pokemonId: 113, name: 'Chansey', types: ['Normal'], location: 'North Province Area 3 (Base Ruchbah)', method: 'Grama Alta', levelRange: 'Nv. 43–48', rate: 'Comum (com Sanduíche Normal)', beginnerTip: 'Melhor spot de XP de todo o jogo base!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Ortega (Ruchbah Squad)',
        city: 'North Province Area 3',
        badgeName: 'Fairy Crew Badge (Starfall Street)',
        specialty: 'Fada (Ruchbah Starmobile)',
        recommendedLevel: 51,
        acePokemon: 'Ruchbah Starmobile (Nv. 50 · Fada)',
        teamPokemon: [
          { pokemonId: 184, name: 'Azumarill', level: 50, types: ['Water', 'Fairy'], tip: 'Use Elétrico, Planta ou Veneno.' },
          { pokemonId: 40, name: 'Wigglytuff', level: 50, types: ['Normal', 'Fairy'], tip: 'Fraco a Aço e Veneno.' },
          { pokemonId: 927, name: 'Dachsbun', level: 51, types: ['Fairy'], tip: 'Well-Baked Body dá imunidade a Fogo — ataque com Aço ou Veneno!' },
          { pokemonId: 966, name: 'Ruchbah Starmobile (Revavroom)', level: 50, types: ['Fairy'], tip: 'Misty Surge impede status; finalize com Gigaton Hammer (Tinkaton) ou Iron Head!' },
        ],
        beginnerCounters: ['Tinkaton', 'Clodsire', 'Corviknight', 'Revavroom / Kingambit'],
        tactic: 'Um tipo Aço (Tinkaton ou Corviknight) resiste a quase tudo de Ortega e pune com dano super efetivo.',
      },
    },
    {
      id: 'sv-cap-17',
      number: '17',
      title: '5º Titã: False Dragon Titan (Dondozo & Tatsugiri) & Duelo contra Arven',
      regionArea: 'Casseroya Lake → Poco Path Lighthouse',
      recommendedLevelRange: 'Nv. 53–63',
      summary:
        'Navegue pelas ilhotas de Casseroya Lake para capturar Dondozo/Tatsugiri/Dragonair e derrotar o último Titã pela Dragon Titan Badge (Climb) — concluindo Path of Legends contra Arven no farol!',
      beginnerNote:
        'A batalha contra Arven no Poco Path Lighthouse chega ao Nv. 63 (Mabosstiff) — cure seu time e treine ao redor do Nv. 58–60 antes de entrar no laboratório do farol!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-06-titans',
          title: 'Vencer o Titã Dondozo em Casseroya Lake',
          description: 'Primeira etapa do desafio False Dragon na ilhota do lago.',
        },
        {
          id: 'sv-06-titans-tatsugiri',
          title: 'Vencer Tatsugiri (Dragon Titan Badge & Climb)',
          description: 'Derrote a segunda fase com apoio do Greedent de Arven para liberar a Escalada!',
        },
        {
          id: 'sv-06-arven',
          title: 'Curar Mabosstiff no Poco Path Lighthouse',
          description: 'Entregue as 5 Herba Mystica reunidas com Arven.',
        },
        {
          id: 'sv-06-arven-battle',
          title: 'Derrotar Arven no duelo final de Path of Legends',
          description: 'Vença os 6 Pokémon de Arven (Mabosstiff Tera Noturno Nv. 63)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 977, name: 'Dondozo', types: ['Water'], location: 'Casseroya Lake', method: 'Surf', levelRange: 'Nv. 48–54', rate: 'Comum', beginnerTip: 'Ótimo tanque físico; faz combo absurdo com Tatsugiri em Doubles!', priority: 'recomendado' },
        { pokemonId: 978, name: 'Tatsugiri', types: ['Dragon', 'Water'], location: 'Casseroya Lake', method: 'Surf', levelRange: 'Nv. 48–54', rate: 'Comum', beginnerTip: 'Três formas visuais (Curly, Droopy, Stretchy)!', priority: 'recomendado' },
        { pokemonId: 147, name: 'Dratini', types: ['Dragon'], location: 'Casseroya Lake', method: 'Surf', levelRange: 'Nv. 48–52', rate: 'Incomum', beginnerTip: 'Dragonite brilha na Liga e nas Tera Raids!', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'False Dragon Titan & Arven',
        city: 'Casseroya Lake → Poco Path',
        badgeName: 'Dragon Titan Badge (Path of Legends)',
        specialty: 'Água / Dragão → Equipe Nv. 63',
        recommendedLevel: 56,
        acePokemon: 'Tatsugiri (Nv. 55) / Mabosstiff (Nv. 63 · Tera Noturno)',
        teamPokemon: [
          { pokemonId: 977, name: 'Dondozo', level: 55, types: ['Water'], tip: 'Primeira fase em Casseroya Lake — use Planta ou Elétrico!' },
          { pokemonId: 978, name: 'Tatsugiri', level: 55, types: ['Dragon', 'Water'], tip: 'Segunda fase do Titã — fraqueza a Fada e Dragão! Libera Escalada (Climb).' },
          { pokemonId: 943, name: 'Mabosstiff (Arven)', level: 63, types: ['Dark'], tip: 'Ás do duelo no farol com Tera Noturno — leve Lutador, Fada ou Inseto!' },
        ],
        beginnerCounters: ['Tinkaton', 'Meowscarada', 'Baxcalibur', 'Kilowattrel'],
        tactic: 'Fada e Elétrico/Planta vencem o último Titã para liberar Climb; depois leve Lutador/Fada para a revanche com Arven.',
      },
    },
    {
      id: 'sv-cap-18',
      number: '18',
      title: '5ª Base Team Star: Eri — Caph Squad & Cassiopeia (Penny)',
      regionArea: 'North Province Area 2 → Mesagoza Courtyard',
      recommendedLevelRange: 'Nv. 54–63',
      summary:
        'Enfrente a temida Base Caph de Eri (Lutador Nv. 56) pela Fighting Crew Badge, descubra a identidade do líder misterioso enfrentando Clavell e encerre Starfall Street contra Penny à noite!',
      beginnerNote:
        'O Caph Starmobile tem a habilidade Stamina (sobe Defesa cada vez que toma hit!) — use ataques Especiais fortes de Psíquico, Fada ou Voador para nocauteá-lo em 1–2 golpes! Na mesma região aproveite para achar Bisharp e evoluir Kingambit!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-teamstar'],
      steps: [
        {
          id: 'sv-07-ortega-eri',
          title: 'Limpar o Star Barrage da Base Caph (30 Pokémon)',
          description: 'Use Let’s Go na última base da Team Star em North Province Area 2.',
        },
        {
          id: 'sv-07-ortega-eri-boss',
          title: 'Derrotar Eri na Base Caph (Fighting Crew Badge)',
          description: 'Vença Toxicroak, Passimian, Primeape, Lucario, Annihilape e o Caph Starmobile Lutador (Nv. 56).',
        },
        {
          id: 'sv-07-penny',
          title: 'Enfrentar o Diretor Clavell em Mesagoza',
          description: 'Descubra a verdadeira identidade de Clive antes da luta final.',
        },
        {
          id: 'sv-07-penny-boss',
          title: 'Derrotar Penny (Cassiopeia) no pátio da escola',
          description: 'Supere todas as Eeveelutions de Penny (Sylveon Tera Fada Nv. 63)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 983, name: 'Kingambit', types: ['Dark', 'Steel'], location: 'North Province Area 2 (Bisharp + Leader’s Crest)', method: 'Grama Alta', levelRange: 'Nv. 52+', rate: 'Derrote 3 Bisharp líderes', beginnerTip: 'Um dos Pokémon mais fortes de todo o jogo!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Eri (Caph Squad) & Penny',
        city: 'North Province Area 2 → Mesagoza',
        badgeName: 'Fighting Crew Badge (Starfall Street)',
        specialty: 'Lutador (Caph Starmobile) → Eeveelutions',
        recommendedLevel: 56,
        acePokemon: 'Caph Starmobile (Nv. 56) / Sylveon (Nv. 63 · Tera Fada)',
        teamPokemon: [
          { pokemonId: 454, name: 'Toxicroak', level: 55, types: ['Poison', 'Fighting'], tip: 'Fraqueza 4x a Psíquico!' },
          { pokemonId: 979, name: 'Annihilape', level: 56, types: ['Fighting', 'Ghost'], tip: 'Rage Fist fica mais forte ao apanhar — finalize rápido com Voador, Fada ou Fantasma!' },
          { pokemonId: 448, name: 'Lucario', level: 55, types: ['Fighting', 'Steel'], tip: 'Fraco a Fogo, Lutador e Terra.' },
          { pokemonId: 966, name: 'Caph Starmobile (Revavroom)', level: 56, types: ['Fighting'], tip: 'Stamina aumenta Defesa ao sofrer dano — ataque com Psíquico, Fada ou Voador Especial!' },
          { pokemonId: 700, name: 'Sylveon (Penny)', level: 63, types: ['Fairy'], tip: 'Ás de Cassiopeia no pátio da escola — finalize com Aço ou Veneno!' },
        ],
        beginnerCounters: ['Armarouge / Gardevoir', 'Tinkaton', 'Kilowattrel', 'Skeledirge'],
        tactic: 'Ataques Especiais de Psíquico e Fada varrem Eri sem ativar Stamina; depois leve Aço/Veneno contra o Sylveon de Penny.',
      },
    },
    {
      id: 'sv-cap-19',
      number: '19',
      title: 'Elite Four, La Primera Geeta & Rival Nemona (Victory Road)',
      regionArea: 'Pokémon League → Mesagoza Plaza',
      recommendedLevelRange: 'Nv. 58–66',
      summary:
        'Passe na entrevista inicial de Rika, supere a Elite Four completa em sequência (Rika, Poppy, Larry e Hassel), derrote a Campeã Geeta e celebre contra Nemona em Mesagoza.',
      beginnerNote:
        'O Glimmora final de Geeta (Nv. 62) espalha Toxic Spikes ao tomar golpe físico e tem fraqueza 4x a Terra! Antes da Liga, aproveite para coletar 999 Gimmighoul Coins nas torres de vigia para evoluir Gholdengo!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-08-e4',
          title: 'Entrevista e Elite Four: derrotar Rika (Terra)',
          description: 'Passe na entrevista inicial e vença o primeiro membro da Elite Four.',
        },
        {
          id: 'sv-08-e4-poppy',
          title: 'Elite Four: derrotar Poppy (Aço)',
          description: 'Segundo desafio consecutivo da Liga de Paldea.',
        },
        {
          id: 'sv-08-e4-larry',
          title: 'Elite Four: derrotar Larry (Voador)',
          description: 'Revanche com nova especialidade de tipo!',
        },
        {
          id: 'sv-08-e4-hassel',
          title: 'Elite Four: derrotar Hassel (Dragão)',
          description: 'Quarto e último membro da Elite Four de Paldea.',
        },
        {
          id: 'sv-08-geeta-nemona',
          title: 'Derrotar a Campeã Geeta (La Primera)',
          description: 'Conquiste o Champion Rank (Earth Power/Surf evitam Toxic Debris de Glimmora!).',
        },
        {
          id: 'sv-08-geeta-nemona-rival',
          title: 'Vencer o duelo final contra Nemona em Mesagoza',
          description: 'Encerre Victory Road na praça da Academia antes de descer à Área Zero.',
        },
      ],
      keyEncounters: [
        { pokemonId: 999, name: 'Gimmighoul → Gholdengo', types: ['Ghost', 'Steel'], location: 'Torres de Vigia de Paldea', method: 'Estático / Lendário', levelRange: 'Nv. 10–50', rate: '999 Gimmighoul Coins', beginnerTip: 'Gholdengo é imune a status e excelente em Raids e competitivo!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Geeta (La Primera)',
        city: 'Pokémon League',
        badgeName: 'Champion Rank de Paldea',
        specialty: 'Equipe Mista + Tera Glimmora',
        recommendedLevel: 63,
        acePokemon: 'Glimmora (Nv. 62 · Tera Pedra)',
        teamPokemon: [
          { pokemonId: 956, name: 'Espathra', level: 61, types: ['Psychic'], tip: 'Fraco a Noturno e Fantasma.' },
          { pokemonId: 983, name: 'Kingambit', level: 61, types: ['Dark', 'Steel'], tip: 'Fraqueza 4x a Lutador.' },
          { pokemonId: 970, name: 'Glimmora', level: 62, types: ['Rock', 'Poison'], tip: 'Toxic Debris ativa em golpes físicos; use golpe Especial de Terra ou Aço/Água!' },
        ],
        beginnerCounters: ['Skeledirge', 'Quaquaval', 'Garchomp / Clodsire', 'Tinkaton'],
        tactic: 'Earth Power / Surf derruba Glimmora sem ativar Toxic Spikes!',
      },
    },
    {
      id: 'sv-cap-20',
      number: '20',
      title: `Área Zero (The Way Home), Professor ${isViolet ? 'Turo' : 'Sada'} & 2º ${coverName}`,
      regionArea: 'Zero Gate → Área Zero (Stations 1–4) → Zero Lab',
      recommendedLevelRange: 'Nv. 60–72',
      summary: `Explore a Grande Cratera de Paldea com seus três amigos, desligue as 4 estações defendidas por Paradox ${isViolet ? 'do Futuro' : 'do Passado'}, enfrente a IA do Professor e capture todos os 7 Paradox exclusivos + o 2º ${coverName}!`,
      beginnerNote: `Após os créditos você libera o modo Batalha de ${coverName} na equipe e pode voltar à rampa traseira da Zero Lab para capturar um 2º exemplar Nv. 72! Na caverna secreta atrás das pedras perto da Station 3 vivem ${isViolet ? 'Iron Valiant' : 'Roaring Moon'}!`,
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-areazero', 'sv-obj-leg-cover'],
      steps: [
        {
          id: 'sv-09-stations',
          title: 'Desativar as 4 Research Stations na Área Zero',
          description: `Explore os platôs e cavernas capturando os Pokémon Paradox exclusivos (${isViolet ? 'Iron Treads, Bundle, Hands, Jugulis, Moth, Thorns, Valiant' : 'Great Tusk, Scream Tail, Brute Bonnet, Flutter Mane, Slither Wing, Sandy Shocks, Roaring Moon'}).`,
        },
        {
          id: 'sv-09-professor',
          title: `Derrotar a IA de ${isViolet ? 'Turo' : 'Sada'} no Zero Lab`,
          description: 'Enfrente a equipe completa de Paradox Nv. 66–67.',
        },
        {
          id: 'sv-09-professor-cover',
          title: `Superar o segundo ${coverName} na trava de Pokébolas`,
          description: `Batalha cinematográfica usando o seu próprio ${coverName} para subir os créditos!`,
        },
        {
          id: 'sv-09-professor-catch',
          title: `Capturar o 2º ${coverName} na rampa traseira (pós-créditos)`,
          description: 'Exemplar Nv. 72 excelente para Tera Raids ou trocas.',
        },
      ],
      keyEncounters: [
        { pokemonId: coverId, name: `${coverName} (2º)`, types: isViolet ? ['Electric', 'Dragon'] : ['Fighting', 'Dragon'], location: 'Zero Lab (Rampa Traseira)', method: 'Estático / Lendário', levelRange: 'Nv. 72', rate: '1x', beginnerTip: 'Ótimo para usar em Raids ou trocar pela outra versão!', priority: 'lendario' },
        isViolet
          ? { pokemonId: 1006, name: 'Iron Valiant', types: ['Fairy', 'Fighting'], location: 'Caverna Secreta (Station 3)', method: 'Caverna / Subsolo', levelRange: 'Nv. 55–59', rate: 'Exclusivo Violet', beginnerTip: 'Paradox mais forte de Violet!', priority: 'essencial' }
          : { pokemonId: 1005, name: 'Roaring Moon', types: ['Dragon', 'Dark'], location: 'Caverna Secreta (Station 3)', method: 'Caverna / Subsolo', levelRange: 'Nv. 55–59', rate: 'Exclusivo Scarlet', beginnerTip: 'Paradox mais forte de Scarlet!', priority: 'essencial' },
        isViolet
          ? { pokemonId: 992, name: 'Iron Hands', types: ['Fighting', 'Electric'], location: 'Área Zero', method: 'Grama Alta', levelRange: 'Nv. 54–58', rate: 'Exclusivo Violet', beginnerTip: 'Rei absoluto das Tera Raids (Belly Drum + Drain Punch)!', priority: 'essencial' }
          : { pokemonId: 987, name: 'Flutter Mane', types: ['Ghost', 'Fairy'], location: 'Área Zero (Noite)', method: 'Grama Alta', levelRange: 'Nv. 54–58', rate: 'Exclusivo Scarlet', beginnerTip: 'Um dos melhores atacantes especiais de todo o jogo!', priority: 'essencial' },
        isViolet
          ? { pokemonId: 994, name: 'Iron Moth', types: ['Fire', 'Poison'], location: 'Área Zero (Rampa)', method: 'Grama Alta', levelRange: 'Nv. 54–58', rate: 'Exclusivo Violet', beginnerTip: 'Ótimo atacante especial de Fogo/Venenoso.', priority: 'recomendado' }
          : { pokemonId: 988, name: 'Slither Wing', types: ['Bug', 'Fighting'], location: 'Área Zero (Rampa)', method: 'Grama Alta', levelRange: 'Nv. 54–58', rate: 'Exclusivo Scarlet', beginnerTip: 'Forte atacante físico com First Impression.', priority: 'recomendado' },
      ],
    },
    {
      id: 'sv-cap-21',
      number: '21',
      title: 'Pós-Jogo Paldea: Tesouros da Ruína, Revanches, Ace Tournament & Shiny Charm',
      regionArea: '4 Santuários de Paldea → Ginásios → Naranja / Uva Academy',
      recommendedLevelRange: 'Nv. 65–75',
      summary:
        'Arranque as 32 estacas pelos penhascos para libertar Wo-Chien, Chien-Pao, Ting-Lu e Chi-Yu, conclua todas as aulas e provas da Academia, faça as revanches dos 8 Líderes, vença o Academy Ace Tournament e complete os 400 de Paldea!',
      beginnerNote:
        'Vencer o Academy Ace Tournament uma primeira vez destrava as Tera Raids de 5★ e 6★ — essenciais para farmar Herba Mystica e Ability Patches!',
      missableAlerts: [],
      relatedAchievementIds: [
        'sv-obj-hist-rematches',
        'sv-obj-dex-paldea',
        'sv-obj-dex-shiny',
        'sv-obj-leg-ruin',
      ],
      steps: [
        {
          id: 'sv-10-ruin',
          title: 'Arrancar as 8 estacas roxas e capturar Wo-Chien',
          description: 'Grasswither Shrine no sudeste de Paldea (Nv. 60).',
        },
        {
          id: 'sv-10-ruin-chienpao',
          title: 'Arrancar as 8 estacas amarelas e capturar Chien-Pao',
          description: 'Icerend Shrine no oeste de Paldea (Nv. 60).',
        },
        {
          id: 'sv-10-ruin-tinglu',
          title: 'Arrancar as 8 estacas verdes e capturar Ting-Lu',
          description: 'Groundblight Shrine no noroeste de Paldea (Nv. 60).',
        },
        {
          id: 'sv-10-ruin-chiyu',
          title: 'Arrancar as 8 estacas azuis e capturar Chi-Yu',
          description: 'Firescourge Shrine no nordeste de Paldea (Nv. 60).',
        },
        {
          id: 'sv-10-paldea-complete',
          title: 'Vencer as revanches dos 8 Líderes de Ginásio',
          description: 'Inspecione todos os ginásios a pedido de Geeta.',
        },
        {
          id: 'sv-10-paldea-ace',
          title: 'Vencer o Academy Ace Tournament',
          description: 'Destrava Tera Raids de 5★ e 6★ para farmar Herba Mystica e Ability Patches.',
        },
        {
          id: 'sv-10-paldea-dex',
          title: 'Completar a Paldea Dex (400) e pegar o Shiny Charm com Jacq',
          description: 'Mostre os 400 registros na sala de Biologia da Academia.',
        },
      ],
      keyEncounters: [
        { pokemonId: 1001, name: 'Wo-Chien', types: ['Dark', 'Grass'], location: 'Grasswither Shrine', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: '8 estacas roxas no sudeste de Paldea.', priority: 'lendario' },
        { pokemonId: 1002, name: 'Chien-Pao', types: ['Dark', 'Ice'], location: 'Icerend Shrine', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: '8 estacas amarelas no oeste de Paldea.', priority: 'lendario' },
        { pokemonId: 1003, name: 'Ting-Lu', types: ['Dark', 'Ground'], location: 'Groundblight Shrine', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: '8 estacas verdes no noroeste de Paldea.', priority: 'lendario' },
        { pokemonId: 1004, name: 'Chi-Yu', types: ['Dark', 'Fire'], location: 'Firescourge Shrine', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: '8 estacas azuis no nordeste de Paldea.', priority: 'lendario' },
      ],
    },
    {
      id: 'sv-cap-22',
      number: '22',
      title: 'DLC Parte I: The Teal Mask (Kitakami, Ogerpon & Bloodmoon)',
      regionArea: 'Mossui Town → Oni Mountain → Timeless Woods → Crystal Pool',
      recommendedLevelRange: 'Nv. 55–75 (Pós-Área Zero)',
      summary:
        'Viaje a Kitakami com Carmine e Kieran, enfrente os Loyal Three para recuperar as máscaras de Ogerpon, capture Bloodmoon Ursaluna com Perrin (150 Kitakami Dex), pegue Dipplin/Poltchageist e complete os 200 registros!',
      beginnerNote:
        'No dia seguinte aos créditos de Kitakami, volte ao Kitakami Hall, Crystal Pool e Paradise Barrens para capturar Okidogi, Munkidori e Fezandipiti!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-dex-kitakami', 'sv-obj-leg-ogerpon', 'sv-obj-ext-teal'],
      steps: [
        {
          id: 'sv-11-ogerpon',
          title: 'Concluir os testes das 3 placas em Kitakami',
          description: 'Visite os três santuários com Carmine e Kieran.',
        },
        {
          id: 'sv-11-ogerpon-loyal',
          title: 'Derrotar os Loyal Three em Oni Mountain',
          description: 'Recupere as máscaras roubadas de Ogerpon.',
        },
        {
          id: 'sv-11-ogerpon-catch',
          title: 'Capturar Ogerpon (4 Máscaras)',
          description: 'Captura garantida no topo do enredo de The Teal Mask.',
        },
        {
          id: 'sv-11-loyal-urs',
          title: 'Capturar Okidogi, Munkidori e Fezandipiti (Nv. 70)',
          description: 'Volte a Paradise Barrens, Wistful Fields e Oni Mountain após os créditos.',
        },
        {
          id: 'sv-11-loyal-urs-bloodmoon',
          title: 'Capturar Bloodmoon Ursaluna com Perrin (150 Kitakami Dex)',
          description: 'Tire as 10 fotos em Timeless Woods para liberar o encontro único!',
        },
        {
          id: 'sv-11-loyal-urs-dex',
          title: 'Fechar os 200 registros da Kitakami Dex',
          description: 'Conclui a coleção regional da primeira DLC.',
        },
      ],
      keyEncounters: [
        { pokemonId: 1017, name: 'Ogerpon', types: ['Grass'], location: 'Oni Mountain', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x Garantido', beginnerTip: 'Muda tipo e habilidade conforme a máscara equipada!', priority: 'lendario' },
        { pokemonId: 1014, name: 'Okidogi', types: ['Poison', 'Fighting'], location: 'Paradise Barrens', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x Pós-História', beginnerTip: 'Atacante físico forte.', priority: 'lendario' },
        { pokemonId: 1015, name: 'Munkidori', types: ['Poison', 'Psychic'], location: 'Wistful Fields', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x Pós-História', beginnerTip: 'Atacante especial rápido.', priority: 'lendario' },
        { pokemonId: 1016, name: 'Fezandipiti', types: ['Poison', 'Fairy'], location: 'Oni Mountain', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x Pós-História', beginnerTip: 'Ótima defesa especial.', priority: 'lendario' },
        { pokemonId: 901, name: 'Ursaluna (Bloodmoon)', types: ['Ground', 'Normal'], location: 'Timeless Woods (Perrin)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x (150 Kitakami Dex)', beginnerTip: 'Único! Blood Moon acerta Fantasmas!', priority: 'lendario' },
        { pokemonId: 1011, name: 'Dipplin', types: ['Grass', 'Dragon'], location: 'Mossfell Confluence (Syrupy Apple)', method: 'Presente / Fóssil', levelRange: 'Nv. 20+', rate: 'Compre na barraca', beginnerTip: 'Evolui para Hydrapple no Indigo Disk!', priority: 'recomendado' },
      ],
    },
    {
      id: 'sv-cap-23',
      number: '23',
      title: 'DLC Parte II: The Indigo Disk (Blueberry League, Terapagos & Pecharunt)',
      regionArea: 'Blueberry Academy Terarium → Underdepths Área Zero → Loyalty Plaza',
      recommendedLevelRange: 'Nv. 75–88',
      summary:
        'Enfrente a BB Elite Four e o Campeão Kieran em Double Battles competitivas, desça às profundezas da Área Zero por Terapagos, capture os Paradox lendários de Perrin, libere os Biomas/Snacksworth via BBQs e conclua Mochi Mayhem com Pecharunt!',
      beginnerNote:
        'Para iniciar o epílogo Mochi Mayhem após zerar ambos os DLCs e o Ace Tournament, resgate a Mythical Pecha Berry via Mystery Gift (Internet) e clique no enfeite da loja Peachy’s em Mossui Town! Em Blueberry você também desbloqueia todos os 24 iniciais anteriores no Terarium!',
      missableAlerts: [],
      relatedAchievementIds: [
        'sv-obj-dex-blueberry',
        'sv-obj-leg-terapagos',
        'sv-obj-leg-pecharunt',
        'sv-obj-bat-bb',
        'sv-obj-bat-bbq',
        'sv-obj-ext-indigo',
        'sv-obj-ext-mochi',
      ],
      steps: [
        {
          id: 'sv-12-bbleague',
          title: 'BB Elite Four: derrotar Crispin (Fogo)',
          description: 'Batalha em dupla competitiva na Blueberry Academy.',
        },
        {
          id: 'sv-12-bbleague-amarys',
          title: 'BB Elite Four: derrotar Amarys (Aço)',
          description: 'Batalha em dupla na área do Canyon Biome.',
        },
        {
          id: 'sv-12-bbleague-lacey',
          title: 'BB Elite Four: derrotar Lacey (Fada)',
          description: 'Batalha em dupla na área do Polar Biome.',
        },
        {
          id: 'sv-12-bbleague-drayton',
          title: 'BB Elite Four: derrotar Drayton (Dragão)',
          description: 'Rende também o TM226 (Dragon Cheer) para evoluir Dipplin em Hydrapple!',
        },
        {
          id: 'sv-12-bbleague-kieran',
          title: 'Derrotar o Campeão Kieran na Blueberry League',
          description: 'Conclui a disputa no topo da Blueberry Academy.',
        },
        {
          id: 'sv-12-terapagos-mochi',
          title: 'Capturar Terapagos nos Underdepths da Área Zero',
          description: 'Tera Forma Stellar e captura 100% garantida (Nv. 85).',
        },
        {
          id: 'sv-12-terapagos-paradox',
          title: 'Capturar os Paradox lendários de Perrin (200 BB Dex)',
          description: isViolet ? 'Iron Boulder e Iron Crown na Área Zero.' : 'Gouging Fire e Raging Bolt na Área Zero.',
        },
        {
          id: 'sv-12-terapagos-dex',
          title: 'Completar a Blueberry Dex (240 registros)',
          description: 'Inclui Archaludon e Hydrapple no Terarium.',
        },
        {
          id: 'sv-12-terapagos-bbq',
          title: 'Fazer BBQs para biomas e lendários de Snacksworth',
          description: 'Libera os 24 iniciais e até 25 lendários de gerações anteriores!',
        },
        {
          id: 'sv-12-terapagos-mochi-epilogue',
          title: 'Concluir Mochi Mayhem e capturar Pecharunt',
          description: 'Resgate a Mythical Pecha Berry via Mystery Gift e interaja com Peachy’s em Mossui Town.',
        },
      ],
      keyEncounters: [
        { pokemonId: 1024, name: 'Terapagos', types: ['Normal'], location: 'Underdepths Área Zero', method: 'Estático / Lendário', levelRange: 'Nv. 85', rate: '1x Garantido', beginnerTip: 'Tera Forma Stellar e captura 100% garantida!', priority: 'lendario' },
        { pokemonId: 1025, name: 'Pecharunt', types: ['Poison', 'Ghost'], location: 'Kitakami (Mochi Mayhem)', method: 'Estático / Lendário', levelRange: 'Nv. 88', rate: '1x Epílogo', beginnerTip: 'Requer Mythical Pecha Berry grátis via Mystery Gift!', priority: 'lendario' },
        isViolet
          ? { pokemonId: 1022, name: 'Iron Boulder & Iron Crown', types: ['Rock', 'Psychic'], location: 'Área Zero (Perrin 200 BB Dex)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: 'Exclusivo Violet', beginnerTip: 'Complete 200 espécies da Blueberry Dex para a dica de Perrin!', priority: 'lendario' }
          : { pokemonId: 1020, name: 'Gouging Fire & Raging Bolt', types: ['Fire', 'Dragon'], location: 'Área Zero (Perrin 200 BB Dex)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: 'Exclusivo Scarlet', beginnerTip: 'Complete 200 espécies da Blueberry Dex para a dica de Perrin!', priority: 'lendario' },
        { pokemonId: 1018, name: 'Archaludon', types: ['Steel', 'Dragon'], location: 'Polar Biome (Duraludon + Metal Alloy)', method: 'Grama Alta', levelRange: 'Nv. 65+', rate: 'Loja Blueberry', beginnerTip: 'Um dos Pokémon mais fortes do competitivo!', priority: 'essencial' },
        { pokemonId: 1019, name: 'Hydrapple', types: ['Grass', 'Dragon'], location: 'Terarium (Dipplin + Dragon Cheer)', method: 'Grama Alta', levelRange: 'Nv. 65+', rate: 'TM de Drayton', beginnerTip: 'Use o TM226 (Dragon Cheer) de Drayton para evoluir!', priority: 'recomendado' },
      ],
    },
  ];
}
