import { RouteGuideArea } from '@/lib/types';

export function getOrasRouteAreas(gameId: string): RouteGuideArea[] {
  const isAs = gameId === 'alphasapphire';

  const exclusiveEarly = isAs
    ? {
        id: 270,
        name: 'Lotad',
        types: ['Water', 'Grass'],
        location: 'Rotas 102 e 114',
        rate: '20%',
        tip: 'Exclusivo de Alpha Sapphire. Evolui para Lombre e Ludicolo (Water Stone).',
      }
    : {
        id: 273,
        name: 'Seedot',
        types: ['Grass'],
        location: 'Rotas 102, 117 e 120',
        rate: '20%',
        tip: 'Exclusivo de Omega Ruby. Evolui para Nuzleaf e Shiftry (Leaf Stone).',
      };

  const exclusiveCave = isAs
    ? {
        id: 302,
        name: 'Sableye',
        types: ['Dark', 'Ghost'],
        location: 'Granite Cave / Sky Pillar',
        rate: '10%',
        tip: 'Exclusivo de Alpha Sapphire. Possui Mega Evolução em ORAS (Sablenite em Sootopolis).',
      }
    : {
        id: 303,
        name: 'Mawile',
        types: ['Steel', 'Fairy'],
        location: 'Granite Cave / Sky Pillar',
        rate: '10%',
        tip: 'Exclusivo de Omega Ruby. Agora é Aço/Fada com Mega Evolução (Mawilite em Verdanturf).',
      };

  const exclusiveR114 = isAs
    ? {
        id: 336,
        name: 'Seviper',
        types: ['Poison'],
        location: 'Rota 114',
        rate: '19%',
        tip: 'Exclusivo de Alpha Sapphire.',
      }
    : {
        id: 335,
        name: 'Zangoose',
        types: ['Normal'],
        location: 'Rota 114',
        rate: '19%',
        tip: 'Exclusivo de Omega Ruby.',
      };

  const exclusiveMeteor = isAs
    ? {
        id: 337,
        name: 'Lunatone',
        types: ['Rock', 'Psychic'],
        location: 'Meteor Falls',
        rate: '20%',
        tip: 'Exclusivo de Alpha Sapphire.',
      }
    : {
        id: 338,
        name: 'Solrock',
        types: ['Rock', 'Psychic'],
        location: 'Meteor Falls',
        rate: '20%',
        tip: 'Exclusivo de Omega Ruby.',
      };

  const mascot = isAs
    ? {
        id: 382,
        name: 'Kyogre',
        types: ['Water'],
        location: 'Cave of Origin (Sootopolis)',
        tip: 'Lendário exclusivo da capa de Alpha Sapphire. Assume forma Primal Kyogre com a Blue Orb.',
      }
    : {
        id: 383,
        name: 'Groudon',
        types: ['Ground'],
        location: 'Cave of Origin (Sootopolis)',
        tip: 'Lendário exclusivo da capa de Omega Ruby. Assume forma Primal Groudon (Terra/Fogo) com a Red Orb.',
      };

  const storyLati = isAs
    ? {
        id: 380,
        name: 'Latias',
        types: ['Dragon', 'Psychic'],
        location: 'Southern Island (história)',
        tip: 'Junta-se à sua equipe em Alpha Sapphire já com Latiasite e depois libera o Soaring.',
      }
    : {
        id: 381,
        name: 'Latios',
        types: ['Dragon', 'Psychic'],
        location: 'Southern Island (história)',
        tip: 'Junta-se à sua equipe em Omega Ruby já com Latiosite e depois libera o Soaring.',
      };

  const mirageExclusive = isAs
    ? [
        { pokemonId: 249, name: 'Lugia', types: ['Psychic', 'Flying'], location: 'Sea Mauville (Submerso)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Exclusivo de Alpha Sapphire. Traga o Scanner do porão alagado para o Capt. Stern em Slateport.', priority: 'lendario' as const },
        { pokemonId: 483, name: 'Dialga', types: ['Steel', 'Dragon'], location: 'Mirage Spot (Soaring)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Exclusivo de Alpha Sapphire. Exige Uxie, Mesprit e Azelf na equipe.', priority: 'lendario' as const },
        { pokemonId: 642, name: 'Thundurus', types: ['Electric', 'Flying'], location: 'Mirage Spot (Soaring)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Exclusivo de Alpha Sapphire. Exige Castform na equipe.', priority: 'lendario' as const },
        { pokemonId: 644, name: 'Zekrom', types: ['Dragon', 'Electric'], location: 'Fabled Cave (Soaring)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Exclusivo de Alpha Sapphire. Exige um Pokémon Nv. 100 na equipe.', priority: 'lendario' as const },
      ]
    : [
        { pokemonId: 250, name: 'Ho-Oh', types: ['Fire', 'Flying'], location: 'Sea Mauville (Convés)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Exclusivo de Omega Ruby. Traga o Scanner do porão alagado para o Capt. Stern em Slateport.', priority: 'lendario' as const },
        { pokemonId: 484, name: 'Palkia', types: ['Water', 'Dragon'], location: 'Mirage Spot (Soaring)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Exclusivo de Omega Ruby. Exige Uxie, Mesprit e Azelf na equipe.', priority: 'lendario' as const },
        { pokemonId: 641, name: 'Tornadus', types: ['Flying'], location: 'Mirage Spot (Soaring)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Exclusivo de Omega Ruby. Exige Castform na equipe.', priority: 'lendario' as const },
        { pokemonId: 643, name: 'Reshiram', types: ['Dragon', 'Fire'], location: 'Fabled Cave (Soaring)', method: 'Estático / Lendário' as const, levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Exclusivo de Omega Ruby. Exige um Pokémon Nv. 100 na equipe.', priority: 'lendario' as const },
      ];

  return [
    {
      id: 'oras-area-west',
      name: 'Rotas 101–104 & Petalburg Woods',
      regionGroup: 'Hoenn Oeste',
      unlockedAfter: 'Início da jornada',
      description:
        'Primeiras rotas de Hoenn entre Littleroot Town, Oldale, Petalburg e Rustboro City — já com DexNav liberado desde o início!',
      catchAdvice:
        'Use o DexNav logo na Rota 102 para capturar um Ralts (agora Psíquico/Fada!) e na Petalburg Woods para garantir Shroomish!',
      encounters: [
        { pokemonId: 261, name: 'Poochyena', types: ['Dark'], location: 'Rotas 101–103', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '30%', beginnerTip: 'O DexNav inicial pode trazer Poochyena com Fire/Ice/Thunder Fang!', priority: 'recomendado' },
        { pokemonId: 263, name: 'Zigzagoon', types: ['Normal'], location: 'Rotas 101–103', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '30%', beginnerTip: 'Excelente HM slave e possui Pickup para itens extras.', priority: 'essencial' },
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Rota 102', method: 'Grama Alta', levelRange: 'Nv. 3–4', rate: '4%–10%', beginnerTip: 'Agora é Psíquico/Fada com Mega Gardevoir e Mega Gallade!', priority: 'essencial' },
        { pokemonId: exclusiveEarly.id, name: exclusiveEarly.name, types: exclusiveEarly.types, location: exclusiveEarly.location, method: 'Grama Alta', levelRange: 'Nv. 3–4', rate: exclusiveEarly.rate, beginnerTip: exclusiveEarly.tip, priority: 'raro' },
        { pokemonId: 276, name: 'Taillow', types: ['Normal', 'Flying'], location: 'Rota 104 / Petalburg Woods', method: 'Grama Alta', levelRange: 'Nv. 5–7', rate: '20%', beginnerTip: 'Swellow com Guts é extremamente veloz na campanha.', priority: 'recomendado' },
        { pokemonId: 285, name: 'Shroomish', types: ['Grass'], location: 'Petalburg Woods', method: 'Grama Alta', levelRange: 'Nv. 5–6', rate: '15%', beginnerTip: 'Breloom (Planta/Lutador) é um dos melhores Pokémon de Hoenn.', priority: 'essencial' },
      ],
    },
    {
      id: 'oras-area-south',
      name: 'Rotas 106–110, Granite Cave & Slateport',
      regionGroup: 'Hoenn Sul & Central',
      unlockedAfter: 'Stone Badge (Rustboro)',
      description:
        'Inclui Dewford Town (2º ginásio), Granite Cave, praias de Slateport City e a movimentada Rota 110 rumo a Mauville City.',
      catchAdvice:
        'Na Granite Cave você encontra Aron, Makuhita e o exclusivo da versão (Mawile no OR / Sableye no AS)!',
      encounters: [
        { pokemonId: 296, name: 'Makuhita', types: ['Fighting'], location: 'Granite Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 9–11', rate: '20%', beginnerTip: 'Ótimo tanque Lutador contra Norman e Sidney.', priority: 'recomendado' },
        { pokemonId: 304, name: 'Aron', types: ['Steel', 'Rock'], location: 'Granite Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 10–12', rate: '20%', beginnerTip: 'Aggron ganha Mega Evolução em ORAS (Aggronite no Rusturf Tunnel!).', priority: 'essencial' },
        { pokemonId: exclusiveCave.id, name: exclusiveCave.name, types: exclusiveCave.types, location: exclusiveCave.location, method: 'Grama Alta', levelRange: 'Nv. 10–12', rate: exclusiveCave.rate, beginnerTip: exclusiveCave.tip, priority: 'raro' },
        { pokemonId: 309, name: 'Electrike', types: ['Electric'], location: 'Rota 110', method: 'Grama Alta', levelRange: 'Nv. 12–13', rate: '30%', beginnerTip: 'Manectric tem Mega Stone na própria Cycling Road!', priority: 'essencial' },
        { pokemonId: 81, name: 'Magnemite', types: ['Electric', 'Steel'], location: 'Rota 110 / New Mauville', method: 'Grama Alta', levelRange: 'Nv. 12–14', rate: '10%', beginnerTip: 'Evolui para Magnezone subindo de nível em New Mauville!', priority: 'recomendado' },
      ],
    },
    {
      id: 'oras-area-north',
      name: 'Rotas 111–117, Meteor Falls & Jagged Pass',
      regionGroup: 'Hoenn Norte',
      unlockedAfter: 'Dynamo Badge (Mauville)',
      description:
        'Região vulcânica e desértica: Route 111 Desert (fósseis), Fiery Path, Rota 114, Meteor Falls e encosta do Mt. Chimney.',
      catchAdvice:
        'No deserto você escolhe entre Root Fossil (Lileep) e Claw Fossil (Anorith), além de capturar Trapinch!',
      encounters: [
        { pokemonId: 328, name: 'Trapinch', types: ['Ground'], location: 'Rota 111 (Deserto)', method: 'Grama Alta', levelRange: 'Nv. 21–23', rate: '20%', beginnerTip: 'Evolui para Vibrava e Flygon (Terra/Dragão).', priority: 'essencial' },
        { pokemonId: 333, name: 'Swablu', types: ['Normal', 'Flying'], location: 'Rotas 114 e 115', method: 'Grama Alta', levelRange: 'Nv. 15–17', rate: '30%', beginnerTip: 'Mega Altaria ganha o tipo Dragão/Fada!', priority: 'essencial' },
        { pokemonId: exclusiveR114.id, name: exclusiveR114.name, types: exclusiveR114.types, location: exclusiveR114.location, method: 'Grama Alta', levelRange: 'Nv. 17', rate: exclusiveR114.rate, beginnerTip: exclusiveR114.tip, priority: 'raro' },
        { pokemonId: exclusiveMeteor.id, name: exclusiveMeteor.name, types: exclusiveMeteor.types, location: exclusiveMeteor.location, method: 'Grama Alta', levelRange: 'Nv. 16–18', rate: exclusiveMeteor.rate, beginnerTip: exclusiveMeteor.tip, priority: 'raro' },
        { pokemonId: 322, name: 'Numel', types: ['Fire', 'Ground'], location: 'Rota 112 / Fiery Path', method: 'Caverna / Subsolo', levelRange: 'Nv. 14–16', rate: '25%', beginnerTip: 'Camerupt ganha Mega Evolução em ORAS.', priority: 'recomendado' },
        { pokemonId: 371, name: 'Bagon', types: ['Dragon'], location: 'Meteor Falls (fundos, pós-Waterfall)', method: 'Caverna / Subsolo', levelRange: 'Nv. 25–35', rate: '5%–25%', beginnerTip: 'Mega Salamence é um dos Dragões mais fortes da 6ª Geração!', priority: 'raro' },
      ],
    },
    {
      id: 'oras-area-east',
      name: 'Rotas 118–123, Fortree & Mt. Pyre',
      regionGroup: 'Hoenn Leste',
      unlockedAfter: 'Balance Badge (Petalburg) & Surf',
      description:
        'Rota 119 (clima chuvoso e Weather Institute), Fortree City, Safari Zone e o místico Mt. Pyre.',
      catchAdvice:
        'Embaixo da ponte da Rota 119 (durante o dia) você pesca Feebas com 100% de chance na Old Rod!',
      encounters: [
        { pokemonId: 349, name: 'Feebas', types: ['Water'], location: 'Rota 119 (embaixo da ponte, dia)', method: 'Old Rod', levelRange: 'Nv. 10–15', rate: '100% (dia)', beginnerTip: 'Dica de ouro de ORAS: pesque exatamente sob a ponte de dia ou nas pedras à noite!', priority: 'essencial' },
        { pokemonId: 359, name: 'Absol', types: ['Dark'], location: 'Rota 120', method: 'Grama Alta', levelRange: 'Nv. 27', rate: '8%', beginnerTip: 'Absolite fica na Safari Zone (com Acro Bike).', priority: 'recomendado' },
        { pokemonId: 351, name: 'Castform', types: ['Normal'], location: 'Weather Institute (presente)', method: 'Presente / Fóssil', levelRange: 'Nv. 30', rate: '1x', beginnerTip: 'Guarde-o! Ele é obrigatório na equipe para liberar Tornadus/Thundurus no pós-game.', priority: 'essencial' },
        { pokemonId: 355, name: 'Duskull', types: ['Ghost'], location: 'Mt. Pyre', method: 'Interior / Prédio', levelRange: 'Nv. 28–30', rate: '25%', beginnerTip: 'Bom suporte Fantasma contra Tate & Liza e Phoebe.', priority: 'recomendado' },
        { pokemonId: 37, name: 'Vulpix', types: ['Fire'], location: 'Mt. Pyre (externo)', method: 'Grama Alta', levelRange: 'Nv. 30', rate: '10%', beginnerTip: 'Boa alternativa de Fogo se você não escolheu Torchic.', priority: 'recomendado' },
      ],
    },
    {
      id: 'oras-area-sea',
      name: 'Rotas Marítimas, Shoal Cave & Victory Road',
      regionGroup: 'Oceanos & Reta Final',
      unlockedAfter: 'Mind Badge (Mossdeep) & Dive',
      description:
        'Travessia marítima até Sootopolis City, Shoal Cave (com maré baixa e alta), Seafloor Cavern e Victory Road em Ever Grande City.',
      catchAdvice:
        'A Shoal Cave é o único local onde Snorunt aparece na campanha (maré baixa, sala de gelo) — Mega Glalie!',
      encounters: [
        { pokemonId: 361, name: 'Snorunt', types: ['Ice'], location: 'Shoal Cave (sala de gelo, maré baixa)', method: 'Caverna / Subsolo', levelRange: 'Nv. 30–32', rate: '10%', beginnerTip: 'Evolui para Glalie (Nv. 42) ou Froslass (fêmea + Dawn Stone).', priority: 'recomendado' },
        { pokemonId: 363, name: 'Spheal', types: ['Ice', 'Water'], location: 'Shoal Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 28–32', rate: '30%', beginnerTip: 'Walrein aguenta Drake na Liga Pokémon com tranquilidade.', priority: 'recomendado' },
        { pokemonId: 320, name: 'Wailmer', types: ['Water'], location: 'Rotas 124–129', method: 'Good Rod', levelRange: 'Nv. 25', rate: '40%', beginnerTip: 'Evolua para Wailord (Nv. 40) para abrir a Sealed Chamber dos Regis!', priority: 'essencial' },
        { pokemonId: 369, name: 'Relicanth', types: ['Water', 'Rock'], location: 'Submerso (Rotas 124/126)', method: 'Mergulho (Dive)', levelRange: 'Nv. 30–35', rate: '5%', beginnerTip: 'Obrigatório junto com Wailord para o enigma dos Regis na Sealed Chamber!', priority: 'essencial' },
      ],
    },
    {
      id: 'oras-area-legendaries',
      name: 'Lendários de Hoenn, Regis & Portais Mirage',
      regionGroup: 'Lendários & Pós-Game',
      unlockedAfter: 'Campanha / Delta Episode / Soaring',
      description:
        'ORAS traz a maior coleção de lendários de toda a 6ª Geração — além dos mascotes de Hoenn e do Delta Episode, vários lendários de outras regiões surgem via Soaring.',
      catchAdvice:
        'Salve sempre antes de clicar nos anéis dourados dos Mirage Spots! Use False Swipe + status de sono/paralisia e Timer/Dusk Balls.',
      encounters: [
        { pokemonId: mascot.id, name: mascot.name, types: mascot.types, location: mascot.location, method: 'Estático / Lendário', levelRange: 'Nv. 45', rate: '1x (história)', beginnerTip: mascot.tip, priority: 'lendario' },
        { pokemonId: storyLati.id, name: storyLati.name, types: storyLati.types, location: storyLati.location, method: 'Estático / Lendário', levelRange: 'Nv. 30', rate: '1x (história)', beginnerTip: storyLati.tip, priority: 'lendario' },
        { pokemonId: 384, name: 'Rayquaza', types: ['Dragon', 'Flying'], location: 'Sky Pillar (Delta Episode)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x (história)', beginnerTip: 'Obrigatório no Delta Episode; aprende Dragon Ascent para Mega Evoluir!', priority: 'lendario' },
        { pokemonId: 386, name: 'Deoxys', types: ['Psychic'], location: 'Espaço / Sky Pillar (Delta Episode)', method: 'Estático / Lendário', levelRange: 'Nv. 80', rate: '1x', beginnerTip: 'Se derrotado no espaço, reaparece no topo do Sky Pillar após repetir a Liga.', priority: 'lendario' },
        { pokemonId: 377, name: 'Regirock', types: ['Rock'], location: 'Desert Ruins (Rota 111)', method: 'Estático / Lendário', levelRange: 'Nv. 40', rate: '1x', beginnerTip: 'Abra a Sealed Chamber primeiro (Wailord + Relicanth).', priority: 'lendario' },
        { pokemonId: 378, name: 'Regice', types: ['Ice'], location: 'Island Cave (Rota 105)', method: 'Estático / Lendário', levelRange: 'Nv. 40', rate: '1x', beginnerTip: 'Aguarde 2 minutos após ler o Braille.', priority: 'lendario' },
        { pokemonId: 379, name: 'Registeel', types: ['Steel'], location: 'Ancient Tomb (Rota 120)', method: 'Estático / Lendário', levelRange: 'Nv. 40', rate: '1x', beginnerTip: 'Use Fly no centro da sala após ler o Braille.', priority: 'lendario' },
        { pokemonId: 486, name: 'Regigigas', types: ['Normal'], location: 'Island Cave (Dia)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Traga os 3 Regis com Regice apelidado segurando item gelado.', priority: 'lendario' },
        { pokemonId: 488, name: 'Cresselia', types: ['Psychic'], location: 'Crescent Isle (Mirage Spot)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Ilha aleatória ao sul de Ever Grande City usando Soaring.', priority: 'lendario' },
        ...mirageExclusive,
      ],
    },
  ];
}
