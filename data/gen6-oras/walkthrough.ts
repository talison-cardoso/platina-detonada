import { WalkthroughChapter } from '@/lib/types';

export function getOrasChapters(gameId: string): WalkthroughChapter[] {
  const isAs = gameId === 'alphasapphire';
  const team = isAs ? 'Team Aqua' : 'Team Magma';
  const leader = isAs ? 'Archie' : 'Maxie';
  const mascotName = isAs ? 'Kyogre' : 'Groudon';
  const primalName = isAs ? 'Primal Kyogre' : 'Primal Groudon';
  const mascotId = isAs ? 382 : 383;
  const mascotTypes = isAs ? ['Water'] : ['Ground'];
  const orb = isAs ? 'Blue Orb' : 'Red Orb';
  const storyLati = isAs ? 'Latias' : 'Latios';
  const storyLatiId = isAs ? 380 : 381;
  const exclusiveEarly = isAs
    ? { id: 270, name: 'Lotad', types: ['Water', 'Grass'] }
    : { id: 273, name: 'Seedot', types: ['Grass'] };
  const exclusiveCave = isAs
    ? { id: 302, name: 'Sableye', types: ['Dark', 'Ghost'] }
    : { id: 303, name: 'Mawile', types: ['Steel', 'Fairy'] };
  const exclusiveSwablu = isAs
    ? { id: 336, name: 'Seviper', types: ['Poison'] }
    : { id: 335, name: 'Zangoose', types: ['Normal'] };

  return [
    {
      id: 'oras-cap-01',
      number: '01',
      title: 'Littleroot Town, Rotas 101–104 & 1º Ginásio (Roxanne)',
      regionArea: 'Littleroot → Oldale → Petalburg → Rustboro City',
      recommendedLevelRange: 'Nv. 5–15',
      summary:
        'Escolha Treecko, Torchic ou Mudkip para salvar o Prof. Birch, desbloqueie o DexNav logo na Rota 101, atravesse a Petalburg Woods e derrote Roxanne no 1º ginásio de Hoenn.',
      beginnerNote:
        'O DexNav pode revelar Pokémon com Hidden Abilities, IVs altos e Egg Moves logo no início! Procure Ralts na Rota 102 e Shroomish em Petalburg Woods.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-01-starter',
          title: 'Escolher seu inicial com o Prof. Birch na Rota 101',
          description:
            'Acerte o relógio do quarto e salve o Prof. Birch escolhendo Treecko, Torchic ou Mudkip.',
        },
        {
          id: 'oras-01-rival103',
          title: 'Vencer a 1ª batalha contra Brendan/May na Rota 103',
          description:
            'Suba ao norte de Oldale Town para enfrentar o rival e voltar ao laboratório.',
        },
        {
          id: 'oras-01-dexnav',
          title: 'Receber o PokéNav Plus (DexNav) em Petalburg',
          description:
            'Converse com seu pai Norman no ginásio e receba o DexNav com Brendan/May.',
        },
        {
          id: 'oras-01-wally',
          title: 'Ajudar Wally a capturar Ralts na Rota 102',
          description:
            'Acompanhe o tutorial de captura de Wally com o Pokémon emprestado por Norman.',
        },
        {
          id: 'oras-01-woods',
          title: `Atravessar Petalburg Woods e espantar a ${team}`,
          description:
            'Salve o pesquisador da Devon Corp e ganhe o Exp. Share logo no início da campanha!',
        },
        {
          id: 'oras-01-woods-catch',
          title: 'Capturar Shroomish ou Taillow em Petalburg Woods/Rota 104',
          description:
            'Excelentes opções iniciais contra Roxanne e Brawly.',
        },
        {
          id: 'oras-01-rustboro-setup',
          title: 'Pegar HM01 (Cut) em Rustboro City',
          description:
            'Visite a casa do Cutter ao lado do Centro Pokémon para receber o HM01.',
        },
        {
          id: 'oras-01-quickclaw',
          title: 'Pegar a Quick Claw na Trainer School de Rustboro',
          description:
            'Converse com o professor dentro da escola para ganhar a Quick Claw.',
        },
        {
          id: 'oras-01-roxanne',
          title: 'Derrotar Roxanne no Rustboro Gym',
          description:
            'Conquiste a Stone Badge e o TM39 (Rock Tomb).',
        },
        {
          id: 'oras-01-briney',
          title: 'Recuperar os Devon Goods e salvar Peeko no Rusturf Tunnel',
          description:
            'Expulse o recruta na entrada do túnel para devolver as peças à Devon Corp e ganhar a BuzzNav + Letter.',
        },
        {
          id: 'oras-01-sail-dewford',
          title: 'Zarpar com Mr. Briney da Rota 104 até Dewford Town',
          description:
            'Fale com Mr. Briney na cabana ao sul de Petalburg Woods para navegar até Dewford.',
        },
      ],
      keyEncounters: [
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Rota 102', method: 'Grama Alta', levelRange: 'Nv. 3–4', rate: '4%–10%', beginnerTip: 'Mega Gardevoir e Mega Gallade brilham em ORAS.', priority: 'essencial' },
        { pokemonId: exclusiveEarly.id, name: exclusiveEarly.name, types: exclusiveEarly.types, location: 'Rota 102', method: 'Grama Alta', levelRange: 'Nv. 3–4', rate: '20%', beginnerTip: isAs ? 'Exclusivo de Alpha Sapphire.' : 'Exclusivo de Omega Ruby.', priority: 'raro' },
        { pokemonId: 285, name: 'Shroomish', types: ['Grass'], location: 'Petalburg Woods', method: 'Grama Alta', levelRange: 'Nv. 5–6', rate: '15%', beginnerTip: 'Evolui para Breloom (Planta/Lutador) — ótimo contra Roxanne e Norman!', priority: 'essencial' },
        { pokemonId: 276, name: 'Taillow', types: ['Normal', 'Flying'], location: 'Rota 104', method: 'Grama Alta', levelRange: 'Nv. 4–5', rate: '20%', beginnerTip: 'Velocidade excelente e Guts; domina Brawly!', priority: 'recomendado' },
        { pokemonId: 263, name: 'Zigzagoon', types: ['Normal'], location: 'Rotas 101–103', method: 'Grama Alta', levelRange: 'Nv. 2–4', rate: '30%', beginnerTip: 'Excelente HM user e habilidade Pickup!', priority: 'recomendado' },
        { pokemonId: 287, name: 'Slakoth', types: ['Normal'], location: 'Petalburg Woods', method: 'Grama Alta', levelRange: 'Nv. 5–6', rate: '5%', beginnerTip: 'Evolui para Vigoroth e Slaking.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Roxanne',
        city: 'Rustboro City',
        badgeName: 'Stone Badge',
        specialty: 'Pedra (Rock)',
        recommendedLevel: 14,
        acePokemon: 'Nosepass (Nv. 14)',
        teamPokemon: [
          { pokemonId: 74, name: 'Geodude', level: 12, types: ['Rock', 'Ground'], moves: 'Tackle, Defense Curl, Rock Tomb', tip: 'Fraqueza 4x a Água e Planta.' },
          { pokemonId: 299, name: 'Nosepass', level: 14, types: ['Rock'], moves: 'Tackle, Harden, Rock Tomb', tip: 'Use Água, Planta ou Lutador.' },
        ],
        beginnerCounters: ['Treecko', 'Mudkip', 'Shroomish', exclusiveEarly.name],
        tactic: 'Se escolheu Torchic, capture Shroomish na Petalburg Woods ou Lotad/Seedot antes do ginásio.',
      },
    },
    {
      id: 'oras-cap-02',
      number: '02',
      title: 'Dewford Town (Brawly), Granite Cave & Slateport',
      regionArea: 'Rota 106 → Dewford → Granite Cave → Slateport City',
      recommendedLevelRange: 'Nv. 15–20',
      summary:
        'Navegue com Mr. Briney até Dewford Town, entregue a carta a Steven na Granite Cave, vença Brawly e enfrente os recrutas da equipe vilã no Oceanic Museum de Slateport.',
      beginnerNote:
        'Pegue a Old Rod com o pescador ao lado do ginásio de Dewford e visite os primeiros Pokémon Contest Spectacular em Slateport!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-02-oldrod',
          title: 'Pegar a Old Rod em Dewford Town',
          description: 'Converse com o pescador perto do ginásio de Dewford para receber a Old Rod.',
        },
        {
          id: 'oras-02-silkscarf',
          title: 'Pegar o Silk Scarf em Dewford Town',
          description: 'Visite a casa a noroeste do Centro Pokémon para receber o Silk Scarf.',
        },
        {
          id: 'oras-02-brawly',
          title: 'Derrotar Brawly no Dewford Gym',
          description: 'Conquiste a Knuckle Badge usando golpes Voador ou Fada/Psíquico (Ralts/Taillow/Beautifly) e receba o TM08 (Bulk Up).',
        },
        {
          id: 'oras-02-granite',
          title: 'Entregar a carta a Steven na Granite Cave',
          description: 'Desça até o mural onde Steven examina as Mega Evoluções e receba o TM51 (Steel Wing).',
        },
        {
          id: 'oras-02-granite-catch',
          title: 'Capturar Aron ou Zubat na Granite Cave',
          description: 'Ótimas adições para o resto da jornada em Hoenn.',
        },
        {
          id: 'oras-02-slateport',
          title: `Expulsar a ${team} do Oceanic Museum`,
          description: `Entregue as Devon Parts ao Capt. Stern após derrotar os recrutas e conhecer ${leader} no museu.`,
        },
        {
          id: 'oras-02-contest',
          title: 'Conhecer Lisia no Contest Hall de Slateport',
          description: 'Assista ao evento de apresentação dos Pokémon Contest Spectacular.',
        },
        {
          id: 'oras-02-cosplay',
          title: 'Receber a Cosplay Pikachu no Contest Hall',
          description: 'Após a conversa com Lisia, garanta sua Cosplay Pikachu exclusiva com golpes especiais.',
        },
      ],
      keyEncounters: [
        { pokemonId: 304, name: 'Aron', types: ['Steel', 'Rock'], location: 'Granite Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 10–12', rate: '20%', beginnerTip: 'Evolui para Aggron com Mega Evolução.', priority: 'essencial' },
        { pokemonId: exclusiveCave.id, name: exclusiveCave.name, types: exclusiveCave.types, location: 'Granite Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 10–12', rate: '10%', beginnerTip: isAs ? 'Exclusivo de Alpha Sapphire.' : 'Exclusivo de Omega Ruby.', priority: 'raro' },
        { pokemonId: 296, name: 'Makuhita', types: ['Fighting'], location: 'Granite Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 9–11', rate: '20%', beginnerTip: 'Excelente contra Wattson e Norman.', priority: 'recomendado' },
        { pokemonId: 63, name: 'Abra', types: ['Psychic'], location: 'Granite Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 9–11', rate: '10%', beginnerTip: 'Mega Alakazam disponível no pós-game.', priority: 'recomendado' },
        { pokemonId: 25, name: 'Cosplay Pikachu', types: ['Electric'], location: 'Slateport Contest Hall', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: '1x', beginnerTip: 'Pode trocar de traje (Rock Star, Belle, Pop Star, Ph.D., Libre).', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Brawly',
        city: 'Dewford Town',
        badgeName: 'Knuckle Badge',
        specialty: 'Lutador (Fighting)',
        recommendedLevel: 16,
        acePokemon: 'Makuhita (Nv. 16)',
        teamPokemon: [
          { pokemonId: 66, name: 'Machop', level: 14, types: ['Fighting'], moves: 'Leer, Karate Chop, Bulk Up', tip: 'Voador/Fada/Psíquico vencem fácil.' },
          { pokemonId: 296, name: 'Makuhita', level: 16, types: ['Fighting'], moves: 'Arm Thrust, Knock Off, Bulk Up', tip: 'Cuidado com Knock Off se usar Ralts.' },
        ],
        beginnerCounters: ['Taillow', 'Beautifly/Dustox', 'Ralts/Kirlia', 'Sableye (AS)'],
        tactic: 'Taillow com Wing Attack e Ralts/Kirlia resolvem o ginásio rapidamente.',
      },
    },
    {
      id: 'oras-cap-03',
      number: '03',
      title: 'Mauville City (Wattson) & Expansão de Hoenn',
      regionArea: 'Rota 110 → Mauville City → Verdanturf Town',
      recommendedLevelRange: 'Nv. 19–25',
      summary:
        'Enfrente Brendan/May na Rota 110, chegue à nova Mauville City em formato de shopping gigante, vença Wally, derrote Wattson e quebre as rochas no Rusturf Tunnel.',
      beginnerNote:
        'No Rusturf Tunnel, após quebrar a rocha com Rock Smash (pego em Mauville!), você já recebe a Aggronite!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-03-rival110',
          title: 'Vencer Brendan/May na Rota 110',
          description: 'Enfrente o rival debaixo da Cycling Road e receba o Dowsing Machine logo após a luta.',
        },
        {
          id: 'oras-03-rocksmash',
          title: 'Pegar HM06 (Rock Smash) em Mauville City',
          description: 'Converse com o NPC perto da entrada do ginásio para receber o HM06.',
        },
        {
          id: 'oras-03-coincase',
          title: 'Pegar a Coin Case nos corredores de Mauville City',
          description: 'Explore os corredores de Mauville para recolher a Coin Case.',
        },
        {
          id: 'oras-03-wally',
          title: 'Derrotar Wally na porta do Mauville Gym',
          description: 'Vença a primeira batalha contra Wally para liberar a entrada do ginásio.',
        },
        {
          id: 'oras-03-wattson',
          title: 'Derrotar Wattson no Mauville Gym',
          description: 'Resolva os portões elétricos e derrote Wattson para conquistar a Dynamo Badge e o TM72 (Volt Switch).',
        },
        {
          id: 'oras-03-bike',
          title: 'Escolher sua bicicleta em Rydel’s Cycles',
          description: 'Pegue a Mach Bike ou Acro Bike — você pode trocar quando quiser (no pós-game dá para ter as duas!).',
        },
        {
          id: 'oras-03-tunnel-aggronite',
          title: 'Liberar o Rusturf Tunnel e pegar a Aggronite',
          description: 'Quebre a rocha na Rota 117/Verdanturf para reunir Wanda com o namorado e ganhar a Aggronite.',
        },
      ],
      keyEncounters: [
        { pokemonId: 309, name: 'Electrike', types: ['Electric'], location: 'Rota 110', method: 'Grama Alta', levelRange: 'Nv. 12–13', rate: '30%', beginnerTip: 'Ótimo tipo Elétrico rápido com Mega Evolução.', priority: 'essencial' },
        { pokemonId: 81, name: 'Magnemite', types: ['Electric', 'Steel'], location: 'Rota 110 / New Mauville', method: 'Grama Alta', levelRange: 'Nv. 12–14', rate: '15%', beginnerTip: 'Magnezone tem excelente Sp. Atk e muitas resistências.', priority: 'essencial' },
        { pokemonId: 315, name: 'Roselia', types: ['Grass', 'Poison'], location: 'Rota 117', method: 'Grama Alta', levelRange: 'Nv. 14', rate: '20%', beginnerTip: 'Evolui para Roserade (Shiny Stone).', priority: 'recomendado' },
        { pokemonId: 311, name: 'Plusle / Minun', types: ['Electric'], location: 'Rota 110', method: 'Grama Alta', levelRange: 'Nv. 12–13', rate: '15%', beginnerTip: 'Alternativa rápida se não capturar Electrike.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Wattson',
        city: 'Mauville City',
        badgeName: 'Dynamo Badge',
        specialty: 'Elétrico (Electric)',
        recommendedLevel: 21,
        acePokemon: 'Magneton (Nv. 21)',
        teamPokemon: [
          { pokemonId: 81, name: 'Magnemite', level: 19, types: ['Electric', 'Steel'], moves: 'Volt Switch, Sonic Boom, Thunder Wave', tip: 'Fraqueza 4x a Terra.' },
          { pokemonId: 100, name: 'Voltorb', level: 19, types: ['Electric'], moves: 'Volt Switch, Rollout, Charge Beam', tip: 'Pokémon de Terra anulam os golpes Elétricos.' },
          { pokemonId: 82, name: 'Magneton', level: 21, types: ['Electric', 'Steel'], moves: 'Volt Switch, Magnet Bomb, Supersonic', tip: 'Marshtomp/Combusken/Makuhita derrubam rápido.' },
        ],
        beginnerCounters: ['Marshtomp (Mud Shot)', 'Combusken', 'Makuhita', 'Geodude'],
        tactic: 'Terra e Lutador desmontam o ginásio de Wattson com facilidade.',
      },
    },
    {
      id: 'oras-cap-04',
      number: '04',
      title: 'Mt. Chimney, Meteor Falls & 4º Ginásio (Flannery)',
      regionArea: 'Rotas 111–115 → Meteor Falls → Mt. Chimney → Lavaridge',
      recommendedLevelRange: 'Nv. 25–30',
      summary:
        `Explore a rota de Fallarbor Town, enfrente ${team} e ${leader} no topo do Mt. Chimney, desça o Jagged Pass até Lavaridge Town e conquiste a Heat Badge.`,
      beginnerNote:
        'Em Lavaridge Town você ganha o ovo de Wynaut conversando com a senhora próxima às fontes termais! Pegue também a Garchompite apenas no pós-game.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-04-route112-113',
          title: 'Passar pelo Fiery Path até Fallarbor Town',
          description: 'Atravesse o Fiery Path (capture Torkoal/Numel) e siga pela cinza da Rota 113 (Skarmory/Spinda) até Fallarbor Town.',
        },
        {
          id: 'oras-04-meteor',
          title: `Encontrar a ${team} em Meteor Falls`,
          description: 'Acompanhe o confronto com o Prof. Cozmo dentro de Meteor Falls.',
        },
        {
          id: 'oras-04-r114-catch',
          title: `Capturar ${exclusiveSwablu.name} ou Swablu na Rota 114`,
          description: 'Aproveite o retorno para a Rota 114 antes de subir ao Mt. Chimney.',
        },
        {
          id: 'oras-04-chimney',
          title: `Derrotar ${leader} no topo do Mt. Chimney`,
          description: 'Use o teleférico na Rota 112, impeça a erupção do vulcão e recupere o Meteorite.',
        },
        {
          id: 'oras-04-flannery',
          title: 'Descer Jagged Pass e derrotar Flannery no Lavaridge Gym',
          description: 'Conquiste a Heat Badge e receba os Go-Goggles com o rival para explorar o deserto da Rota 111.',
        },
      ],
      keyEncounters: [
        { pokemonId: 328, name: 'Trapinch', types: ['Ground'], location: 'Rota 111 (Deserto)', method: 'Grama Alta', levelRange: 'Nv. 21–23', rate: '20%', beginnerTip: 'Ótimo tipo Terra contra Flannery.', priority: 'essencial' },
        { pokemonId: 227, name: 'Skarmory', types: ['Steel', 'Flying'], location: 'Rota 113', method: 'Grama Alta', levelRange: 'Nv. 16–18', rate: '10%', beginnerTip: 'Excelente muralha física Aço/Voador.', priority: 'essencial' },
        { pokemonId: 333, name: 'Swablu', types: ['Normal', 'Flying'], location: 'Rota 114', method: 'Grama Alta', levelRange: 'Nv. 17–19', rate: '30%', beginnerTip: 'Evolui para Altaria (Mega Dragão/Fada!).', priority: 'essencial' },
        { pokemonId: 322, name: 'Numel', types: ['Fire', 'Ground'], location: 'Fiery Path / Rota 112', method: 'Caverna / Subsolo', levelRange: 'Nv. 15–16', rate: '30%', beginnerTip: 'Mega Camerupt disponível no pós-game.', priority: 'recomendado' },
        { pokemonId: exclusiveSwablu.id, name: exclusiveSwablu.name, types: exclusiveSwablu.types, location: 'Rota 114', method: 'Grama Alta', levelRange: 'Nv. 17–19', rate: '15%', beginnerTip: isAs ? 'Exclusivo de Alpha Sapphire.' : 'Exclusivo de Omega Ruby.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Flannery',
        city: 'Lavaridge Town',
        badgeName: 'Heat Badge',
        specialty: 'Fogo (Fire)',
        recommendedLevel: 28,
        acePokemon: 'Torkoal (Nv. 28)',
        teamPokemon: [
          { pokemonId: 218, name: 'Slugma', level: 26, types: ['Fire'], moves: 'Overheat, Light Screen, Rock Throw', tip: 'Fraco a Água, Terra e Pedra.' },
          { pokemonId: 322, name: 'Numel', level: 26, types: ['Fire', 'Ground'], moves: 'Earth Power, Lava Plume, Amnesia', tip: 'Fraqueza 4x a Água.' },
          { pokemonId: 324, name: 'Torkoal', level: 28, types: ['Fire'], moves: 'Overheat, Body Slam, Curse', tip: 'Defesa física alta; ataque com golpes especiais de Água.' },
        ],
        beginnerCounters: ['Marshtomp', 'Tentacool', 'Pelipper', 'Azumarill'],
        tactic: 'Um bom Pokémon de Água vence Flannery quase sozinho.',
      },
    },
    {
      id: 'oras-cap-05',
      number: '05',
      title: '5º Ginásio: Petalburg City (Norman) & HM Surf',
      regionArea: 'Rota 111 Deserto → Petalburg City',
      recommendedLevelRange: 'Nv. 28–32',
      summary:
        'Opcionalmente explore a Mirage Tower/Deserto da Rota 111 para pegar o Root Fossil (Lileep) ou Claw Fossil (Anorith), depois retorne ao ginásio do seu pai Norman em Petalburg City para conquistar a Balance Badge e o HM03 (Surf).',
      beginnerNote:
        'Aproveite a habilidade Truant de Slaking: ataque no turno em que ele age e use Protect/Detect ou troque se necessário!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-05-fossil',
          title: 'Recolher Root ou Claw Fossil no deserto (opcional)',
          description: 'Com os Go-Goggles, vá ao norte do deserto da Rota 111 para escolher seu fóssil e revivê-lo na Devon Corp em Rustboro.',
        },
        {
          id: 'oras-05-norman',
          title: 'Derrotar Norman no Petalburg Gym',
          description: 'Supere as salas de escolha e derrote Norman para ganhar a Balance Badge e o TM67 (Retaliate).',
        },
        {
          id: 'oras-05-surf',
          title: 'Receber o HM03 (Surf) com o pai de Wally',
          description: 'Agora você pode navegar pela Rota 118 rumo ao leste de Hoenn (e visitar Mauville para ganhar a Good Rod)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 345, name: 'Lileep / Anorith', types: ['Rock', 'Grass'], location: 'Rota 111 (Fóssil)', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: 'Escolha 1', beginnerTip: 'Reviva na Devon Corp em Rustboro.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Norman',
        city: 'Petalburg City',
        badgeName: 'Balance Badge',
        specialty: 'Normal',
        recommendedLevel: 30,
        acePokemon: 'Slaking (Nv. 30)',
        teamPokemon: [
          { pokemonId: 289, name: 'Slaking', level: 28, types: ['Normal'], moves: 'Retaliate, Encore, Swagger, Feint Attack', tip: 'Tem Truant — ataca apenas 1 turno sim, outro não!' },
          { pokemonId: 288, name: 'Vigoroth', level: 28, types: ['Normal'], moves: 'Retaliate, Slash, Fury Swipes', tip: 'Não tem Truant; mais rápido e constante.' },
          { pokemonId: 289, name: 'Slaking', level: 30, types: ['Normal'], moves: 'Retaliate, Chip Away, Feint Attack', tip: 'Use Protect ou golpes Lutador potentes.' },
        ],
        beginnerCounters: ['Combusken/Blaziken', 'Breloom', 'Hariyama', 'Sableye (imune a Normal)'],
        tactic: 'Em Alpha Sapphire, Sableye é completamente imune a Retaliate e Slash de Norman.',
      },
    },
    {
      id: 'oras-cap-06',
      number: '06',
      title: `Southern Island (${storyLati}), Mega Ring & 6º Ginásio (Winona)`,
      regionArea: 'Rota 118 → Southern Island → Weather Institute → Fortree',
      recommendedLevelRange: 'Nv. 32–37',
      summary:
        `Encontre Steven na Rota 118, voe para a Southern Island para resgatar ${storyLati} e receber seu Mega Bracelet, libere o Weather Institute e vença Winona em Fortree City.`,
      beginnerNote:
        `A partir daqui você já pode Mega Evoluir ${storyLati} e o seu inicial de Hoenn! Pegue também a Good Rod na margem leste da Rota 118!`,
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-06-southern',
          title: `Resgatar ${storyLati} e receber o Mega Bracelet`,
          description: `Na Southern Island, derrote a ${team} ao lado de Steven para ganhar ${storyLati} com Mega Stone.`,
        },
        {
          id: 'oras-06-weather',
          title: `Expulsar a ${team} do Weather Institute (Rota 119)`,
          description: 'Limpe o instituto e receba Castform (Nv. 30) do cientista.',
        },
        {
          id: 'oras-06-rival119',
          title: 'Vencer Brendan/May na ponte da Rota 119 (HM02 Fly)',
          description: 'Derrote o rival após o Weather Institute para ganhar o HM02 Fly.',
        },
        {
          id: 'oras-06-devonscope',
          title: 'Pegar o Devon Scope com Steven na Rota 120',
          description: 'Encontre Steven na ponte da Rota 120 para revelar os Kecleon invisíveis.',
        },
        {
          id: 'oras-06-kecleon',
          title: 'Revelar o Kecleon invisível na entrada de Fortree',
          description: 'Use o Devon Scope para liberar a passagem e a entrada do ginásio.',
        },
        {
          id: 'oras-06-absolite',
          title: 'Pegar a Absol/Mawilite na região de Fortree',
          description: 'Explore os arredores de Fortree City/Rota 120 para recolher a Mega Stone.',
        },
        {
          id: 'oras-06-winona',
          title: 'Derrotar Winona no Fortree Gym',
          description: 'Conquiste a Feather Badge e o TM19 (Roost).',
        },
      ],
      keyEncounters: [
        { pokemonId: storyLatiId, name: storyLati, types: ['Dragon', 'Psychic'], location: 'Southern Island', method: 'Estático / Lendário', levelRange: 'Nv. 30', rate: '1x (história)', beginnerTip: `Já vem segurando a Mega Stone exclusiva em ${isAs ? 'Alpha Sapphire' : 'Omega Ruby'}.`, priority: 'lendario' },
        { pokemonId: 351, name: 'Castform', types: ['Normal'], location: 'Weather Institute', method: 'Presente / Fóssil', levelRange: 'Nv. 30', rate: '1x', beginnerTip: 'Essencial para liberar Tornadus/Thundurus no pós-game!', priority: 'essencial' },
        { pokemonId: 349, name: 'Feebas', types: ['Water'], location: 'Rota 119 (rio sob a ponte)', method: 'Good Rod', levelRange: 'Nv. 15–20', rate: '100% sob a ponte de dia!', beginnerTip: 'Em ORAS basta pescar sob a ponte durante o dia para pegar Feebas facilmente!', priority: 'essencial' },
        { pokemonId: 359, name: 'Absol', types: ['Dark'], location: 'Rota 120', method: 'Grama Alta', levelRange: 'Nv. 27–29', rate: '8%', beginnerTip: 'Ótimo atacante Noturno com Mega Evolução.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Winona',
        city: 'Fortree City',
        badgeName: 'Feather Badge',
        specialty: 'Voador (Flying)',
        recommendedLevel: 35,
        acePokemon: 'Altaria (Nv. 35)',
        teamPokemon: [
          { pokemonId: 277, name: 'Swellow', level: 33, types: ['Normal', 'Flying'], moves: 'Quick Attack, Aerial Ace, Endeavor', tip: 'Fraco a Elétrico, Gelo e Pedra.' },
          { pokemonId: 279, name: 'Pelipper', level: 33, types: ['Water', 'Flying'], moves: 'Water Pulse, Roost, Aerial Ace', tip: 'Fraqueza 4x a Elétrico.' },
          { pokemonId: 227, name: 'Skarmory', level: 33, types: ['Steel', 'Flying'], moves: 'Steel Wing, Air Cutter, Spikes', tip: 'Fraco a Fogo e Elétrico.' },
          { pokemonId: 334, name: 'Altaria', level: 35, types: ['Dragon', 'Flying'], moves: 'Dragon Breath, Cotton Guard, Earthquake', tip: 'Fraqueza 4x a Gelo e 2x a Fada/Dragão.' },
        ],
        beginnerCounters: ['Manectric', 'Magneton', 'Gardevoir (Fada)', 'Aggron'],
        tactic: 'Um bom Pokémon Elétrico junto com um Fada/Gelo para Altaria resolve Winona rapidamente.',
      },
    },
    {
      id: 'oras-cap-07',
      number: '07',
      title: `Mt. Pyre, Hideout da ${team} & 7º Ginásio (Tate & Liza)`,
      regionArea: 'Rota 121 → Mt. Pyre → Lilycove → Mossdeep City',
      recommendedLevelRange: 'Nv. 37–43',
      summary:
        `Acompanhe o roubo da ${orb} no topo do Mt. Pyre, invada o esconderijo da ${team} em Lilycove City (onde há uma Master Ball!) e derrote os gêmeos Tate & Liza em batalha dupla.`,
      beginnerNote:
        'Não deixe de pegar a Master Ball dentro do esconderijo em Lilycove antes de ele ficar fechado! Na Rota 121 fica a Safari Zone.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-07-lilycove-rival',
          title: 'Vencer Brendan/May na porta do shopping em Lilycove',
          description: 'Derrote a equipe do rival e aproveite a loja de departamentos para comprar TMs úteis.',
        },
        {
          id: 'oras-07-pyre',
          title: 'Subir o Mt. Pyre até o altar das Orbs',
          description: `Enfrente os recrutas e receba a ${isAs ? 'Red Orb' : 'Blue Orb'} para proteger Hoenn. Capture Vulpix/Duskull/Shuppet!`,
        },
        {
          id: 'oras-07-slateport-sub',
          title: 'Ir a Slateport Harbor e testemunhar o roubo do submarino',
          description: 'Fale com Capt. Stern no píer para destravar o acesso ao esconderijo em Lilycove.',
        },
        {
          id: 'oras-07-hideout',
          title: `Invadir o ${team} Hideout em Lilycove`,
          description: 'Pegue a Master Ball e o Nugget, derrote o Admin e siga nadando até Mossdeep City.',
        },
        {
          id: 'oras-07-tateliza',
          title: 'Derrotar Tate & Liza no Mossdeep Gym',
          description: 'Vença a batalha dupla psíquica para conquistar a Mind Badge e o TM04 (Calm Mind).',
        },
        {
          id: 'oras-07-dive-hm',
          title: 'Receber o HM07 (Dive) na casa de Steven em Mossdeep',
          description: 'Após vencer o ginásio, visite a casa de Steven Stone em Mossdeep City para ganhar o HM07.',
        },
      ],
      keyEncounters: [
        { pokemonId: 37, name: 'Vulpix', types: ['Fire'], location: 'Mt. Pyre (exterior)', method: 'Grama Alta', levelRange: 'Nv. 29–31', rate: '15%', beginnerTip: 'Evolui para Ninetales (Fire Stone) com ótima cobertura.', priority: 'recomendado' },
        { pokemonId: 355, name: 'Duskull', types: ['Ghost'], location: 'Mt. Pyre', method: 'Interior / Prédio', levelRange: 'Nv. 29–31', rate: '20%', beginnerTip: 'Excelente muralha Fantasma.', priority: 'recomendado' },
        { pokemonId: 353, name: 'Shuppet', types: ['Ghost'], location: 'Mt. Pyre', method: 'Interior / Prédio', levelRange: 'Nv. 29–31', rate: '20%', beginnerTip: 'Banette ganha Mega Evolução!', priority: 'recomendado' },
        { pokemonId: 318, name: 'Carvanha', types: ['Water', 'Dark'], location: 'Rota 119 / 118 (Good Rod)', method: 'Good Rod', levelRange: 'Nv. 25', rate: '40%', beginnerTip: 'Sharpedo surfa em DOBRO de velocidade em ORAS!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Tate & Liza',
        city: 'Mossdeep City',
        badgeName: 'Mind Badge',
        specialty: 'Psíquico (Psychic)',
        recommendedLevel: 45,
        acePokemon: 'Lunatone & Solrock (Nv. 45)',
        teamPokemon: [
          { pokemonId: 337, name: 'Lunatone', level: 45, types: ['Rock', 'Psychic'], moves: 'Psychic, Calm Mind, Hypnosis, Light Screen', tip: 'Fraco a Água, Planta, Inseto, Fantasma e Noturno.' },
          { pokemonId: 338, name: 'Solrock', level: 45, types: ['Rock', 'Psychic'], moves: 'Psychic, Solar Beam, Sunny Day, Rock Slide', tip: 'Mesmas fraquezas — Surf em área atinge os dois!' },
        ],
        beginnerCounters: ['Swampert/Sharpedo (Surf)', 'Absol/Mightyena', 'Sableye (AS)', 'Gardevoir (Shadow Ball)'],
        tactic: 'Ataques em área como Surf e golpes Noturnos/Fantasma derrubam os dois rapidamente.',
      },
    },
    {
      id: 'oras-cap-08',
      number: '08',
      title: `Seafloor Cavern & ${primalName} (Cave of Origin)`,
      regionArea: 'Rota 128 → Seafloor Cavern → Sootopolis City',
      recommendedLevelRange: 'Nv. 44–48',
      summary:
        `Mergulhe na Rota 128 para encontrar o esconderijo submarino, derrote ${leader} na Seafloor Cavern, siga o clima catastrófico até Sootopolis e capture ${mascotName} na Cave of Origin!`,
      beginnerNote:
        `Use a Eon Flute após a captura de ${mascotName} para liberar o voo livre (Soaring) pelo céu de Hoenn!`,
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-08-dive',
          title: 'Mergulhar na Rota 128 e encontrar o submarino',
          description: 'Use HM07 (Dive) na fenda escura da Rota 128 e suba dentro da Seafloor Cavern.',
        },
        {
          id: 'oras-08-seafloor',
          title: `Derrotar ${leader} na Seafloor Cavern`,
          description: `Resolva os puzzles de Strength/Rock Smash, vença ${leader} e testemunhe o despertar de ${mascotName}.`,
        },
        {
          id: 'oras-08-primal',
          title: `Enfrentar e capturar ${primalName} na Cave of Origin`,
          description: `Monte em ${mascotName} com o ${isAs ? 'Aqua Suit' : 'Magma Suit'}, enfrente a forma Primal e receba a Eon Flute!`,
        },
      ],
      keyEncounters: [
        { pokemonId: mascotId, name: mascotName, types: mascotTypes, location: 'Cave of Origin', method: 'Estático / Lendário', levelRange: 'Nv. 45', rate: '1x (história)', beginnerTip: `Assume forma ${primalName} com a ${orb}.`, priority: 'lendario' },
        { pokemonId: 369, name: 'Relicanth', types: ['Water', 'Rock'], location: 'Rota 124 / 126 (Submerso)', method: 'Mergulho (Dive)', levelRange: 'Nv. 30–35', rate: '5%', beginnerTip: 'Necessário para destravar as câmaras dos Regis!', priority: 'raro' },
        { pokemonId: 170, name: 'Chinchou', types: ['Water', 'Electric'], location: 'Rota 124 / 126 (Submerso)', method: 'Mergulho (Dive)', levelRange: 'Nv. 25–30', rate: '25%', beginnerTip: 'Lanturn é excelente contra Wallace!', priority: 'recomendado' },
      ],
    },
    {
      id: 'oras-cap-09',
      number: '09',
      title: '8º Ginásio: Sootopolis City (Wallace)',
      regionArea: 'Sootopolis City → Shoal Cave (opcional)',
      recommendedLevelRange: 'Nv. 46–50',
      summary:
        'Com o clima de Hoenn restaurado, entre no ginásio de gelo de Sootopolis City, vença o artista Wallace e conquiste a Rain Badge e o HM05 (Waterfall).',
      beginnerNote:
        'Visite também a Shoal Cave (ao norte de Mossdeep) para capturar Spheal e Snorunt (com Glalitite no pós-game)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-09-puzzle',
          title: 'Atravessar o piso de gelo do Sootopolis Gym',
          description: 'Pise uma única vez em cada bloco até liberar as escadas de cada seção.',
        },
        {
          id: 'oras-09-wallace',
          title: 'Derrotar Wallace e obter a Rain Badge',
          description: 'Receba também o HM05 (Waterfall) para escalar a cachoeira até Ever Grande City.',
        },
        {
          id: 'oras-09-newmauville',
          title: 'Explorar New Mauville / Sea Mauville (opcional)',
          description: 'Conclua a missão de Wattson para pegar TM24 (Thunderbolt) e vasculhe Sea Mauville na Rota 108.',
        },
      ],
      keyEncounters: [
        { pokemonId: 361, name: 'Snorunt', types: ['Ice'], location: 'Shoal Cave (maré baixa)', method: 'Caverna / Subsolo', levelRange: 'Nv. 30–32', rate: '10%', beginnerTip: 'Evolui para Glalie (Mega) ou Froslass (Dawn Stone em fêmea).', priority: 'recomendado' },
        { pokemonId: 363, name: 'Spheal', types: ['Ice', 'Water'], location: 'Shoal Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 30–32', rate: '30%', beginnerTip: 'Walrein ajuda contra Drake na Liga!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Wallace',
        city: 'Sootopolis City',
        badgeName: 'Rain Badge',
        specialty: 'Água (Water)',
        recommendedLevel: 46,
        acePokemon: 'Milotic (Nv. 46)',
        teamPokemon: [
          { pokemonId: 370, name: 'Luvdisc', level: 44, types: ['Water'], moves: 'Sweet Kiss, Attract, Water Pulse', tip: 'Baixos stats.' },
          { pokemonId: 340, name: 'Whiscash', level: 44, types: ['Water', 'Ground'], moves: 'Earthquake, Zen Headbutt, Aqua Tail', tip: 'Fraqueza 4x a Planta!' },
          { pokemonId: 364, name: 'Sealeo', level: 44, types: ['Ice', 'Water'], moves: 'Aurora Beam, Body Slam, Encore', tip: 'Fraco a Elétrico, Lutador e Pedra.' },
          { pokemonId: 119, name: 'Seaking', level: 44, types: ['Water'], moves: 'Poison Jab, Waterfall, Horn Drill', tip: 'Cuidado com Horn Drill se estiver em nível mais baixo.' },
          { pokemonId: 350, name: 'Milotic', level: 46, types: ['Water'], moves: 'Ice Beam, Hydro Pump, Disarming Voice, Recover', tip: 'Use Elétrico forte (Manectric/Magnezone)!' },
        ],
        beginnerCounters: ['Sceptile', 'Manectric', 'Magnezone', 'Breloom'],
        tactic: 'Planta para Whiscash e Elétrico para o resto tornam o 8º ginásio tranquilo.',
      },
    },
    {
      id: 'oras-cap-10',
      number: '10',
      title: 'Victory Road & Liga Pokémon (Steven)',
      regionArea: 'Ever Grande City (Victory Road & Pokémon League)',
      recommendedLevelRange: 'Nv. 52–60',
      summary:
        'Atravesse a Victory Road (vencendo a revanche emocionante contra Wally e seu Mega Gallade!), derrote a Elite Four e supere o Campeão Steven e seu Mega Metagross.',
      beginnerNote:
        'Na saída da Victory Road você enfrenta Wally — cure sua equipe com ele antes de seguir para a Liga! Você também pode capturar Bagon em Meteor Falls (Waterfall)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-10-bagon',
          title: 'Voltar a Meteor Falls para pegar Bagon (opcional)',
          description: 'Suba a cachoeira no fundo da caverna com Waterfall para capturar Bagon e pegar o TM02 (Dragon Claw).',
        },
        {
          id: 'oras-10-vr',
          title: 'Atravessar a Victory Road em Ever Grande City',
          description: 'Leve Surf, Waterfall, Strength e Rock Smash para concluir a caverna.',
        },
        {
          id: 'oras-10-wally',
          title: 'Derrotar Wally na saída da Victory Road',
          description: 'Vença o time dele com Mega Gallade (Nv. 47) e receba uma Dawn Stone.',
        },
        {
          id: 'oras-10-e4',
          title: 'Derrotar Sidney (Noturno)',
          description: 'Use golpes Lutador ou Fada contra o 1º membro da Elite Four.',
        },
        {
          id: 'oras-10-phoebe',
          title: 'Derrotar Phoebe (Fantasma)',
          description: 'Use golpes Noturno ou Fantasma contra a 2ª integrante da Elite Four.',
        },
        {
          id: 'oras-10-glacia',
          title: 'Derrotar Glacia (Gelo)',
          description: 'Use golpes Fogo, Lutador ou Elétrico contra a 3ª integrante da Elite Four.',
        },
        {
          id: 'oras-10-drake',
          title: 'Derrotar Drake (Dragão)',
          description: 'Use golpes Gelo ou Fada contra o 4º membro da Elite Four.',
        },
        {
          id: 'oras-10-steven',
          title: 'Derrotar o Campeão Steven e entrar no Hall of Fame',
          description: 'Supere Skarmory, Claydol, Aggron, Cradily, Armaldo e Mega Metagross (Nv. 59)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 371, name: 'Bagon', types: ['Dragon'], location: 'Meteor Falls (Waterfall)', method: 'Caverna / Subsolo', levelRange: 'Nv. 35–40', rate: '25%', beginnerTip: 'Evolui para Salamence (Mega disponível no pós-game!).', priority: 'essencial' },
        { pokemonId: 303, name: 'Mawile / Sableye', types: ['Steel', 'Fairy'], location: 'Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 36–38', rate: '15%', beginnerTip: 'Excelentes opções defensivas.', priority: 'recomendado' },
      ],
    },
    {
      id: 'oras-cap-11',
      number: '11',
      title: 'Delta Episode: Zinnia, Mega Rayquaza & Deoxys',
      regionArea: 'Hoenn → Meteor Falls → Mossdeep Space Center → Sky Pillar',
      recommendedLevelRange: 'Nv. 60–80',
      summary:
        'No inédito arco pós-game de ORAS, impeça a colisão de um meteoro com o planeta, invoque e capture Rayquaza (Nv. 70), ative sua Mega Evolução no espaço e capture Deoxys (Nv. 80)!',
      beginnerNote:
        'Ao final do Delta Episode, você recebe um inicial de Johto (Chikorita/Cyndaquil/Totodile) saindo de casa em Littleroot Town e o S.S. Ticket para o Battle Resort!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-11-zinnia',
          title: 'Seguir a trama de Zinnia e reunir as Key Stones',
          description: `Investigue Petalburg, Rustboro, Granite Cave, Meteor Falls, Mossdeep Space Center e o ${team} Hideout.`,
        },
        {
          id: 'oras-11-rayquaza',
          title: 'Subir o Sky Pillar e capturar Rayquaza (Nv. 70)',
          description: 'A batalha é obrigatória; depois ele aprende Dragon Ascent e Mega Evolui contra o meteoro!',
        },
        {
          id: 'oras-11-deoxys',
          title: 'Enfrentar e capturar Deoxys (Nv. 80) no espaço',
          description: 'Ótimo momento para usar a Master Ball se desejar! Se desmaiar, ele reaparece no Sky Pillar após vencer a Elite Four.',
        },
        {
          id: 'oras-11-johto-starter',
          title: 'Receber um inicial de Johto em Littleroot Town',
          description: 'Saia de casa após os créditos do Delta Episode para salvar o Prof. Birch novamente e escolher Chikorita, Cyndaquil ou Totodile.',
        },
      ],
      keyEncounters: [
        { pokemonId: 384, name: 'Rayquaza', types: ['Dragon', 'Flying'], location: 'Sky Pillar', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Lendário central do Delta Episode; pode Mega Evoluir sem segurar Mega Stone!', priority: 'lendario' },
        { pokemonId: 386, name: 'Deoxys', types: ['Psychic'], location: 'Espaço / Sky Pillar', method: 'Estático / Lendário', levelRange: 'Nv. 80', rate: '1x', beginnerTip: 'Se derrotado, retorna ao Sky Pillar após vencer a Elite Four.', priority: 'lendario' },
        { pokemonId: 155, name: 'Chikorita / Cyndaquil / Totodile', types: ['Fire'], location: 'Littleroot Town (Rota 101)', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: 'Escolha 1', beginnerTip: 'Presente do Prof. Birch após o Delta Episode!', priority: 'recomendado' },
      ],
    },
    {
      id: 'oras-cap-12',
      number: '12',
      title: 'Pokédex de Hoenn (211), Nacional & Mega Evoluções',
      regionArea: 'Hoenn & Battle Resort',
      recommendedLevelRange: 'Pós-Game',
      summary:
        'Conclua os 211 registros da Hoenn Pokédex atualizada para receber o Oval Charm, avance na Pokédex Nacional para o Shiny Charm e registre todas as Mega Evoluções.',
      beginnerNote:
        'O Day Care extra no Battle Resort tem um circuito infinito de bicicleta perfeito para chocar ovos!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-12-resort',
          title: 'Explorar o Battle Resort e pegar os Mega/Tutors',
          description: 'Fale com Looker na praia (sem memória!) para ganhar a Audinite e visite a casa de Steven/Wally.',
        },
        {
          id: 'oras-12-hoenn',
          title: 'Completar os 211 registros da Pokédex de Hoenn',
          description: 'Fale com o Prof. Birch em Littleroot Town para receber o Oval Charm.',
        },
        {
          id: 'oras-12-national',
          title: 'Completar a Nacional (Shiny Charm) e Mega Evoluções',
          description: 'Use os Mirage Spots, Soaring e trocas para preencher todas as gerações (e capture Unova/Sinnoh starters com Birch após vencer a Liga!).',
        },
      ],
      keyEncounters: [
        { pokemonId: 495, name: 'Unova / Sinnoh Starters', types: ['Grass'], location: 'Littleroot Town (Prof. Birch)', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: 'Pós-Liga', beginnerTip: 'Após vencer a Elite Four novamente, ganhe Snivy/Tepig/Oshawott e depois Turtwig/Chimchar/Piplup!', priority: 'recomendado' },
      ],
    },
    {
      id: 'oras-cap-13',
      number: '13',
      title: 'Regis, Regigigas, Portais Mirage & Cresselia',
      regionArea: 'Sealed Chamber · Island Cave · Mirage Spots',
      recommendedLevelRange: 'Nv. 40–70',
      summary:
        'Desvende os enigmas em Braille para capturar Regirock, Regice, Registeel e Regigigas, explore Sea Mauville e use Soaring para capturar Cresselia e os lendários de outras regiões.',
      beginnerNote:
        'No porão submerso de Sea Mauville você encontra o Scanner: troque-o com o Capt. Stern em Slateport pelo item que invoca Ho-Oh (OR) ou Lugia (AS)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-13-regis',
          title: 'Capturar Regirock (Desert Ruins — Rota 111)',
          description: 'Após destravar a Sealed Chamber com Wailord e Relicanth, capture Regirock (Nv. 40).',
        },
        {
          id: 'oras-13-regice',
          title: 'Capturar Regice (Island Cave — Rota 105)',
          description: 'Capture Regice (Nv. 40) e dê um apelido a ele se quiser acordar Regigigas depois.',
        },
        {
          id: 'oras-13-registeel',
          title: 'Capturar Registeel (Ancient Tomb — Rota 120)',
          description: 'Capture Registeel (Nv. 40) na tumba a oeste de Fortree City.',
        },
        {
          id: 'oras-13-regigigas',
          title: 'Capturar Regigigas (Nv. 50) na Island Cave',
          description: 'Leve os 3 Regis (com Regice apelidado e segurando item de Gelo) na Island Cave durante o dia.',
        },
        {
          id: 'oras-13-seamauville',
          title: 'Encontrar o Scanner em Sea Mauville e pegar Spiritomb',
          description: 'Explore o navio abandonado (Rota 108) para pegar o Scanner submerso e capturar Spiritomb.',
        },
        {
          id: 'oras-13-tower-bird',
          title: `Trocar Scanner por ${isAs ? 'Tidal Bell' : 'Clear Bell'} e capturar ${isAs ? 'Lugia' : 'Ho-Oh'}`,
          description: 'Troque o Scanner com Capt. Stern em Slateport e retorne a Sea Mauville para capturar o lendário.',
        },
        {
          id: 'oras-13-mirage',
          title: `Capturar ${isAs ? 'Dialga, Thundurus e Zekrom' : 'Palkia, Tornadus e Reshiram'} (Mirage Spots)`,
          description: 'Use Soaring com a Eon Flute para acessar os portais lendários exclusivos da sua versão.',
        },
        {
          id: 'oras-13-mirage-others',
          title: 'Capturar Cães Lendários, Trio do Lago, Heatran e Cresselia',
          description: 'Explore os demais portais Mirage, Scorched Slab (Heatran) e Crescent Isle (Cresselia).',
        },
      ],
      keyEncounters: [
        { pokemonId: 377, name: 'Regirock / Regice / Registeel', types: ['Rock'], location: 'Rota 111 / 105 / 120', method: 'Estático / Lendário', levelRange: 'Nv. 40', rate: '1x cada', beginnerTip: 'Necessários para despertar Regigigas na Island Cave!', priority: 'lendario' },
        { pokemonId: 486, name: 'Regigigas', types: ['Normal'], location: 'Island Cave (Rota 105)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Apenas durante o dia!', priority: 'lendario' },
        { pokemonId: isAs ? 249 : 250, name: isAs ? 'Lugia' : 'Ho-Oh', types: isAs ? ['Psychic', 'Flying'] : ['Fire', 'Flying'], location: 'Sea Mauville', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: `Exclusivo de ${isAs ? 'Alpha Sapphire' : 'Omega Ruby'}!`, priority: 'lendario' },
        { pokemonId: 488, name: 'Cresselia', types: ['Psychic'], location: 'Crescent Isle (Soaring)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Aparece aleatoriamente ao sul de Ever Grande City via Soaring.', priority: 'lendario' },
      ],
    },
    {
      id: 'oras-cap-14',
      number: '14',
      title: '100% Hoenn: Battle Maison, Contests, Secret Base & Extras',
      regionArea: 'Battle Resort · Lilycove · Hoenn Completa',
      recommendedLevelRange: 'Nv. 50–100',
      summary:
        'Complete os últimos marcos de Omega Ruby e Alpha Sapphire: 5 modos do Battle Maison, 5 categorias Master Rank dos Contest Spectacular, Mega Stones, DexNav, Secret Base Platinum, Berries e Mirage Spots.',
      beginnerNote:
        'Fontes de referência do guia de Hoenn: Pokémon Mythology (pokemythology.net/detonados/detonado-omegaruby-alphasapphire/) e Wiki de Pokémon.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'oras-14-maison',
          title: 'Vencer Battle Maison — Modo Single',
          description: 'Derrote a Chatelaine no modo Single do Battle Resort.',
        },
        {
          id: 'oras-14-maison-double',
          title: 'Vencer Battle Maison — Modo Double',
          description: 'Derrote a Chatelaine no modo Double do Battle Resort.',
        },
        {
          id: 'oras-14-maison-triple',
          title: 'Vencer Battle Maison — Modo Triple',
          description: 'Derrote a Chatelaine no modo Triple do Battle Resort.',
        },
        {
          id: 'oras-14-maison-rotation',
          title: 'Vencer Battle Maison — Modo Rotation',
          description: 'Derrote a Chatelaine no modo Rotation do Battle Resort.',
        },
        {
          id: 'oras-14-maison-multi',
          title: 'Vencer Battle Maison — Modo Multi',
          description: 'Derrote as Chatelaines no modo Multi do Battle Resort.',
        },
        {
          id: 'oras-14-contests',
          title: 'Vencer Master Rank Cool Contest (Lilycove)',
          description: 'Vença a categoria Cool Master Rank em Lilycove City.',
        },
        {
          id: 'oras-14-contest-beauty',
          title: 'Vencer Master Rank Beauty Contest (Lilycove)',
          description: 'Vença a categoria Beauty Master Rank em Lilycove City.',
        },
        {
          id: 'oras-14-contest-cute',
          title: 'Vencer Master Rank Cute Contest (Lilycove)',
          description: 'Vença a categoria Cute Master Rank em Lilycove City.',
        },
        {
          id: 'oras-14-contest-clever',
          title: 'Vencer Master Rank Clever Contest (Lilycove)',
          description: 'Vença a categoria Clever Master Rank em Lilycove City.',
        },
        {
          id: 'oras-14-contest-tough',
          title: 'Vencer Master Rank Tough Contest e derrotar Lisia',
          description: 'Conclua o último Master Rank para desafiar Lisia e receber a Lucarionite!',
        },
        {
          id: 'oras-14-extras',
          title: 'Finalizar Mega Stones, DexNav, Secret Base Platinum, Berries e Mirage Spots',
          description: 'Marque cada marco na aba "Marcos" conforme for concluindo os extras de Hoenn.',
        },
      ],
      keyEncounters: [],
    },
  ];
}
